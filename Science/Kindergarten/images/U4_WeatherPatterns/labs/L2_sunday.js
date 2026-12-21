export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--pri:#1f555c;--pri-soft:#e6f5f7;--accent:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;gap:8px;margin-bottom:10px}.lab-top .ck-ui-tabs{display:flex;flex:1;gap:6px;min-width:0}.lab-top .ck-ui-tab{flex:1;min-width:0;min-height:44px;padding:6px 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lab-top .ck-ui-icon{flex:0 0 auto;width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;border:1px solid var(--border);border-radius:14px;overflow:hidden;background:#dff0f5}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-canvas:focus-visible{outline:3px solid var(--pri);outline-offset:-3px}.lab-daybar{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:10px 0;padding:8px 14px;background:var(--card);border:1px solid var(--border);border-radius:14px;min-height:50px}.lab-daybar-label{font-size:18px;font-weight:700;color:var(--pri);white-space:nowrap}.lab-days{display:flex;align-items:center;gap:10px}.lab-day-slot{width:34px;height:34px;border-radius:50%;border:2px dashed var(--border);display:inline-flex;align-items:center;justify-content:center;font-size:20px;background:var(--bg);transition:transform 0.25s ease,background 0.25s ease}.lab-day-slot.is-done{border-style:solid;border-color:#f4b942;background:#fff7db;transform:scale(1.08)}.lab-bottom{display:flex;align-items:stretch;gap:10px}.lab-msg,.lab-ctrl{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px;min-width:0}.lab-msg{flex:1.35}.lab-ctrl{flex:1}.lab-q{margin:0;font-size:24px;line-height:1.3;font-weight:700;color:var(--ink)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab-choices .ck-ui-choice{flex:1 1 120px;min-height:54px;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;padding:8px 10px}.lab-res{margin:0;font-size:22px;line-height:1.35;font-weight:700;color:var(--pri)}.lab-res-sub{margin:0;font-size:20px;line-height:1.35;color:var(--ink)}.lab-quote{margin:0;padding:8px 12px;border-left:4px solid var(--accent);background:var(--pri-soft);border-radius:0 10px 10px 0;font-size:18px;line-height:1.35;color:var(--ink)}.lab-badge{display:inline-flex;align-items:center;gap:6px;align-self:flex-start;padding:6px 12px;border-radius:999px;background:#fff3d6;border:2px solid #f4b942;color:#7c4d00;font-size:20px;font-weight:700}.lab-ops,.lab-secs{display:flex;flex-direction:column;gap:8px}.lab-ops .ck-ui-op,.lab-secs .ck-ui-sec{width:100%;min-height:54px;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;padding:8px 12px}.lab-ctrl .ck-ui-nav{margin-top:auto;display:flex;gap:8px;padding-top:6px}.lab-ctrl .ck-ui-prev,.lab-ctrl .ck-ui-next{flex:1;min-height:52px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;padding:6px 8px}.is-hidden{display:none !important}@media (max-width:559px){.lab-bottom{flex-direction:column}.lab-q{font-size:22px}.lab-res{font-size:20px}.lab-res-sub{font-size:18px}}@media (max-width:520px){.lab{padding:8px}.lab-top .ck-ui-tab{font-size:12px;padding:4px}.lab-daybar{padding:6px 10px}.lab-daybar-label{font-size:15px}.lab-day-slot{width:30px;height:30px;font-size:17px}.lab-choices .ck-ui-choice{min-height:52px;flex:1 1 0;padding:6px}}";
export const html = "<div class=\"lab\" data-lab=\"L2_sunday\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\">① 東升西落</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\">② 雲來了</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\">③ 天天一樣</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"太陽從東邊升起走到西邊的天空場景\"></canvas></div><div class=\"lab-daybar\" aria-label=\"過完的天數記錄\"><span class=\"lab-daybar-label\">一天記錄</span><div class=\"lab-days\" data-days><span class=\"lab-day-slot\" data-slot=\"0\"></span><span class=\"lab-day-slot\" data-slot=\"1\"></span><span class=\"lab-day-slot\" data-slot=\"2\"></span></div></div><div class=\"lab-bottom\"><div class=\"lab-msg\"><p class=\"lab-q\" data-q></p><div class=\"lab-choices\" data-choices></div><p class=\"lab-res is-hidden\" data-res-head></p><p class=\"lab-res-sub is-hidden\" data-res-body></p><div class=\"lab-badge is-hidden\" data-badge>✨ 每天都這樣，這是規律！</div><p class=\"lab-quote is-hidden\" data-quote></p></div><div class=\"lab-ctrl\"><div class=\"lab-ops is-hidden\" data-ops></div><div class=\"lab-secs\"><button type=\"button\" class=\"ck-ui-sec is-hidden\" data-retry>再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const signal = ctx?.signal;
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = root.querySelector('.lab-canvas');
  const stage = root.querySelector('.lab-stage');
  const c2d = canvas.getContext('2d');

  const tabs = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const qEl = root.querySelector('[data-q]');
  const choicesEl = root.querySelector('[data-choices]');
  const resHead = root.querySelector('[data-res-head]');
  const resBody = root.querySelector('[data-res-body]');
  const quoteEl = root.querySelector('[data-quote]');
  const badgeEl = root.querySelector('[data-badge]');
  const opsEl = root.querySelector('[data-ops]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  const slots = Array.from(root.querySelectorAll('.lab-day-slot'));

  const STEPS = {
    1: {
      q: '太陽會從哪邊出來？',
      choices: [
        { id: 'east', label: '⬅️ 東邊' },
        { id: 'west', label: '➡️ 西邊' }
      ],
      answer: 'east',
      rightText: '答對了！',
      wrongText: '看看天空！',
      result: '太陽從東邊升起，從西邊落下！',
      quote: '課本說：「太陽每天從東方升起。」',
      opLabel: '示範一天'
    },
    2: {
      q: '雲擋住太陽，天會變黑嗎？',
      choices: [
        { id: 'day', label: '☀️ 還是白天' },
        { id: 'night', label: '🌙 變成晚上' }
      ],
      answer: 'day',
      rightText: '答對了！',
      wrongText: '雲來了再看！',
      result: '太陽還在，還是白天！',
      quote: '課本說：「多雲時太陽依然在那裡。」',
      opLabel: '雲飄來'
    },
    3: {
      q: '太陽下山後，會變涼還是變熱？',
      choices: [
        { id: 'cool', label: '🌡️ 變涼' },
        { id: 'hot', label: '🔥 變熱' }
      ],
      answer: 'cool',
      rightText: '答對了！',
      wrongText: '看看溫度計！',
      result: '太陽下山變涼，升起又變暖！',
      quote: '課本說：「這是一種規律。它每天都會發生。」',
      opLabel: '過一天'
    }
  };

  const state = {
    step: 1,
    phase: 'guess',
    guess: null,
    sunAngle: -0.18,
    cloudCover: 0,
    cloudTarget: 0,
    temp: 0.14,
    days: 0,
    dragging: false,
    demo: { active: false, t: 0, dur: 8, kind: 'day' },
    completedDragDay: false,
    time: 0,
    w: 640,
    h: 360,
    shakeT: 0,
    particles: [],
    pops: [],
    tempHist: []
  };

  const stars = Array.from({ length: 26 }, (_, i) => ({
    x: ((i * 37 + 13) % 97) / 97,
    y: ((i * 53 + 7) % 61) / 100,
    r: 1.2 + (i % 3) * 0.7,
    p: i * 1.1
  }));

  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function lerpColor(c1, c2, t) {
    const k = clamp(t, 0, 1);
    return `rgb(${Math.round(lerp(c1[0], c2[0], k))},${Math.round(lerp(c1[1], c2[1], k))},${Math.round(lerp(c1[2], c2[2], k))})`;
  }
  function isDayNow() { return state.sunAngle >= -0.02 && state.sunAngle <= 1.02; }

  function playTone(freq, dur, vol = 0.08, type = 'sine', endFreq = null) {
    const ac = ctx?.audio?.context;
    if (!ac || !ctx?.audio?.enabled) return;
    try {
      const t = ac.currentTime;
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, t + dur);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g);
      g.connect(ac.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    } catch {}
  }

  function addPop(text, x, y, color = '#1f555c') {
    if (reducedMotion) return;
    state.pops.push({ text, x, y, color, life: 0, max: 1.1 });
  }
  function burst(x, y, n = 12, color = '#f4b942') {
    if (reducedMotion) return;
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n + Math.random() * 0.4;
      const sp = 40 + Math.random() * 80;
      state.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 20, r: 3 + Math.random() * 3, color, life: 0, max: 0.75 + Math.random() * 0.35 });
    }
  }

  function geo() {
    const w = state.w, h = state.h;
    const horizonY = h * 0.73;
    const narrow = w < 520;
    const thermW = narrow ? 46 : 56;
    const cx = w * (narrow ? 0.44 : 0.45);
    const rx = Math.min(w * (narrow ? 0.34 : 0.36), 270);
    const ry = Math.min(horizonY - h * 0.16, rx * 0.74);
    const thermX = w - thermW - (narrow ? 12 : 20);
    const thermY = h * 0.30;
    const thermH = horizonY - thermY + 34;
    return { w, h, horizonY, cx, rx, ry, thermX, thermY, thermW, thermH, narrow };
  }

  function sunPos(angle) {
    const g = geo();
    const rad = Math.PI * (1 - angle);
    return { x: g.cx + Math.cos(rad) * g.rx, y: g.horizonY - Math.sin(rad) * g.ry };
  }

  function updateMuteIcon() {
    const on = ctx?.audio ? !!ctx.audio.enabled : true;
    muteBtn.textContent = on ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-label', on ? '關閉聲音' : '開啟聲音');
  }

  function updateDayBar() {
    slots.forEach((s, i) => {
      const done = i < state.days;
      s.classList.toggle('is-done', done);
      s.textContent = done ? '☀️' : '';
    });
  }

  function renderUI() {
    const cfg = STEPS[state.step];
    tabs.forEach((t, i) => t.classList.toggle('is-active', i + 1 === state.step));
    prevBtn.disabled = state.step === 1;
    nextBtn.disabled = state.step === 3;
    qEl.textContent = cfg.q;

    choicesEl.innerHTML = '';
    cfg.choices.forEach(ch => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ck-ui-choice' + (state.guess === ch.id ? ' is-selected' : '');
      b.textContent = ch.label;
      b.disabled = state.phase !== 'guess';
      b.addEventListener('click', () => onGuess(ch.id), { signal });
      choicesEl.appendChild(b);
    });

    const showOps = state.phase !== 'guess';
    opsEl.classList.toggle('is-hidden', !showOps);
    opsEl.innerHTML = '';
    if (showOps) {
      const op = document.createElement('button');
      op.type = 'button';
      op.className = 'ck-ui-op' + ((state.demo.active || (state.step === 2 && state.cloudTarget > 0.5)) ? ' is-on' : '');
      if (state.step === 2) {
        op.textContent = state.cloudTarget > 0.5 ? '☁️ 雲飄走了' : '☁️ 雲飄來';
      } else if (state.step === 3) {
        op.textContent = state.days >= 3 ? '🔁 再過一天' : `☀️ 過一天（${state.days}/3）`;
      } else {
        op.textContent = `▶ ${cfg.opLabel}`;
      }
      op.disabled = state.demo.active;
      op.addEventListener('click', () => runPrimaryOp(), { signal });
      opsEl.appendChild(op);
    }

    const showRes = state.phase === 'result';
    resHead.classList.toggle('is-hidden', !showRes);
    resBody.classList.toggle('is-hidden', !showRes);
    quoteEl.classList.toggle('is-hidden', !showRes);
    badgeEl.classList.toggle('is-hidden', !(state.step === 3 && state.days >= 3));
    if (showRes) {
      const ok = state.guess === cfg.answer;
      resHead.textContent = ok ? cfg.rightText : cfg.wrongText;
      resBody.textContent = cfg.result;
      quoteEl.textContent = cfg.quote;
    }

    retryBtn.classList.toggle('is-hidden', state.phase === 'guess');
    updateDayBar();
    updateMuteIcon();
  }

  function setStep(n) {
    const step = clamp(Math.round(n), 1, 3);
    state.step = step;
    state.phase = 'guess';
    state.guess = null;
    state.demo.active = false;
    state.dragging = false;
    state.completedDragDay = false;
    state.cloudTarget = 0;
    state.cloudCover = 0;
    state.tempHist = [];
    if (step === 1) {
      state.sunAngle = -0.18;
      state.temp = 0.14;
    } else if (step === 2) {
      state.sunAngle = 0.5;
      state.temp = 0.84;
    } else {
      state.sunAngle = -0.15;
      state.temp = 0.16;
    }
    renderUI();
  }

  function onGuess(id) {
    if (state.phase !== 'guess') return;
    state.guess = id;
    state.phase = 'act';
    playTone(520, 0.14, 0.08, 'triangle', 680);
    renderUI();
  }

  function finishResult() {
    if (state.phase === 'result') {
      renderUI();
      return;
    }
    state.phase = 'result';
    const g = geo();
    burst(g.cx, g.horizonY - g.ry * 0.65, 16, '#f4b942');
    playTone(523, 0.12, 0.08);
    setTimeout(() => playTone(659, 0.16, 0.08), 110);
    renderUI();
  }

  function runPrimaryOp() {
    if (state.phase === 'guess') return;
    const g = geo();
    if (state.step === 1) {
      state.demo = { active: true, t: 0, dur: 8, kind: 'step1' };
      state.sunAngle = -0.12;
      state.temp = 0.15;
      addPop('升起！', g.cx - g.rx * 0.75, g.horizonY - 40, '#e58a2b');
      playTone(392, 0.25, 0.07, 'sine', 660);
      renderUI();
    } else if (state.step === 2) {
      const cover = state.cloudTarget < 0.5;
      state.cloudTarget = cover ? 1 : 0;
      addPop(cover ? '呼～' : '亮起來！', g.cx, g.horizonY - g.ry * 0.9, '#4c6670');
      playTone(cover ? 310 : 560, 0.22, 0.06, 'sine', cover ? 240 : 720);
      if (cover && state.phase === 'act') {
        finishResult();
      } else {
        renderUI();
      }
    } else if (state.step === 3) {
      state.demo = { active: true, t: 0, dur: 6, kind: 'step3' };
      state.sunAngle = -0.14;
      state.temp = 0.16;
      state.tempHist = [];
      addPop('新的一天！', g.cx - g.rx * 0.55, g.horizonY - 48, '#e58a2b');
      playTone(440, 0.2, 0.07, 'sine', 587);
      renderUI();
    }
  }

  function drawSky(g) {
    const a = state.sunAngle;
    const sunH = a >= 0 && a <= 1 ? Math.sin(Math.PI * a) : 0;
    const dayF = clamp((a + 0.12) / 0.24, 0, 1) * clamp((1.12 - a) / 0.24, 0, 1);
    const duskF = dayF * Math.pow(1 - sunH, 1.8);

    const nightTop = [18, 30, 68], nightBot = [40, 58, 108];
    const dayTop = [78, 168, 224], dayBot = [194, 232, 248];
    const duskTop = [128, 118, 168], duskBot = [248, 174, 118];

    let top = lerpColor(nightTop, dayTop, dayF);
    let bot = lerpColor(nightBot, dayBot, dayF);
    if (duskF > 0.02) {
      top = lerpColor([lerp(nightTop[0], dayTop[0], dayF), lerp(nightTop[1], dayTop[1], dayF), lerp(nightTop[2], dayTop[2], dayF)], duskTop, duskF * 0.65);
      bot = lerpColor([lerp(nightBot[0], dayBot[0], dayF), lerp(nightBot[1], dayBot[1], dayF), lerp(nightBot[2], dayBot[2], dayF)], duskBot, duskF * 0.85);
    }

    const grad = c2d.createLinearGradient(0, 0, 0, g.horizonY);
    grad.addColorStop(0, top);
    grad.addColorStop(1, bot);
    c2d.fillStyle = grad;
    c2d.fillRect(0, 0, g.w, g.horizonY + 2);

    if (state.cloudCover > 0.01) {
      c2d.fillStyle = `rgba(92, 110, 128, ${state.cloudCover * 0.28})`;
      c2d.fillRect(0, 0, g.w, g.horizonY + 2);
    }

    const nightAlpha = clamp(1 - dayF * 1.4, 0, 1);
    if (nightAlpha > 0.05) {
      stars.forEach(s => {
        const tw = reducedMotion ? 1 : 0.6 + 0.4 * Math.sin(state.time * 2.5 + s.p);
        c2d.fillStyle = `rgba(255,250,210,${nightAlpha * tw})`;
        c2d.beginPath();
        c2d.arc(s.x * g.w, s.y * g.horizonY, s.r, 0, Math.PI * 2);
        c2d.fill();
      });
      const mx = g.cx + g.rx * 0.62, my = g.h * 0.20;
      c2d.save();
      c2d.globalAlpha = nightAlpha;
      c2d.fillStyle = '#fff3b8';
      c2d.beginPath();
      c2d.arc(mx, my, g.narrow ? 16 : 21, 0, Math.PI * 2);
      c2d.fill();
      c2d.fillStyle = top;
      c2d.beginPath();
      c2d.arc(mx + 8, my - 5, g.narrow ? 14 : 18, 0, Math.PI * 2);
      c2d.fill();
      c2d.restore();
    }
  }

  function drawArcAndLabels(g) {
    c2d.save();
    c2d.setLineDash([7, 7]);
    c2d.lineWidth = 2.5;
    c2d.strokeStyle = isDayNow() ? 'rgba(255,255,255,0.65)' : 'rgba(255,240,190,0.42)';
    c2d.beginPath();
    c2d.ellipse(g.cx, g.horizonY, g.rx, g.ry, 0, Math.PI, 0, false);
    c2d.stroke();
    c2d.setLineDash([]);

    const fontSize = g.narrow ? 20 : 24;
    const tagW = g.narrow ? 48 : 54;
    const tagH = g.narrow ? 34 : 38;
    const tagR = tagH / 2;
    c2d.font = `800 ${fontSize}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
    c2d.textAlign = 'center';
    c2d.textBaseline = 'middle';

    const drawTag = (txt, x) => {
      const y = g.horizonY + 26;
      c2d.fillStyle = 'rgba(255,255,255,0.96)';
      c2d.strokeStyle = '#1f555c';
      c2d.lineWidth = 2.5;
      c2d.beginPath();
      c2d.roundRect(x - tagW / 2, y - tagH / 2, tagW, tagH, tagR);
      c2d.fill();
      c2d.stroke();
      c2d.fillStyle = '#1f3436';
      c2d.fillText(txt, x, y + 1);
    };
    const eastX = Math.max(tagW / 2 + 8, g.cx - g.rx);
    const westX = Math.min(g.thermX - tagW / 2 - 10, g.cx + g.rx);
    drawTag('東', eastX);
    drawTag('西', westX);
    c2d.restore();
  }

  function drawSun(g) {
    if (state.sunAngle < -0.14 || state.sunAngle > 1.14) return;
    const p = sunPos(state.sunAngle);
    const r = g.narrow ? 26 : 32;
    c2d.save();
    c2d.beginPath();
    c2d.rect(0, 0, g.w, g.horizonY);
    c2d.clip();

    const glowAlpha = lerp(0.55, 0.22, state.cloudCover);
    const halo = c2d.createRadialGradient(p.x, p.y, r * 0.4, p.x, p.y, r * 2.5);
    halo.addColorStop(0, `rgba(255, 224, 110, ${glowAlpha})`);
    halo.addColorStop(1, 'rgba(255, 224, 110, 0)');
    c2d.fillStyle = halo;
    c2d.beginPath();
    c2d.arc(p.x, p.y, r * 2.5, 0, Math.PI * 2);
    c2d.fill();

    c2d.translate(p.x, p.y);
    c2d.rotate(reducedMotion ? 0 : state.time * 0.35);
    c2d.strokeStyle = state.sunAngle < 0.14 || state.sunAngle > 0.86 ? '#f59f45' : '#ffd24c';
    c2d.lineWidth = 4;
    c2d.lineCap = 'round';
    for (let i = 0; i < 10; i++) {
      const ang = (Math.PI * 2 * i) / 10;
      c2d.beginPath();
      c2d.moveTo(Math.cos(ang) * (r + 5), Math.sin(ang) * (r + 5));
      c2d.lineTo(Math.cos(ang) * (r + 13), Math.sin(ang) * (r + 13));
      c2d.stroke();
    }

    const sg = c2d.createRadialGradient(-r * 0.28, -r * 0.28, r * 0.15, 0, 0, r);
    sg.addColorStop(0, '#fff7be');
    sg.addColorStop(0.55, '#ffd447');
    sg.addColorStop(1, '#f49d37');
    c2d.fillStyle = sg;
    c2d.beginPath();
    c2d.arc(0, 0, r, 0, Math.PI * 2);
    c2d.fill();

    if (state.step === 1 && state.phase !== 'guess' && !state.demo.active) {
      c2d.strokeStyle = 'rgba(255,255,255,0.85)';
      c2d.lineWidth = 2.5;
      c2d.beginPath();
      c2d.arc(0, 0, r + 4, 0, Math.PI * 2);
      c2d.stroke();
    }
    c2d.restore();
  }

  function drawCloud(g) {
    const bx = ((state.time * 10) % (g.w + 140)) - 70;
    const by = g.h * 0.20;
    c2d.save();
    c2d.globalAlpha = isDayNow() ? 0.55 : 0.14;
    c2d.fillStyle = '#ffffff';
    c2d.beginPath();
    c2d.arc(bx, by, 18, 0, Math.PI * 2);
    c2d.arc(bx + 18, by - 7, 22, 0, Math.PI * 2);
    c2d.arc(bx + 38, by, 16, 0, Math.PI * 2);
    c2d.fill();
    c2d.restore();

    if (state.cloudCover < 0.01) return;
    const p = sunPos(0.5);
    const x = lerp(-120, p.x, state.cloudCover);
    const y = p.y + (reducedMotion ? 0 : Math.sin(state.time * 1.4) * 3);
    c2d.save();
    if (state.cloudCover > 0.35) {
      const rayA = (state.cloudCover - 0.35) * 0.55;
      c2d.fillStyle = `rgba(255, 238, 158, ${rayA})`;
      for (let i = -2; i <= 2; i++) {
        c2d.beginPath();
        c2d.moveTo(x + i * 16, y + 6);
        c2d.lineTo(x + i * 32 - 12, g.horizonY);
        c2d.lineTo(x + i * 32 + 12, g.horizonY);
        c2d.closePath();
        c2d.fill();
      }
    }
    c2d.fillStyle = `rgba(255, 245, 200, ${0.75 * state.cloudCover})`;
    c2d.beginPath();
    c2d.ellipse(x, y + 2, 74, 42, 0, 0, Math.PI * 2);
    c2d.fill();

    const cg = c2d.createLinearGradient(x, y - 42, x, y + 36);
    cg.addColorStop(0, '#cfdbe2');
    cg.addColorStop(1, '#7c8f99');
    c2d.fillStyle = cg;
    c2d.beginPath();
    c2d.arc(x - 36, y + 6, 28, 0, Math.PI * 2);
    c2d.arc(x - 8, y - 16, 36, 0, Math.PI * 2);
    c2d.arc(x + 28, y - 6, 31, 0, Math.PI * 2);
    c2d.arc(x + 48, y + 10, 22, 0, Math.PI * 2);
    c2d.fillRect(x - 36, y + 4, 84, 30);
    c2d.fill();
    c2d.restore();
  }

  function drawLandscape(g) {
    const dayF = isDayNow() ? lerp(1, 0.85, state.cloudCover) : 0.48;
    c2d.fillStyle = lerpColor([48, 72, 92], [134, 192, 160], dayF);
    c2d.beginPath();
    c2d.moveTo(0, g.horizonY);
    c2d.quadraticCurveTo(g.w * 0.28, g.horizonY - g.h * 0.14, g.w * 0.56, g.horizonY);
    c2d.quadraticCurveTo(g.w * 0.78, g.horizonY - g.h * 0.10, g.w, g.horizonY - 8);
    c2d.lineTo(g.w, g.horizonY + 4);
    c2d.lineTo(0, g.horizonY + 4);
    c2d.closePath();
    c2d.fill();

    const gg = c2d.createLinearGradient(0, g.horizonY, 0, g.h);
    gg.addColorStop(0, lerpColor([44, 72, 60], [118, 186, 112], dayF));
    gg.addColorStop(1, lerpColor([30, 52, 44], [86, 150, 84], dayF));
    c2d.fillStyle = gg;
    c2d.fillRect(0, g.horizonY, g.w, g.h - g.horizonY);

    const hx = g.cx - (g.narrow ? 72 : 98);
    const hy = g.horizonY + 6;
    const hw = g.narrow ? 68 : 82;
    const hh = g.narrow ? 44 : 52;
    c2d.fillStyle = 'rgba(0,0,0,0.14)';
    c2d.beginPath();
    c2d.ellipse(hx + hw / 2, hy + 4, hw * 0.62, 7, 0, 0, Math.PI * 2);
    c2d.fill();
    c2d.fillStyle = lerpColor([142, 136, 126], [250, 240, 224], dayF);
    c2d.fillRect(hx, hy - hh, hw, hh);
    c2d.fillStyle = lerpColor([110, 62, 54], [220, 108, 86], dayF);
    c2d.beginPath();
    c2d.moveTo(hx - 8, hy - hh);
    c2d.lineTo(hx + hw / 2, hy - hh - 28);
    c2d.lineTo(hx + hw + 8, hy - hh);
    c2d.closePath();
    c2d.fill();
    c2d.fillStyle = '#8d5b3c';
    c2d.beginPath();
    c2d.roundRect(hx + hw * 0.18, hy - 28, 18, 28, [6, 6, 0, 0]);
    c2d.fill();
    const lit = !isDayNow() || state.sunAngle < 0.08 || state.sunAngle > 0.92;
    c2d.fillStyle = lit ? '#ffe07d' : '#a9d6e5';
    c2d.strokeStyle = '#6c4f3d';
    c2d.lineWidth = 2;
    c2d.fillRect(hx + hw * 0.56, hy - hh + 14, 22, 18);
    c2d.strokeRect(hx + hw * 0.56, hy - hh + 14, 22, 18);

    const tx = g.cx + (g.narrow ? 48 : 80);
    const ty = g.horizonY + 8;
    const sway = reducedMotion ? 0 : Math.sin(state.time * 1.6) * 2.5;
    c2d.fillStyle = '#7c5338';
    c2d.fillRect(tx - 6, ty - 42, 12, 42);
    c2d.fillStyle = lerpColor([38, 76, 52], [82, 166, 98], dayF);
    c2d.beginPath();
    c2d.arc(tx + sway, ty - 56, 24, 0, Math.PI * 2);
    c2d.arc(tx - 15 + sway, ty - 44, 17, 0, Math.PI * 2);
    c2d.arc(tx + 15 + sway, ty - 44, 17, 0, Math.PI * 2);
    c2d.fill();

    const kx = g.cx + (g.narrow ? 4 : 18);
    const ky = g.horizonY + 18;
    const tailWag = reducedMotion ? 0 : Math.sin(state.time * 3.5) * 6;
    c2d.save();
    c2d.strokeStyle = '#e59a5c';
    c2d.lineWidth = 4;
    c2d.lineCap = 'round';
    c2d.beginPath();
    c2d.moveTo(kx + 11, ky - 4);
    c2d.quadraticCurveTo(kx + 22, ky - 14 + tailWag * 0.4, kx + 18, ky - 20 + tailWag * 0.6);
    c2d.stroke();
    c2d.fillStyle = '#f2a86b';
    c2d.beginPath();
    c2d.ellipse(kx, ky - 5, 12, 8, 0, 0, Math.PI * 2);
    c2d.fill();
    c2d.beginPath();
    c2d.arc(kx - 10, ky - 13, 8, 0, Math.PI * 2);
    c2d.fill();
    c2d.beginPath();
    c2d.moveTo(kx - 16, ky - 18); c2d.lineTo(kx - 15, ky - 25); c2d.lineTo(kx - 10, ky - 20);
    c2d.moveTo(kx - 9, ky - 20); c2d.lineTo(kx - 5, ky - 25); c2d.lineTo(kx - 4, ky - 18);
    c2d.fill();
    const blink = !reducedMotion && Math.sin(state.time * 1.1) > 0.96;
    c2d.fillStyle = '#1f3436';
    if (blink) {
      c2d.fillRect(kx - 14, ky - 13, 3, 1);
      c2d.fillRect(kx - 9, ky - 13, 3, 1);
    } else {
      c2d.beginPath();
      c2d.arc(kx - 12.5, ky - 13, 1.3, 0, Math.PI * 2);
      c2d.arc(kx - 7.5, ky - 13, 1.3, 0, Math.PI * 2);
      c2d.fill();
    }
    c2d.restore();
  }

  function drawThermometer(g) {
    const x = g.thermX, y = g.thermY, w = g.thermW, h = g.thermH;
    const cx = x + w / 2;
    const bulbR = w * 0.42;
    const tubeW = w * 0.34;
    const tubeTop = y + 18;
    const tubeBot = y + h - bulbR - 8;

    c2d.save();
    c2d.fillStyle = 'rgba(255,255,255,0.92)';
    c2d.strokeStyle = '#d7e6e8';
    c2d.lineWidth = 2;
    c2d.beginPath();
    c2d.roundRect(x, y, w, h, 16);
    c2d.fill();
    c2d.stroke();

    c2d.fillStyle = '#eef4f5';
    c2d.strokeStyle = '#8aa1a6';
    c2d.lineWidth = 2;
    c2d.beginPath();
    c2d.roundRect(cx - tubeW / 2, tubeTop, tubeW, tubeBot - tubeTop + 10, tubeW / 2);
    c2d.fill();
    c2d.stroke();

    const t = clamp(state.temp, 0, 1);
    const col = lerpColor([70, 148, 224], [240, 88, 66], t);
    const fillH = Math.max(8, (tubeBot - tubeTop - 6) * t);
    c2d.fillStyle = col;
    c2d.beginPath();
    c2d.roundRect(cx - tubeW / 2 + 3, tubeBot - fillH, tubeW - 6, fillH + 10, (tubeW - 6) / 2);
    c2d.fill();

    c2d.beginPath();
    c2d.arc(cx, tubeBot + 10, bulbR - 4, 0, Math.PI * 2);
    c2d.fill();

    c2d.fillStyle = 'rgba(255,255,255,0.45)';
    c2d.beginPath();
    c2d.arc(cx - 5, tubeBot + 5, 4, 0, Math.PI * 2);
    c2d.fill();

    c2d.fillStyle = t > 0.5 ? '#c6462e' : '#2a6cb0';
    c2d.font = `700 ${g.narrow ? 14 : 16}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
    c2d.textAlign = 'center';
    c2d.fillText(t > 0.55 ? '暖' : '涼', cx, y + 12);
    c2d.restore();
  }

  function drawFX() {
    state.particles.forEach(p => {
      const a = 1 - p.life / p.max;
      c2d.fillStyle = p.color;
      c2d.globalAlpha = clamp(a, 0, 1);
      c2d.beginPath();
      c2d.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      c2d.fill();
    });
    c2d.globalAlpha = 1;
    state.pops.forEach(p => {
      const k = p.life / p.max;
      const scale = k < 0.25 ? 0.6 + k * 2 : 1.1 - (k - 0.25) * 0.2;
      c2d.save();
      c2d.globalAlpha = clamp(1 - k, 0, 1);
      c2d.translate(p.x, p.y - k * 26);
      c2d.scale(scale, scale);
      c2d.font = '800 22px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      c2d.textAlign = 'center';
      c2d.lineWidth = 4;
      c2d.strokeStyle = '#ffffff';
      c2d.strokeText(p.text, 0, 0);
      c2d.fillStyle = p.color;
      c2d.fillText(p.text, 0, 0);
      c2d.restore();
    });
  }

  function draw() {
    const g = geo();
    c2d.save();
    if (state.shakeT > 0 && !reducedMotion) {
      c2d.translate(Math.sin(state.time * 50) * 5 * state.shakeT, 0);
    }
    drawSky(g);
    drawSun(g);
    drawCloud(g);
    drawLandscape(g);
    drawArcAndLabels(g);
    drawThermometer(g);
    drawFX();
    c2d.restore();
  }

  function tick(dtMs) {
    const dt = Math.min(dtMs / 1000, 0.05);
    state.time += dt;
    if (state.shakeT > 0) state.shakeT = Math.max(0, state.shakeT - dt * 3);

    state.cloudCover += (state.cloudTarget - state.cloudCover) * Math.min(1, dt * 3.5);

    if (state.demo.active) {
      state.demo.t += dt;
      const p = clamp(state.demo.t / state.demo.dur, 0, 1);
      if (state.demo.kind === 'step1') {
        state.sunAngle = lerp(-0.12, 1.12, p);
      } else if (state.demo.kind === 'step3') {
        state.sunAngle = lerp(-0.14, 1.16, p);
      }
      if (p >= 1) {
        state.demo.active = false;
        if (state.demo.kind === 'step1') {
          finishResult();
        } else if (state.demo.kind === 'step3') {
          state.days = Math.min(3, state.days + 1);
          const g = geo();
          addPop('完成一天！', g.cx, g.horizonY - g.ry * 0.5, '#e58a2b');
          finishResult();
        }
      }
    }

    const lagAngle = state.sunAngle - 0.14;
    const sunWarm = lagAngle >= 0 && lagAngle <= 1 ? Math.sin(Math.PI * lagAngle) : 0;
    const baseTarget = isDayNow() ? (0.28 + sunWarm * 0.66) : 0.14;
    const cloudDrop = isDayNow() ? state.cloudCover * 0.18 : 0;
    const targetTemp = clamp(baseTarget - cloudDrop, 0.10, 0.96);
    state.temp += (targetTemp - state.temp) * Math.min(1, dt * 1.9);

    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 120 * dt;
      if (p.life >= p.max) state.particles.splice(i, 1);
    }
    for (let i = state.pops.length - 1; i >= 0; i--) {
      state.pops[i].life += dt;
      if (state.pops[i].life >= state.pops[i].max) state.pops.splice(i, 1);
    }

    draw();
  }

  function resize() {
    const w = Math.max(280, Math.round(stage.clientWidth || 640));
    const ratio = w < 520 ? 0.66 : 0.54;
    const h = Math.round(clamp(w * ratio, 240, 520));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    state.w = w;
    state.h = h;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.height = h + 'px';
    c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function pointerToAngle(ev) {
    const rect = canvas.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    const y = ev.clientY - rect.top;
    const g = geo();
    const dx = x - g.cx;
    const dy = g.horizonY - y;
    const rad = Math.atan2(dy, dx);
    return clamp(1 - rad / Math.PI, -0.15, 1.15);
  }

  canvas.addEventListener('pointerdown', ev => {
    if (state.phase === 'guess' || state.demo.active || state.step !== 1) return;
    const rect = canvas.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    const y = ev.clientY - rect.top;
    const p = sunPos(state.sunAngle);
    if (Math.hypot(x - p.x, y - p.y) < 68 || state.sunAngle < 0) {
      state.dragging = true;
      try { canvas.setPointerCapture(ev.pointerId); } catch {}
      state.sunAngle = pointerToAngle(ev);
    }
  }, { signal });

  canvas.addEventListener('pointermove', ev => {
    if (!state.dragging) return;
    state.sunAngle = pointerToAngle(ev);
    if (state.sunAngle > 0.88 && !state.completedDragDay) {
      state.completedDragDay = true;
      finishResult();
    }
  }, { signal });

  const endDrag = () => { state.dragging = false; };
  canvas.addEventListener('pointerup', endDrag, { signal });
  canvas.addEventListener('pointercancel', endDrag, { signal });

  canvas.addEventListener('keydown', ev => {
    if (state.phase === 'guess') return;
    if (state.step === 1 && (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft')) {
      ev.preventDefault();
      state.sunAngle = clamp(state.sunAngle + (ev.key === 'ArrowRight' ? 0.08 : -0.08), -0.15, 1.15);
      if (state.sunAngle > 0.88 && !state.completedDragDay) {
        state.completedDragDay = true;
        finishResult();
      }
    } else if (ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      runPrimaryOp();
    }
  }, { signal });

  tabs.forEach(t => t.addEventListener('click', () => setStep(Number(t.dataset.step)), { signal }));
  prevBtn.addEventListener('click', () => setStep(state.step - 1), { signal });
  nextBtn.addEventListener('click', () => setStep(state.step + 1), { signal });
  retryBtn.addEventListener('click', () => setStep(state.step), { signal });
  muteBtn.addEventListener('click', () => {
    if (ctx?.audio?.setEnabled) ctx.audio.setEnabled(!ctx.audio.enabled);
    updateMuteIcon();
  }, { signal });

  const ro = new ResizeObserver(resize);
  ro.observe(stage);

  function reset() {
    state.days = 0;
    setStep(1);
    resize();
  }

  function destroy() {
    ro.disconnect();
  }

  (window.__labs ||= {})['L2_sunday'] = {
    setStep: n => setStep(n),
    setParam: (k, v) => {
      if (k === 'sunAngle') state.sunAngle = Number(v);
      if (k === 'cloudCover') { state.cloudCover = Number(v); state.cloudTarget = Number(v); }
      if (k === 'temp') state.temp = Number(v);
      if (k === 'days') { state.days = clamp(Number(v), 0, 3); updateDayBar(); }
      draw();
    },
    run: () => {
      if (state.phase === 'guess') onGuess(STEPS[state.step].answer);
      runPrimaryOp();
    },
    state: () => ({
      step: state.step,
      phase: state.phase,
      guess: state.guess,
      sunAngle: Number(state.sunAngle.toFixed(3)),
      isDay: isDayNow(),
      cloudCover: Number(state.cloudCover.toFixed(2)),
      temp: Number(state.temp.toFixed(2)),
      days: state.days
    })
  };

  if (ctx?.shot === 'poster') {
    state.step = 1;
    state.phase = 'act';
    state.sunAngle = 0.34;
    state.temp = 0.62;
    state.cloudCover = 0;
    state.days = 1;
    renderUI();
    resize();
  } else {
    setStep(1);
    resize();
  }

  if (ctx?.onTick) ctx.onTick(tick);

  return { reset, destroy };
}
