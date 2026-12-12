export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex:1;min-width:0;gap:4px}.lab .ck-ui-tab{flex:1;min-width:0;min-height:44px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lab .ck-ui-icon{flex:0 0 44px;width:44px;min-width:44px;height:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;border-radius:14px;overflow:hidden;border:1px solid var(--border);background:#0d1b2a;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-bottom{display:flex;flex-direction:column;gap:10px}@media (min-width:560px){.lab-bottom{flex-direction:row;align-items:stretch}.lab-msg{flex:1.35}.lab-ctrl{flex:1}}.lab-msg,.lab-ctrl{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;gap:10px}.lab-prompt{font-size:16px;font-weight:700;line-height:1.45;margin:0;color:var(--ink)}.lab-sub{font-size:15px;line-height:1.5;margin:4px 0 0;color:var(--ink)}.lab-quote{font-size:14px;line-height:1.5;margin:6px 0 0;padding:8px 10px;background:var(--primary-soft);border-left:3px solid var(--primary);border-radius:8px;color:var(--primary)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}.lab .ck-ui-choice{flex:1 1 auto;min-height:44px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.lab-ops{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-op,.lab .ck-ui-sec{flex:1 1 auto;min-height:44px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.lab .ck-ui-nav{display:flex;gap:8px;margin-top:auto}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1;min-height:44px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.lab-hidden{display:none !important}@media (max-width:520px){.lab{padding:8px}.lab .ck-ui-tabs{gap:3px}.lab .ck-ui-tab{font-size:12px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 查地球</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 查冥王星</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 自己分類</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換音效\" title=\"切換音效\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"行星檢查機實驗場景，可點擊或拖曳天體卡片，或按數字鍵 1 到 6 檢查天體，按 R 鍵重來\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-msg\" aria-live=\"polite\"><div><p class=\"lab-prompt\" data-prompt></p><p class=\"lab-sub lab-hidden\" data-sub></p><p class=\"lab-quote lab-hidden\" data-quote></p></div><div class=\"lab-choices\" data-choices></div></div><div class=\"lab-ctrl\"><div class=\"lab-ops\" data-ops><button type=\"button\" class=\"ck-ui-op\" data-demo>示範</button></div><button type=\"button\" class=\"ck-ui-sec\" data-retry>重來</button><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const BODIES = [
    { id: 'earth', zh: '地球', en: 'Earth', lights: [true, true, true], result: 'planet', basket: '行星' },
    { id: 'jupiter', zh: '木星', en: 'Jupiter', lights: [true, true, true], result: 'planet', basket: '行星' },
    { id: 'pluto', zh: '冥王星', en: 'Pluto', lights: [true, true, false], result: 'dwarf', basket: '矮行星' },
    { id: 'ceres', zh: '穀神星', en: 'Ceres', lights: [true, true, false], result: 'dwarf', basket: '矮行星' },
    { id: 'moon', zh: '月球', en: 'Moon', lights: [false, null, null], result: 'neither', basket: '都不是' },
    { id: 'asteroid', zh: '小行星', en: 'asteroid', lights: [true, false, null], result: 'neither', basket: '都不是' }
  ];

  const CONDITIONS = [
    '① 繞著太陽轉？',
    '② 形狀是圓的？',
    '③ 清除軌道附近的東西？'
  ];

  const BASKETS = [
    { key: 'planet', zh: '行星', en: 'planet', color: '#2ea87e', bg: '#163c37' },
    { key: 'dwarf', zh: '矮行星', en: 'dwarf planet', color: '#f0a830', bg: '#3e301c' },
    { key: 'neither', zh: '都不是', en: '', color: '#e06469', bg: '#3b2028' }
  ];

  const STEPS = {
    1: {
      allowed: ['earth'],
      question: '猜猜看：地球是行星嗎？三個條件都會通過嗎？',
      choices: [
        { id: 'planet', label: '🟢 三個都通過，是行星' },
        { id: 'dwarf', label: '🟡 少一個，是矮行星' },
        { id: 'neither', label: '🔴 都不是' }
      ],
      correctChoice: 'planet',
      actHint: '把「地球（Earth）」卡片點一下或拖進檢查機吧！（也可以按「示範」或數字鍵 1）',
      resultCorrect: '猜對了！三個燈都亮綠燈 → 地球是行星！',
      resultWrong: '再看看燈號：三個燈都亮綠燈 → 地球是行星！',
      quote: '課本說：「一個太空天體要被稱為行星，必須符合三個條件：1. 繞著太陽運轉；2. 外形是圓的；3. 清除軌道附近的其他物體。」'
    },
    2: {
      allowed: ['pluto'],
      question: '猜猜看：冥王星為什麼不再是行星？哪一關會亮紅燈？',
      choices: [
        { id: 'c1', label: '① 沒繞太陽轉' },
        { id: 'c2', label: '② 形狀不是圓的' },
        { id: 'c3', label: '③ 軌道清不乾淨' }
      ],
      correctChoice: 'c3',
      actHint: '把「冥王星（Pluto）」卡片放進檢查機看看！（或按「示範」／數字鍵 3）',
      resultCorrect: '答對了！前兩個綠燈，第三個紅燈：冥王星的重力不夠大，清不乾淨軌道上的冰塊和石塊 → 矮行星。',
      resultWrong: '看第三個燈！前兩個綠燈，第三個紅燈：冥王星的重力不夠大，清不乾淨軌道上的冰塊和石塊 → 矮行星。',
      quote: '課本說：「矮行星符合第1點和第2點，但不符合第3點。冥王星並沒有足夠的作用力來清除自己的鄰近軌道。」'
    },
    3: {
      allowed: ['earth', 'jupiter', 'pluto', 'ceres', 'moon', 'asteroid'],
      question: '猜猜看：剩下的 4 個天體裡，還有幾顆是真正的「行星」？',
      choices: [
        { id: 'one', label: '🪐 只有 1 顆（木星）' },
        { id: 'two', label: '🪐 有 2 顆' },
        { id: 'three', label: '🪐 有 3 顆' }
      ],
      correctChoice: 'one',
      actHint: '開放全部卡片了！把剩下的天體都放進檢查機分類吧（或按「示範」／數字鍵 1～6）。',
      resultCorrect: '太厲害了，全部都分類完成！地球和木星三個條件都通過，是行星！',
      resultWrong: '全部都分類完成！地球和木星三個條件都通過，是行星；冥王星和穀神星是矮行星，月球和小行星都不是。',
      quote: '結論：三個條件都要符合才是行星。2006 年科學家用這個規則，把冥王星改成矮行星，太陽系變成 8 顆行星。'
    }
  };

  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const stageEl = root.querySelector('.lab-stage');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const promptEl = root.querySelector('[data-prompt]');
  const subEl = root.querySelector('[data-sub]');
  const quoteEl = root.querySelector('[data-quote]');
  const choicesEl = root.querySelector('[data-choices]');
  const opsEl = root.querySelector('[data-ops]');
  const demoBtn = root.querySelector('[data-demo]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let step = 1;
  let phase = 'guess'; // 'guess' | 'act' | 'checking' | 'result'
  let selectedChoice = null;
  let checkedList = []; // [{id, lights:[true|false|null x3], result}]
  let time = 0;

  let activeCheck = null;
  let dragState = null;
  let particles = [];
  let popups = [];
  let stars = [];

  for (let i = 0; i < 42; i++) {
    stars.push({
      x: (i * 73) % 100 / 100,
      y: (i * 41 + 17) % 100 / 100,
      r: (i % 3) * 0.6 + 0.8,
      phase: i * 0.9
    });
  }

  let W = 680;
  let H = 400;
  let layout = {};

  function updateMuteIcon() {
    muteBtn.textContent = ctx.audio && ctx.audio.enabled ? '🔊' : '🔇';
  }

  function playTone(freq, type, dur, vol = 0.14, delay = 0) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    try {
      const ac = ctx.audio.context;
      if (ac.state === 'suspended') ac.resume();
      const t0 = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(vol, t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    } catch (_) {}
  }

  function playSound(kind) {
    if (kind === 'pick') {
      playTone(520, 'sine', 0.12, 0.12);
    } else if (kind === 'pass') {
      playTone(587.33, 'triangle', 0.18, 0.15);
      playTone(880, 'sine', 0.22, 0.12, 0.06);
    } else if (kind === 'fail') {
      playTone(220, 'sawtooth', 0.26, 0.13);
      playTone(175, 'triangle', 0.3, 0.14, 0.08);
    } else if (kind === 'land') {
      playTone(523.25, 'sine', 0.16, 0.13);
      playTone(659.25, 'sine', 0.16, 0.13, 0.07);
      playTone(783.99, 'sine', 0.25, 0.15, 0.14);
    }
  }

  function spawnParticles(x, y, color, count = 14) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const sp = 45 + Math.random() * 85;
      particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        r: 2.5 + Math.random() * 2.5,
        color,
        life: 0.55 + Math.random() * 0.25,
        maxLife: 0.8
      });
    }
  }

  function spawnPopup(x, y, text, color, drift = 24) {
    popups.push({ x, y, text, color, drift, life: 0.95, maxLife: 0.95 });
  }

  function wrapLines(text, maxWidth) {
    if (!text) return [];
    const lines = [];
    let current = '';
    for (const ch of text) {
      const test = current + ch;
      if (g.measureText(test).width > maxWidth && current.length > 0) {
        lines.push(current);
        current = ch;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function drawWrappedText(text, x, y, maxWidth, lineHeight, align = 'left', baseline = 'middle') {
    const lines = wrapLines(text, maxWidth);
    g.textAlign = align;
    g.textBaseline = baseline;
    const totalH = (lines.length - 1) * lineHeight;
    let startY = y;
    if (baseline === 'middle') startY = y - totalH / 2;
    else if (baseline === 'bottom') startY = y - totalH;
    lines.forEach((ln, i) => {
      g.fillText(ln, x, startY + i * lineHeight);
    });
    return lines.length;
  }

  function computeLayout() {
    const rect = stageEl.getBoundingClientRect();
    W = Math.max(300, Math.floor(rect.width || 680));
    const isNarrow = W < 560;
    H = isNarrow ? 520 : Math.min(430, Math.max(340, Math.round(W * 0.58)));

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.height = H + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (isNarrow) {
      const pad = 8;
      const cardsH = 122;
      const basketsH = 118;
      const machineY = pad + cardsH + 8;
      const machineH = H - cardsH - basketsH - pad * 2 - 16;
      const basketsY = machineY + machineH + 8;

      const cardW = Math.floor((W - pad * 2 - 12) / 3);
      const cardH = Math.floor((cardsH - 6) / 2);
      const cardRects = BODIES.map((b, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        return {
          id: b.id,
          x: pad + col * (cardW + 6),
          y: pad + row * (cardH + 6),
          w: cardW,
          h: cardH
        };
      });

      const machine = { x: pad, y: machineY, w: W - pad * 2, h: machineH };
      const monW = Math.round(machine.w * 0.37);
      const monitor = {
        x: machine.x + 8,
        y: machine.y + 28,
        w: monW,
        h: machine.h - 36
      };
      const lightsArea = {
        x: monitor.x + monitor.w + 8,
        y: machine.y + 28,
        w: machine.w - monW - 24,
        h: machine.h - 36
      };

      const bW = Math.floor((W - pad * 2 - 12) / 3);
      const basketRects = BASKETS.map((bk, i) => ({
        key: bk.key,
        x: pad + i * (bW + 6),
        y: basketsY,
        w: bW,
        h: basketsH
      }));

      layout = { isNarrow, cardRects, machine, monitor, lightsArea, basketRects };
    } else {
      const pad = 12;
      const leftW = Math.round(W * 0.28);
      const rightW = Math.round(W * 0.25);
      const midW = W - leftW - rightW - pad * 4;

      const cardW = Math.floor((leftW - 6) / 2);
      const cardH = Math.floor((H - pad * 2 - 28 - 12) / 3);
      const cardRects = BODIES.map((b, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        return {
          id: b.id,
          x: pad + col * (cardW + 6),
          y: pad + 26 + row * (cardH + 6),
          w: cardW,
          h: cardH
        };
      });

      const machine = { x: pad * 2 + leftW, y: pad, w: midW, h: H - pad * 2 };
      const monH = Math.round(machine.h * 0.43);
      const monitor = {
        x: machine.x + 12,
        y: machine.y + 30,
        w: machine.w - 24,
        h: monH
      };
      const lightsArea = {
        x: machine.x + 12,
        y: monitor.y + monitor.h + 10,
        w: machine.w - 24,
        h: machine.h - monH - 50
      };

      const bH = Math.floor((H - pad * 2 - 28 - 12) / 3);
      const basketRects = BASKETS.map((bk, i) => ({
        key: bk.key,
        x: W - pad - rightW,
        y: pad + 26 + i * (bH + 6),
        w: rightW,
        h: bH
      }));

      layout = { isNarrow, cardRects, machine, monitor, lightsArea, basketRects };
    }
  }

  function isBodyChecked(id) {
    return checkedList.some(c => c.id === id);
  }

  function isBodyAllowed(id) {
    if (phase !== 'act') return false;
    if (isBodyChecked(id)) return false;
    return STEPS[step].allowed.includes(id);
  }

  function isStepComplete() {
    const allowed = STEPS[step].allowed;
    return allowed.every(id => isBodyChecked(id));
  }

  function updateUI() {
    tabBtns.forEach(btn => {
      const s = Number(btn.dataset.step);
      const active = s === step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    const cfg = STEPS[step];
    choicesEl.innerHTML = '';

    if (phase === 'guess') {
      promptEl.textContent = cfg.question;
      subEl.classList.add('lab-hidden');
      quoteEl.classList.add('lab-hidden');
      opsEl.classList.add('lab-hidden');
      retryBtn.classList.add('lab-hidden');

      cfg.choices.forEach(ch => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice';
        if (selectedChoice === ch.id) b.classList.add('is-selected');
        b.textContent = ch.label;
        b.addEventListener('click', () => {
          selectedChoice = ch.id;
          phase = 'act';
          playSound('pick');
          updateUI();
        }, { signal: ctx.signal });
        choicesEl.appendChild(b);
      });
    } else if (phase === 'act' || phase === 'checking') {
      promptEl.textContent = phase === 'checking'
        ? `正在檢查「${activeCheck.body.zh}（${activeCheck.body.en}）」的三個條件……`
        : cfg.actHint;
      subEl.classList.add('lab-hidden');
      quoteEl.classList.add('lab-hidden');
      opsEl.classList.remove('lab-hidden');
      retryBtn.classList.remove('lab-hidden');
      demoBtn.disabled = phase === 'checking' || isStepComplete();
    } else if (phase === 'result') {
      const gotRight = selectedChoice === cfg.correctChoice;
      promptEl.textContent = gotRight ? cfg.resultCorrect : cfg.resultWrong;
      subEl.classList.add('lab-hidden');
      quoteEl.textContent = cfg.quote;
      quoteEl.classList.remove('lab-hidden');
      opsEl.classList.remove('lab-hidden');
      retryBtn.classList.remove('lab-hidden');
      demoBtn.disabled = true;
    }

    prevBtn.disabled = step <= 1;
    nextBtn.disabled = step >= 3;
  }

  function startInspection(bodyId) {
    if (phase !== 'act') return;
    const body = BODIES.find(b => b.id === bodyId);
    if (!body || !isBodyAllowed(bodyId)) return;

    const cardR = layout.cardRects.find(r => r.id === bodyId);
    const startX = cardR ? cardR.x + cardR.w / 2 : layout.machine.x;
    const startY = cardR ? cardR.y + cardR.h / 2 : layout.machine.y;
    const mon = layout.monitor;

    phase = 'checking';
    activeCheck = {
      body,
      stage: 'enter',
      timer: 0,
      litCount: 0,
      visibleLights: [null, null, null],
      startX,
      startY,
      curX: startX,
      curY: startY,
      targetX: mon.x + mon.w * 0.5,
      targetY: mon.y + mon.h * 0.5
    };
    playSound('pick');
    updateUI();
  }

  function finishCurrentInspection() {
    if (!activeCheck) return;
    const b = activeCheck.body;
    const bRect = layout.basketRects.find(r => r.key === b.result);
    checkedList = checkedList.filter(c => c.id !== b.id);
    checkedList.push({
      id: b.id,
      lights: [...b.lights],
      result: b.basket
    });
    if (bRect) {
      const bkInfo = BASKETS.find(x => x.key === b.result);
      spawnParticles(bRect.x + bRect.w / 2, bRect.y + bRect.h / 2, bkInfo.color, 16);
    }
    const mon = layout.monitor;
    spawnPopup(mon.x + mon.w / 2, mon.y + mon.h - 14, `${b.zh} → ${b.basket}！`, '#fef08a', 6);
    playSound('land');

    if (isStepComplete()) {
      phase = 'result';
      activeCheck.stage = 'hold';
      activeCheck.visibleLights = [...b.lights];
    } else {
      phase = 'act';
      activeCheck.stage = 'hold';
      activeCheck.visibleLights = [...b.lights];
    }
    updateUI();
  }

  function tickInspection(dtSec) {
    if (!activeCheck || activeCheck.stage === 'hold') return;
    activeCheck.timer += dtSec;

    if (activeCheck.stage === 'enter') {
      const t = Math.min(1, activeCheck.timer / 0.35);
      const ease = 1 - Math.pow(1 - t, 3);
      activeCheck.curX = activeCheck.startX + (activeCheck.targetX - activeCheck.startX) * ease;
      activeCheck.curY = activeCheck.startY + (activeCheck.targetY - activeCheck.startY) * ease;
      if (t >= 1) {
        activeCheck.stage = 'lights';
        activeCheck.timer = 0;
      }
    } else if (activeCheck.stage === 'lights') {
      const stepDur = 0.6;
      const idx = Math.floor(activeCheck.timer / stepDur);
      if (idx > activeCheck.litCount && activeCheck.litCount < 3) {
        const i = activeCheck.litCount;
        const val = activeCheck.body.lights[i];
        activeCheck.visibleLights[i] = val;
        activeCheck.litCount++;
        const lPos = getLightCenter(i);
        if (val === true) {
          playSound('pass');
          spawnParticles(lPos.x, lPos.y, '#38d399', 10);
          spawnPopup(lPos.x + 28, lPos.y - 10, '叮！✓', '#6ee7b7');
        } else if (val === false) {
          playSound('fail');
          spawnParticles(lPos.x, lPos.y, '#f87171', 12);
          spawnPopup(lPos.x + 28, lPos.y - 10, '咚！✗', '#fca5a5');
        }
      }
      const hasFailed = activeCheck.visibleLights.includes(false);
      const doneTime = hasFailed ? (activeCheck.litCount * stepDur + 0.55) : (3 * stepDur + 0.35);
      if (activeCheck.timer >= doneTime) {
        activeCheck.stage = 'fly';
        activeCheck.timer = 0;
        const bRect = layout.basketRects.find(r => r.key === activeCheck.body.result);
        activeCheck.startX = activeCheck.curX;
        activeCheck.startY = activeCheck.curY;
        activeCheck.targetX = bRect ? bRect.x + bRect.w / 2 : layout.machine.x + layout.machine.w;
        activeCheck.targetY = bRect ? bRect.y + bRect.h / 2 : layout.machine.y + layout.machine.h;
      }
    } else if (activeCheck.stage === 'fly') {
      const t = Math.min(1, activeCheck.timer / 0.42);
      const ease = t * t * (3 - 2 * t);
      activeCheck.curX = activeCheck.startX + (activeCheck.targetX - activeCheck.startX) * ease;
      activeCheck.curY = activeCheck.startY + (activeCheck.targetY - activeCheck.startY) * ease - Math.sin(t * Math.PI) * 32;
      if (t >= 1) {
        finishCurrentInspection();
      }
    }
  }

  function getLightCenter(idx) {
    const la = layout.lightsArea;
    const rowH = la.h / 3;
    const r = Math.min(17, Math.max(12, rowH * 0.28));
    return {
      x: la.x + r + 6,
      y: la.y + rowH * idx + rowH * 0.5,
      r
    };
  }

  function drawBodyIcon(id, cx, cy, r) {
    g.save();
    g.translate(cx, cy);

    if (id === 'earth') {
      const grad = g.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
      grad.addColorStop(0, '#60c5ff');
      grad.addColorStop(0.7, '#2574d4');
      grad.addColorStop(1, '#123d7a');
      g.fillStyle = grad;
      g.beginPath();
      g.arc(0, 0, r, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = '#4cc378';
      g.beginPath();
      g.ellipse(-r * 0.25, -r * 0.15, r * 0.36, r * 0.24, -0.3, 0, Math.PI * 2);
      g.ellipse(r * 0.28, r * 0.2, r * 0.28, r * 0.32, 0.4, 0, Math.PI * 2);
      g.fill();

      g.strokeStyle = 'rgba(255,255,255,0.75)';
      g.lineWidth = Math.max(1.5, r * 0.12);
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(-r * 0.45, r * 0.25);
      g.quadraticCurveTo(0, r * 0.1, r * 0.4, r * 0.32);
      g.stroke();
    } else if (id === 'jupiter') {
      const grad = g.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
      grad.addColorStop(0, '#fff1d6');
      grad.addColorStop(0.75, '#d99b66');
      grad.addColorStop(1, '#8c5327');
      g.fillStyle = grad;
      g.beginPath();
      g.arc(0, 0, r, 0, Math.PI * 2);
      g.fill();

      g.save();
      g.clip();
      const bands = [
        { y: -0.45, h: 0.18, c: '#c47243' },
        { y: -0.1, h: 0.22, c: '#e8c49a' },
        { y: 0.22, h: 0.2, c: '#b85d38' }
      ];
      bands.forEach(bd => {
        g.fillStyle = bd.c;
        g.fillRect(-r, r * bd.y, r * 2, r * bd.h);
      });
      g.fillStyle = '#d94e34';
      g.beginPath();
      g.ellipse(r * 0.26, r * 0.3, r * 0.26, r * 0.15, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    } else if (id === 'pluto') {
      const grad = g.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
      grad.addColorStop(0, '#f3e5d0');
      grad.addColorStop(0.75, '#bfa58a');
      grad.addColorStop(1, '#6e5949');
      g.fillStyle = grad;
      g.beginPath();
      g.arc(0, 0, r, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = 'rgba(255, 250, 242, 0.85)';
      g.beginPath();
      g.arc(-r * 0.12, r * 0.05, r * 0.22, 0, Math.PI * 2);
      g.arc(r * 0.14, r * 0.05, r * 0.22, 0, Math.PI * 2);
      g.moveTo(-r * 0.32, r * 0.14);
      g.lineTo(0, r * 0.48);
      g.lineTo(r * 0.34, r * 0.14);
      g.fill();
    } else if (id === 'ceres') {
      const grad = g.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
      grad.addColorStop(0, '#c2c7cc');
      grad.addColorStop(0.75, '#7e848c');
      grad.addColorStop(1, '#44484d');
      g.fillStyle = grad;
      g.beginPath();
      g.arc(0, 0, r, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = 'rgba(50,54,60,0.45)';
      g.beginPath();
      g.arc(-r * 0.3, -r * 0.2, r * 0.2, 0, Math.PI * 2);
      g.arc(r * 0.25, r * 0.3, r * 0.24, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(r * 0.15, -r * 0.15, r * 0.11, 0, Math.PI * 2);
      g.fill();
    } else if (id === 'moon') {
      const grad = g.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
      grad.addColorStop(0, '#fff9db');
      grad.addColorStop(0.75, '#d4ccb8');
      grad.addColorStop(1, '#7c7668');
      g.fillStyle = grad;
      g.beginPath();
      g.arc(0, 0, r, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = 'rgba(110, 104, 92, 0.45)';
      g.beginPath();
      g.arc(-r * 0.24, -r * 0.18, r * 0.24, 0, Math.PI * 2);
      g.arc(r * 0.22, r * 0.18, r * 0.28, 0, Math.PI * 2);
      g.arc(r * 0.18, -r * 0.32, r * 0.14, 0, Math.PI * 2);
      g.fill();
    } else if (id === 'asteroid') {
      const grad = g.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r * 1.1);
      grad.addColorStop(0, '#c79c77');
      grad.addColorStop(0.75, '#826148');
      grad.addColorStop(1, '#473325');
      g.fillStyle = grad;
      g.beginPath();
      const pts = [
        [0, -0.85], [0.65, -0.65], [1.0, -0.1], [0.8, 0.55],
        [0.2, 0.78], [-0.55, 0.68], [-0.98, 0.15], [-0.72, -0.55]
      ];
      pts.forEach(([px, py], i) => {
        if (i === 0) g.moveTo(px * r, py * r);
        else g.lineTo(px * r, py * r);
      });
      g.closePath();
      g.fill();

      g.fillStyle = 'rgba(45, 30, 20, 0.45)';
      g.beginPath();
      g.arc(-r * 0.25, -r * 0.1, r * 0.22, 0, Math.PI * 2);
      g.arc(r * 0.3, r * 0.18, r * 0.18, 0, Math.PI * 2);
      g.fill();
    }

    g.strokeStyle = 'rgba(255,255,255,0.28)';
    g.lineWidth = 1.2;
    g.stroke();
    g.restore();
  }

  function roundRect(x, y, w, h, rad) {
    const r = Math.min(rad, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }

  function drawScene() {
    const bgGrad = g.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, '#0f2035');
    bgGrad.addColorStop(0.55, '#172d46');
    bgGrad.addColorStop(1, '#1e3952');
    g.fillStyle = bgGrad;
    g.fillRect(0, 0, W, H);

    stars.forEach(st => {
      const twinkle = 0.45 + 0.55 * Math.sin(time * 2.2 + st.phase);
      g.fillStyle = `rgba(255, 250, 220, ${twinkle.toFixed(2)})`;
      g.beginPath();
      g.arc(st.x * W, st.y * H, st.r, 0, Math.PI * 2);
      g.fill();
    });

    if (!layout.isNarrow) {
      g.fillStyle = '#cde6ea';
      g.font = 'bold 14px system-ui, sans-serif';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.fillText('天體卡片（1～6）', layout.cardRects[0].x, 22);
      g.fillText('分類籃子', layout.basketRects[0].x, 22);
    }

    // 1. Draw Celestial Cards
    layout.cardRects.forEach((r, idx) => {
      const b = BODIES[idx];
      const checked = isBodyChecked(b.id);
      const allowed = isBodyAllowed(b.id);
      const isDragging = dragState && dragState.id === b.id;

      g.save();
      roundRect(r.x, r.y, r.w, r.h, 11);
      if (checked) {
        g.fillStyle = 'rgba(255,255,255,0.08)';
        g.strokeStyle = 'rgba(255,255,255,0.18)';
      } else if (allowed) {
        const pulse = 0.85 + 0.15 * Math.sin(time * 3.5 + idx);
        g.fillStyle = `rgba(244, 251, 252, ${pulse.toFixed(2)})`;
        g.strokeStyle = '#6ad4e0';
      } else {
        g.fillStyle = 'rgba(220, 232, 235, 0.22)';
        g.strokeStyle = 'rgba(255,255,255,0.15)';
      }
      g.lineWidth = allowed ? 2 : 1.2;
      g.fill();
      g.stroke();

      g.fillStyle = allowed ? '#1f555c' : 'rgba(255,255,255,0.35)';
      g.font = 'bold 13px system-ui, sans-serif';
      g.textAlign = 'left';
      g.textBaseline = 'top';
      g.fillText(String(idx + 1), r.x + 6, r.y + 4);

      if (!isDragging) {
        const iconR = Math.min(r.w, r.h) * (layout.isNarrow ? 0.24 : 0.23);
        const iconY = r.y + (layout.isNarrow ? r.h * 0.36 : r.h * 0.38);
        if (checked) g.globalAlpha = 0.35;
        else if (!allowed) g.globalAlpha = 0.45;
        drawBodyIcon(b.id, r.x + r.w / 2, iconY, iconR);
        g.globalAlpha = 1;
      }

      g.fillStyle = checked ? 'rgba(255,255,255,0.55)' : (allowed ? '#1f3436' : 'rgba(255,255,255,0.65)');
      g.font = 'bold 13px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'bottom';
      const label = `${b.zh}（${b.en}）`;
      g.fillText(label, r.x + r.w / 2, r.y + r.h - 4, r.w - 6);

      if (checked) {
        const res = checkedList.find(c => c.id === b.id);
        g.fillStyle = '#7ee8c7';
        g.font = 'bold 13px system-ui, sans-serif';
        g.textBaseline = 'top';
        g.fillText(`✓ ${res.result}`, r.x + r.w / 2, r.y + 4, r.w - 22);
      }
      g.restore();
    });

    // 2. Draw Planet Checker Machine
    const m = layout.machine;
    g.save();
    const mGrad = g.createLinearGradient(m.x, m.y, m.x, m.y + m.h);
    mGrad.addColorStop(0, '#27666e');
    mGrad.addColorStop(1, '#194349');
    roundRect(m.x, m.y, m.w, m.h, 14);
    g.fillStyle = mGrad;
    g.fill();
    g.strokeStyle = '#7ad4df';
    g.lineWidth = 2;
    g.stroke();

    g.fillStyle = '#ffffff';
    g.font = 'bold 14px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('🔍 行星檢查機', m.x + m.w / 2, m.y + 15);

    const mon = layout.monitor;
    roundRect(mon.x, mon.y, mon.w, mon.h, 10);
    g.fillStyle = '#09131f';
    g.fill();
    g.strokeStyle = '#4ea8b5';
    g.lineWidth = 1.5;
    g.stroke();

    drawMonitorContent(mon);

    // Three Condition Lights (wrapped text >= 14px, never squished)
    const la = layout.lightsArea;
    const visLights = activeCheck ? activeCheck.visibleLights : [null, null, null];
    CONDITIONS.forEach((condText, idx) => {
      const lc = getLightCenter(idx);
      const stateVal = visLights[idx];

      const rowY = la.y + (la.h / 3) * idx + 2;
      const rowH = la.h / 3 - 4;
      roundRect(la.x, rowY, la.w, rowH, 8);
      g.fillStyle = stateVal === true
        ? 'rgba(46, 168, 126, 0.25)'
        : stateVal === false
          ? 'rgba(224, 100, 105, 0.25)'
          : 'rgba(255, 255, 255, 0.08)';
      g.fill();

      g.save();
      g.beginPath();
      g.arc(lc.x, lc.y, lc.r, 0, Math.PI * 2);
      if (stateVal === true) {
        g.fillStyle = '#2ecc71';
        g.shadowColor = '#2ecc71';
        g.shadowBlur = 12;
      } else if (stateVal === false) {
        g.fillStyle = '#ff5e62';
        g.shadowColor = '#ff5e62';
        g.shadowBlur = 12;
      } else {
        g.fillStyle = '#4b6368';
      }
      g.fill();
      g.shadowBlur = 0;
      g.strokeStyle = 'rgba(255,255,255,0.6)';
      g.lineWidth = 1.5;
      g.stroke();

      g.fillStyle = '#ffffff';
      g.font = `bold ${Math.round(lc.r * 1.15)}px system-ui, sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      const sym = stateVal === true ? '✓' : stateVal === false ? '✗' : '—';
      g.fillText(sym, lc.x, lc.y + 1);
      g.restore();

      g.fillStyle = stateVal === null ? '#d7ecee' : '#ffffff';
      const fontSize = layout.isNarrow ? 14 : 15;
      g.font = `bold ${fontSize}px system-ui, sans-serif`;
      const textX = lc.x + lc.r + 7;
      const maxTW = la.x + la.w - textX - 5;
      drawWrappedText(condText, textX, lc.y, maxTW, fontSize + 3, 'left', 'middle');
    });
    g.restore();

    // 3. Draw Three Result Baskets
    layout.basketRects.forEach(br => {
      const bk = BASKETS.find(x => x.key === br.key);
      const items = checkedList.filter(c => c.result === bk.zh);

      g.save();
      roundRect(br.x, br.y, br.w, br.h, 12);
      g.fillStyle = bk.bg;
      g.fill();
      g.strokeStyle = bk.color;
      g.lineWidth = 2;
      g.stroke();

      // Basket header: allow wrapping on narrow width without shrinking font
      g.fillStyle = '#ffffff';
      g.font = 'bold 13px system-ui, sans-serif';
      const title = bk.en ? `${bk.zh}（${bk.en}）` : bk.zh;
      let headerLines;
      if (g.measureText(title).width <= br.w - 8 || !bk.en) {
        headerLines = drawWrappedText(title, br.x + br.w / 2, br.y + 6, br.w - 8, 15, 'center', 'top');
      } else {
        // Narrow: break between Chinese and English, and only at word boundaries
        const parts = [bk.zh];
        const en = `（${bk.en}）`;
        if (g.measureText(en).width <= br.w - 8) parts.push(en);
        else { const ws = bk.en.split(' '); parts.push('（' + ws[0]); parts.push(ws.slice(1).join(' ') + '）'); }
        g.textAlign = 'center'; g.textBaseline = 'top';
        parts.forEach((t, i) => g.fillText(t, br.x + br.w / 2, br.y + 6 + i * 15));
        headerLines = parts.length;
      }
      const headerBottom = br.y + 6 + headerLines * 15;

      if (items.length === 0) {
        g.fillStyle = 'rgba(255,255,255,0.45)';
        g.font = '13px system-ui, sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText('空籃子', br.x + br.w / 2, (headerBottom + br.y + br.h) * 0.5);
      } else {
        // Place each body side by side with its label directly under its icon
        const slotW = (br.w - 6) / items.length;
        const contentTop = headerBottom + 2;
        const contentH = br.y + br.h - contentTop - 3;
        const iconR = Math.min(12, contentH * 0.25);
        const iconY = contentTop + iconR + 2;
        const labelY = br.y + br.h - 4;

        items.forEach((it, idx) => {
          const ix = br.x + 3 + slotW * (idx + 0.5);
          drawBodyIcon(it.id, ix, iconY, iconR);
          const bInfo = BODIES.find(x => x.id === it.id);
          g.fillStyle = '#e8f6f8';
          g.font = 'bold 13px system-ui, sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'bottom';
          g.fillText(bInfo.zh, ix, labelY);
        });
      }
      g.restore();
    });

    // 4. Draw Flying / Dragged Card
    if (activeCheck && activeCheck.stage !== 'hold') {
      drawFloatingBody(activeCheck.body, activeCheck.curX, activeCheck.curY);
    }
    if (dragState) {
      const b = BODIES.find(x => x.id === dragState.id);
      if (b) drawFloatingBody(b, dragState.x, dragState.y);
    }

    // 5. Particles & Popups
    particles.forEach(p => {
      g.save();
      g.globalAlpha = Math.max(0, p.life / p.maxLife);
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });

    popups.forEach(pp => {
      g.save();
      const alpha = Math.min(1, (pp.life / pp.maxLife) * 1.4);
      g.globalAlpha = Math.max(0, alpha);
      g.font = 'bold 15px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#09131f';
      g.fillText(pp.text, pp.x + 1, pp.y + 1);
      g.fillStyle = pp.color;
      g.fillText(pp.text, pp.x, pp.y);
      g.restore();
    });
  }

  function drawMonitorContent(mon) {
    g.save();
    roundRect(mon.x, mon.y, mon.w, mon.h, 10);
    g.clip();

    const cx = mon.x + mon.w * 0.5;
    const cy = mon.y + mon.h * 0.5;
    const body = activeCheck ? activeCheck.body : null;

    if (!body) {
      g.fillStyle = '#8ecae6';
      g.font = '13px system-ui, sans-serif';
      drawWrappedText('把天體卡片放進來', cx, cy, mon.w - 10, 17, 'center', 'middle');
      g.restore();
      return;
    }

    const orbitR = Math.min(mon.w, mon.h) * 0.31;

    if (body.id === 'moon') {
      const sunX = mon.x + 14;
      const sunY = cy;
      g.fillStyle = '#ffb703';
      g.beginPath();
      g.arc(sunX, sunY, 11, 0, Math.PI * 2);
      g.fill();

      const earthX = cx + 10;
      const earthY = cy;
      g.strokeStyle = 'rgba(255, 110, 110, 0.75)';
      g.setLineDash([4, 4]);
      g.lineWidth = 1.5;
      g.beginPath();
      g.arc(earthX, earthY, orbitR * 0.72, 0, Math.PI * 2);
      g.stroke();
      g.setLineDash([]);

      drawBodyIcon('earth', earthX, earthY, 11);
      const ang = time * 2.2;
      const mx = earthX + Math.cos(ang) * orbitR * 0.72;
      const my = earthY + Math.sin(ang) * orbitR * 0.72;
      drawBodyIcon('moon', mx, my, 7);

      g.fillStyle = '#fca5a5';
      g.font = 'bold 13px system-ui, sans-serif';
      drawWrappedText('月球繞著地球轉！', cx, mon.y + 4, mon.w - 6, 15, 'center', 'top');
    } else {
      const sunGrad = g.createRadialGradient(cx, cy, 2, cx, cy, 16);
      sunGrad.addColorStop(0, '#fff3b0');
      sunGrad.addColorStop(0.6, '#ffb703');
      sunGrad.addColorStop(1, 'rgba(251, 133, 0, 0)');
      g.fillStyle = sunGrad;
      g.beginPath();
      g.arc(cx, cy, 16, 0, Math.PI * 2);
      g.fill();

      g.strokeStyle = body.lights[2] === true ? 'rgba(110, 231, 183, 0.65)' : 'rgba(252, 211, 77, 0.55)';
      g.lineWidth = 1.5;
      g.beginPath();
      g.ellipse(cx, cy, orbitR * 1.18, orbitR * 0.82, 0, 0, Math.PI * 2);
      g.stroke();

      if (body.lights[2] === false || body.id === 'asteroid') {
        for (let i = 0; i < 11; i++) {
          const a = (Math.PI * 2 * i) / 11 + time * 0.35;
          const rx = cx + Math.cos(a) * (orbitR * 1.18 + ((i % 3) - 1) * 5);
          const ry = cy + Math.sin(a) * (orbitR * 0.82 + ((i % 2) - 0.5) * 5);
          g.fillStyle = i % 2 === 0 ? '#bae6fd' : '#cbd5e1';
          g.beginPath();
          g.arc(rx, ry, 2.4, 0, Math.PI * 2);
          g.fill();
        }
      }

      const ang = time * 1.6;
      const bx = cx + Math.cos(ang) * orbitR * 1.18;
      const by = cy + Math.sin(ang) * orbitR * 0.82;
      drawBodyIcon(body.id, bx, by, 9);

      let cap = `${body.zh}（${body.en}）`;
      if (body.id === 'asteroid') cap = '形狀歪扭不圓！';
      else if (body.lights[2] === false) cap = '軌道還有冰塊石塊！';
      else if (body.lights[2] === true) cap = '圓形、繞太陽、軌道乾淨！';

      g.fillStyle = '#e0fbfc';
      g.font = 'bold 13px system-ui, sans-serif';
      drawWrappedText(cap, cx, mon.y + 4, mon.w - 6, 15, 'center', 'top');
    }
    g.restore();
  }

  function drawFloatingBody(body, x, y) {
    g.save();
    roundRect(x - 36, y - 34, 72, 68, 12);
    g.fillStyle = 'rgba(255, 255, 255, 0.95)';
    g.fill();
    g.strokeStyle = '#38bdf8';
    g.lineWidth = 2.5;
    g.stroke();
    drawBodyIcon(body.id, x, y - 7, 16);
    g.fillStyle = '#1f3436';
    g.font = 'bold 13px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'bottom';
    g.fillText(body.zh, x, y + 30);
    g.restore();
  }

  function getCanvasPos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  function hitTestCard(px, py) {
    for (let i = 0; i < layout.cardRects.length; i++) {
      const r = layout.cardRects[i];
      if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) {
        return r.id;
      }
    }
    return null;
  }

  canvas.addEventListener('pointerdown', e => {
    if (phase !== 'act') return;
    const pt = getCanvasPos(e);
    const id = hitTestCard(pt.x, pt.y);
    if (!id || !isBodyAllowed(id)) return;
    canvas.setPointerCapture(e.pointerId);
    dragState = { id, x: pt.x, y: pt.y, startX: pt.x, startY: pt.y, moved: false };
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', e => {
    if (!dragState) return;
    const pt = getCanvasPos(e);
    if (Math.hypot(pt.x - dragState.startX, pt.y - dragState.startY) > 6) {
      dragState.moved = true;
    }
    dragState.x = pt.x;
    dragState.y = pt.y;
  }, { signal: ctx.signal });

  canvas.addEventListener('pointerup', e => {
    if (!dragState) return;
    const id = dragState.id;
    const moved = dragState.moved;
    const pt = getCanvasPos(e);
    dragState = null;

    const m = layout.machine;
    const inMachine = pt.x >= m.x - 20 && pt.x <= m.x + m.w + 20 && pt.y >= m.y - 20 && pt.y <= m.y + m.h + 20;
    if (!moved || inMachine) {
      startInspection(id);
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointercancel', () => {
    dragState = null;
  }, { signal: ctx.signal });

  function handleKeyDown(e) {
    if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      retryStep();
      return;
    }
    if (e.key >= '1' && e.key <= '6') {
      const idx = Number(e.key) - 1;
      const body = BODIES[idx];
      if (body && phase === 'act' && isBodyAllowed(body.id)) {
        e.preventDefault();
        startInspection(body.id);
      }
    }
  }

  root.addEventListener('keydown', handleKeyDown, { signal: ctx.signal });

  function runDemo() {
    if (phase === 'guess') {
      selectedChoice = STEPS[step].correctChoice;
      phase = 'act';
      updateUI();
    }
    if (phase === 'act') {
      const nextBodyId = STEPS[step].allowed.find(id => !isBodyChecked(id));
      if (nextBodyId) startInspection(nextBodyId);
    }
  }

  function retryStep() {
    activeCheck = null;
    dragState = null;
    const allowed = STEPS[step].allowed;
    checkedList = checkedList.filter(c => !allowed.includes(c.id));
    selectedChoice = null;
    phase = 'guess';
    updateUI();
  }

  function goToStep(n) {
    const target = Math.max(1, Math.min(3, Number(n) || 1));
    step = target;
    activeCheck = null;
    dragState = null;
    selectedChoice = null;
    phase = 'guess';

    if (step === 1) {
      checkedList = [];
    } else if (step === 2) {
      const earth = BODIES[0];
      checkedList = [{ id: earth.id, lights: [...earth.lights], result: earth.basket }];
    } else if (step === 3) {
      const keep = checkedList.filter(c => c.id === 'earth' || c.id === 'pluto');
      checkedList = keep;
    }
    updateUI();
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => goToStep(Number(btn.dataset.step)), { signal: ctx.signal });
  });

  muteBtn.addEventListener('click', () => {
    if (ctx.audio && ctx.audio.setEnabled) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      updateMuteIcon();
    }
  }, { signal: ctx.signal });

  demoBtn.addEventListener('click', runDemo, { signal: ctx.signal });
  retryBtn.addEventListener('click', retryStep, { signal: ctx.signal });
  prevBtn.addEventListener('click', () => goToStep(step - 1), { signal: ctx.signal });
  nextBtn.addEventListener('click', () => goToStep(step + 1), { signal: ctx.signal });

  const ro = new ResizeObserver(() => {
    computeLayout();
    drawScene();
  });
  ro.observe(stageEl);

  ctx.onTick(dt => {
    const dtSec = (dt || 16.67) / 1000;
    time += dtSec;
    tickInspection(dtSec);

    particles = particles.filter(p => {
      p.x += p.vx * dtSec;
      p.y += p.vy * dtSec;
      p.life -= dtSec;
      return p.life > 0;
    });

    popups = popups.filter(pp => {
      pp.y -= pp.drift * dtSec;
      pp.life -= dtSec;
      return pp.life > 0;
    });

    drawScene();
  });

  function reset() {
    particles = [];
    popups = [];
    goToStep(1);
    drawScene();
  }

  function destroy() {
    ro.disconnect();
  }

  (window.__labs ||= {})['L1_planet'] = {
    setStep(n) {
      goToStep(n);
      drawScene();
    },
    setParam(key, value) {
      if (key === 'choice') {
        selectedChoice = value;
        if (phase === 'guess') phase = 'act';
        updateUI();
      } else if (key === 'body') {
        if (phase === 'guess') {
          selectedChoice = STEPS[step].correctChoice;
          phase = 'act';
          updateUI();
        }
        startInspection(value);
      }
    },
    run() {
      runDemo();
    },
    state() {
      return {
        step,
        phase,
        checked: checkedList.map(c => ({
          id: c.id,
          lights: [...c.lights],
          result: c.result
        })),
        done: step === 3 && isStepComplete()
      };
    }
  };

  updateMuteIcon();
  computeLayout();

  if (ctx.shot === 'poster') {
    step = 2;
    phase = 'result';
    selectedChoice = 'c3';
    const earth = BODIES[0];
    const pluto = BODIES[2];
    checkedList = [
      { id: earth.id, lights: [...earth.lights], result: earth.basket },
      { id: pluto.id, lights: [...pluto.lights], result: pluto.basket }
    ];
    activeCheck = {
      body: pluto,
      stage: 'hold',
      timer: 0,
      litCount: 3,
      visibleLights: [true, true, false]
    };
    updateUI();
    drawScene();
  } else {
    goToStep(1);
    drawScene();
  }

  return { reset, destroy };
}
