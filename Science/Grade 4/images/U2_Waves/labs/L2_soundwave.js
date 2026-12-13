export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--wave:#8a5cc2;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-header{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex:1;gap:6px;min-width:0}.ck-ui-tab{flex:1;min-height:44px;padding:6px 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ck-ui-icon{flex:0 0 44px;width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;background:var(--card);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-bottom{display:flex;flex-direction:row;gap:10px;align-items:stretch}.lab-msg-card,.lab-ctrl-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px;display:flex;flex-direction:column;gap:10px}.lab-msg-card{flex:1.35;justify-content:space-between}.lab-ctrl-card{flex:1;justify-content:space-between}.lab-prompt{margin:0;font-size:16px;font-weight:700;line-height:1.45;color:var(--ink)}.lab-sub{margin:0;font-size:15px;line-height:1.5;color:var(--ink)}.lab-quote{margin:0;padding:8px 10px;background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:8px;font-size:14px;line-height:1.45;color:var(--primary)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{flex:1 1 84px;min-height:44px;padding:8px 12px;white-space:nowrap}.lab-ops{display:flex;flex-direction:column;gap:8px}.lab-op-row{display:flex;align-items:center;gap:6px}.lab-op-label{font-size:14px;font-weight:700;color:var(--muted);min-width:40px;white-space:nowrap}.lab-op-group{display:flex;flex:1;gap:6px}.ck-ui-op{flex:1;min-height:44px;padding:8px 10px;white-space:nowrap}.lab-sec-row{display:flex;gap:8px}.ck-ui-sec{flex:1;min-height:44px;padding:8px 12px;white-space:nowrap}.ck-ui-nav{display:flex;gap:8px;margin-top:auto}.ck-ui-prev,.ck-ui-next{flex:1;min-height:44px;padding:8px 10px;white-space:nowrap}.is-hidden{display:none !important}@media (max-width:559px){.lab-bottom{flex-direction:column}}@media (max-width:520px){.lab{padding:8px}.ck-ui-tabs{gap:4px}.ck-ui-tab{font-size:12px;padding:4px 4px}.ck-ui-choice,.ck-ui-op,.ck-ui-sec,.ck-ui-prev,.ck-ui-next{font-size:14px;padding:6px 8px}}";
export const html = "<div class=\"lab\"><div class=\"lab-header\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 音量</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 音調</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 認一認</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"喇叭與聲音波形線互動區\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-msg-card\"><p class=\"lab-prompt\" data-prompt></p><div class=\"lab-choices\" data-choices></div><p class=\"lab-sub is-hidden\" data-result></p><p class=\"lab-quote is-hidden\" data-quote></p></div><div class=\"lab-ctrl-card\"><div class=\"lab-ops is-hidden\" data-ops><div class=\"lab-op-row\" data-vol-row><span class=\"lab-op-label\">音量</span><div class=\"lab-op-group\"><button type=\"button\" class=\"ck-ui-op is-on\" data-vol=\"false\">小聲</button><button type=\"button\" class=\"ck-ui-op\" data-vol=\"true\">大聲</button></div></div><div class=\"lab-op-row\" data-pitch-row><span class=\"lab-op-label\">音調</span><div class=\"lab-op-group\"><button type=\"button\" class=\"ck-ui-op is-on\" data-pitch=\"false\">低音</button><button type=\"button\" class=\"ck-ui-op\" data-pitch=\"true\">高音</button></div></div><div class=\"lab-op-row\" data-play-row><button type=\"button\" class=\"ck-ui-op\" data-play>🔊 播放</button></div></div><div class=\"lab-sec-row is-hidden\" data-sec-row><button type=\"button\" class=\"ck-ui-sec\" data-retry>再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const signal = ctx.signal;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const tabs = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const promptEl = root.querySelector('[data-prompt]');
  const choicesEl = root.querySelector('[data-choices]');
  const resultEl = root.querySelector('[data-result]');
  const quoteEl = root.querySelector('[data-quote]');
  const opsEl = root.querySelector('[data-ops]');
  const volRow = root.querySelector('[data-vol-row]');
  const pitchRow = root.querySelector('[data-pitch-row]');
  const playRow = root.querySelector('[data-play-row]');
  const volBtns = Array.from(root.querySelectorAll('[data-vol]'));
  const pitchBtns = Array.from(root.querySelectorAll('[data-pitch]'));
  const playBtn = root.querySelector('[data-play]');
  const secRow = root.querySelector('[data-sec-row]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const STEPS = {
    1: {
      q: '先猜一猜：聲音變大聲，波形線會怎麼變？',
      choices: ['變高', '變密', '不變'],
      answer: '變高',
      actHint: '按右邊的「大聲」，聽聽看、看看波形線！',
      doneMsg: '大聲的聲音，波形線比較高！',
      quote: '課本說：「高度較大的波模擬了較大聲的聲音。」'
    },
    2: {
      q: '先猜一猜：音調變高，波形線會怎麼變？',
      choices: ['變高', '變密', '不變'],
      answer: '變密',
      actHint: '按右邊的「高音」，聽聽看、看看波峰的疏密！',
      doneMsg: '高音的波峰擠得比較密，這叫頻率比較高。',
      quote: '課本說：「頻率越高，音調就越高。」'
    },
    3: {
      q: '認一認：哪一張是「又大聲又高」的聲音？',
      choices: ['A', 'B'],
      answer: 'B',
      actHint: '',
      doneMsg: 'B 又高又密：大聲又高音！',
      quote: '課本說：「高度較大的波模擬了較大聲的聲音。頻率越高，音調就越高。」'
    }
  };

  let st = {
    step: 1,
    phase: 'guess', // 'guess' | 'act' | 'done'
    guess: null,
    loud: false,
    high: false,
    prevWave: null, // { amp, crests }
    scrollPhase: 0,
    idleTime: 0,
    playTimer: 0,
    activeOsc: null,
    seqTimers: [],
    highlightCard: null, // 'A' | 'B' | null
    popText: null // { text, timer }
  };

  let cssW = 640;
  let cssH = 360;

  function getAmp() {
    return st.loud ? 0.85 : 0.25;
  }

  function getCrests() {
    return st.high ? 10 : 3;
  }

  function clearAudio() {
    st.seqTimers.forEach(id => clearTimeout(id));
    st.seqTimers = [];
    if (st.activeOsc) {
      try {
        st.activeOsc.stop();
        st.activeOsc.disconnect();
      } catch (_) {}
      st.activeOsc = null;
    }
    st.playTimer = 0;
    st.highlightCard = null;
  }

  function playTone(isLoud, isHigh, durationSec = 1.0, cardTag = null) {
    st.playTimer = durationSec;
    st.highlightCard = cardTag;
    st.popText = {
      text: isHigh ? (isLoud ? '嗶——！' : '嗶～') : (isLoud ? '嗡——！' : '嗡～'),
      timer: Math.min(durationSec, 0.9)
    };

    const ac = ctx.audio && ctx.audio.context;
    if (!ac || !ctx.audio.enabled) return;

    if (ac.state === 'suspended') {
      ac.resume().catch(() => {});
    }
    if (st.activeOsc) {
      try {
        st.activeOsc.stop();
        st.activeOsc.disconnect();
      } catch (_) {}
    }

    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    const targetGain = isLoud ? 0.25 : 0.05;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(isHigh ? 880 : 220, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(targetGain, now + 0.03);
    gain.gain.setValueAtTime(targetGain, now + Math.max(0.05, durationSec - 0.06));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.02);
    st.activeOsc = osc;
  }

  function playStep3Sequence() {
    clearAudio();
    playTone(false, false, 0.85, 'A');
    const t1 = setTimeout(() => {
      playTone(true, true, 0.95, 'B');
    }, 950);
    const t2 = setTimeout(() => {
      st.highlightCard = null;
    }, 1950);
    st.seqTimers.push(t1, t2);
  }

  function syncMuteIcon() {
    const on = ctx.audio ? ctx.audio.enabled : true;
    muteBtn.textContent = on ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-label', on ? '聲音已開啟，點擊靜音' : '已靜音，點擊開啟聲音');
    muteBtn.title = on ? '關閉聲音' : '開啟聲音';
  }

  function setStep(n, keepMark = true) {
    clearAudio();
    const target = Math.max(1, Math.min(3, Number(n) || 1));
    st.step = target;
    st.phase = 'guess';
    st.guess = null;
    st.popText = null;
    if (!keepMark) {
      st.prevWave = null;
    }
    if (target === 1) {
      st.loud = false;
      st.high = false;
    } else if (target === 2) {
      st.loud = false;
      st.high = false;
    } else {
      st.loud = true;
      st.high = true;
    }
    renderUI();
  }

  function handleGuess(choice) {
    st.guess = choice;
    const cfg = STEPS[st.step];
    if (st.step === 1 || st.step === 2) {
      st.phase = 'act';
    } else {
      st.phase = 'done';
      playStep3Sequence();
    }
    renderUI();
  }

  function setVolume(val) {
    if (st.step !== 1 || st.phase === 'guess') return;
    const nextLoud = Boolean(val);
    if (st.loud !== nextLoud) {
      st.prevWave = { amp: getAmp(), crests: getCrests() };
      st.loud = nextLoud;
    }
    if (st.loud) {
      st.phase = 'done';
    }
    playTone(st.loud, st.high, 1.0);
    renderUI();
  }

  function setPitch(val) {
    if (st.step !== 2 || st.phase === 'guess') return;
    const nextHigh = Boolean(val);
    if (st.high !== nextHigh) {
      st.prevWave = { amp: getAmp(), crests: getCrests() };
      st.high = nextHigh;
    }
    if (st.high) {
      st.phase = 'done';
    }
    playTone(st.loud, st.high, 1.0);
    renderUI();
  }

  function triggerPlay() {
    if (st.phase === 'guess') return;
    if (st.step === 3) {
      playStep3Sequence();
    } else {
      playTone(st.loud, st.high, 1.0);
    }
  }

  function renderUI() {
    const cfg = STEPS[st.step];
    tabs.forEach(btn => {
      const active = Number(btn.dataset.step) === st.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    promptEl.textContent = cfg.q;

    choicesEl.innerHTML = '';
    cfg.choices.forEach(c => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ck-ui-choice' + (st.guess === c ? ' is-selected' : '');
      b.textContent = c;
      b.addEventListener('click', () => handleGuess(c), { signal });
      choicesEl.appendChild(b);
    });

    if (st.phase === 'guess') {
      resultEl.classList.add('is-hidden');
      quoteEl.classList.add('is-hidden');
      opsEl.classList.add('is-hidden');
      secRow.classList.add('is-hidden');
    } else if (st.phase === 'act') {
      const right = st.guess === cfg.answer;
      resultEl.textContent = (right ? '猜對了！' : '差一點！') + cfg.actHint;
      resultEl.classList.remove('is-hidden');
      quoteEl.classList.add('is-hidden');
      opsEl.classList.remove('is-hidden');
      secRow.classList.remove('is-hidden');
    } else {
      const right = st.guess === cfg.answer;
      resultEl.textContent = (right ? '猜對了！' : '原來如此！') + cfg.doneMsg;
      resultEl.classList.remove('is-hidden');
      quoteEl.textContent = cfg.quote;
      quoteEl.classList.remove('is-hidden');
      opsEl.classList.remove('is-hidden');
      secRow.classList.remove('is-hidden');
    }

    // Configure visible operation rows
    volRow.classList.toggle('is-hidden', st.step !== 1);
    pitchRow.classList.toggle('is-hidden', st.step !== 2);
    playRow.classList.remove('is-hidden');
    playBtn.textContent = st.step === 3 ? '🔊 再聽一次' : '🔊 播放';

    volBtns.forEach(b => {
      const isTrue = b.dataset.vol === 'true';
      b.classList.toggle('is-on', st.loud === isTrue);
    });
    pitchBtns.forEach(b => {
      const isTrue = b.dataset.pitch === 'true';
      b.classList.toggle('is-on', st.high === isTrue);
    });

    prevBtn.disabled = st.step === 1;
    nextBtn.disabled = st.step === 3;
  }

  // Drawing helpers
  function roundRect(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rr, y);
    g.arcTo(x + w, y, x + w, y + h, rr);
    g.arcTo(x + w, y + h, x, y + h, rr);
    g.arcTo(x, y + h, x, y, rr);
    g.arcTo(x, y, x + w, y, rr);
    g.closePath();
  }

  function drawSceneBg(w, h) {
    const wallGrad = g.createLinearGradient(0, 0, 0, h);
    wallGrad.addColorStop(0, '#eef7f8');
    wallGrad.addColorStop(0.68, '#f8fbfb');
    wallGrad.addColorStop(1, '#e6eff0');
    g.fillStyle = wallGrad;
    g.fillRect(0, 0, w, h);

    // Subtle classroom window glow on top-right
    const sunGrad = g.createRadialGradient(w * 0.85, h * 0.12, 8, w * 0.85, h * 0.12, w * 0.35);
    sunGrad.addColorStop(0, 'rgba(255, 252, 232, 0.85)');
    sunGrad.addColorStop(1, 'rgba(255, 252, 232, 0)');
    g.fillStyle = sunGrad;
    g.fillRect(0, 0, w, h);

    // Table surface
    const deskY = h * 0.44;
    const deskGrad = g.createLinearGradient(0, deskY, 0, h);
    deskGrad.addColorStop(0, '#f3e5d0');
    deskGrad.addColorStop(0.15, '#ead4b4');
    deskGrad.addColorStop(1, '#dec19b');
    g.fillStyle = deskGrad;
    g.fillRect(0, deskY, w, h - deskY);

    g.strokeStyle = '#d3b289';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(0, deskY);
    g.lineTo(w, deskY);
    g.stroke();
  }

  function drawSpeaker(cx, cy, scale, vibOffset, isLoud, isHigh, isPlaying) {
    g.save();
    g.translate(cx, cy);
    g.scale(scale, scale);

    // Soft ground shadow
    g.fillStyle = 'rgba(31, 52, 54, 0.14)';
    g.beginPath();
    g.ellipse(8, 48, 56, 11, 0, 0, Math.PI * 2);
    g.fill();

    // Speaker cabinet (3D side + front)
    const cabGrad = g.createLinearGradient(-52, -46, 26, 46);
    cabGrad.addColorStop(0, '#2d7a84');
    cabGrad.addColorStop(1, '#1a4950');
    g.fillStyle = cabGrad;
    roundRect(-52, -44, 66, 88, 14);
    g.fill();
    g.strokeStyle = '#14383e';
    g.lineWidth = 2.5;
    g.stroke();

    // Highlight edge on cabinet
    g.strokeStyle = 'rgba(255, 255, 255, 0.32)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(-42, -41);
    g.lineTo(4, -41);
    g.stroke();

    // Cute face on cabinet side
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(-33, -12, 4.5, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#1f3436';
    const blink = (!reduceMotion && Math.sin(st.idleTime * 2.1) > 0.96);
    if (blink) {
      g.fillRect(-36, -12.5, 6, 2);
    } else {
      g.beginPath();
      g.arc(-32, -12, 2.3, 0, Math.PI * 2);
      g.fill();
    }
    // Rosy cheek
    g.fillStyle = 'rgba(242, 162, 138, 0.75)';
    g.beginPath();
    g.arc(-34, -2, 4.5, 0, Math.PI * 2);
    g.fill();

    // Dark mounting ring on right face
    g.fillStyle = '#16282a';
    g.beginPath();
    g.ellipse(14, 0, 14, 38, 0, 0, Math.PI * 2);
    g.fill();

    // Rubber surround + Cone (moves horizontally with vibOffset)
    const coneX = 16 + vibOffset;
    const coneGrad = g.createLinearGradient(coneX - 8, -32, coneX + 14, 32);
    coneGrad.addColorStop(0, '#5a6f73');
    coneGrad.addColorStop(0.5, '#8fa4a8');
    coneGrad.addColorStop(1, '#3d4f52');
    g.fillStyle = coneGrad;
    g.beginPath();
    g.ellipse(coneX, 0, 13, 33, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#253537';
    g.lineWidth = 2;
    g.stroke();

    // Dust cap (dome)
    const capGrad = g.createRadialGradient(coneX + 5, -5, 2, coneX + 3, 0, 14);
    capGrad.addColorStop(0, '#f2a28a');
    capGrad.addColorStop(1, '#c96f55');
    g.fillStyle = capGrad;
    g.beginPath();
    g.ellipse(coneX + 4, 0, 8, 15, 0, 0, Math.PI * 2);
    g.fill();

    // Purple sound wave arcs emitted forward
    const arcCount = isHigh ? 5 : 3;
    const arcSpacing = isHigh ? 14 : 23;
    const speed = isHigh ? 95 : 52;
    const travel = (st.scrollPhase * speed) % arcSpacing;
    const baseThick = isLoud ? 4.2 : 2.2;

    for (let i = 0; i < arcCount; i++) {
      const dist = 26 + i * arcSpacing + travel;
      const maxDist = 26 + arcCount * arcSpacing;
      const alpha = Math.max(0.12, (1 - (dist - 26) / maxDist) * (isPlaying ? 0.95 : 0.65));
      const radius = 18 + dist * 0.48;
      g.strokeStyle = `rgba(138, 92, 194, ${alpha.toFixed(2)})`;
      g.lineWidth = baseThick;
      g.lineCap = 'round';
      g.beginPath();
      g.arc(coneX - 6 + dist * 0.62, 0, radius, -0.52, 0.52);
      g.stroke();
    }

    // Onomatopoeia pop text
    if (st.popText && st.popText.timer > 0) {
      const t = st.popText.timer;
      const popScale = t > 0.75 ? 1 + (0.9 - t) * 1.4 : 1;
      g.save();
      g.translate(64, -36 - (0.9 - t) * 12);
      g.scale(popScale, popScale);
      g.font = 'bold 16px system-ui, sans-serif';
      g.fillStyle = '#8a5cc2';
      g.textAlign = 'left';
      g.fillText(st.popText.text, 0, 0);
      g.restore();
    }

    g.restore();
  }

  function drawWaveCurve(x, y, w, h, ampRatio, crests, phase, color, dashed, lineW) {
    const midY = y + h / 2;
    const halfH = (h * 0.44) * ampRatio;
    g.save();
    g.beginPath();
    if (dashed) {
      g.setLineDash([6, 6]);
    }
    const steps = Math.max(120, Math.floor(w / 2));
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const px = x + u * w;
      const angle = u * crests * Math.PI * 2 + phase;
      const py = midY - Math.sin(angle) * halfH;
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.strokeStyle = color;
    g.lineWidth = lineW;
    g.lineJoin = 'round';
    g.stroke();
    g.restore();
  }

  function drawMainWaveCard(x, y, w, h) {
    // Card shadow & body
    g.save();
    g.fillStyle = 'rgba(31, 52, 54, 0.08)';
    roundRect(x + 2, y + 4, w, h, 14);
    g.fill();

    g.fillStyle = '#ffffff';
    roundRect(x, y, w, h, 14);
    g.fill();
    g.strokeStyle = '#cfe0e2';
    g.lineWidth = 2;
    g.stroke();

    // Subtle grid lines (no scale numbers!)
    const padX = 16;
    const padY = 26;
    const plotX = x + padX;
    const plotY = y + padY;
    const plotW = w - padX * 2;
    const plotH = h - padY - 14;

    g.strokeStyle = '#edf4f5';
    g.lineWidth = 1;
    const cols = 10;
    const rows = 4;
    for (let c = 1; c < cols; c++) {
      const gx = plotX + (plotW * c) / cols;
      g.beginPath();
      g.moveTo(gx, plotY);
      g.lineTo(gx, plotY + plotH);
      g.stroke();
    }
    for (let r = 1; r < rows; r++) {
      const gy = plotY + (plotH * r) / rows;
      g.beginPath();
      g.moveTo(plotX, gy);
      g.lineTo(plotX + plotW, gy);
      g.stroke();
    }

    // Center baseline
    g.strokeStyle = '#dce8ea';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(plotX, plotY + plotH / 2);
    g.lineTo(plotX + plotW, plotY + plotH / 2);
    g.stroke();

    // Previous waveform (faint gray dashed)
    if (st.prevWave) {
      drawWaveCurve(
        plotX,
        plotY,
        plotW,
        plotH,
        st.prevWave.amp,
        st.prevWave.crests,
        st.scrollPhase * 2.2,
        '#9eb0b3',
        true,
        2.4
      );
      // Small label "上一次" placed cleanly at bottom-left of plot
      g.font = 'bold 13px system-ui, sans-serif';
      g.fillStyle = '#73888c';
      g.textAlign = 'left';
      g.fillText('--- 上一次', plotX + 4, y + h - 8);
    }

    // Current purple waveform
    const curAmp = getAmp();
    const curCrests = getCrests();
    drawWaveCurve(
      plotX,
      plotY,
      plotW,
      plotH,
      curAmp,
      curCrests,
      st.scrollPhase * 2.2,
      '#8a5cc2',
      false,
      3.5
    );

    // Two required callout badges at top of card (non-overlapping)
    const fontSize = w < 380 ? 13 : 14;
    g.font = `bold ${fontSize}px system-ui, sans-serif`;

    // Left badge: 高度＝音量
    const b1Text = '高度＝音量';
    const b1W = g.measureText(b1Text).width + 16;
    g.fillStyle = '#f3ebfc';
    roundRect(x + 12, y + 6, b1W, 22, 8);
    g.fill();
    g.fillStyle = '#6b3fa0';
    g.textAlign = 'left';
    g.fillText(b1Text, x + 20, y + 21);

    // Right badge: 波峰的疏密＝音調
    const b2Text = '波峰的疏密＝音調';
    const b2W = g.measureText(b2Text).width + 16;
    g.fillStyle = '#e6f5f7';
    roundRect(x + w - b2W - 12, y + 6, b2W, 22, 8);
    g.fill();
    g.fillStyle = '#1f555c';
    g.textAlign = 'right';
    g.fillText(b2Text, x + w - 20, y + 21);

    g.restore();
  }

  function drawMiniCard(x, y, w, h, tag, isLoud, isHigh, isHighlighted) {
    g.save();
    g.fillStyle = isHighlighted ? '#faf5ff' : '#ffffff';
    roundRect(x, y, w, h, 14);
    g.fill();
    g.strokeStyle = isHighlighted ? '#8a5cc2' : '#cfe0e2';
    g.lineWidth = isHighlighted ? 3 : 2;
    g.stroke();

    // Tag pill A / B
    g.fillStyle = isHighlighted ? '#8a5cc2' : '#1f555c';
    roundRect(x + 10, y + 8, 30, 24, 8);
    g.fill();
    g.fillStyle = '#ffffff';
    g.font = 'bold 15px system-ui, sans-serif';
    g.textAlign = 'center';
    g.fillText(tag, x + 25, y + 25);

    // Grid
    const padX = 12;
    const plotX = x + padX;
    const plotY = y + 36;
    const plotW = w - padX * 2;
    const plotH = h - 46;

    g.strokeStyle = '#eff5f6';
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(plotX, plotY + plotH / 2);
    g.lineTo(plotX + plotW, plotY + plotH / 2);
    g.stroke();

    drawWaveCurve(
      plotX,
      plotY,
      plotW,
      plotH,
      isLoud ? 0.85 : 0.25,
      isHigh ? 10 : 3,
      st.scrollPhase * 2.2,
      '#8a5cc2',
      false,
      3.2
    );

    g.restore();
  }

  function draw() {
    g.clearRect(0, 0, cssW, cssH);
    drawSceneBg(cssW, cssH);

    const isNarrow = cssW < 440;
    const isPlaying = st.playTimer > 0;
    const vibAmp = reduceMotion ? 0 : (isPlaying ? (st.loud ? 6.5 : 2.5) : (st.loud ? 2.2 : 0.9));
    const vibFreq = st.high ? 58 : 22;
    const vibOffset = Math.sin(st.idleTime * vibFreq) * vibAmp;

    if (st.step === 3) {
      // Top: compact speaker; Bottom: two mini cards A & B
      const spkScale = isNarrow ? 0.72 : 0.85;
      drawSpeaker(cssW * 0.28, cssH * 0.21, spkScale, vibOffset, true, true, isPlaying);

      // Legend badges on top-right
      const fSize = isNarrow ? 13 : 14;
      g.font = `bold ${fSize}px system-ui, sans-serif`;
      g.fillStyle = '#6b3fa0';
      g.textAlign = 'right';
      g.fillText('高度＝音量', cssW - 14, cssH * 0.16);
      g.fillStyle = '#1f555c';
      g.fillText('波峰的疏密＝音調', cssW - 14, cssH * 0.27);

      const topY = cssH * 0.41;
      const cardH = cssH - topY - 12;
      const gap = 10;
      const cardW = (cssW - 24 - gap) / 2;
      drawMiniCard(12, topY, cardW, cardH, 'A', false, false, st.highlightCard === 'A');
      drawMiniCard(12 + cardW + gap, topY, cardW, cardH, 'B', true, true, st.highlightCard === 'B');
    } else {
      // Top half: cute speaker; Bottom half: waveform chart card
      const spkScale = isNarrow ? 0.78 : 0.96;
      const spkX = isNarrow ? cssW * 0.28 : cssW * 0.34;
      const spkY = cssH * 0.22;
      drawSpeaker(spkX, spkY, spkScale, vibOffset, st.loud, st.high, isPlaying);

      const cardTop = cssH * 0.44;
      const cardH = cssH - cardTop - 12;
      drawMainWaveCard(12, cardTop, cssW - 24, cardH);
    }
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    cssW = Math.max(280, Math.floor(rect.width || 640));
    const ratio = cssW < 420 ? 0.72 : 9 / 16;
    cssH = Math.max(240, Math.min(520, Math.round(cssW * ratio)));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.height = cssH + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  const ro = new ResizeObserver(() => resize());
  ro.observe(canvas.parentElement);

  // Poster snapshot mode
  if (ctx.shot === 'poster') {
    st.step = 1;
    st.phase = 'done';
    st.guess = '變高';
    st.loud = true;
    st.high = false;
    st.prevWave = { amp: 0.25, crests: 3 };
    st.scrollPhase = 0.8;
    st.playTimer = 0.6;
  }

  // Event listeners
  tabs.forEach(btn => {
    btn.addEventListener('click', () => setStep(Number(btn.dataset.step), true), { signal });
  });

  muteBtn.addEventListener('click', () => {
    if (ctx.audio) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      if (!ctx.audio.enabled) clearAudio();
      syncMuteIcon();
    }
  }, { signal });

  volBtns.forEach(btn => {
    btn.addEventListener('click', () => setVolume(btn.dataset.vol === 'true'), { signal });
  });

  pitchBtns.forEach(btn => {
    btn.addEventListener('click', () => setPitch(btn.dataset.pitch === 'true'), { signal });
  });

  playBtn.addEventListener('click', triggerPlay, { signal });

  retryBtn.addEventListener('click', () => {
    setStep(st.step, false);
  }, { signal });

  prevBtn.addEventListener('click', () => {
    if (st.step > 1) setStep(st.step - 1, true);
  }, { signal });

  nextBtn.addEventListener('click', () => {
    if (st.step < 3) setStep(st.step + 1, true);
  }, { signal });

  // Pointer interaction on canvas: tapping speaker plays sound
  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    if (st.phase !== 'guess') {
      triggerPlay();
    }
  }, { signal });

  // Keyboard shortcuts
  const labRoot = root.querySelector('.lab');
  labRoot.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    const k = e.key.toLowerCase();
    if (k === 'v') {
      if (st.step === 1 && st.phase !== 'guess') {
        e.preventDefault();
        setVolume(!st.loud);
      }
    } else if (k === 'p') {
      if (st.step === 2 && st.phase !== 'guess') {
        e.preventDefault();
        setPitch(!st.high);
      }
    } else if (e.code === 'Space') {
      if (st.phase !== 'guess') {
        e.preventDefault();
        triggerPlay();
      }
    } else if (k === 'r') {
      e.preventDefault();
      reset();
    }
  }, { signal });

  // Animation loop via ctx.onTick
  ctx.onTick((dtMs) => {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    st.idleTime += dt;
    if (!reduceMotion) {
      st.scrollPhase += dt * 1.35;
    }
    if (st.playTimer > 0) {
      st.playTimer = Math.max(0, st.playTimer - dt);
    }
    if (st.popText && st.popText.timer > 0) {
      st.popText.timer = Math.max(0, st.popText.timer - dt);
      if (st.popText.timer === 0) st.popText = null;
    }
    draw();
  });

  function reset() {
    clearAudio();
    st.prevWave = null;
    setStep(1, false);
  }

  function destroy() {
    clearAudio();
    ro.disconnect();
  }

  // Test hook
  (window.__labs ||= {})['L2_soundwave'] = {
    setStep(n) {
      setStep(n, true);
    },
    setParam(key, value) {
      if (key === 'loud') {
        if (st.phase === 'guess') st.phase = 'act';
        st.prevWave = { amp: getAmp(), crests: getCrests() };
        st.loud = Boolean(value);
        if (st.step === 1 && st.loud) st.phase = 'done';
        renderUI();
      } else if (key === 'high') {
        if (st.phase === 'guess') st.phase = 'act';
        st.prevWave = { amp: getAmp(), crests: getCrests() };
        st.high = Boolean(value);
        if (st.step === 2 && st.high) st.phase = 'done';
        renderUI();
      }
    },
    run() {
      if (st.phase === 'guess') {
        handleGuess(STEPS[st.step].answer);
      }
      if (st.step === 1) {
        setVolume(true);
      } else if (st.step === 2) {
        setPitch(true);
      } else {
        playStep3Sequence();
      }
    },
    state() {
      return {
        step: st.step,
        phase: st.phase,
        loud: st.loud,
        high: st.high,
        crestsShown: getCrests(),
        amp: getAmp()
      };
    }
  };

  syncMuteIcon();
  renderUI();
  resize();

  return { reset, destroy };
}
