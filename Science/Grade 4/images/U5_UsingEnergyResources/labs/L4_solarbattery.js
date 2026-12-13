export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;max-width:800px;width:100%;box-sizing:border-box;overflow-x:hidden;display:flex;flex-direction:column;gap:10px}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:6px}.ck-ui-tabs{display:flex;flex-wrap:nowrap;gap:6px;flex:1;min-width:0}.ck-ui-tab{flex:1;min-width:0;min-height:44px;padding:6px 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ck-ui-icon{min-width:44px;min-height:44px;padding:6px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center}.lab-stage{width:100%;border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;background:#dff2f8;line-height:0}.lab-canvas{display:block;width:100%;touch-action:none}.lab-body{display:grid;grid-template-columns:1fr;gap:10px}@media (min-width:560px){.lab-body.has-controls{grid-template-columns:1.25fr 1fr;align-items:stretch}}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px 14px;display:flex;flex-direction:column;justify-content:space-between;gap:10px}.lab-msg-main{font-size:16px;line-height:1.5;margin:0;font-weight:600}.lab-msg-sub{font-size:15px;line-height:1.5;margin:0;color:var(--text)}.lab-quote{font-size:14px;line-height:1.5;margin:0;padding:8px 10px;background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:8px;color:var(--primary)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{flex:1;min-width:110px;min-height:44px;padding:8px 12px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;gap:6px}.lab-ctrl-group{display:flex;flex-direction:column;gap:6px}.lab-ctrl-label{font-size:13px;font-weight:600;color:var(--muted)}.lab-ctrl-row{display:flex;flex-wrap:nowrap;gap:6px}.ck-ui-op{flex:1;min-height:44px;padding:8px 10px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;gap:4px}.ck-ui-sec{width:100%;min-height:44px;padding:8px 12px;white-space:nowrap}.lab-log-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:10px 12px}.lab-log-title{font-size:14px;font-weight:700;color:var(--primary);margin:0 0 6px 0}.lab-table{width:100%;border-collapse:collapse;font-size:14px;text-align:center}.lab-table th,.lab-table td{padding:6px 4px;border-bottom:1px solid var(--border)}.lab-table th{color:var(--muted);font-weight:600;background:var(--bg)}.lab-table tr:last-child td{border-bottom:none}.ck-ui-nav{display:flex;justify-content:flex-end;align-items:center;gap:8px;width:100%}.ck-ui-prev,.ck-ui-next{min-height:44px;padding:8px 16px;white-space:nowrap}.is-hidden{display:none !important}@media (max-width:520px){.lab{padding:8px;gap:8px}.ck-ui-tab{font-size:12px;padding:4px 4px}.ck-ui-choice,.ck-ui-op,.ck-ui-sec,.ck-ui-prev,.ck-ui-next{font-size:14px;padding:6px 8px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 陽光和電</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 加上電池</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 陰天對策</button></div><button type=\"button\" class=\"ck-ui-icon\" data-action=\"mute\" aria-label=\"開啟音效\" title=\"切換音效\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"太陽能板與電池的一天模擬場景，按空白鍵開始過一天，按 R 鍵重來\"></canvas></div><div class=\"lab-body\" data-body><div class=\"lab-card\" data-msg-card><p class=\"lab-msg-main\" data-msg-main></p><p class=\"lab-msg-sub is-hidden\" data-msg-sub></p><div class=\"lab-choices\" data-choices></div><p class=\"lab-quote is-hidden\" data-quote></p></div><div class=\"lab-card is-hidden\" data-ctrl-card><div class=\"lab-ctrl-group\" data-grp-weather><span class=\"lab-ctrl-label\">天氣</span><div class=\"lab-ctrl-row\"><button type=\"button\" class=\"ck-ui-choice\" data-weather=\"sunny\">☀️ 晴天</button><button type=\"button\" class=\"ck-ui-choice\" data-weather=\"cloudy\">☁️ 陰天</button></div></div><div class=\"lab-ctrl-group is-hidden\" data-grp-panels><span class=\"lab-ctrl-label\">太陽能板數量</span><div class=\"lab-ctrl-row\"><button type=\"button\" class=\"ck-ui-op\" data-panels=\"2\">2 片</button><button type=\"button\" class=\"ck-ui-op\" data-panels=\"4\">4 片</button><button type=\"button\" class=\"ck-ui-op\" data-panels=\"6\">6 片</button></div></div><div class=\"lab-ctrl-group is-hidden\" data-grp-battery><span class=\"lab-ctrl-label\">儲能電池</span><div class=\"lab-ctrl-row\"><button type=\"button\" class=\"ck-ui-op\" data-battery=\"true\">🔋 有電池</button><button type=\"button\" class=\"ck-ui-op\" data-battery=\"false\">❌ 沒電池</button></div></div><div class=\"lab-ctrl-group\"><div class=\"lab-ctrl-row\"><button type=\"button\" class=\"ck-ui-op\" data-action=\"run\">▶️ 過一天</button></div><button type=\"button\" class=\"ck-ui-sec\" data-action=\"retry\">↻ 再試一次</button></div></div></div><div class=\"lab-log-card is-hidden\" data-log-card><div class=\"lab-log-title\">📋 實驗記錄（最多 6 筆）</div><table class=\"lab-table\"><thead><tr><th>條件（天氣／板子／電池）</th><th>整天有電</th></tr></thead><tbody data-log-body></tbody></table></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-action=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-action=\"next\">下一步 →</button></div></div>";
export function mount(root, ctx) {
  const signal = ctx?.signal;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const elLab = root.querySelector('.lab');
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const tabs = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const btnMute = root.querySelector('[data-action="mute"]');
  const elBody = root.querySelector('[data-body]');
  const elMsgMain = root.querySelector('[data-msg-main]');
  const elMsgSub = root.querySelector('[data-msg-sub]');
  const elChoices = root.querySelector('[data-choices]');
  const elQuote = root.querySelector('[data-quote]');
  const elCtrlCard = root.querySelector('[data-ctrl-card]');
  const grpWeather = root.querySelector('[data-grp-weather]');
  const grpPanels = root.querySelector('[data-grp-panels]');
  const grpBattery = root.querySelector('[data-grp-battery]');
  const weatherBtns = Array.from(root.querySelectorAll('[data-weather]'));
  const panelBtns = Array.from(root.querySelectorAll('[data-panels]'));
  const batteryBtns = Array.from(root.querySelectorAll('[data-battery]'));
  const btnRun = root.querySelector('[data-action="run"]');
  const btnRetry = root.querySelector('[data-action="retry"]');
  const elLogCard = root.querySelector('[data-log-card]');
  const elLogBody = root.querySelector('[data-log-body]');
  const btnPrev = root.querySelector('[data-action="prev"]');
  const btnNext = root.querySelector('[data-action="next"]');

  const STEPS = {
    1: {
      question: '先猜一猜：太陽下山後，家裡的燈會？',
      choices: [
        { id: 'bright', label: '💡 還亮著' },
        { id: 'dark', label: '🌑 變暗' }
      ],
      correct: 'dark',
      resultCorrect: '你猜對了！太陽下山後，家裡的燈會變暗。',
      resultWrong: '其實太陽下山後，家裡的燈會變暗喔！',
      summary: '太陽能板只有在有陽光時發電，陰天變少、晚上沒有。',
      quote: '課本說：「當天空陰雲密布或太陽落山時，又會發生什麼情況呢？」'
    },
    2: {
      question: '先猜一猜：加了電池，晚上會？',
      choices: [
        { id: 'power', label: '⚡ 有電' },
        { id: 'nopower', label: '🌑 還是沒電' }
      ],
      correct: 'power',
      resultCorrect: '你猜對了！加了電池，晚上就會有電。',
      resultWrong: '其實加了電池，晚上就會有電喔！',
      summary: '白天多的電存進電池，晚上就有電用。',
      quote: '課本說：「電池為陰天和沒有陽光的夜晚儲存電力。」'
    },
    3: {
      question: '先猜一猜：陰天時，板子從 4 片加到 6 片，晚上會？',
      choices: [
        { id: 'longer', label: '🔋 撐比較久' },
        { id: 'same', label: '➖ 一樣' }
      ],
      correct: 'longer',
      resultCorrect: '你猜對了！加到 6 片後，晚上能撐比較久。',
      resultWrong: '其實加到 6 片後，晚上能撐比較久喔！',
      summary: '陰天電比較少，多裝板子或更大的電池才夠，但都要花錢。',
      quote: '課本說：「電池也是很昂貴的。」'
    }
  };

  let st = {
    step: 1,
    phase: 'guess',
    weather: 'sunny',
    panels: 4,
    battery: false,
    hour: 0,
    running: false,
    charge: 10,
    powered: true,
    poweredHours: 0,
    rawPowered: 0,
    guess: null,
    doneFlags: { s1_sunny: false, s1_cloudy: false, s2_on: false, s2_off: false, s3_p6: false },
    logs: [],
    idleTime: 0,
    dotPhase: 0,
    flashTimer: 0,
    flashText: '',
    prevPowered: true
  };

  let cssW = 640;
  let cssH = 360;

  function playTone(freq, dur, type = 'sine', gainVal = 0.08, delay = 0) {
    const ac = ctx?.audio?.context;
    if (!ac || !ctx?.audio?.enabled) return;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function updateMuteIcon() {
    const on = ctx?.audio?.enabled !== false;
    btnMute.textContent = on ? '🔊' : '🔇';
    btnMute.setAttribute('aria-label', on ? '關閉音效' : '開啟音效');
  }

  function sunIntensity(h, w) {
    if (h < 0 || h > 12) return 0;
    const maxI = w === 'sunny' ? 1.0 : 0.35;
    return Math.sin((Math.PI * h) / 12) * maxI;
  }

  function evalInstantState() {
    const gen = sunIntensity(st.hour, st.weather) * st.panels;
    if (st.battery) {
      st.powered = gen >= 1.0 || st.charge > 0.05;
    } else {
      st.powered = gen >= 1.0;
    }
    st.prevPowered = st.powered;
  }

  function setupStepDefaults(stepNum, keepGuess = false) {
    st.step = stepNum;
    if (!keepGuess) {
      st.phase = 'guess';
      st.guess = null;
    }
    st.running = false;
    st.hour = 0;
    st.rawPowered = 0;
    st.poweredHours = 0;
    st.flashTimer = 0;
    if (stepNum === 1) {
      st.weather = 'sunny';
      st.panels = 4;
      st.battery = false;
      st.charge = 10;
    } else if (stepNum === 2) {
      st.weather = 'sunny';
      st.panels = 4;
      st.battery = true;
      st.charge = 10;
    } else {
      st.weather = 'cloudy';
      st.panels = 4;
      st.battery = true;
      st.charge = 10;
    }
    evalInstantState();
    syncUI();
  }

  function selectGuess(choiceId) {
    if (st.running) return;
    st.guess = choiceId;
    if (st.phase === 'guess') {
      st.phase = 'ready';
      playTone(520, 0.12, 'triangle', 0.07);
    }
    syncUI();
  }

  function startRun() {
    if (st.phase === 'guess' || st.running) return;
    st.hour = 0;
    st.rawPowered = 0;
    st.poweredHours = 0;
    st.charge = 10;
    st.running = true;
    st.phase = 'running';
    st.flashTimer = 0;
    evalInstantState();
    playTone(440, 0.14, 'sine', 0.07, 0);
    playTone(587, 0.18, 'sine', 0.07, 0.09);
    syncUI();
  }

  function retryStep() {
    st.running = false;
    st.hour = 0;
    st.rawPowered = 0;
    st.poweredHours = 0;
    st.charge = 10;
    st.flashTimer = 0;
    if (st.phase !== 'guess') {
      st.phase = 'ready';
    }
    evalInstantState();
    playTone(392, 0.12, 'triangle', 0.06);
    syncUI();
  }

  function finishDay() {
    st.hour = 24;
    st.running = false;
    const rounded = st.rawPowered >= 23.95 ? 24 : Math.round(st.rawPowered);
    st.poweredHours = rounded;

    const wLabel = st.weather === 'sunny' ? '☀️ 晴天' : '☁️ 陰天';
    const bLabel = st.battery ? '有電池' : '沒電池';
    st.logs.unshift({
      cond: `${wLabel}・${st.panels} 片・${bLabel}`,
      hours: `${rounded} 小時`
    });
    if (st.logs.length > 6) st.logs.pop();

    if (st.step === 1) {
      if (st.weather === 'sunny') st.doneFlags.s1_sunny = true;
      if (st.weather === 'cloudy') st.doneFlags.s1_cloudy = true;
      if (st.doneFlags.s1_sunny && st.doneFlags.s1_cloudy) {
        st.phase = 'result';
        playTone(523, 0.14, 'sine', 0.08, 0);
        playTone(659, 0.14, 'sine', 0.08, 0.1);
        playTone(784, 0.24, 'sine', 0.08, 0.2);
      } else {
        st.phase = 'done_once';
        playTone(523, 0.16, 'sine', 0.07);
      }
    } else if (st.step === 2) {
      if (st.battery) st.doneFlags.s2_on = true;
      else st.doneFlags.s2_off = true;
      if (st.doneFlags.s2_on && st.doneFlags.s2_off) {
        st.phase = 'result';
        playTone(523, 0.14, 'sine', 0.08, 0);
        playTone(659, 0.14, 'sine', 0.08, 0.1);
        playTone(784, 0.24, 'sine', 0.08, 0.2);
      } else {
        st.phase = 'done_once';
        playTone(523, 0.16, 'sine', 0.07);
      }
    } else if (st.step === 3) {
      if (st.panels === 6) st.doneFlags.s3_p6 = true;
      if (st.doneFlags.s3_p6) {
        st.phase = 'result';
        playTone(523, 0.14, 'sine', 0.08, 0);
        playTone(659, 0.14, 'sine', 0.08, 0.1);
        playTone(784, 0.24, 'sine', 0.08, 0.2);
      } else {
        st.phase = 'done_once';
        playTone(523, 0.16, 'sine', 0.07);
      }
    }
    syncUI();
  }

  function stepSimulation(dtHours) {
    const subSteps = 4;
    const hStep = dtHours / subSteps;
    for (let i = 0; i < subSteps; i++) {
      if (st.hour >= 24) break;
      const midH = st.hour + hStep * 0.5;
      const gen = sunIntensity(midH, st.weather) * st.panels;
      const net = gen - 1.0;
      let hasPower = false;
      if (st.battery) {
        if (net >= 0) {
          st.charge = Math.min(30, st.charge + net * hStep);
          hasPower = true;
        } else {
          const need = -net * hStep;
          if (st.charge >= need) {
            st.charge -= need;
            hasPower = true;
          } else if (st.charge > 0) {
            hasPower = true;
            st.charge = 0;
          } else {
            hasPower = false;
          }
        }
      } else {
        hasPower = gen >= 1.0;
      }
      st.powered = hasPower;
      if (hasPower) {
        st.rawPowered += hStep;
      }
      if (st.prevPowered && !hasPower) {
        st.flashTimer = 1.4;
        st.flashText = '沒電了！';
        playTone(260, 0.22, 'sawtooth', 0.05);
      }
      st.prevPowered = hasPower;
      st.hour += hStep;
    }
    st.poweredHours = st.rawPowered >= 23.95 ? 24 : Math.round(st.rawPowered);
    if (st.hour >= 24) {
      finishDay();
    }
  }

  function syncUI() {
    tabs.forEach(t => {
      const s = Number(t.dataset.step);
      t.classList.toggle('is-active', s === st.step);
    });

    const cfg = STEPS[st.step];
    const isGuess = st.phase === 'guess';
    elCtrlCard.classList.toggle('is-hidden', isGuess);
    elBody.classList.toggle('has-controls', !isGuess);

    elChoices.innerHTML = '';
    if (isGuess || st.phase === 'ready') {
      elChoices.classList.remove('is-hidden');
      cfg.choices.forEach(c => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (st.guess === c.id ? ' is-selected' : '');
        b.textContent = c.label;
        b.disabled = st.running;
        b.addEventListener('click', () => selectGuess(c.id), { signal });
        elChoices.appendChild(b);
      });
    } else {
      elChoices.classList.add('is-hidden');
    }

    if (st.phase === 'guess') {
      elMsgMain.textContent = cfg.question;
      elMsgSub.classList.add('is-hidden');
      elQuote.classList.add('is-hidden');
    } else if (st.phase === 'ready') {
      elMsgMain.textContent = cfg.question;
      elMsgSub.textContent = '選好了！按右邊的「過一天」開始觀察。';
      elMsgSub.classList.remove('is-hidden');
      elQuote.classList.add('is-hidden');
    } else if (st.phase === 'running') {
      elMsgMain.textContent = '正在模擬一天 24 小時的陽光與用電…';
      elMsgSub.textContent = `目前整天有電：${st.poweredHours} 小時`;
      elMsgSub.classList.remove('is-hidden');
      elQuote.classList.add('is-hidden');
    } else if (st.phase === 'done_once') {
      elMsgMain.textContent = `跑完一天了！整天有電 ${st.poweredHours} 小時。`;
      if (st.step === 1) {
        elMsgSub.textContent = st.doneFlags.s1_sunny
          ? '晴天太陽下山後燈變暗了！現在點「陰天」，再按「過一天」看看。'
          : '陰天電變少了！現在點「晴天」，再按「過一天」比較看看。';
      } else if (st.step === 2) {
        elMsgSub.textContent = st.doneFlags.s2_on
          ? '白天存的電讓晚上也有電！現在點「沒電池」，再按「過一天」比較看看。'
          : '沒有電池晚上就沒電！現在點「有電池」，再按「過一天」看看。';
      } else {
        elMsgSub.textContent = '陰天 4 片板子半夜就沒電了！現在把板子切成「6 片」，再按「過一天」。';
      }
      elMsgSub.classList.remove('is-hidden');
      elQuote.classList.add('is-hidden');
    } else if (st.phase === 'result') {
      const ok = st.guess === cfg.correct;
      elMsgMain.textContent = ok ? cfg.resultCorrect : cfg.resultWrong;
      elMsgSub.textContent = cfg.summary;
      elMsgSub.classList.remove('is-hidden');
      elQuote.textContent = cfg.quote;
      elQuote.classList.remove('is-hidden');
    }

    grpWeather.classList.toggle('is-hidden', st.step === 2);
    grpPanels.classList.toggle('is-hidden', st.step !== 3);
    grpBattery.classList.toggle('is-hidden', st.step === 1);

    weatherBtns.forEach(b => {
      b.classList.toggle('is-selected', b.dataset.weather === st.weather);
      b.disabled = st.running;
    });
    panelBtns.forEach(b => {
      b.classList.toggle('is-on', Number(b.dataset.panels) === st.panels);
      b.disabled = st.running;
    });
    batteryBtns.forEach(b => {
      b.classList.toggle('is-on', (b.dataset.battery === 'true') === st.battery);
      b.disabled = st.running;
    });

    btnRun.disabled = st.running || isGuess;
    btnRetry.disabled = isGuess;

    if (st.logs.length > 0) {
      elLogCard.classList.remove('is-hidden');
      elLogBody.innerHTML = st.logs.map(row =>
        `<tr><td>${row.cond}</td><td><strong>${row.hours}</strong></td></tr>`
      ).join('');
    } else {
      elLogCard.classList.add('is-hidden');
    }

    btnPrev.disabled = st.step <= 1 || st.running;
    const stepComplete =
      (st.step === 1 && st.doneFlags.s1_sunny && st.doneFlags.s1_cloudy) ||
      (st.step === 2 && st.doneFlags.s2_on && st.doneFlags.s2_off) ||
      (st.step === 3 && st.doneFlags.s3_p6);
    btnNext.disabled = st.step >= 3 || !stepComplete || st.running;
  }

  function lerpColor(c1, c2, t) {
    const k = Math.max(0, Math.min(1, t));
    const r = Math.round(c1[0] + (c2[0] - c1[0]) * k);
    const gr = Math.round(c1[1] + (c2[1] - c1[1]) * k);
    const b = Math.round(c1[2] + (c2[2] - c1[2]) * k);
    return `rgb(${r},${gr},${b})`;
  }

  function getSkyPalette(h, weather) {
    const dawnTop = [110, 155, 205], dawnBot = [252, 208, 165];
    const dayTop = [74, 168, 226], dayBot = [208, 241, 252];
    const duskTop = [72, 92, 152], duskBot = [245, 156, 118];
    const nightTop = [16, 26, 52], nightBot = [36, 54, 92];
    let top, bot;
    if (h < 2) {
      const t = h / 2;
      top = lerpColor(dawnTop, dayTop, t);
      bot = lerpColor(dawnBot, dayBot, t);
    } else if (h < 10) {
      top = lerpColor(dayTop, dayTop, 0);
      bot = lerpColor(dayBot, dayBot, 0);
    } else if (h < 12) {
      const t = (h - 10) / 2;
      top = lerpColor(dayTop, duskTop, t);
      bot = lerpColor(dayBot, duskBot, t);
    } else if (h < 13.5) {
      const t = (h - 12) / 1.5;
      top = lerpColor(duskTop, nightTop, t);
      bot = lerpColor(duskBot, nightBot, t);
    } else if (h < 22.5) {
      top = lerpColor(nightTop, nightTop, 0);
      bot = lerpColor(nightBot, nightBot, 0);
    } else {
      const t = (h - 22.5) / 1.5;
      top = lerpColor(nightTop, dawnTop, t);
      bot = lerpColor(nightBot, dawnBot, t);
    }
    if (weather === 'cloudy' && h <= 12.5) {
      return { top: '#8da1b2', bot: '#cfd9e2' };
    }
    return { top, bot };
  }

  function drawRoundRect(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rr, y);
    g.arcTo(x + w, y, x + w, y + h, rr);
    g.arcTo(x + w, y + h, x, y + h, rr);
    g.arcTo(x, y + h, x, y, rr);
    g.arcTo(x, y, x + w, y, rr);
    g.closePath();
  }

  function drawEnergyDots(pts, active, reverse, color) {
    g.save();
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.strokeStyle = '#334155';
    g.lineWidth = 6;
    g.beginPath();
    pts.forEach((p, idx) => (idx === 0 ? g.moveTo(p[0], p[1]) : g.lineTo(p[0], p[1])));
    g.stroke();

    g.strokeStyle = active ? '#15803d' : '#64748b';
    g.lineWidth = 3;
    g.stroke();

    if (active) {
      let totalLen = 0;
      const segs = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const dx = pts[i + 1][0] - pts[i][0];
        const dy = pts[i + 1][1] - pts[i][1];
        const len = Math.hypot(dx, dy);
        segs.push({ a: pts[i], b: pts[i + 1], len });
        totalLen += len;
      }
      const spacing = 22;
      const offset = (st.dotPhase * 42) % spacing;
      for (let d = offset; d < totalLen; d += spacing) {
        const target = reverse ? totalLen - d : d;
        let acc = 0;
        for (const s of segs) {
          if (acc + s.len >= target) {
            const t = (target - acc) / s.len;
            const px = s.a[0] + (s.b[0] - s.a[0]) * t;
            const py = s.a[1] + (s.b[1] - s.a[1]) * t;
            g.fillStyle = color;
            g.beginPath();
            g.arc(px, py, 4.5, 0, Math.PI * 2);
            g.fill();
            g.fillStyle = '#ffffff';
            g.beginPath();
            g.arc(px - 1, py - 1, 1.6, 0, Math.PI * 2);
            g.fill();
            break;
          }
          acc += s.len;
        }
      }
    }
    g.restore();
  }

  function drawCloud(cx, cy, scale, alpha) {
    g.save();
    g.globalAlpha = alpha;
    g.fillStyle = '#f8fafc';
    g.beginPath();
    g.arc(cx, cy, 20 * scale, 0, Math.PI * 2);
    g.arc(cx + 18 * scale, cy - 5 * scale, 24 * scale, 0, Math.PI * 2);
    g.arc(cx + 38 * scale, cy, 18 * scale, 0, Math.PI * 2);
    g.arc(cx + 18 * scale, cy + 7 * scale, 20 * scale, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function render() {
    const W = cssW;
    const H = cssH;
    const narrow = W < 460;
    const fs = narrow ? 13 : 14;
    g.clearRect(0, 0, W, H);

    // 1. Sky
    const sky = getSkyPalette(st.hour, st.weather);
    const skyGrad = g.createLinearGradient(0, 0, 0, H * 0.82);
    skyGrad.addColorStop(0, sky.top);
    skyGrad.addColorStop(1, sky.bot);
    g.fillStyle = skyGrad;
    g.fillRect(0, 0, W, H);

    // Stars at night
    if (st.hour > 12.2 && st.hour < 23.5) {
      const starAlpha = Math.min(0.85, Math.sin(((st.hour - 12.2) / 11.3) * Math.PI));
      g.fillStyle = `rgba(255,255,240,${starAlpha})`;
      const stars = [[0.12, 0.24], [0.26, 0.19], [0.42, 0.25], [0.63, 0.2], [0.78, 0.26], [0.89, 0.21]];
      stars.forEach(([sx, sy], idx) => {
        const twinkle = reducedMotion ? 1 : 0.7 + 0.3 * Math.sin(st.idleTime * 3 + idx);
        g.beginPath();
        g.arc(W * sx, H * sy, 2 * twinkle, 0, Math.PI * 2);
        g.fill();
      });
    }

    // Sun & Moon arc
    const sunInt = sunIntensity(st.hour, st.weather);
    if (st.hour <= 12) {
      const t = st.hour / 12;
      const sx = W * (0.12 + 0.76 * t);
      const sy = H * (0.44 - 0.25 * Math.sin(Math.PI * t));
      const sunR = narrow ? 20 : 25;
      const glowR = sunR * (1.5 + sunInt * 1.1);
      const sunGrad = g.createRadialGradient(sx, sy, sunR * 0.3, sx, sy, glowR);
      sunGrad.addColorStop(0, '#fffbeb');
      sunGrad.addColorStop(0.5, st.weather === 'sunny' ? 'rgba(253,224,71,0.85)' : 'rgba(253,224,71,0.35)');
      sunGrad.addColorStop(1, 'rgba(253,224,71,0)');
      g.fillStyle = sunGrad;
      g.beginPath();
      g.arc(sx, sy, glowR, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = st.weather === 'sunny' ? '#facc15' : '#fde68a';
      g.beginPath();
      g.arc(sx, sy, sunR, 0, Math.PI * 2);
      g.fill();

      if (st.weather === 'cloudy') {
        const drift = reducedMotion ? 0 : Math.sin(st.idleTime * 0.9) * 6;
        drawCloud(sx - 24 + drift, sy + 6, narrow ? 0.85 : 1.05, 0.94);
        drawCloud(sx + 6 - drift, sy - 4, narrow ? 0.75 : 0.95, 0.88);
      }
    } else {
      const t = (st.hour - 12) / 12;
      const mx = W * (0.14 + 0.72 * t);
      const my = H * (0.42 - 0.22 * Math.sin(Math.PI * t));
      const mr = narrow ? 15 : 18;
      g.fillStyle = '#fef08a';
      g.beginPath();
      g.arc(mx, my, mr, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = sky.top;
      g.beginPath();
      g.arc(mx + mr * 0.38, my - mr * 0.2, mr * 0.85, 0, Math.PI * 2);
      g.fill();
    }

    // Background clouds
    const cDrift = reducedMotion ? 0 : Math.sin(st.idleTime * 0.5) * 8;
    drawCloud(W * 0.16 + cDrift, H * 0.23, narrow ? 0.65 : 0.8, st.weather === 'cloudy' ? 0.85 : 0.45);
    drawCloud(W * 0.72 - cDrift, H * 0.21, narrow ? 0.7 : 0.85, st.weather === 'cloudy' ? 0.85 : 0.45);

    // 2. Hills & Ground
    const groundY = H * 0.83;
    g.fillStyle = st.hour > 12.5 ? '#1e3a2f' : '#86c57a';
    g.beginPath();
    g.moveTo(0, groundY);
    g.quadraticCurveTo(W * 0.28, H * 0.68, W * 0.58, groundY);
    g.quadraticCurveTo(W * 0.82, H * 0.71, W, groundY);
    g.lineTo(W, H);
    g.lineTo(0, H);
    g.fill();

    const gGrad = g.createLinearGradient(0, groundY, 0, H);
    gGrad.addColorStop(0, st.hour > 12.5 ? '#1b352a' : '#65a858');
    gGrad.addColorStop(1, st.hour > 12.5 ? '#13261e' : '#4a8540');
    g.fillStyle = gGrad;
    g.fillRect(0, groundY, W, H - groundY);

    // Little decorative tree on left
    const treeX = W * 0.08;
    const sway = reducedMotion ? 0 : Math.sin(st.idleTime * 1.6) * 2;
    g.fillStyle = '#78350f';
    g.fillRect(treeX - 4, groundY - 26, 8, 26);
    g.fillStyle = st.hour > 12.5 ? '#166534' : '#22c55e';
    g.beginPath();
    g.arc(treeX + sway, groundY - 34, 17, 0, Math.PI * 2);
    g.fill();

    // 3. House Geometry
    const houseX = narrow ? W * 0.16 : W * 0.20;
    const houseW = narrow ? W * 0.44 : W * 0.38;
    const houseH = H * 0.36;
    const houseY = groundY - houseH;
    const roofPeakY = houseY - H * 0.16;

    // House shadow
    g.fillStyle = 'rgba(0,0,0,0.12)';
    g.beginPath();
    g.ellipse(houseX + houseW * 0.5, groundY + 3, houseW * 0.55, 6, 0, 0, Math.PI * 2);
    g.fill();

    // House walls
    const wallGrad = g.createLinearGradient(houseX, houseY, houseX, groundY);
    wallGrad.addColorStop(0, st.powered ? '#fff7ed' : '#cbd5e1');
    wallGrad.addColorStop(1, st.powered ? '#fed7aa' : '#94a3b8');
    g.fillStyle = wallGrad;
    drawRoundRect(houseX, houseY, houseW, houseH, 6);
    g.fill();
    g.strokeStyle = '#7c2d12';
    g.lineWidth = 2;
    g.stroke();

    // Roof
    g.fillStyle = '#c2410c';
    g.beginPath();
    g.moveTo(houseX - 10, houseY + 2);
    g.lineTo(houseX + houseW * 0.5, roofPeakY);
    g.lineTo(houseX + houseW + 10, houseY + 2);
    g.closePath();
    g.fill();
    g.strokeStyle = '#7c2d12';
    g.lineWidth = 2;
    g.stroke();

    // Solar Panels on right slope of roof
    const pCount = st.panels;
    const slopeStartX = houseX + houseW * 0.52;
    const slopeStartY = roofPeakY + 4;
    const slopeEndX = houseX + houseW + 4;
    const slopeEndY = houseY - 2;
    const slopeAngle = Math.atan2(slopeEndY - slopeStartY, slopeEndX - slopeStartX);
    const slopeLen = Math.hypot(slopeEndX - slopeStartX, slopeEndY - slopeStartY);

    g.save();
    g.translate(slopeStartX, slopeStartY);
    g.rotate(slopeAngle);
    const slotW = (slopeLen - 6) / 6;
    for (let i = 0; i < pCount; i++) {
      const px = 2 + i * slotW;
      const pw = slotW - 2;
      const ph = narrow ? 13 : 16;
      g.fillStyle = sunInt > 0.05 ? '#1d4ed8' : '#1e293b';
      g.fillRect(px, -ph - 2, pw, ph);
      if (sunInt > 0.05) {
        g.fillStyle = `rgba(147,197,253,${0.25 + sunInt * 0.55})`;
        g.fillRect(px + 1, -ph - 1, pw - 2, ph * 0.45);
      }
      g.strokeStyle = '#e2e8f0';
      g.lineWidth = 1.2;
      g.strokeRect(px, -ph - 2, pw, ph);
    }
    g.restore();

    // Panel label
    g.font = `700 ${fs}px system-ui, sans-serif`;
    g.textAlign = 'center';
    g.fillStyle = st.hour > 12.5 ? '#f8fafc' : '#1e293b';
    g.fillText(`太陽能板 ${st.panels} 片`, houseX + houseW * 0.75, roofPeakY - 4);

    // Cutaway Room Window with 3 appliances: Lamp, Fridge, TV
    const winX = houseX + 10;
    const winY = houseY + 12;
    const winW = houseW - 20;
    const winH = houseH - 22;
    g.fillStyle = st.powered ? '#fef9c3' : '#1e293b';
    drawRoundRect(winX, winY, winW, winH, 8);
    g.fill();
    g.strokeStyle = '#9a3412';
    g.lineWidth = 2;
    g.stroke();

    // Warm light cone from ceiling lamp when powered
    const lampX = winX + winW * 0.2;
    const lampY = winY + 14;
    if (st.powered) {
      const cone = g.createRadialGradient(lampX, lampY, 2, lampX, lampY + 25, winH * 0.75);
      cone.addColorStop(0, 'rgba(253,224,71,0.85)');
      cone.addColorStop(1, 'rgba(253,224,71,0)');
      g.fillStyle = cone;
      g.beginPath();
      g.moveTo(lampX - 6, lampY);
      g.lineTo(lampX + 6, lampY);
      g.lineTo(lampX + 34, winY + winH);
      g.lineTo(lampX - 24, winY + winH);
      g.closePath();
      g.fill();
    }

    // 1) Lamp icon
    g.strokeStyle = '#475569';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(lampX, winY);
    g.lineTo(lampX, lampY - 4);
    g.stroke();
    g.fillStyle = st.powered ? '#facc15' : '#475569';
    g.beginPath();
    g.arc(lampX, lampY, 7, 0, Math.PI * 2);
    g.fill();

    // 2) Fridge icon
    const frX = winX + winW * 0.43;
    const frW = Math.min(24, winW * 0.2);
    const frH = winH * 0.56;
    const frY = winY + winH - frH - 18;
    g.fillStyle = st.powered ? '#e0f2fe' : '#475569';
    drawRoundRect(frX, frY, frW, frH, 3);
    g.fill();
    g.strokeStyle = '#334155';
    g.lineWidth = 1.5;
    g.stroke();
    g.beginPath();
    g.moveTo(frX, frY + frH * 0.36);
    g.lineTo(frX + frW, frY + frH * 0.36);
    g.stroke();

    // 3) TV icon
    const tvX = winX + winW * 0.70;
    const tvW = Math.min(28, winW * 0.24);
    const tvH = winH * 0.38;
    const tvY = winY + winH - tvH - 22;
    g.fillStyle = '#1e293b';
    drawRoundRect(tvX, tvY, tvW, tvH, 3);
    g.fill();
    g.fillStyle = st.powered ? '#38bdf8' : '#0f172a';
    g.fillRect(tvX + 3, tvY + 3, tvW - 6, tvH - 6);
    g.fillStyle = '#475569';
    g.fillRect(tvX + tvW * 0.35, tvY + tvH, tvW * 0.3, 4);

    // Appliance labels at bottom of window (>=13px)
    g.font = `600 ${fs}px system-ui, sans-serif`;
    g.fillStyle = st.powered ? '#1f3436' : '#cbd5e1';
    g.textAlign = 'center';
    g.fillText('燈', lampX, winY + winH - 4);
    g.fillText('冰箱', frX + frW * 0.5, winY + winH - 4);
    g.fillText('電視', tvX + tvW * 0.5, winY + winH - 4);

    // 4. Battery Cabinet & Charge Gauge
    const batX = narrow ? W * 0.72 : W * 0.70;
    const batW = narrow ? W * 0.22 : W * 0.18;
    const batH = H * 0.34;
    const batY = groundY - batH;

    const panelTap = [houseX + houseW * 0.85, houseY - 4];
    const houseTap = [houseX + houseW, houseY + houseH * 0.42];
    const juncPt = [houseX + houseW + (batX - (houseX + houseW)) * 0.45, houseY + houseH * 0.42];
    const batTap = [batX, batY + batH * 0.55];

    const genNow = sunIntensity(st.hour, st.weather) * st.panels;
    const solarGenerating = genNow > 0.02;
    const chargingBat = st.battery && genNow > 1.0 && st.charge < 30;
    const dischargingBat = st.battery && genNow < 1.0 && st.charge > 0;

    // Wires & green dots
    drawEnergyDots([panelTap, [juncPt[0], panelTap[1]], juncPt], solarGenerating, false, '#4ade80');
    drawEnergyDots([juncPt, houseTap], st.powered, false, '#4ade80');
    if (st.battery) {
      drawEnergyDots(
        [juncPt, [juncPt[0], batTap[1]], batTap],
        chargingBat || dischargingBat,
        dischargingBat,
        '#4ade80'
      );
    }

    // Battery cabinet visual
    if (st.battery) {
      // Terminal cap
      g.fillStyle = '#475569';
      drawRoundRect(batX + batW * 0.3, batY - 8, batW * 0.4, 8, 3);
      g.fill();

      // Cabinet body
      const cabGrad = g.createLinearGradient(batX, batY, batX + batW, batY);
      cabGrad.addColorStop(0, '#f1f5f9');
      cabGrad.addColorStop(1, '#cbd5e1');
      g.fillStyle = cabGrad;
      drawRoundRect(batX, batY, batW, batH, 8);
      g.fill();
      g.strokeStyle = '#1f555c';
      g.lineWidth = 2.5;
      g.stroke();

      // Inner bar
      const pct = Math.max(0, Math.min(1, st.charge / 30));
      const pad = 7;
      const barW = batW - pad * 2;
      const barH = batH - pad * 2 - 18;
      const barX = batX + pad;
      const barY = batY + pad + 18;
      g.fillStyle = '#e2e8f0';
      drawRoundRect(barX, barY, barW, barH, 4);
      g.fill();

      if (pct > 0.01) {
        const fillH = barH * pct;
        g.fillStyle = pct > 0.5 ? '#22c55e' : pct > 0.2 ? '#f59e0b' : '#ef4444';
        drawRoundRect(barX, barY + barH - fillH, barW, fillH, 4);
        g.fill();
      }

      g.font = `700 ${fs}px system-ui, sans-serif`;
      g.fillStyle = '#1f3436';
      g.textAlign = 'center';
      g.fillText(`${Math.round(pct * 100)}%`, batX + batW * 0.5, batY + 18);
      g.fillStyle = st.hour > 12.5 ? '#f8fafc' : '#1f3436';
      g.fillText('儲能電池', batX + batW * 0.5, batY - 12);
    } else {
      g.save();
      g.setLineDash([5, 4]);
      g.strokeStyle = st.hour > 12.5 ? '#94a3b8' : '#64748b';
      g.lineWidth = 2;
      drawRoundRect(batX, batY + 14, batW, batH - 14, 8);
      g.stroke();
      g.restore();
      g.font = `600 ${fs}px system-ui, sans-serif`;
      g.fillStyle = st.hour > 12.5 ? '#cbd5e1' : '#475569';
      g.textAlign = 'center';
      g.fillText('無電池', batX + batW * 0.5, batY + batH * 0.55);
    }

    // Wasted surplus callout when no battery and gen > 1.0
    if (!st.battery && genNow > 1.05) {
      const bx = narrow ? W * 0.72 : W * 0.67;
      const by = houseY - 16;
      const bw = narrow ? 104 : 114;
      const bh = 26;
      g.fillStyle = '#fef3c7';
      drawRoundRect(bx - bw * 0.5, by - bh * 0.5, bw, bh, 12);
      g.fill();
      g.strokeStyle = '#d97706';
      g.lineWidth = 1.5;
      g.stroke();
      g.font = `700 ${fs}px system-ui, sans-serif`;
      g.fillStyle = '#92400e';
      g.textAlign = 'center';
      g.fillText('多的電用不到', bx, by + 5);
    }

    // Power-out pop badge
    if (st.flashTimer > 0) {
      const alpha = Math.min(1, st.flashTimer);
      g.save();
      g.globalAlpha = alpha;
      g.fillStyle = '#ef4444';
      drawRoundRect(houseX + houseW * 0.5 - 46, houseY - 14, 92, 26, 12);
      g.fill();
      g.font = `700 ${fs}px system-ui, sans-serif`;
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.fillText(st.flashText, houseX + houseW * 0.5, houseY + 4);
      g.restore();
    }

    // 5. Top Timeline Bar: 6:00 ── 12:00 ── 18:00 ── 24:00 ── 6:00
    const barPad = narrow ? 10 : 18;
    const tlX = barPad;
    const tlW = W - barPad * 2;
    const tlY = 8;
    const tlH = narrow ? 42 : 44;

    g.fillStyle = 'rgba(255, 255, 255, 0.92)';
    drawRoundRect(tlX, tlY, tlW, tlH, 10);
    g.fill();
    g.strokeStyle = '#cbd5e1';
    g.lineWidth = 1;
    g.stroke();

    const trackL = tlX + (narrow ? 22 : 30);
    const trackR = tlX + tlW - (narrow ? 22 : 30);
    const trackW = trackR - trackL;
    const trackY = tlY + 13;

    // Day/night track bar
    g.fillStyle = '#fde047';
    drawRoundRect(trackL, trackY - 3, trackW * 0.5, 6, 3);
    g.fill();
    g.fillStyle = '#334155';
    drawRoundRect(trackL + trackW * 0.5, trackY - 3, trackW * 0.5, 6, 3);
    g.fill();

    // Ticks & labels
    const ticks = ['6:00', '12:00', '18:00', '24:00', '6:00'];
    g.font = `700 ${fs}px system-ui, sans-serif`;
    g.fillStyle = '#1f3436';
    g.textAlign = 'center';
    ticks.forEach((lbl, idx) => {
      const tx = trackL + (trackW * idx) / 4;
      g.beginPath();
      g.arc(tx, trackY, 3, 0, Math.PI * 2);
      g.fill();
      g.fillText(lbl, tx, tlY + tlH - 6);
    });

    // Moving cursor on timeline
    const curX = trackL + (st.hour / 24) * trackW;
    g.fillStyle = st.hour <= 12 ? '#ea580c' : '#2563eb';
    g.beginPath();
    g.arc(curX, trackY, 7, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#ffffff';
    g.lineWidth = 2;
    g.stroke();

    // Bottom status strip on ground
    g.font = `700 ${fs}px system-ui, sans-serif`;
    g.fillStyle = '#ffffff';
    g.textAlign = 'left';
    const realH = (6 + Math.floor(st.hour)) % 24;
    const timeStr = `${String(realH).padStart(2, '0')}:00`;
    g.fillText(`時間 ${timeStr} ｜ 整天有電：${st.poweredHours} 小時`, 12, H - 10);
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    cssW = Math.max(300, Math.round(rect.width));
    cssH = Math.max(240, Math.min(520, Math.round((cssW * 9) / 16)));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.height = cssH + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    render();
  }

  const ro = new ResizeObserver(() => resize());
  ro.observe(canvas.parentElement);

  // Event listeners
  tabs.forEach(t => {
    t.addEventListener('click', () => {
      const s = Number(t.dataset.step);
      if (s !== st.step) setupStepDefaults(s);
    }, { signal });
  });

  btnMute.addEventListener('click', () => {
    if (ctx?.audio?.setEnabled) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
    }
    updateMuteIcon();
  }, { signal });

  weatherBtns.forEach(b => {
    b.addEventListener('click', () => {
      if (st.running) return;
      st.weather = b.dataset.weather;
      if (st.phase !== 'guess') st.phase = 'ready';
      st.hour = 0;
      st.charge = 10;
      evalInstantState();
      syncUI();
    }, { signal });
  });

  panelBtns.forEach(b => {
    b.addEventListener('click', () => {
      if (st.running) return;
      st.panels = Number(b.dataset.panels);
      if (st.phase !== 'guess') st.phase = 'ready';
      st.hour = 0;
      st.charge = 10;
      evalInstantState();
      syncUI();
    }, { signal });
  });

  batteryBtns.forEach(b => {
    b.addEventListener('click', () => {
      if (st.running) return;
      st.battery = b.dataset.battery === 'true';
      if (st.phase !== 'guess') st.phase = 'ready';
      st.hour = 0;
      st.charge = 10;
      evalInstantState();
      syncUI();
    }, { signal });
  });

  btnRun.addEventListener('click', startRun, { signal });
  btnRetry.addEventListener('click', retryStep, { signal });

  btnPrev.addEventListener('click', () => {
    if (st.step > 1 && !st.running) setupStepDefaults(st.step - 1);
  }, { signal });

  btnNext.addEventListener('click', () => {
    if (st.step < 3 && !st.running) setupStepDefaults(st.step + 1);
  }, { signal });

  elLab.addEventListener('keydown', e => {
    if (e.code === 'Space') {
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
      e.preventDefault();
      if (st.phase !== 'guess' && !st.running) startRun();
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      retryStep();
    }
  }, { signal });

  if (ctx?.onTick) {
    ctx.onTick(dtMs => {
      const dt = (dtMs || 16.67) / 1000;
      st.idleTime += dt;
      st.dotPhase += dt;
      if (st.flashTimer > 0) st.flashTimer = Math.max(0, st.flashTimer - dt);
      if (st.running) {
        // 24 hours in ~12 seconds => 2 hours per second
        stepSimulation(dt * 2.0);
        if (st.running) {
          elMsgSub.textContent = `目前整天有電：${st.poweredHours} 小時`;
        }
      }
      render();
    });
  }

  function reset() {
    st.doneFlags = { s1_sunny: false, s1_cloudy: false, s2_on: false, s2_off: false, s3_p6: false };
    st.logs = [];
    setupStepDefaults(1);
    render();
  }

  function destroy() {
    ro.disconnect();
    st.running = false;
  }

  // Test hook
  (window.__labs ||= {})['L4_solarbattery'] = {
    setStep(n) {
      const s = Math.max(1, Math.min(3, Number(n) || 1));
      setupStepDefaults(s);
      render();
    },
    setParam(key, value) {
      if (key === 'weather' && (value === 'sunny' || value === 'cloudy')) st.weather = value;
      if (key === 'panels' && [2, 4, 6].includes(Number(value))) st.panels = Number(value);
      if (key === 'battery') st.battery = Boolean(value);
      if (key === 'phase') st.phase = String(value);
      if (key === 'guess') {
        st.guess = String(value);
        if (st.phase === 'guess') st.phase = 'ready';
      }
      evalInstantState();
      syncUI();
      render();
    },
    run() {
      if (st.phase === 'guess') {
        st.guess = STEPS[st.step].correct;
        st.phase = 'ready';
      }
      startRun();
      while (st.running) {
        stepSimulation(0.25);
      }
      render();
    },
    state() {
      return {
        step: st.step,
        phase: st.phase,
        weather: st.weather,
        panels: st.panels,
        battery: st.battery,
        hour: Number(st.hour.toFixed(2)),
        running: st.running,
        charge: Number(st.charge.toFixed(2)),
        powered: st.powered,
        poweredHours: st.poweredHours
      };
    }
  };

  // Init
  updateMuteIcon();
  if (ctx?.shot === 'poster') {
    st.step = 2;
    st.phase = 'running';
    st.guess = 'power';
    st.weather = 'sunny';
    st.panels = 4;
    st.battery = true;
    st.hour = 4.5;
    st.charge = 16.5;
    st.powered = true;
    st.poweredHours = 5;
    syncUI();
  } else {
    setupStepDefaults(1);
  }
  resize();

  return { reset, destroy };
}
