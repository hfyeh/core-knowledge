export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex-wrap:nowrap;gap:6px;flex:1;min-width:0}.ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px}.lab-stage{width:100%;background:var(--card);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-body{display:grid;grid-template-columns:1.15fr 1fr;gap:10px;align-items:start}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px}.lab-right{display:flex;flex-direction:column;gap:10px}.lab-badge{display:inline-block;font-size:13px;font-weight:700;color:var(--primary);background:var(--primary-soft);padding:3px 10px;border-radius:999px;margin-bottom:6px}.lab-q{font-size:16px;font-weight:700;line-height:1.45;margin:0 0 10px 0}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{flex:1 1 auto;min-height:44px;white-space:nowrap}.lab-msg{font-size:15px;line-height:1.55;margin:0 0 8px 0}.lab-msg:last-child{margin-bottom:0}.lab-quote{font-size:14px;line-height:1.5;color:var(--primary);background:var(--primary-soft);border-left:4px solid var(--primary);padding:8px 10px;border-radius:8px;margin-top:8px}.lab-ctrl-group{margin-bottom:10px}.lab-ctrl-group:last-child{margin-bottom:0}.lab-ctrl-label{font-size:13px;font-weight:700;color:var(--muted);margin-bottom:6px}.lab-btn-row{display:flex;flex-wrap:nowrap;gap:6px}.lab-btn-row>button{flex:1 1 0;min-width:0;min-height:44px;white-space:nowrap}.lab-action-row{display:flex;flex-wrap:wrap;gap:8px}.lab-action-row>button{flex:1 1 auto;min-height:44px;white-space:nowrap}.lab-hint{font-size:13px;color:var(--muted);margin:6px 0 0 0}.lab-log-title{font-size:14px;font-weight:700;margin:0 0 6px 0;display:flex;justify-content:space-between;align-items:center}.lab-table{width:100%;border-collapse:collapse;font-size:14px;text-align:center}.lab-table th{background:var(--primary-soft);color:var(--primary);font-weight:700;padding:6px 4px;border-bottom:1px solid var(--border)}.lab-table td{padding:6px 4px;border-bottom:1px solid var(--border)}.lab-table tr:last-child td{border-bottom:none}.lab-empty{font-size:13px;color:var(--muted);text-align:center;padding:10px 0}.ck-ui-nav{display:flex;justify-content:flex-end;gap:8px;width:100%;margin-top:12px;padding-top:10px;border-top:1px solid var(--border)}.ck-ui-prev,.ck-ui-next{min-height:44px;white-space:nowrap}@media (max-width:559px){.lab{padding:8px}.lab-body{grid-template-columns:1fr}.ck-ui-tabs{gap:4px}}@media (max-width:520px){.ck-ui-tab{font-size:12px;padding-left:2px;padding-right:2px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 靠近變高</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 海堤紅樹林</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 大海嘯警報</button></div><button type=\"button\" class=\"ck-ui-icon\" data-act=\"mute\" aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"海嘯模擬剖面圖，按空白鍵播放海嘯\"></canvas></div><div class=\"lab-body\"><div class=\"lab-card\" data-pane=\"msg\"></div><div class=\"lab-right\"><div class=\"lab-card\" data-pane=\"ctrl\" hidden></div><div class=\"lab-card\" data-pane=\"log\"><div class=\"lab-log-title\"><span>📋 觀察記錄表</span><span data-log-count style=\"font-weight:400;color:var(--muted);font-size:13px;\">0/6 列</span></div><div data-log-body></div></div></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-nav=\"prev\" disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-nav=\"next\">下一步 →</button></div></div>";
export function mount(root, ctx) {
  const labEl = root.querySelector('.lab');
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const msgPane = root.querySelector('[data-pane="msg"]');
  const ctrlPane = root.querySelector('[data-pane="ctrl"]');
  const logBody = root.querySelector('[data-log-body]');
  const logCount = root.querySelector('[data-log-count]');
  const muteBtn = root.querySelector('[data-act="mute"]');
  const prevBtn = root.querySelector('[data-nav="prev"]');
  const nextBtn = root.querySelector('[data-nav="next"]');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const GUARD_LABEL = { none: '沒有防護', wall: '海堤', mangrove: '紅樹林' };
  const SIZE_LABEL = { small: '小', medium: '中', large: '大' };
  const HOUSE_POS = [0.24, 0.48, 0.72];

  const REACH_TABLE = {
    small:  { none: 0.16, mangrove: 0.08, wall: 0.03 },
    medium: { none: 0.84, mangrove: 0.34, wall: 0.06 },
    large:  { none: 0.98, mangrove: 0.62, wall: 0.36 }
  };

  const STEPS = {
    1: {
      title: '步驟 ① 靠近岸邊變高',
      question: '海嘯從深海接近海岸時，浪會？',
      choices: [
        { id: 'low', label: '📉 變矮' },
        { id: 'high', label: '🌊 變高' }
      ],
      correct: 'high',
      result: '海變淺，海嘯就變慢、變高，變成一道水牆。',
      quote: '課本說：「當海床朝海岸線逐漸向上傾斜時，位移的海水會被迫向上抬升，形成巨大的水牆。」'
    },
    2: {
      title: '步驟 ② 海堤和紅樹林',
      question: '中等海嘯時，哪一種防護淹得最少？',
      choices: [
        { id: 'none', label: '🏖️ 沒有防護' },
        { id: 'wall', label: '🧱 海堤' },
        { id: 'mangrove', label: '🌳 紅樹林' }
      ],
      correct: 'wall',
      result: '海堤和紅樹林都能擋住一部分海水。',
      quote: '課本說：「紅樹林區域所遭受的破壞比鄰近失去紅樹林的地區要小。」'
    },
    3: {
      title: '步驟 ③ 大海嘯和警報',
      question: '很大的海嘯，海堤擋得住嗎？',
      choices: [
        { id: 'block', label: '🛡️ 擋得住' },
        { id: 'overflow', label: '🌊 擋不住' }
      ],
      correct: 'overflow',
      result: '很大的海嘯擋不住，收到警報要趕快往高處跑！',
      quote: '課本說：「除非海堤夠高且夠堅固能阻擋洪水，否則海堤的作用非常有限。」'
    }
  };

  let st = {
    step: 1,
    phase: 'guess',
    guard: 'none',
    size: 'medium',
    playing: false,
    floodReach: 0,
    housesFlooded: 0,
    warned: false,
    peopleSafe: false
  };

  let guessPick = null;
  let animTime = 0;
  let idleTime = 0;
  let waveProg = 0; // 0..1
  let waveX = -0.2;
  let waveH = 0;
  let deepH = 0;
  let currentReach = 0;
  let targetReach = 0;
  let logs = [];
  let step2Tested = new Set();
  let compareMarkers = [];
  let particles = [];
  let popups = [];
  let peopleX = [0.22, 0.45, 0.69]; // relative to shore..hillFoot
  let cssW = 640;
  let cssH = 360;

  function calcHousesFlooded(reach) {
    let c = 0;
    for (const hp of HOUSE_POS) {
      if (reach >= hp - 0.03) c++;
    }
    return c;
  }

  function playTone(type, intensity = 1) {
    const audio = ctx && ctx.audio;
    if (!audio || !audio.enabled || !audio.context) return;
    const ac = audio.context;
    const now = ac.currentTime;
    try {
      if (type === 'click') {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(760, now + 0.07);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.connect(gain).connect(ac.destination);
        osc.start(now);
        osc.stop(now + 0.09);
      } else if (type === 'alarm') {
        [0, 0.18].forEach((offset, i) => {
          const osc = ac.createOscillator();
          const gain = ac.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(i === 0 ? 660 : 880, now + offset);
          gain.gain.setValueAtTime(0.14, now + offset);
          gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.16);
          osc.connect(gain).connect(ac.destination);
          osc.start(now + offset);
          osc.stop(now + offset + 0.17);
        });
      } else if (type === 'wave') {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = 'sawtooth';
        const baseF = 75 + intensity * 25;
        osc.frequency.setValueAtTime(baseF, now);
        osc.frequency.exponentialRampToValueAtTime(baseF * 1.6, now + 0.8);
        osc.frequency.exponentialRampToValueAtTime(55, now + 1.8);
        gain.gain.setValueAtTime(0.02, now);
        gain.gain.linearRampToValueAtTime(0.08 * intensity, now + 0.7);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.9);
        osc.connect(gain).connect(ac.destination);
        osc.start(now);
        osc.stop(now + 2.0);
      } else if (type === 'splash') {
        const bufSize = Math.floor(ac.sampleRate * 0.45);
        const buf = ac.createBuffer(1, bufSize, ac.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.35));
        const src = ac.createBufferSource();
        src.buffer = buf;
        const filter = ac.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 420 + intensity * 260;
        const gain = ac.createGain();
        gain.gain.setValueAtTime(0.16 * intensity, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        src.connect(filter).connect(gain).connect(ac.destination);
        src.start(now);
      }
    } catch (_) {}
  }

  function addParticles(x, y, color, count) {
    if (reducedMotion) count = Math.min(3, count);
    for (let i = 0; i < count; i++) {
      const ang = -Math.PI * (0.15 + Math.random() * 0.7);
      const spd = 45 + Math.random() * 110;
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 20,
        r: 2.5 + Math.random() * 3.5,
        color,
        life: 0.55 + Math.random() * 0.35,
        maxLife: 0.9
      });
    }
  }

  function addPopup(x, y, text, color = '#1f555c') {
    popups.push({ x, y, text, color, life: 1.1, maxLife: 1.1 });
  }

  function resetPeople() {
    peopleX = [0.22, 0.45, 0.69];
    st.warned = false;
    st.peopleSafe = false;
  }

  function resetTrial(keepMarkers = true) {
    st.playing = false;
    animTime = 0;
    waveProg = 0;
    waveX = -0.15;
    waveH = 0;
    deepH = 0;
    currentReach = 0;
    st.floodReach = 0;
    st.housesFlooded = 0;
    particles = [];
    popups = [];
    resetPeople();
    if (!keepMarkers) {
      compareMarkers = [];
    }
    if (st.phase === 'done') {
      st.phase = 'ready';
    }
    renderUI();
  }

  function startTsunami() {
    if (st.playing) return;
    if (st.phase === 'guess') {
      st.phase = 'ready';
    }
    if (st.phase === 'done') {
      currentReach = 0;
      st.floodReach = 0;
      st.housesFlooded = 0;
      particles = [];
      popups = [];
      if (!st.warned) {
        peopleX = [0.22, 0.45, 0.69];
        st.peopleSafe = false;
      }
    }
    st.playing = true;
    animTime = 0;
    waveProg = 0;
    targetReach = REACH_TABLE[st.size][st.guard];
    const mult = st.size === 'small' ? 0.75 : st.size === 'medium' ? 1.0 : 1.35;
    playTone('wave', mult);
    renderUI();
  }

  function triggerAlarm() {
    if (st.warned) return;
    st.warned = true;
    playTone('alarm');
    const L = getLayout();
    addPopup(L.shoreX + L.landSpan * 0.45, L.landY - 56, '快往高處跑！', '#c93b2b');
    renderUI();
  }

  function finishTsunami() {
    st.playing = false;
    st.phase = 'done';
    currentReach = targetReach;
    st.floodReach = Number(targetReach.toFixed(2));
    st.housesFlooded = calcHousesFlooded(targetReach);

    if (st.step === 2) {
      step2Tested.add(st.guard);
    }

    const row = {
      size: SIZE_LABEL[st.size],
      guard: GUARD_LABEL[st.guard],
      houses: st.housesFlooded === 0 ? '沒有淹到' : `第 ${st.housesFlooded} 棟`
    };
    logs.push(row);
    if (logs.length > 6) logs.shift();

    const tag = st.step === 1 ? '沒有防護' : st.step === 2 ? GUARD_LABEL[st.guard] : `${SIZE_LABEL[st.size]}・${GUARD_LABEL[st.guard]}`;
    const idx = compareMarkers.findIndex(m => m.tag === tag);
    if (idx >= 0) compareMarkers[idx].reach = st.floodReach;
    else compareMarkers.push({ tag, reach: st.floodReach, guard: st.guard });
    if (compareMarkers.length > 4) compareMarkers.shift();

    renderUI();
  }

  function setStep(n) {
    const stepNum = Math.max(1, Math.min(3, Number(n) || 1));
    st.step = stepNum;
    st.phase = 'guess';
    guessPick = null;
    st.playing = false;
    animTime = 0;
    waveProg = 0;
    currentReach = 0;
    st.floodReach = 0;
    st.housesFlooded = 0;
    particles = [];
    popups = [];
    compareMarkers = [];
    resetPeople();

    if (stepNum === 1) {
      st.guard = 'none';
      st.size = 'medium';
    } else if (stepNum === 2) {
      st.guard = 'none';
      st.size = 'medium';
    } else if (stepNum === 3) {
      st.guard = 'wall';
      st.size = 'large';
    }
    renderUI();
  }

  function setParam(key, val) {
    if (key === 'guard' && ['none', 'wall', 'mangrove'].includes(val)) {
      st.guard = val;
      if (!st.playing) {
        currentReach = 0;
        st.floodReach = 0;
        st.housesFlooded = 0;
        if (st.phase === 'done') st.phase = 'ready';
      }
    } else if (key === 'size' && ['small', 'medium', 'large'].includes(val)) {
      st.size = val;
      if (!st.playing) {
        currentReach = 0;
        st.floodReach = 0;
        st.housesFlooded = 0;
        if (st.phase === 'done') st.phase = 'ready';
      }
    } else if (key === 'warned') {
      if (val) triggerAlarm();
      else resetPeople();
    } else if (key === 'phase' && ['guess', 'ready', 'done'].includes(val)) {
      st.phase = val;
    }
    renderUI();
  }

  function renderUI() {
    tabBtns.forEach(btn => {
      const s = Number(btn.dataset.step);
      btn.classList.toggle('is-active', s === st.step);
    });

    if (ctx && ctx.audio) {
      muteBtn.textContent = ctx.audio.enabled ? '🔊' : '🔇';
    }

    const spec = STEPS[st.step];

    // Message pane
    let msgHtml = `<span class="lab-badge">${spec.title}</span>`;
    if (st.phase === 'guess') {
      msgHtml += `<p class="lab-q">🤔 先猜猜看：${spec.question}</p>`;
      msgHtml += `<div class="lab-choices">` + spec.choices.map(c =>
        `<button type="button" class="ck-ui-choice${guessPick === c.id ? ' is-selected' : ''}" data-choice="${c.id}">${c.label}</button>`
      ).join('') + `</div>`;
    } else if (st.phase === 'ready') {
      const pickedObj = spec.choices.find(c => c.id === guessPick);
      if (pickedObj) {
        msgHtml += `<p class="lab-msg">你猜「<strong>${pickedObj.label.replace(/^[^\s]+\s/, '')}</strong>」。按「<strong>海嘯來了！</strong>」看看會發生什麼事！</p>`;
      } else {
        msgHtml += `<p class="lab-msg">按「<strong>海嘯來了！</strong>」觀察海浪和海岸的變化。</p>`;
      }
      if (st.step === 2) {
        msgHtml += `<p class="lab-hint">請依序試試「沒有防護」「海堤」「紅樹林」（已試 ${step2Tested.size}/3 種）。</p>`;
      } else if (st.step === 3 && !st.warned) {
        msgHtml += `<p class="lab-hint">試試看先按「📢 發出警報」或直接播放海嘯！</p>`;
      }
    } else {
      const isRight = guessPick === spec.correct;
      const prefix = guessPick ? (isRight ? '🎉 猜對了！' : '💡 差一點！') : '👀 觀察結果：';
      msgHtml += `<p class="lab-msg"><strong>${prefix}</strong>${spec.result}</p>`;
      if (st.step === 2 && step2Tested.size < 3) {
        msgHtml += `<p class="lab-hint">還有 ${3 - step2Tested.size} 種防護沒試過，換一種防護再按「海嘯來了！」</p>`;
      } else if (st.step === 3 && !st.peopleSafe) {
        msgHtml += `<p class="lab-hint">剛剛沒有及時發出警報！按「再試一次」並先按「📢 發出警報」試試看。</p>`;
      }
      msgHtml += `<div class="lab-quote">${spec.quote}</div>`;
    }
    msgPane.innerHTML = msgHtml;

    // Control pane (hidden before guess per shared spec)
    if (st.phase === 'guess') {
      ctrlPane.hidden = true;
      ctrlPane.innerHTML = '';
    } else {
      ctrlPane.hidden = false;
      let ctrlHtml = '';
      if (st.step === 2 || st.step === 3) {
        ctrlHtml += `<div class="lab-ctrl-group"><div class="lab-ctrl-label">選擇海岸防護（快捷鍵 1 / 2 / 3）</div><div class="lab-btn-row">`;
        for (const gKey of ['none', 'wall', 'mangrove']) {
          ctrlHtml += `<button type="button" class="ck-ui-op${st.guard === gKey ? ' is-on' : ''}" data-guard="${gKey}" ${st.playing ? 'disabled' : ''}>${GUARD_LABEL[gKey]}</button>`;
        }
        ctrlHtml += `</div></div>`;
      }
      if (st.step === 3) {
        ctrlHtml += `<div class="lab-ctrl-group"><div class="lab-ctrl-label">海嘯大小</div><div class="lab-btn-row">`;
        for (const sKey of ['small', 'medium', 'large']) {
          ctrlHtml += `<button type="button" class="ck-ui-op${st.size === sKey ? ' is-on' : ''}" data-size="${sKey}" ${st.playing ? 'disabled' : ''}>${SIZE_LABEL[sKey]}</button>`;
        }
        ctrlHtml += `</div></div>`;
      }
      ctrlHtml += `<div class="lab-ctrl-group"><div class="lab-action-row">`;
      if (st.step === 3) {
        ctrlHtml += `<button type="button" class="ck-ui-op${st.warned ? ' is-on' : ''}" data-act="alarm" ${st.warned ? 'disabled' : ''}>📢 發出警報</button>`;
      }
      ctrlHtml += `<button type="button" class="ck-ui-op" data-act="play" ${st.playing ? 'disabled' : ''}>🌊 海嘯來了！</button>`;
      ctrlHtml += `<button type="button" class="ck-ui-sec" data-act="retry" ${st.playing ? 'disabled' : ''}>再試一次</button>`;
      ctrlHtml += `</div></div>`;
      ctrlPane.innerHTML = ctrlHtml;
    }

    // Log table
    logCount.textContent = `${logs.length}/6 列`;
    if (logs.length === 0) {
      logBody.innerHTML = `<div class="lab-empty">按下「海嘯來了！」後，這裡會記下每次結果。</div>`;
    } else {
      logBody.innerHTML = `<table class="lab-table"><thead><tr><th>大小</th><th>防護</th><th>淹到第幾棟</th></tr></thead><tbody>` +
        logs.map(r => `<tr><td>${r.size}</td><td>${r.guard}</td><td>${r.houses}</td></tr>`).join('') +
        `</tbody></table>`;
    }

    // Navigation buttons
    prevBtn.disabled = st.step <= 1 || st.playing;
    const step2Blocked = st.step === 2 && step2Tested.size < 3;
    nextBtn.disabled = st.step >= 3 || st.phase === 'guess' || st.playing || step2Blocked;
  }

  function getLayout() {
    const w = cssW;
    const h = cssH;
    const narrow = w < 440;
    const shoreX = narrow ? w * 0.31 : w * 0.34;
    const hillFootX = narrow ? w * 0.83 : w * 0.84;
    const hillTopX = w * 0.94;
    const seaSurfaceY = h * 0.56;
    const deepBedY = h * 0.88;
    const landY = seaSurfaceY;
    const hillTopY = h * 0.25;
    const landSpan = hillFootX - shoreX;
    return { w, h, narrow, shoreX, hillFootX, hillTopX, seaSurfaceY, deepBedY, landY, hillTopY, landSpan };
  }

  function drawCloud(x, y, s) {
    g.fillStyle = 'rgba(255,255,255,0.88)';
    g.beginPath();
    g.arc(x, y, 16 * s, 0, Math.PI * 2);
    g.arc(x + 15 * s, y - 5 * s, 20 * s, 0, Math.PI * 2);
    g.arc(x + 32 * s, y, 15 * s, 0, Math.PI * 2);
    g.fill();
  }

  function drawHouse(x, y, scale, roofColor, flooded, shakeX) {
    const hw = 34 * scale;
    const hh = 26 * scale;
    const bx = x - hw / 2 + shakeX;
    const by = y - hh;

    // Shadow
    g.fillStyle = 'rgba(31,52,54,0.14)';
    g.beginPath();
    g.ellipse(x + shakeX, y + 2, hw * 0.58, 4 * scale, 0, 0, Math.PI * 2);
    g.fill();

    // Wall
    const wallGrad = g.createLinearGradient(bx, by, bx, y);
    wallGrad.addColorStop(0, '#fffdf7');
    wallGrad.addColorStop(1, '#ede3ce');
    g.fillStyle = wallGrad;
    g.strokeStyle = '#9b8b74';
    g.lineWidth = 1.5;
    g.beginPath();
    g.roundRect(bx, by, hw, hh, 3);
    g.fill();
    g.stroke();

    // Door & Window
    g.fillStyle = '#8b5a2b';
    g.fillRect(bx + hw * 0.56, y - hh * 0.52, hw * 0.24, hh * 0.52);
    g.fillStyle = '#7ec8e3';
    g.fillRect(bx + hw * 0.16, by + hh * 0.25, hw * 0.25, hh * 0.28);

    // Flooded lower half tint
    if (flooded) {
      g.fillStyle = 'rgba(24, 134, 204, 0.55)';
      g.fillRect(bx, y - hh * 0.55, hw, hh * 0.55);
    }

    // Roof
    g.fillStyle = roofColor;
    g.beginPath();
    g.moveTo(bx - 4 * scale, by + 1);
    g.lineTo(x + shakeX, by - 16 * scale);
    g.lineTo(bx + hw + 4 * scale, by + 1);
    g.closePath();
    g.fill();
    g.strokeStyle = '#6e352c';
    g.stroke();
  }

  function drawPerson(px, py, running, safe, t) {
    const bob = running ? Math.abs(Math.sin(t * 16)) * 3.5 : Math.sin(t * 3) * 0.8;
    const y = py - bob;
    // Shadow
    g.fillStyle = 'rgba(0,0,0,0.16)';
    g.beginPath();
    g.ellipse(px, py + 1, 5, 2, 0, 0, Math.PI * 2);
    g.fill();

    // Body
    g.fillStyle = safe ? '#2e9e5b' : '#e86f51';
    g.beginPath();
    g.roundRect(px - 3.5, y - 14, 7, 9, 3);
    g.fill();

    // Head
    g.fillStyle = '#ffd6b0';
    g.beginPath();
    g.arc(px, y - 18, 4.2, 0, Math.PI * 2);
    g.fill();

    // Legs
    g.strokeStyle = '#2d3e40';
    g.lineWidth = 1.8;
    const stride = running ? Math.sin(t * 16) * 4 : 1.5;
    g.beginPath();
    g.moveTo(px - 1.5, y - 5);
    g.lineTo(px - 1.5 - stride, py);
    g.moveTo(px + 1.5, y - 5);
    g.lineTo(px + 1.5 + stride, py);
    g.stroke();

    // Waving arms if safe
    if (safe) {
      const waveArm = Math.sin(t * 8) * 3;
      g.beginPath();
      g.moveTo(px - 3, y - 12);
      g.lineTo(px - 7, y - 18 + waveArm);
      g.moveTo(px + 3, y - 12);
      g.lineTo(px + 7, y - 18 - waveArm);
      g.stroke();
    }
  }

  function drawMangroves(shoreX, landY, sway) {
    const offsets = [-22, -10, 2];
    offsets.forEach((dx, idx) => {
      const tx = shoreX + dx;
      const ty = landY + (idx === 0 ? 6 : idx === 1 ? 3 : 0);
      // Prop roots submerged in shallow water
      g.strokeStyle = '#6b4c35';
      g.lineWidth = 2;
      for (let r = -2; r <= 2; r++) {
        g.beginPath();
        g.moveTo(tx, ty - 14);
        g.quadraticCurveTo(tx + r * 5, ty - 5, tx + r * 7, ty + 4);
        g.stroke();
      }
      // Trunk
      g.fillStyle = '#5c3f28';
      g.fillRect(tx - 2.5, ty - 26, 5, 14);
      // Canopy
      const sx = Math.sin(sway + idx) * 2;
      const leafGrad = g.createRadialGradient(tx + sx - 4, ty - 34, 3, tx + sx, ty - 30, 18);
      leafGrad.addColorStop(0, '#68c958');
      leafGrad.addColorStop(1, '#2b7a38');
      g.fillStyle = leafGrad;
      g.beginPath();
      g.arc(tx + sx, ty - 31, 14, 0, Math.PI * 2);
      g.arc(tx - 8 + sx, ty - 27, 10, 0, Math.PI * 2);
      g.arc(tx + 8 + sx, ty - 27, 10, 0, Math.PI * 2);
      g.fill();
    });
  }

  function drawSeawall(shoreX, landY) {
    const wallW = 14;
    const wallH = 32;
    const wx = shoreX - 4;
    const wy = landY - wallH;
    const grad = g.createLinearGradient(wx, wy, wx + wallW, landY);
    grad.addColorStop(0, '#cfd8dc');
    grad.addColorStop(0.5, '#90a4ae');
    grad.addColorStop(1, '#607d8b');
    g.fillStyle = grad;
    g.strokeStyle = '#455a64';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(wx - 3, landY + 2);
    g.lineTo(wx, wy);
    g.lineTo(wx + wallW, wy);
    g.lineTo(wx + wallW + 3, landY + 2);
    g.closePath();
    g.fill();
    g.stroke();
  }

  function drawTag(x, y, text, bg = '#ffffff', fg = '#1f3436', border = '#1f555c') {
    g.font = 'bold 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    const padX = 8;
    const tw = g.measureText(text).width;
    const bw = tw + padX * 2;
    const bh = 24;
    const bx = Math.max(6, Math.min(cssW - bw - 6, x - bw / 2));
    const by = Math.max(6, y - bh / 2);
    g.fillStyle = bg;
    g.strokeStyle = border;
    g.lineWidth = 1.5;
    g.beginPath();
    g.roundRect(bx, by, bw, bh, 8);
    g.fill();
    g.stroke();
    g.fillStyle = fg;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, bx + bw / 2, by + bh / 2 + 0.5);
  }

  function renderCanvas() {
    const L = getLayout();
    const { w, h, narrow, shoreX, hillFootX, hillTopX, seaSurfaceY, deepBedY, landY, hillTopY, landSpan } = L;

    g.clearRect(0, 0, w, h);

    // 1. Sky gradient
    const skyGrad = g.createLinearGradient(0, 0, 0, seaSurfaceY);
    skyGrad.addColorStop(0, '#a8defc');
    skyGrad.addColorStop(1, '#eaf7ff');
    g.fillStyle = skyGrad;
    g.fillRect(0, 0, w, h);

    // Sun & soft clouds
    g.fillStyle = '#ffe57f';
    g.beginPath();
    g.arc(w * 0.14, h * 0.17, 22, 0, Math.PI * 2);
    g.fill();
    drawCloud(((w * 0.28 + idleTime * 6) % (w + 80)) - 40, h * 0.18, 0.85);
    drawCloud(((w * 0.65 + idleTime * 4) % (w + 80)) - 40, h * 0.15, 0.72);

    // Distant soft mountain silhouette
    g.fillStyle = '#cbe4ea';
    g.beginPath();
    g.moveTo(shoreX + landSpan * 0.15, landY);
    g.lineTo(shoreX + landSpan * 0.55, h * 0.36);
    g.lineTo(hillFootX, landY);
    g.closePath();
    g.fill();

    // 2. Deep ocean water body
    const seaGrad = g.createLinearGradient(0, seaSurfaceY - 20, 0, h);
    seaGrad.addColorStop(0, '#1e88c7');
    seaGrad.addColorStop(0.5, '#125e96');
    seaGrad.addColorStop(1, '#093863');
    g.fillStyle = seaGrad;
    g.beginPath();
    g.moveTo(0, seaSurfaceY);
    // Wave profile along sea surface
    const segs = 90;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const sx = t * shoreX;
      let sy = seaSurfaceY + Math.sin(t * 14 - idleTime * 2.2) * 2;
      if ((st.playing || ctx.shot === 'poster') && waveProg > 0 && waveProg <= 0.62) {
        const dist = (sx - waveX) / w;
        // Shoaling: width narrows as wave approaches shoreX
        const shoalFactor = Math.max(0, Math.min(1, sx / shoreX));
        const sigma = 0.085 * (1 - 0.58 * shoalFactor);
        if (Math.abs(dist) < sigma * 3.2) {
          const hump = Math.exp(-(dist * dist) / (2 * sigma * sigma));
          sy -= hump * waveH;
        }
      }
      g.lineTo(sx, sy);
    }
    g.lineTo(shoreX, landY);
    g.lineTo(shoreX, h);
    g.lineTo(0, h);
    g.closePath();
    g.fill();

    // 3. Sloping seabed + beach + grassy plain + hill
    const groundGrad = g.createLinearGradient(0, hillTopY, 0, h);
    groundGrad.addColorStop(0, '#74b84d');
    groundGrad.addColorStop(0.55, '#8bc85e');
    groundGrad.addColorStop(0.62, '#e8cf9b');
    groundGrad.addColorStop(1, '#8c7556');
    g.fillStyle = groundGrad;
    g.beginPath();
    g.moveTo(0, deepBedY);
    g.quadraticCurveTo(shoreX * 0.55, deepBedY - (deepBedY - landY) * 0.35, shoreX, landY);
    g.lineTo(hillFootX, landY);
    g.quadraticCurveTo(hillFootX + (hillTopX - hillFootX) * 0.45, hillTopY + 12, hillTopX, hillTopY);
    g.lineTo(w, hillTopY);
    g.lineTo(w, h);
    g.lineTo(0, h);
    g.closePath();
    g.fill();

    // Seabed slope line & subtle label
    g.strokeStyle = '#6c583e';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(0, deepBedY);
    g.quadraticCurveTo(shoreX * 0.55, deepBedY - (deepBedY - landY) * 0.35, shoreX, landY);
    g.stroke();

    g.fillStyle = 'rgba(255,255,255,0.85)';
    g.font = 'bold 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g.textAlign = 'left';
    g.fillText('深海', 12, seaSurfaceY + 26);
    g.fillText('海底慢慢變淺 ↗', 12, deepBedY - 10);

    // 4. Evacuation hill sign (避難處)
    const signX = hillTopX - 4;
    const signY = hillTopY;
    g.fillStyle = '#5d4037';
    g.fillRect(signX - 2, signY - 28, 4, 28);
    g.fillStyle = '#2e7d32';
    g.strokeStyle = '#ffffff';
    g.lineWidth = 1.5;
    g.beginPath();
    g.roundRect(signX - 30, signY - 46, 60, 22, 6);
    g.fill();
    g.stroke();
    g.fillStyle = '#ffffff';
    g.font = 'bold 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('避難處', signX, signY - 35);

    // 5. Guard zone at shoreline
    if (st.guard === 'wall') {
      drawSeawall(shoreX, landY);
    } else if (st.guard === 'mangrove') {
      drawMangroves(shoreX, landY, idleTime * 2.2);
    } else {
      // Beach pebbles
      g.fillStyle = '#c9ae7e';
      g.beginPath();
      g.arc(shoreX + 8, landY - 1, 3, 0, Math.PI * 2);
      g.arc(shoreX + 18, landY - 1, 2.2, 0, Math.PI * 2);
      g.fill();
    }

    // 6. Three houses on coastal plain
    const houseScale = narrow ? 0.72 : 0.95;
    const roofs = ['#e06d53', '#4b8bbe', '#e59a3c'];
    HOUSE_POS.forEach((hp, i) => {
      const hx = shoreX + hp * landSpan;
      const isFlooded = currentReach >= hp - 0.03;
      const shakeX = isFlooded && !reducedMotion ? Math.sin(idleTime * 28 + i) * 1.8 : 0;
      drawHouse(hx, landY, houseScale, roofs[i], isFlooded, shakeX);
    });

    // 7. Villagers (in Step 3, or subtly standing by houses)
    if (st.step === 3) {
      peopleX.forEach((pxNorm, idx) => {
        let px, py;
        if (pxNorm <= 1.0) {
          px = shoreX + pxNorm * landSpan;
          py = landY;
        } else {
          const hillT = Math.min(1, (pxNorm - 1.0) / 0.22);
          px = hillFootX + hillT * (hillTopX - hillFootX - 10);
          py = landY - hillT * (landY - hillTopY);
        }
        const running = st.warned && !st.peopleSafe;
        drawPerson(px, py, running, st.peopleSafe, idleTime + idx * 0.4);
      });
    }

    // 8. Flood water overlay on land
    if (currentReach > 0.005) {
      const floodEndX = shoreX + currentReach * landSpan;
      const surgeH = (st.size === 'large' ? 18 : st.size === 'medium' ? 13 : 9) * (1 - currentReach * 0.35);
      const fGrad = g.createLinearGradient(shoreX, landY - surgeH, floodEndX, landY);
      fGrad.addColorStop(0, 'rgba(20, 145, 215, 0.58)');
      fGrad.addColorStop(1, 'rgba(56, 182, 240, 0.42)');
      g.fillStyle = fGrad;
      g.beginPath();
      g.moveTo(shoreX, landY);
      g.lineTo(shoreX, landY - surgeH);
      g.quadraticCurveTo((shoreX + floodEndX) * 0.5, landY - surgeH * 0.7 + Math.sin(idleTime * 6) * 2, floodEndX, landY - 3);
      g.lineTo(floodEndX, landY);
      g.closePath();
      g.fill();

      // White foam leading edge
      g.fillStyle = 'rgba(255,255,255,0.85)';
      g.beginPath();
      g.arc(floodEndX, landY - 3, 4.5, 0, Math.PI * 2);
      g.fill();
    }

    // 9. Foam crest & speed lines when tsunami is moving
    if ((st.playing || ctx.shot === 'poster') && waveProg > 0 && waveProg <= 0.62) {
      const crestY = seaSurfaceY - waveH;
      // Speed lines behind wave
      g.strokeStyle = 'rgba(255,255,255,0.75)';
      g.lineWidth = 2;
      for (let k = 0; k < 3; k++) {
        const ly = crestY + 10 + k * 12;
        const len = 18 + (waveH / 85) * 26;
        g.beginPath();
        g.moveTo(waveX - 18 - k * 6, ly);
        g.lineTo(waveX - 18 - k * 6 - len, ly);
        g.stroke();
      }
      // White curling foam at crest
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(waveX + 3, crestY + 3, Math.max(4, waveH * 0.13), 0, Math.PI * 2);
      g.fill();
    }

    // 10. Step 1 wave height callout markers (deep vs shore)
    if (st.step === 1 && (st.playing || st.phase === 'done' || ctx.shot === 'poster')) {
      const deepMarkerX = shoreX * 0.25;
      const shoreMarkerX = shoreX * 0.84;
      // Deep sea marker
      g.strokeStyle = '#ffeb3b';
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(deepMarkerX, seaSurfaceY);
      g.lineTo(deepMarkerX, seaSurfaceY - 18);
      g.stroke();
      drawTag(deepMarkerX, seaSurfaceY - 34, '深海：矮', '#fff9c4', '#5d4037', '#fbc02d');

      if (waveProg > 0.35 || st.phase === 'done' || ctx.shot === 'poster') {
        const showH = Math.max(waveH, 68);
        g.strokeStyle = '#ff7043';
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(shoreMarkerX, seaSurfaceY);
        g.lineTo(shoreMarkerX, seaSurfaceY - showH);
        g.stroke();
        drawTag(shoreMarkerX, seaSurfaceY - showH - 18, '岸邊：很高', '#ffccbc', '#bf360c', '#e64a19');
      }
    }

    // 11. Particles & onomatopoeia popups
    for (const p of particles) {
      g.globalAlpha = Math.max(0, p.life / p.maxLife);
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;

    for (const pop of popups) {
      const ratio = pop.life / pop.maxLife;
      const scale = 0.85 + Math.sin((1 - ratio) * Math.PI) * 0.3;
      g.save();
      g.translate(pop.x, pop.y - (1 - ratio) * 18);
      g.scale(scale, scale);
      g.globalAlpha = Math.min(1, ratio * 1.4);
      drawTag(0, 0, pop.text, '#ffffff', pop.color, pop.color);
      g.restore();
    }
    g.globalAlpha = 1;

    // 12. Top Flood Distance Ruler (淹水距離尺)
    const rulerY = 24;
    const rLeft = shoreX;
    const rRight = hillFootX;
    g.fillStyle = 'rgba(255,255,255,0.9)';
    g.strokeStyle = '#b0bec5';
    g.lineWidth = 1.5;
    g.beginPath();
    g.roundRect(rLeft - 6, rulerY - 12, (rRight - rLeft) + 12, 24, 8);
    g.fill();
    g.stroke();

    // Ruler track
    g.strokeStyle = '#90a4ae';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(rLeft, rulerY);
    g.lineTo(rRight, rulerY);
    g.stroke();

    // Comparison markers from previous runs
    compareMarkers.forEach((m, idx) => {
      const mx = rLeft + m.reach * (rRight - rLeft);
      g.fillStyle = '#78909c';
      g.beginPath();
      g.arc(mx, rulerY, 4, 0, Math.PI * 2);
      g.fill();
      if (!narrow) {
        g.font = 'bold 13px system-ui, -apple-system, "Noto Sans TC", sans-serif';
        g.fillStyle = '#455a64';
        g.textAlign = 'center';
        g.fillText(m.tag, mx, rulerY + 22 + (idx % 2) * 14);
      }
    });

    // Current flood reach fill & pointer on ruler
    const curX = rLeft + currentReach * (rRight - rLeft);
    if (currentReach > 0.005) {
      g.strokeStyle = '#0288d1';
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(rLeft, rulerY);
      g.lineTo(curX, rulerY);
      g.stroke();
    }
    g.fillStyle = '#e53935';
    g.beginPath();
    g.arc(curX, rulerY, 6, 0, Math.PI * 2);
    g.fill();

    g.font = 'bold 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g.fillStyle = '#1f3436';
    g.textAlign = 'right';
    g.textBaseline = 'middle';
    g.fillText('淹水距離 →', rLeft - 12, rulerY);

    // 13. Top-right Tsunami Size Sign (海嘯大小牌)
    drawTag(w - (narrow ? 56 : 72), 24, `海嘯：${SIZE_LABEL[st.size]}`, '#ffffff', '#1f555c', '#1f555c');
  }

  function update(dtMs) {
    const dt = Math.min(0.05, dtMs / 1000);
    idleTime += dt;

    // Update particles & popups
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 220 * dt;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }
    for (let i = popups.length - 1; i >= 0; i--) {
      popups[i].life -= dt;
      if (popups[i].life <= 0) popups.splice(i, 1);
    }

    // Villagers running uphill when warned
    if (st.step === 3 && st.warned && !st.peopleSafe) {
      let allUp = true;
      for (let i = 0; i < peopleX.length; i++) {
        if (peopleX[i] < 1.18) {
          peopleX[i] += 0.34 * dt;
          if (peopleX[i] < 1.18) allUp = false;
        }
      }
      if (allUp) {
        st.peopleSafe = true;
        const L = getLayout();
        addPopup(L.hillTopX - 70, L.hillTopY - 56, '大家安全了！', '#2e7d32');
      }
    }

    if (st.playing) {
      const totalDur = 5.8;
      animTime += dt;
      waveProg = Math.min(1, animTime / totalDur);
      const L = getLayout();

      // Base deep sea wave height vs shoaled shore wave height (>= 3.5x)
      const sizeBase = st.size === 'small' ? 14 : st.size === 'medium' ? 18 : 24;
      deepH = sizeBase;

      if (waveProg <= 0.56) {
        // Approaching shore (0 .. 0.56)
        const p = waveProg / 0.56;
        // Decelerates slightly as water gets shallow
        const ease = 1 - Math.pow(1 - p, 1.35);
        waveX = ease * L.shoreX;
        // Shoaling amplification: 1x at deep sea -> 4.0x near shore!
        waveH = sizeBase * (1 + 3.0 * Math.pow(p, 1.5));
      } else {
        // Impact & inland flooding (0.56 .. 1.0)
        if (waveX < L.shoreX) {
          waveX = L.shoreX;
          const mult = st.size === 'small' ? 0.7 : st.size === 'medium' ? 1.0 : 1.4;
          playTone('splash', mult);
          if (st.guard === 'wall') {
            addParticles(L.shoreX, L.landY - 22, '#ffffff', 16);
            addPopup(L.shoreX, L.landY - 52, '轟！擋住！', '#1f555c');
          } else if (st.guard === 'mangrove') {
            addParticles(L.shoreX - 4, L.landY - 16, '#a5d6a7', 14);
            addPopup(L.shoreX, L.landY - 52, '嘩啦～減速！', '#2e7d32');
          } else {
            addParticles(L.shoreX + 4, L.landY - 10, '#81d4fa', 12);
            addPopup(L.shoreX + 10, L.landY - 46, '嘩——！', '#0277bd');
          }
        }
        const fP = (waveProg - 0.56) / 0.44;
        const easeFlood = 1 - Math.pow(1 - fP, 2.2);
        currentReach = targetReach * easeFlood;
        st.floodReach = Number(currentReach.toFixed(2));
        st.housesFlooded = calcHousesFlooded(currentReach);
      }

      if (waveProg >= 1) {
        finishTsunami();
      }
    }

    renderCanvas();
  }

  // Event delegation on labEl
  labEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn || btn.disabled) return;

    if (btn.dataset.step) {
      playTone('click');
      setStep(Number(btn.dataset.step));
    } else if (btn.dataset.choice) {
      playTone('click');
      guessPick = btn.dataset.choice;
      st.phase = 'ready';
      renderUI();
    } else if (btn.dataset.guard) {
      playTone('click');
      setParam('guard', btn.dataset.guard);
    } else if (btn.dataset.size) {
      playTone('click');
      setParam('size', btn.dataset.size);
    } else if (btn.dataset.act === 'play') {
      startTsunami();
    } else if (btn.dataset.act === 'retry') {
      playTone('click');
      resetTrial(true);
    } else if (btn.dataset.act === 'alarm') {
      triggerAlarm();
    } else if (btn.dataset.act === 'mute') {
      if (ctx && ctx.audio) {
        ctx.audio.setEnabled(!ctx.audio.enabled);
        renderUI();
      }
    } else if (btn.dataset.nav === 'prev') {
      playTone('click');
      setStep(st.step - 1);
    } else if (btn.dataset.nav === 'next') {
      playTone('click');
      setStep(st.step + 1);
    }
  }, { signal: ctx.signal });

  // Pointer click on canvas to launch tsunami when ready
  canvas.addEventListener('pointerdown', (e) => {
    if (st.phase === 'guess' || st.playing) return;
    canvas.setPointerCapture(e.pointerId);
    startTsunami();
  }, { signal: ctx.signal });

  // Keyboard controls: 1/2/3 guard, Space = play, R = retry
  window.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (e.key === '1' || e.key === '2' || e.key === '3') {
      if (st.phase !== 'guess' && !st.playing && (st.step === 2 || st.step === 3)) {
        const map = { '1': 'none', '2': 'wall', '3': 'mangrove' };
        playTone('click');
        setParam('guard', map[e.key]);
      }
    } else if (e.code === 'Space') {
      if (st.phase !== 'guess' && !st.playing && root.contains(document.activeElement) || document.activeElement === document.body) {
        e.preventDefault();
        startTsunami();
      }
    } else if (e.key === 'r' || e.key === 'R') {
      if (st.phase !== 'guess' && !st.playing) {
        playTone('click');
        resetTrial(true);
      }
    }
  }, { signal: ctx.signal });

  // ResizeObserver for responsive 16:9 canvas with clamped height 240..520
  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    cssW = Math.max(280, Math.floor(rect.width));
    cssH = Math.max(240, Math.min(520, Math.round(cssW * 9 / 16)));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.height = `${cssH}px`;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    renderCanvas();
  }

  const ro = new ResizeObserver(resize);
  ro.observe(canvas.parentElement);

  // Poster shot state
  if (ctx && ctx.shot === 'poster') {
    st.step = 2;
    st.phase = 'ready';
    st.guard = 'mangrove';
    st.size = 'medium';
    waveProg = 0.48;
    const L = getLayout();
    waveX = L.shoreX * 0.86;
    waveH = 72;
    deepH = 18;
  }

  renderUI();
  resize();
  ctx.onTick(update);

  function reset() {
    logs = [];
    step2Tested.clear();
    compareMarkers = [];
    setStep(1);
    renderCanvas();
  }

  function destroy() {
    ro.disconnect();
  }

  (window.__labs ||= {})['L3_tsunamiguard'] = {
    setStep,
    setParam,
    run() {
      startTsunami();
    },
    state() {
      return {
        step: st.step,
        phase: st.phase,
        guard: st.guard,
        size: st.size,
        playing: st.playing,
        floodReach: st.floodReach,
        housesFlooded: st.housesFlooded,
        warned: st.warned,
        peopleSafe: st.peopleSafe
      };
    }
  };

  return { reset, destroy };
}
