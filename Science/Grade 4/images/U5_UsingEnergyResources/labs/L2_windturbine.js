export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:10px;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-topbar{display:flex;align-items:center;justify-content:space-between;gap:6px}.ck-ui-tabs{display:flex;flex:1;gap:4px;min-width:0}.ck-ui-tab{flex:1;min-height:44px;padding:4px 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ck-ui-icon{flex:0 0 44px;width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{width:100%;border-radius:var(--radius);overflow:hidden;border:1px solid var(--border);background:#dff2f8}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-panels{display:grid;grid-template-columns:1fr 1fr;gap:10px}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px;display:flex;flex-direction:column;gap:10px}.lab-prompt{font-size:16px;font-weight:700;line-height:1.45;margin:0}.lab-choices{display:flex;gap:8px;flex-wrap:wrap}.ck-ui-choice{flex:1 1 110px;min-height:44px;padding:6px 10px;white-space:nowrap}.lab-result{background:var(--primary-soft);border-radius:10px;padding:10px 12px;font-size:15px;line-height:1.5;display:flex;flex-direction:column;gap:4px}.lab-result-main{font-weight:700;color:var(--primary)}.lab-quote{font-size:14px;color:var(--muted);border-left:3px solid var(--primary);padding-left:8px}.lab-ctrl-group{display:flex;flex-direction:column;gap:6px}.lab-ctrl-label{display:flex;justify-content:space-between;align-items:center;font-size:15px;font-weight:700}.lab-wind-badge{background:var(--primary-soft);color:var(--primary);padding:2px 10px;border-radius:999px;font-size:14px}.lab-slider{width:100%;height:36px;accent-color:var(--primary);cursor:pointer}.lab-ticks{display:flex;justify-content:space-between;font-size:13px;color:var(--muted);padding:0 4px}.lab-actions{display:flex;flex-direction:column;gap:8px}.lab-op-row{display:flex;gap:8px;flex-wrap:wrap}.ck-ui-op,.ck-ui-sec{flex:1 1 120px;min-height:44px;padding:6px 12px;white-space:nowrap}.lab-hint{font-size:14px;color:var(--muted);margin:0}.lab-log-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:10px 12px}.lab-log-title{font-size:14px;font-weight:700;color:var(--muted);margin:0 0 6px 0}.lab-table{width:100%;border-collapse:collapse;font-size:14px}.lab-table th,.lab-table td{text-align:left;padding:6px 8px;border-bottom:1px solid var(--border)}.lab-table th{color:var(--muted);font-weight:700}.lab-table tr:last-child td{border-bottom:none}.ck-ui-nav{width:100%;display:flex;justify-content:flex-end;gap:8px;margin-top:2px}.ck-ui-prev,.ck-ui-next{min-height:44px;padding:6px 16px;white-space:nowrap}.is-hidden{display:none !important}@media (max-width:559px){.lab{padding:8px;gap:8px}.lab-panels{grid-template-columns:1fr}}@media (max-width:520px){.ck-ui-tab{font-size:12px;padding:4px}}";
export const html = "<div class=\"lab\"><div class=\"lab-topbar\"><div class=\"ck-ui-tabs\" role=\"tablist\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 風越大</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 暴風時</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 沒風時</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"聲音開關\" title=\"聲音開關\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"風力渦輪機與村莊模擬畫面\"></canvas></div><div class=\"lab-panels\"><div class=\"lab-card\" data-msg-card><p class=\"lab-prompt\" data-question></p><div class=\"lab-choices\" data-choices></div><div class=\"lab-result is-hidden\" data-result><div class=\"lab-result-main\" data-result-verdict></div><div data-result-body></div><div class=\"lab-quote\" data-result-quote></div></div><p class=\"lab-hint\" data-hint></p></div><div class=\"lab-card is-hidden\" data-ctrl-card><div class=\"lab-ctrl-group\" data-wind-group><div class=\"lab-ctrl-label\"><span>調整風力</span><span class=\"lab-wind-badge\" data-wind-label>2 輕風</span></div><input type=\"range\" class=\"lab-slider\" data-wind-slider min=\"0\" max=\"4\" step=\"1\" value=\"2\" aria-label=\"風速滑桿\"><div class=\"lab-ticks\" data-wind-ticks></div></div><div class=\"lab-ctrl-group is-hidden\" data-pitch-group><div class=\"lab-ctrl-label\"><span>葉片角度</span></div><div class=\"lab-choices\"><button type=\"button\" class=\"ck-ui-choice is-selected\" data-pitch=\"face\">正對風</button><button type=\"button\" class=\"ck-ui-choice\" data-pitch=\"feather\">轉向避風</button></div></div><div class=\"lab-actions\"><div class=\"lab-op-row\"><button type=\"button\" class=\"ck-ui-op is-hidden\" data-day-btn>一天的風（10 秒）</button><button type=\"button\" class=\"ck-ui-op\" data-blow-btn>吹 5 秒</button></div><button type=\"button\" class=\"ck-ui-sec\" data-retry-btn style=\"flex: 0 0 auto;\">再試一次</button></div></div></div><div class=\"lab-log-card is-hidden\" data-log-card><p class=\"lab-log-title\">實驗記號（最近 6 次）</p><table class=\"lab-table\"><thead><tr><th>風速／葉片</th><th>亮燈</th><th>狀態</th></tr></thead><tbody data-log-body></tbody></table></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next disabled>下一步 →</button></div></div>";
export function mount(root, ctx) {
  const WIND_NAMES = ['0 無風', '1 微風', '2 輕風', '3 中風', '4 強風', '5 暴風'];
  const FACE_RPM = [0, 0.3, 1, 2, 3, 4.5];
  const FACE_HOUSES = [0, 0, 2, 4, 6, 0];
  const FEATHER_HOUSES = [0, 0, 0, 1, 2, 3];
  const DAY_SEQ = [3, 4, 2, 0, 0, 3];

  const STEPS = {
    1: {
      maxWind: 4,
      question: '先猜猜看：風很小（1 微風）時，渦輪機能點亮房子嗎？',
      choices: [
        { id: 'yes', label: '💡 可以' },
        { id: 'no', label: '🌑 不行' }
      ],
      correct: 'no',
      verdictRight: '猜對了！微風時葉片轉太慢，沒辦法點亮房子。',
      verdictWrong: '其實不行喔！微風時葉片轉太慢，沒辦法點亮房子。',
      body: '風太小不能發電；風越大，葉片轉越快，點亮越多房子。',
      quote: '課本說：「隨著風力增強，渦輪機的葉片轉動得越來越快。」'
    },
    2: {
      maxWind: 5,
      question: '先猜猜看：遇到 5 暴風時，葉片「正對風」會怎樣？',
      choices: [
        { id: 'max', label: '⚡ 發最多電' },
        { id: 'danger', label: '⚠️ 轉太快很危險' }
      ],
      correct: 'danger',
      verdictRight: '猜對了！暴風正對葉片會轉太快，渦輪機會自動煞停保護自己。',
      verdictWrong: '其實會轉太快很危險！渦輪機為了安全會自動煞停，反而沒電。',
      body: '風太強時把葉片轉開，少接一點風，渦輪機才安全。',
      quote: '課本說：「工程師能夠在風力過強時防止葉片旋轉過快。」'
    },
    3: {
      maxWind: 5,
      question: '先猜猜看：風停的時候，有電池的村莊會怎樣？',
      choices: [
        { id: 'dark', label: '🌑 全部變暗' },
        { id: 'lit', label: '🔋 靠電池還亮著' }
      ],
      correct: 'lit',
      verdictRight: '猜對了！平時多發的電存進電池，風停時就能繼續供電。',
      verdictWrong: '其實靠電池還亮著！平時多發的電存起來，風停時就能派上用場。',
      body: '風不是一直吹，電池把多的電存起來，風停時再用。',
      quote: '課本說：「電池有助於提高風力發電的可靠性。」'
    }
  };

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const tabs = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const questionEl = root.querySelector('[data-question]');
  const choicesEl = root.querySelector('[data-choices]');
  const resultBox = root.querySelector('[data-result]');
  const resultVerdict = root.querySelector('[data-result-verdict]');
  const resultBody = root.querySelector('[data-result-body]');
  const resultQuote = root.querySelector('[data-result-quote]');
  const hintEl = root.querySelector('[data-hint]');
  const ctrlCard = root.querySelector('[data-ctrl-card]');
  const windLabel = root.querySelector('[data-wind-label]');
  const windSlider = root.querySelector('[data-wind-slider]');
  const windTicks = root.querySelector('[data-wind-ticks]');
  const pitchGroup = root.querySelector('[data-pitch-group]');
  const pitchBtns = Array.from(root.querySelectorAll('[data-pitch]'));
  const dayBtn = root.querySelector('[data-day-btn]');
  const blowBtn = root.querySelector('[data-blow-btn]');
  const retryBtn = root.querySelector('[data-retry-btn]');
  const logCard = root.querySelector('[data-log-card]');
  const logBody = root.querySelector('[data-log-body]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const s = {
    step: 1,
    phase: 'guess', // 'guess' | 'experiment' | 'result'
    guessChoice: null,
    wind: 2,
    pitch: 'face',
    running: false,
    mode: 'blow', // 'blow' | 'day'
    timer: 0,
    duration: 5,
    rpm: 0,
    targetRpm: 0,
    housesLit: 0,
    danger: false,
    braked: false,
    battery: 40,
    bladeAngle: 0,
    time: 0,
    triedWinds: new Set(),
    triedPitches: new Set(),
    triedDay: false,
    logs: [],
    clouds: [
      { x: 0.18, y: 0.16, r: 28, v: 6 },
      { x: 0.52, y: 0.12, r: 34, v: 4.5 },
      { x: 0.82, y: 0.2, r: 24, v: 5.5 }
    ],
    windLines: [],
    pulses: [],
    popup: null,
    lastAlarmTime: 0
  };

  for (let i = 0; i < 14; i++) {
    s.windLines.push({
      x: Math.random(),
      y: 0.14 + Math.random() * 0.56,
      len: 35 + Math.random() * 45,
      phase: Math.random() * 6.28
    });
  }

  let cssW = 640;
  let cssH = 360;

  function computePhysics(wind, pitch, batteryVal) {
    const baseRpm = FACE_RPM[wind] || 0;
    if (pitch === 'face') {
      if (wind === 5) {
        return { rpm: 4.5, housesLit: 0, danger: true };
      }
      let houses = FACE_HOUSES[wind] || 0;
      if (s.step === 3 && wind === 0 && batteryVal > 0.5) {
        houses = 3;
      }
      return { rpm: baseRpm, housesLit: houses, danger: false };
    } else {
      const rpm = Math.min(3.2, +(baseRpm * 0.3).toFixed(2));
      let houses = FEATHER_HOUSES[wind] || 0;
      if (s.step === 3 && wind === 0 && batteryVal > 0.5) {
        houses = 3;
      }
      return { rpm, housesLit: houses, danger: false };
    }
  }

  function applyStaticOutput() {
    const out = computePhysics(s.wind, s.pitch, s.battery);
    s.danger = out.danger;
    s.housesLit = out.housesLit;
    if (!s.running) {
      if (s.danger) {
        s.targetRpm = 0;
        s.braked = true;
      } else if (s.phase === 'guess') {
        s.targetRpm = 0.25;
        s.housesLit = 0;
        s.danger = false;
        s.braked = false;
      } else {
        s.targetRpm = out.rpm;
        s.braked = false;
      }
    }
  }

  function playTone(freq, dur, type = 'sine', vol = 0.08) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    try {
      const ac = ctx.audio.context;
      if (ac.state === 'suspended') ac.resume();
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ac.currentTime);
      gain.gain.setValueAtTime(vol, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start();
      osc.stop(ac.currentTime + dur);
    } catch (_) {}
  }

  function addLog(wind, pitch, houses, note) {
    s.logs.unshift({
      windText: WIND_NAMES[wind],
      pitchText: pitch === 'face' ? '正對風' : '轉向避風',
      houses: `${houses} 棟`,
      note
    });
    if (s.logs.length > 6) s.logs.pop();
    renderLogs();
  }

  function renderLogs() {
    if (s.logs.length === 0) {
      logCard.classList.add('is-hidden');
      return;
    }
    logCard.classList.remove('is-hidden');
    logBody.innerHTML = s.logs
      .map(
        (r) =>
          `<tr><td>${r.windText}（${r.pitchText}）</td><td>${r.houses}</td><td>${r.note}</td></tr>`
      )
      .join('');
  }

  function canGoNext() {
    if (s.step === 1) return s.triedWinds.size >= 2;
    if (s.step === 2) return s.triedPitches.has('face') && s.triedPitches.has('feather');
    return false;
  }

  function syncUI() {
    const cfg = STEPS[s.step];

    tabs.forEach((btn) => {
      const st = Number(btn.dataset.step);
      btn.classList.toggle('is-active', st === s.step);
    });

    muteBtn.textContent = ctx.audio && ctx.audio.enabled ? '🔊' : '🔇';

    questionEl.textContent = cfg.question;
    choicesEl.innerHTML = '';
    cfg.choices.forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ck-ui-choice' + (s.guessChoice === c.id ? ' is-selected' : '');
      b.textContent = c.label;
      b.disabled = s.running;
      b.addEventListener(
        'click',
        () => {
          s.guessChoice = c.id;
          if (s.phase === 'guess') {
            s.phase = 'experiment';
            applyStaticOutput();
          }
          playTone(520, 0.08, 'triangle', 0.06);
          syncUI();
        },
        { signal: ctx.signal }
      );
      choicesEl.appendChild(b);
    });

    if (s.phase === 'guess') {
      ctrlCard.classList.add('is-hidden');
      resultBox.classList.add('is-hidden');
      hintEl.textContent = '先點選上面的答案，再開始吹風測試！';
    } else {
      ctrlCard.classList.remove('is-hidden');
      windSlider.max = String(cfg.maxWind);
      if (s.wind > cfg.maxWind) s.wind = cfg.maxWind;
      windSlider.value = String(s.wind);
      windSlider.disabled = s.running && s.mode === 'day';
      windLabel.textContent = WIND_NAMES[s.wind];

      windTicks.innerHTML = '';
      for (let i = 0; i <= cfg.maxWind; i++) {
        const sp = document.createElement('span');
        sp.textContent = String(i);
        windTicks.appendChild(sp);
      }

      if (s.step >= 2) {
        pitchGroup.classList.remove('is-hidden');
        pitchBtns.forEach((b) => {
          b.classList.toggle('is-selected', b.dataset.pitch === s.pitch);
          b.disabled = s.running && s.mode === 'day';
        });
      } else {
        pitchGroup.classList.add('is-hidden');
      }

      if (s.step === 3) {
        dayBtn.classList.remove('is-hidden');
        dayBtn.classList.toggle('is-on', s.running && s.mode === 'day');
        dayBtn.disabled = s.running;
      } else {
        dayBtn.classList.add('is-hidden');
      }

      blowBtn.classList.toggle('is-on', s.running && s.mode === 'blow');
      blowBtn.disabled = s.running;
      retryBtn.disabled = s.running;

      if (s.phase === 'result') {
        resultBox.classList.remove('is-hidden');
        const right = s.guessChoice === cfg.correct;
        resultVerdict.textContent = right ? cfg.verdictRight : cfg.verdictWrong;
        resultBody.textContent = cfg.body;
        resultQuote.textContent = cfg.quote;
      } else {
        resultBox.classList.add('is-hidden');
      }

      if (s.step === 1) {
        hintEl.textContent =
          s.triedWinds.size < 2
            ? `選風速後按「吹 5 秒」，試至少 2 種風速（已試 ${s.triedWinds.size}/2 種）。`
            : '已完成兩種風速比較！可以繼續試，或按「下一步 →」。';
      } else if (s.step === 2) {
        const count = (s.triedPitches.has('face') ? 1 : 0) + (s.triedPitches.has('feather') ? 1 : 0);
        hintEl.textContent =
          count < 2
            ? `試試看「正對風」和「轉向避風」兩種角度（已試 ${count}/2 種）。`
            : '兩種角度都試過了！可以按「下一步 →」看電池怎麼幫忙。';
      } else {
        hintEl.textContent = '按「一天的風」看看風停時電池怎麼保護村莊，或手動調風速測試。';
      }
    }

    prevBtn.disabled = s.step === 1 || s.running;
    nextBtn.disabled = s.step === 3 || !canGoNext() || s.running;
  }

  function startRun(mode) {
    if (s.phase === 'guess') {
      s.phase = 'experiment';
    }
    s.running = true;
    s.mode = mode;
    s.timer = 0;
    s.braked = false;

    if (mode === 'day') {
      s.duration = 10;
      s.pitch = 'face';
      s.wind = DAY_SEQ[0];
      s.battery = 35;
      s.popup = { text: '一天的風開始！', color: '#1f555c', alpha: 1 };
    } else {
      s.duration = 5;
      if (s.step === 3 && s.wind === 0 && s.battery <= 5) {
        s.battery = 45;
      }
      const out = computePhysics(s.wind, s.pitch, s.battery);
      if (out.danger) {
        s.danger = true;
        s.housesLit = 0;
        s.popup = { text: '危險！轉太快！', color: '#d32f2f', alpha: 1 };
        playTone(220, 0.25, 'sawtooth', 0.1);
      } else {
        s.danger = false;
        s.housesLit = out.housesLit;
        s.popup = {
          text: out.housesLit > 0 ? `亮了 ${out.housesLit} 棟！` : '轉太慢不發電',
          color: '#1f555c',
          alpha: 1
        };
        playTone(out.housesLit > 0 ? 440 + out.housesLit * 40 : 260, 0.14, 'sine', 0.07);
      }
    }
    syncUI();
  }

  function finishRun() {
    s.running = false;
    if (s.mode === 'day') {
      s.triedDay = true;
      s.phase = 'result';
      addLog(3, 'face', s.housesLit, '電池穩住供電');
      playTone(660, 0.2, 'triangle', 0.08);
    } else {
      s.triedWinds.add(s.wind);
      s.triedPitches.add(s.pitch);
      const out = computePhysics(s.wind, s.pitch, s.battery);
      let note = '安全發電';
      if (out.danger) {
        note = '危險！轉太快';
        s.braked = true;
        s.targetRpm = 0;
      } else if (out.housesLit === 0) {
        note = '太慢不發電';
      } else if (s.pitch === 'feather') {
        note = '安全避風';
      }
      addLog(s.wind, s.pitch, out.housesLit, note);

      if (
        (s.step === 1 && s.triedWinds.size >= 2) ||
        (s.step === 2 && s.triedPitches.has('face') && s.triedPitches.has('feather')) ||
        s.step === 3
      ) {
        s.phase = 'result';
      }
    }
    applyStaticOutput();
    syncUI();
  }

  function goToStep(n) {
    const target = Math.max(1, Math.min(3, Number(n) || 1));
    s.step = target;
    s.phase = 'guess';
    s.guessChoice = null;
    s.running = false;
    s.braked = false;
    s.popup = null;
    if (target === 1) {
      s.pitch = 'face';
      s.wind = 2;
    } else if (target === 2) {
      s.pitch = 'face';
      s.wind = 5;
    } else {
      s.pitch = 'face';
      s.wind = 3;
      s.battery = 40;
    }
    applyStaticOutput();
    syncUI();
  }

  function retryStep() {
    s.phase = 'guess';
    s.guessChoice = null;
    s.running = false;
    s.braked = false;
    s.popup = null;
    if (s.step === 1) {
      s.triedWinds.clear();
      s.pitch = 'face';
      s.wind = 2;
    } else if (s.step === 2) {
      s.triedPitches.clear();
      s.pitch = 'face';
      s.wind = 5;
    } else {
      s.triedDay = false;
      s.pitch = 'face';
      s.wind = 3;
      s.battery = 40;
    }
    applyStaticOutput();
    syncUI();
  }

  function reset() {
    s.logs = [];
    renderLogs();
    goToStep(1);
  }

  // Event listeners
  tabs.forEach((btn) => {
    btn.addEventListener(
      'click',
      () => {
        if (!s.running) goToStep(Number(btn.dataset.step));
      },
      { signal: ctx.signal }
    );
  });

  muteBtn.addEventListener(
    'click',
    () => {
      if (ctx.audio && ctx.audio.setEnabled) {
        ctx.audio.setEnabled(!ctx.audio.enabled);
        syncUI();
      }
    },
    { signal: ctx.signal }
  );

  windSlider.addEventListener(
    'input',
    () => {
      s.wind = Number(windSlider.value);
      s.braked = false;
      applyStaticOutput();
      syncUI();
    },
    { signal: ctx.signal }
  );

  pitchBtns.forEach((btn) => {
    btn.addEventListener(
      'click',
      () => {
        s.pitch = btn.dataset.pitch;
        s.braked = false;
        playTone(480, 0.07, 'sine', 0.05);
        applyStaticOutput();
        syncUI();
      },
      { signal: ctx.signal }
    );
  });

  blowBtn.addEventListener(
    'click',
    () => {
      if (!s.running) startRun('blow');
    },
    { signal: ctx.signal }
  );

  dayBtn.addEventListener(
    'click',
    () => {
      if (!s.running) startRun('day');
    },
    { signal: ctx.signal }
  );

  retryBtn.addEventListener(
    'click',
    () => {
      if (!s.running) retryStep();
    },
    { signal: ctx.signal }
  );

  prevBtn.addEventListener(
    'click',
    () => {
      if (!s.running && s.step > 1) goToStep(s.step - 1);
    },
    { signal: ctx.signal }
  );

  nextBtn.addEventListener(
    'click',
    () => {
      if (!s.running && s.step < 3 && canGoNext()) goToStep(s.step + 1);
    },
    { signal: ctx.signal }
  );

  canvas.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (!s.running && s.phase !== 'guess') {
          s.wind = Math.max(0, s.wind - 1);
          s.braked = false;
          applyStaticOutput();
          syncUI();
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (!s.running && s.phase !== 'guess') {
          s.wind = Math.min(STEPS[s.step].maxWind, s.wind + 1);
          s.braked = false;
          applyStaticOutput();
          syncUI();
        }
      } else if (e.key === ' ') {
        e.preventDefault();
        if (!s.running && s.phase !== 'guess') {
          startRun(s.step === 3 ? 'day' : 'blow');
        }
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        if (!s.running) retryStep();
      }
    },
    { signal: ctx.signal }
  );

  // ResizeObserver for crisp DPR rendering and adaptive layout
  const ro = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const w = Math.max(280, Math.floor(entry.contentRect.width));
      const ratio = w < 480 ? 1.0 : 0.5625; // ~16:9 on desktop, slightly taller on narrow mobile
      const h = Math.max(240, Math.min(520, Math.round(w * ratio)));
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cssW = w;
      cssH = h;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.height = h + 'px';
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }
  });
  ro.observe(canvas.parentElement);

  // Drawing helpers
  function roundRect(ctx2d, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx2d.beginPath();
    ctx2d.moveTo(x + rad, y);
    ctx2d.arcTo(x + w, y, x + w, y + h, rad);
    ctx2d.arcTo(x + w, y + h, x, y + h, rad);
    ctx2d.arcTo(x, y + h, x, y, rad);
    ctx2d.arcTo(x, y, x + w, y, rad);
    ctx2d.closePath();
  }

  function drawHouse(x, y, w, h, lit, roofColor) {
    // Shadow
    g.fillStyle = 'rgba(31, 52, 54, 0.14)';
    g.beginPath();
    g.ellipse(x + w * 0.5, y + h + 2, w * 0.55, 4, 0, 0, Math.PI * 2);
    g.fill();

    // Wall
    const wallGrad = g.createLinearGradient(x, y, x + w, y + h);
    wallGrad.addColorStop(0, '#fffaf0');
    wallGrad.addColorStop(1, '#f0e4d2');
    g.fillStyle = wallGrad;
    g.strokeStyle = '#c8b8a2';
    g.lineWidth = 1.2;
    roundRect(g, x, y, w, h, 3);
    g.fill();
    g.stroke();

    // Roof
    g.fillStyle = roofColor;
    g.beginPath();
    g.moveTo(x - 4, y + 2);
    g.lineTo(x + w * 0.5, y - h * 0.58);
    g.lineTo(x + w + 4, y + 2);
    g.closePath();
    g.fill();

    // Door
    const dw = w * 0.24;
    const dh = h * 0.44;
    g.fillStyle = '#8d6e63';
    roundRect(g, x + w * 0.5 - dw * 0.5, y + h - dh, dw, dh, 2);
    g.fill();

    // Windows (2)
    const ww = w * 0.24;
    const wh = h * 0.26;
    const wy = y + h * 0.22;
    [x + w * 0.14, x + w * 0.62].forEach((wx) => {
      if (lit) {
        g.save();
        g.shadowColor = '#ffca28';
        g.shadowBlur = 10;
        g.fillStyle = '#ffe066';
        roundRect(g, wx, wy, ww, wh, 2);
        g.fill();
        g.restore();
      } else {
        g.fillStyle = '#5c7278';
        roundRect(g, wx, wy, ww, wh, 2);
        g.fill();
      }
      g.strokeStyle = '#795548';
      g.lineWidth = 1;
      g.strokeRect(wx, wy, ww, wh);
    });
  }

  function drawGauge(cx, cy, r, rpmVal, danger) {
    // Dial background
    g.save();
    g.fillStyle = 'rgba(255, 255, 255, 0.94)';
    g.strokeStyle = '#b9d2d6';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    const startA = Math.PI * 0.78;
    const endA = Math.PI * 2.22;
    const span = endA - startA;
    const redRatio = 3.5 / 5.0;

    // Safe green arc
    g.lineWidth = 6;
    g.strokeStyle = '#4caf50';
    g.beginPath();
    g.arc(cx, cy, r - 8, startA, startA + span * redRatio);
    g.stroke();

    // Red danger arc
    g.strokeStyle = '#e53935';
    g.beginPath();
    g.arc(cx, cy, r - 8, startA + span * redRatio, endA);
    g.stroke();

    // Needle
    const norm = Math.max(0, Math.min(1, rpmVal / 5.0));
    const ang = startA + span * norm;
    g.strokeStyle = danger ? '#d32f2f' : '#1f3436';
    g.lineWidth = 2.5;
    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(ang) * (r - 11), cy + Math.sin(ang) * (r - 11));
    g.stroke();

    g.fillStyle = '#1f555c';
    g.beginPath();
    g.arc(cx, cy, 4, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = '#1f3436';
    g.font = 'bold 13px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.fillText('轉速', cx, cy + r - 6);
    g.restore();
  }

  function drawPitchTopView(cx, cy, pitch) {
    g.save();
    const boxW = 96;
    const boxH = 44;
    g.fillStyle = 'rgba(255, 255, 255, 0.92)';
    g.strokeStyle = '#b9d2d6';
    g.lineWidth = 1.5;
    roundRect(g, cx - boxW / 2, cy - boxH / 2, boxW, boxH, 8);
    g.fill();
    g.stroke();

    // Wind mini arrows on left
    g.strokeStyle = '#29b6f6';
    g.lineWidth = 1.8;
    [-6, 6].forEach((dy) => {
      g.beginPath();
      g.moveTo(cx - 38, cy + dy);
      g.lineTo(cx - 22, cy + dy);
      g.lineTo(cx - 26, cy + dy - 3);
      g.stroke();
    });

    // Nacelle body (horizontal capsule)
    g.fillStyle = '#90a4ae';
    roundRect(g, cx - 8, cy - 4, 22, 8, 4);
    g.fill();

    // Blades top-down angle: face = vertical bar (catching wind), feather = horizontal bar (edge-on)
    g.strokeStyle = '#1f555c';
    g.lineWidth = 3.5;
    g.lineCap = 'round';
    g.beginPath();
    if (pitch === 'face') {
      g.moveTo(cx - 8, cy - 14);
      g.lineTo(cx - 8, cy + 14);
    } else {
      g.moveTo(cx - 20, cy);
      g.lineTo(cx + 4, cy);
    }
    g.stroke();

    g.fillStyle = '#1f3436';
    g.font = 'bold 13px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.fillText(pitch === 'face' ? '俯視：正對風' : '俯視：轉90°避風', cx, cy - boxH / 2 - 5);
    g.restore();
  }

  function drawBattery(x, y, w, h, pct, charging, discharging) {
    g.save();
    g.fillStyle = 'rgba(255, 255, 255, 0.94)';
    g.strokeStyle = '#b9d2d6';
    g.lineWidth = 1.5;
    roundRect(g, x - 8, y - 24, w + 22, h + 32, 10);
    g.fill();
    g.stroke();

    // Battery terminal
    g.fillStyle = '#607d8b';
    roundRect(g, x + w, y + h * 0.28, 6, h * 0.44, 2);
    g.fill();

    // Outer shell
    g.strokeStyle = '#37474f';
    g.lineWidth = 2;
    roundRect(g, x, y, w, h, 4);
    g.stroke();

    // Fill bar
    const fillW = Math.max(0, (w - 6) * (pct / 100));
    g.fillStyle = pct > 30 ? '#43a047' : pct > 12 ? '#fb8c00' : '#e53935';
    roundRect(g, x + 3, y + 3, fillW, h - 6, 2);
    g.fill();

    g.fillStyle = '#1f3436';
    g.font = 'bold 13px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'left';
    const tag = charging ? '⚡充電中' : discharging ? '🔋供電中' : '🔋電池';
    g.fillText(`${tag} ${Math.round(pct)}%`, x - 2, y - 7);
    g.restore();
  }

  function draw() {
    const w = cssW;
    const h = cssH;
    const narrow = w < 480;

    // Sky gradient
    const sky = g.createLinearGradient(0, 0, 0, h * 0.78);
    if (s.wind === 5) {
      sky.addColorStop(0, '#9fb8c7');
      sky.addColorStop(1, '#dce9ef');
    } else {
      sky.addColorStop(0, '#bce4f5');
      sky.addColorStop(1, '#eef8fb');
    }
    g.fillStyle = sky;
    g.fillRect(0, 0, w, h);

    // Clouds
    g.fillStyle = 'rgba(255, 255, 255, 0.82)';
    s.clouds.forEach((c) => {
      const cx = c.x * w;
      const cy = c.y * h;
      g.beginPath();
      g.arc(cx, cy, c.r * 0.7, 0, Math.PI * 2);
      g.arc(cx + c.r * 0.55, cy - c.r * 0.15, c.r * 0.55, 0, Math.PI * 2);
      g.arc(cx + c.r * 1.05, cy + c.r * 0.05, c.r * 0.48, 0, Math.PI * 2);
      g.fill();
    });

    // Distant hills
    const groundY = h * 0.76;
    g.fillStyle = '#b8dfc2';
    g.beginPath();
    g.moveTo(0, groundY);
    g.quadraticCurveTo(w * 0.28, groundY - h * 0.16, w * 0.58, groundY);
    g.quadraticCurveTo(w * 0.82, groundY - h * 0.12, w, groundY);
    g.lineTo(w, h);
    g.lineTo(0, h);
    g.closePath();
    g.fill();

    // Foreground ground
    const groundGrad = g.createLinearGradient(0, groundY, 0, h);
    groundGrad.addColorStop(0, '#8bc88a');
    groundGrad.addColorStop(1, '#68ad69');
    g.fillStyle = groundGrad;
    g.fillRect(0, groundY, w, h - groundY);

    // Blue wind lines on left
    const activeLines = s.wind === 0 ? 0 : Math.min(s.windLines.length, 2 + s.wind * 2);
    if (activeLines > 0) {
      g.save();
      g.strokeStyle = s.wind >= 4 ? 'rgba(25, 118, 210, 0.72)' : 'rgba(41, 182, 246, 0.62)';
      g.lineWidth = 2 + s.wind * 0.45;
      g.lineCap = 'round';
      for (let i = 0; i < activeLines; i++) {
        const wl = s.windLines[i];
        const lx = wl.x * (w * 0.46);
        const ly = wl.y * h;
        const len = wl.len * (0.7 + s.wind * 0.14);
        const wave = Math.sin(s.time * 4 + wl.phase) * 3;
        g.beginPath();
        g.moveTo(lx, ly);
        g.quadraticCurveTo(lx + len * 0.5, ly + wave, lx + len, ly);
        g.stroke();
      }
      g.restore();
    }

    // Wind level badge top-left
    g.save();
    g.fillStyle = 'rgba(255, 255, 255, 0.9)';
    roundRect(g, 10, 10, 112, 30, 8);
    g.fill();
    g.fillStyle = '#1f3436';
    g.font = 'bold 14px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'left';
    g.fillText(`風力：${WIND_NAMES[s.wind]}`, 18, 30);
    g.restore();

    // Turbine coordinates
    const turbX = narrow ? w * 0.25 : w * 0.27;
    const baseY = groundY + 8;
    const hubY = narrow ? h * 0.36 : h * 0.34;
    const bladeLen = narrow ? Math.min(w * 0.19, h * 0.24) : Math.min(w * 0.14, h * 0.25);

    // Shake offset when danger
    const shakeX =
      s.danger && s.running && !prefersReduced ? Math.sin(s.time * 55) * 3.5 : 0;

    // Power cable from turbine base to village
    const villageStartX = narrow ? w * 0.52 : w * 0.54;
    g.save();
    g.strokeStyle = '#37474f';
    g.lineWidth = 2.5;
    g.beginPath();
    g.moveTo(turbX, baseY - 12);
    g.quadraticCurveTo((turbX + villageStartX) * 0.5, baseY + 14, villageStartX + 12, groundY + 4);
    g.stroke();

    // Glowing electricity dots along cable when housesLit > 0
    if (s.housesLit > 0) {
      g.fillStyle = '#ffd54f';
      const count = 3 + s.housesLit;
      for (let i = 0; i < count; i++) {
        const t = ((s.time * (0.4 + s.housesLit * 0.1) + i / count) % 1);
        const px = (1 - t) * (1 - t) * turbX + 2 * (1 - t) * t * ((turbX + villageStartX) * 0.5) + t * t * (villageStartX + 12);
        const py = (1 - t) * (1 - t) * (baseY - 12) + 2 * (1 - t) * t * (baseY + 14) + t * t * (groundY + 4);
        g.beginPath();
        g.arc(px, py, 3.5, 0, Math.PI * 2);
        g.fill();
      }
    }
    g.restore();

    // Swaying grass & flag near turbine base
    const bend = s.wind * 4.5 + Math.sin(s.time * (2 + s.wind)) * (s.wind * 0.8);
    g.save();
    g.strokeStyle = '#388e3c';
    g.lineWidth = 2;
    [-36, -24, 30, 42].forEach((dx) => {
      g.beginPath();
      g.moveTo(turbX + dx, baseY);
      g.quadraticCurveTo(turbX + dx + bend * 0.4, baseY - 10, turbX + dx + bend, baseY - 18);
      g.stroke();
    });
    // Small flag pole
    const flagX = turbX - 54;
    g.strokeStyle = '#5d4037';
    g.lineWidth = 2.5;
    g.beginPath();
    g.moveTo(flagX, baseY);
    g.lineTo(flagX, baseY - 34);
    g.stroke();
    g.fillStyle = '#f2a28a';
    g.beginPath();
    g.moveTo(flagX, baseY - 34);
    g.lineTo(flagX + 8 + s.wind * 4, baseY - 30 + (5 - s.wind) * 1.8);
    g.lineTo(flagX, baseY - 22);
    g.closePath();
    g.fill();
    g.restore();

    // Turbine Tower
    g.save();
    g.translate(shakeX, 0);
    const towerGrad = g.createLinearGradient(turbX - 12, 0, turbX + 12, 0);
    towerGrad.addColorStop(0, '#cfd8dc');
    towerGrad.addColorStop(0.45, '#ffffff');
    towerGrad.addColorStop(1, '#90a4ae');
    g.fillStyle = towerGrad;
    g.beginPath();
    g.moveTo(turbX - 11, baseY);
    g.lineTo(turbX - 5, hubY);
    g.lineTo(turbX + 5, hubY);
    g.lineTo(turbX + 11, baseY);
    g.closePath();
    g.fill();
    g.strokeStyle = '#78909c';
    g.lineWidth = 1.2;
    g.stroke();

    // Base pad
    g.fillStyle = '#607d8b';
    roundRect(g, turbX - 18, baseY - 4, 36, 8, 3);
    g.fill();

    // Nacelle
    g.fillStyle = '#eceff1';
    g.strokeStyle = '#607d8b';
    roundRect(g, turbX - 14, hubY - 9, 30, 18, 7);
    g.fill();
    g.stroke();

    // Top-down pitch indicator above nacelle
    if (narrow) drawPitchTopView(w * 0.5, 72, s.pitch);
    else drawPitchTopView(turbX, hubY - bladeLen * 0.45 - 38, s.pitch);

    // 3 Rotor Blades
    g.save();
    g.translate(turbX, hubY);
    g.rotate(s.bladeAngle);
    for (let i = 0; i < 3; i++) {
      g.save();
      g.rotate((i * Math.PI * 2) / 3);
      const bladeW = s.pitch === 'face' ? 8 : 4;
      const bGrad = g.createLinearGradient(-bladeW, 0, bladeW, 0);
      bGrad.addColorStop(0, '#ffffff');
      bGrad.addColorStop(1, '#cfd8dc');
      g.fillStyle = bGrad;
      g.strokeStyle = s.danger ? '#e53935' : '#546e7a';
      g.lineWidth = 1.3;
      g.beginPath();
      g.moveTo(-bladeW * 0.5, 0);
      g.lineTo(-bladeW, -bladeLen * 0.35);
      g.lineTo(0, -bladeLen);
      g.lineTo(bladeW * 0.6, -bladeLen * 0.35);
      g.lineTo(bladeW * 0.5, 0);
      g.closePath();
      g.fill();
      g.stroke();
      g.restore();
    }
    // Hub cap
    g.fillStyle = s.danger ? '#e53935' : '#1f555c';
    g.beginPath();
    g.arc(0, 0, 7, 0, Math.PI * 2);
    g.fill();
    g.restore();
    g.restore();

    // RPM Gauge next to turbine
    const gaugeR = narrow ? 28 : 34;
    const gaugeX = narrow ? turbX + bladeLen * 0.82 + 24 : turbX + bladeLen * 0.85 + 42;
    const gaugeY = narrow ? h * 0.45 : h * 0.48;
    drawGauge(gaugeX, gaugeY, gaugeR, s.rpm, s.danger);

    // Danger banner if wind 5 + face
    if (s.danger) {
      g.save();
      const bw = narrow ? 176 : 210;
      const bh = 46;
      const bx = Math.max(8, turbX - bw * 0.35);
      const by = Math.min(h - bh - 8, baseY - 56);
      g.fillStyle = '#ffebee';
      g.strokeStyle = '#e53935';
      g.lineWidth = 2;
      roundRect(g, bx, by, bw, bh, 10);
      g.fill();
      g.stroke();
      g.fillStyle = '#c62828';
      g.font = 'bold 13px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.fillText('⚠️ 危險！轉太快，已自動煞停', bx + bw / 2, by + 19);
      g.fillText('應該把葉片轉向避風！', bx + bw / 2, by + 38);
      g.restore();
    }

    // Battery indicator in Step 3 (top right)
    if (s.step === 3) {
      const batW = narrow ? 78 : 96;
      const batH = 22;
      const batX = w - batW - 22;
      const batY = 30;
      const rawGen = s.pitch === 'face' ? (FACE_HOUSES[s.wind] || 0) : (FEATHER_HOUSES[s.wind] || 0);
      const charging = s.running && rawGen > 3;
      const discharging = s.running && s.wind === 0 && s.battery > 0.5;
      drawBattery(batX, batY, batW, batH, s.battery, charging, discharging);
    }

    // Village: 6 houses on right side (2 rows x 3 cols)
    const roofs = ['#e57373', '#ffb74d', '#64b5f6', '#ba68c8', '#4db6ac', '#f06292'];
    const cols = 3;
    const rows = 2;
    const areaLeft = narrow ? w * 0.50 : w * 0.54;
    const areaW = w - areaLeft - 12;
    const houseW = Math.min(54, Math.floor((areaW - 20) / cols));
    const houseH = Math.round(houseW * 0.72);
    const gapX = Math.max(6, Math.floor((areaW - houseW * cols) / (cols - 1)));
    const row1Y = groundY - houseH * 1.25;
    const row2Y = groundY + houseH * 0.45;

    for (let i = 0; i < 6; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const hx = areaLeft + col * (houseW + gapX);
      const hy = row === 0 ? row1Y : row2Y;
      drawHouse(hx, hy, houseW, houseH, i < s.housesLit, roofs[i]);
    }

    // Lit houses counter badge near village
    g.save();
    const badgeW = 114;
    const badgeX = areaLeft + areaW * 0.5 - badgeW * 0.5;
    const badgeY = Math.max(66, row1Y - houseH * 0.65 - 34);
    g.fillStyle = 'rgba(255, 255, 255, 0.92)';
    roundRect(g, badgeX, badgeY, badgeW, 28, 8);
    g.fill();
    g.fillStyle = s.housesLit > 0 ? '#1f555c' : '#5e7376';
    g.font = 'bold 14px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.fillText(`亮燈：${s.housesLit} / 6 棟`, badgeX + badgeW / 2, badgeY + 19);
    g.restore();

    // Floating feedback popup
    if (s.popup && s.popup.alpha > 0.02) {
      g.save();
      g.globalAlpha = s.popup.alpha;
      g.fillStyle = s.popup.color;
      g.font = 'bold 18px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.fillText(s.popup.text, w * 0.5, h * 0.16);
      g.restore();
    }
  }

  // Fixed-timestep update via ctx.onTick
  ctx.onTick((dtMs) => {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    s.time += dt;

    // Clouds drift
    s.clouds.forEach((c) => {
      c.x += ((c.v + s.wind * 4) * dt) / Math.max(300, cssW);
      if (c.x > 1.12) c.x = -0.12;
    });

    // Wind streaks move
    if (s.wind > 0) {
      const speed = 0.25 + s.wind * 0.28;
      s.windLines.forEach((wl) => {
        wl.x += speed * dt;
        if (wl.x > 1.05) wl.x = -0.15;
      });
    }

    if (s.running) {
      s.timer += dt;

      if (s.mode === 'day') {
        const idx = Math.min(DAY_SEQ.length - 1, Math.floor((s.timer / s.duration) * DAY_SEQ.length));
        const newWind = DAY_SEQ[idx];
        if (newWind !== s.wind) {
          s.wind = newWind;
          windSlider.value = String(s.wind);
          windLabel.textContent = WIND_NAMES[s.wind];
        }
      }

      const rawGen = s.pitch === 'face' ? (FACE_HOUSES[s.wind] || 0) : (FEATHER_HOUSES[s.wind] || 0);

      if (s.step === 3) {
        if (rawGen > 3) {
          // Excess generation charges battery
          s.battery = Math.min(100, s.battery + (rawGen - 3) * 14 * dt);
          s.housesLit = rawGen;
        } else if (s.wind === 0) {
          if (s.battery > 0.5) {
            s.battery = Math.max(0, s.battery - 13 * dt);
            s.housesLit = 3;
          } else {
            s.battery = 0;
            s.housesLit = 0;
          }
        } else {
          // Wind 1 or 2
          if (rawGen < 3 && s.battery > 0.5) {
            s.battery = Math.max(0, s.battery - (3 - rawGen) * 7 * dt);
            s.housesLit = 3;
          } else {
            s.housesLit = rawGen;
          }
        }
      }

      const out = computePhysics(s.wind, s.pitch, s.battery);
      s.danger = out.danger;
      if (s.step !== 3) {
        s.housesLit = out.housesLit;
      }

      if (s.danger) {
        // Surge briefly then auto-brake
        if (s.timer < 0.9) {
          s.targetRpm = 4.5;
        } else {
          s.braked = true;
          s.targetRpm = 0;
        }
        if (s.time - s.lastAlarmTime > 0.9) {
          s.lastAlarmTime = s.time;
          playTone(240, 0.16, 'sawtooth', 0.08);
        }
      } else {
        s.targetRpm = out.rpm;
      }

      if (s.timer >= s.duration) {
        finishRun();
      }
    } else {
      applyStaticOutput();
    }

    // Smooth RPM & blade rotation
    s.rpm += (s.targetRpm - s.rpm) * Math.min(1, dt * 6);
    if (s.rpm < 0.01) s.rpm = 0;
    s.bladeAngle = (s.bladeAngle + s.rpm * 2.4 * dt) % (Math.PI * 2);

    if (s.popup) {
      s.popup.alpha = Math.max(0, s.popup.alpha - dt * 0.45);
    }

    draw();
  });

  // Poster mode snapshot
  if (ctx.shot === 'poster') {
    s.step = 1;
    s.phase = 'experiment';
    s.guessChoice = 'no';
    s.wind = 4;
    s.pitch = 'face';
    s.rpm = 3.0;
    s.targetRpm = 3.0;
    s.housesLit = 6;
    s.bladeAngle = 0.42;
  } else {
    applyStaticOutput();
  }
  syncUI();

  // Test hook API
  (window.__labs ||= {})['L2_windturbine'] = {
    setStep(n) {
      goToStep(n);
    },
    setParam(key, value) {
      if (key === 'wind') {
        s.wind = Math.max(0, Math.min(5, Number(value)));
        if (s.phase === 'guess') s.phase = 'experiment';
        s.braked = false;
        applyStaticOutput();
        syncUI();
      } else if (key === 'pitch') {
        s.pitch = value === 'feather' ? 'feather' : 'face';
        if (s.phase === 'guess') s.phase = 'experiment';
        s.braked = false;
        applyStaticOutput();
        syncUI();
      } else if (key === 'battery') {
        s.battery = Math.max(0, Math.min(100, Number(value)));
        applyStaticOutput();
        syncUI();
      } else if (key === 'phase') {
        s.phase = value;
        applyStaticOutput();
        syncUI();
      }
      draw();
    },
    run() {
      startRun(s.step === 3 ? 'day' : 'blow');
    },
    state() {
      const out = computePhysics(s.wind, s.pitch, s.battery);
      return {
        step: s.step,
        phase: s.phase,
        wind: s.wind,
        pitch: s.pitch,
        running: s.running,
        rpm: Number((s.running ? s.rpm : out.rpm).toFixed(2)),
        housesLit: out.housesLit,
        danger: out.danger,
        battery: Math.round(s.battery)
      };
    }
  };

  function destroy() {
    ro.disconnect();
  }

  return { reset, destroy };
}
