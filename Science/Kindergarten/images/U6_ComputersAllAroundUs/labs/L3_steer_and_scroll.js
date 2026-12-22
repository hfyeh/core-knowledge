export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--elec:#1f9e6e;--light:#e3a600;--save:#c2407a;--move:#2f7fc1;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab-top .ck-ui-tabs{display:flex;flex:1 1 auto;min-width:0;gap:6px}.lab-top .ck-ui-tab{flex:1 1 0;min-width:0;min-height:52px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;padding:0 6px}.lab-top .ck-ui-icon{flex:0 0 auto;min-width:52px;min-height:52px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;background:#fff9ef;border:1px solid var(--border);border-radius:14px;overflow:hidden;margin-bottom:10px}.lab-canvas{display:block;width:100%;height:320px;touch-action:none;cursor:pointer}.lab-canvas:focus-visible{outline:3px solid var(--primary);outline-offset:-3px}.lab-bottom{display:flex;align-items:stretch;gap:10px}.lab-msg,.lab-ctrl{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:10px}.lab-msg{flex:1.25 1 0;min-width:0}.lab-ctrl{flex:1 1 0;min-width:0}.lab-q{margin:0;font-size:19px;line-height:1.4;font-weight:700;color:var(--ink)}.lab-note{margin:0;font-size:18px;line-height:1.45;color:var(--ink)}.lab-quote{margin:0;padding:8px 10px;background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:8px;font-size:16px;line-height:1.4;color:var(--primary)}.lab-choices{display:flex;flex-direction:column;gap:8px}.lab-choices .ck-ui-choice{width:100%;min-height:52px;display:flex;align-items:center;justify-content:flex-start;gap:8px;padding:8px 12px;text-align:left}.lab-ops{display:flex;flex-direction:column;gap:8px}.lab-ops-row{display:flex;flex-wrap:wrap;gap:8px}.lab-ops .ck-ui-op{flex:1 1 auto;min-height:52px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;padding:0 10px}.lab-dpad{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-width:240px;width:100%;margin:0 auto}.lab-dpad .ck-ui-op{min-height:52px;min-width:52px;padding:0;display:inline-flex;align-items:center;justify-content:center}.lab-dpad-spacer{visibility:hidden}.lab-sec-wrap{display:flex;gap:8px}.lab-sec-wrap .ck-ui-sec{width:100%;min-height:52px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.lab-ctrl .ck-ui-nav{margin-top:auto;display:flex;gap:8px;width:100%}.lab-ctrl .ck-ui-nav .ck-ui-prev,.lab-ctrl .ck-ui-nav .ck-ui-next{flex:1 1 0;min-height:52px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;padding:0 8px}.lab-hidden{display:none !important}@media (max-width:559px){.lab{padding:8px}.lab-bottom{flex-direction:column}.lab-q{font-size:18px}.lab-note{font-size:17px}}@media (max-width:520px){.lab-top .ck-ui-tab{font-size:12px;padding:0 4px;white-space:nowrap}.lab-ops-row .ck-ui-op{white-space:nowrap}}";
export const html = "<div class=\"lab\" data-lab-id=\"L3_steer_and_scroll\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" data-step=\"1\" aria-selected=\"true\">① 方向鍵</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"2\" aria-selected=\"false\">② 捲動</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"3\" aria-selected=\"false\">③ 先存檔</button></div><button type=\"button\" class=\"ck-ui-icon\" data-role=\"mute\" aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"lab-stage\" data-role=\"stage\"><canvas class=\"lab-canvas\" data-role=\"canvas\" tabindex=\"0\" aria-label=\"互動實驗場景\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-msg\" data-role=\"msg\"><p class=\"lab-q\" data-role=\"question\"></p><div class=\"lab-choices\" data-role=\"choices\"></div><p class=\"lab-note lab-hidden\" data-role=\"feedback\"></p><p class=\"lab-quote lab-hidden\" data-role=\"quote\"></p></div><div class=\"lab-ctrl\" data-role=\"ctrl\"><div class=\"lab-ops lab-hidden\" data-role=\"ops\"></div><div class=\"lab-sec-wrap lab-hidden\" data-role=\"secWrap\"><button type=\"button\" class=\"ck-ui-sec\" data-role=\"retry\">再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-role=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-role=\"next\">下一步 →</button></div></div></div></div>";
const STEPS = {
  1: {
    question: '星星在右上方，按哪兩個方向鍵能開過去？',
    choices: ['⬆️ 往上、➡️ 往右', '⬇️ 往下、⬅️ 往左'],
    correct: 0,
    actHint: '按方向鍵，幫小車開到星星！',
    winText: '按往上和往右，小車開到星星了！',
    quote: '課本說：方向鍵可以移動螢幕上的游標，能向上、向下或向兩側移動。'
  },
  2: {
    question: '小貓藏在畫面下面，怎麼看到牠？',
    choices: ['👆 捲動畫面', '🔌 拔掉電源'],
    correct: 0,
    actHint: '在平板上往上拖，或點向下捲動！',
    winText: '捲動畫面，就看到藏在下面的小貓了！',
    quote: '課本說：你可以把螢幕上看見的內容向上或向下移動，這被稱為捲動。'
  },
  3: {
    question: '畫好圖要關掉程式，應該先點哪一個？',
    choices: ['💾 先點儲存，再點 X', '❌ 直接點 X'],
    correct: 0,
    actHint: '先點儲存，再點 X 關掉程式！',
    winText: '先點儲存再點 X，圖畫安全保存好了！',
    quote: '課本說：請確保在退出前選取儲存選項。'
  }
};

export function mount(root, ctx) {
  const signal = ctx.signal;
  const reducedMotion = typeof window !== 'undefined' &&
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const canvas = root.querySelector('[data-role="canvas"]');
  const stage = root.querySelector('[data-role="stage"]');
  const c2d = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-role="mute"]');
  const questionEl = root.querySelector('[data-role="question"]');
  const choicesEl = root.querySelector('[data-role="choices"]');
  const feedbackEl = root.querySelector('[data-role="feedback"]');
  const quoteEl = root.querySelector('[data-role="quote"]');
  const opsEl = root.querySelector('[data-role="ops"]');
  const secWrap = root.querySelector('[data-role="secWrap"]');
  const retryBtn = root.querySelector('[data-role="retry"]');
  const prevBtn = root.querySelector('[data-role="prev"]');
  const nextBtn = root.querySelector('[data-role="next"]');

  const state = {
    step: 1,
    phase: 'guess',
    guessed: false,
    guessIdx: -1,
    carPos: [0, 2],
    carAnim: [0, 2],
    scrollY: 0,
    scrollTarget: 0,
    saved: false,
    closed: false
  };

  let cw = 640;
  let ch = 320;
  let time = 0;
  let particles = [];
  let popups = [];
  let flyDots = [];
  let hitZones = {};
  let demoQueue = [];
  let demoTimer = 0;
  let activeKeyFlash = { dir: '', t: 0 };
  let catBounce = 0;
  let warnShake = 0;
  let dragging = false;
  let dragStartY = 0;
  let dragStartScroll = 0;
  let activePointerId = null;

  function playTone(type) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    const now = ac.currentTime;
    const makeOsc = (freq, endFreq, dur, wave, vol) => {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = wave || 'sine';
      o.frequency.setValueAtTime(freq, now);
      if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
      g.gain.setValueAtTime(vol || 0.12, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      o.connect(g);
      g.connect(ac.destination);
      o.start(now);
      o.stop(now + dur);
    };
    if (type === 'beep') makeOsc(440, 560, 0.12, 'triangle', 0.12);
    else if (type === 'bump') makeOsc(210, 150, 0.14, 'sine', 0.1);
    else if (type === 'meow') {
      makeOsc(580, 820, 0.14, 'sine', 0.11);
      setTimeout(() => {
        if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
        const a2 = ctx.audio.context;
        const o = a2.createOscillator();
        const g = a2.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(760, a2.currentTime);
        o.frequency.exponentialRampToValueAtTime(420, a2.currentTime + 0.22);
        g.gain.setValueAtTime(0.11, a2.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, a2.currentTime + 0.24);
        o.connect(g);
        g.connect(a2.destination);
        o.start(a2.currentTime);
        o.stop(a2.currentTime + 0.25);
      }, 130);
    } else if (type === 'save') {
      makeOsc(523, 659, 0.12, 'triangle', 0.11);
      setTimeout(() => {
        if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
        const a2 = ctx.audio.context;
        const o = a2.createOscillator();
        const g = a2.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(784, a2.currentTime);
        g.gain.setValueAtTime(0.12, a2.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, a2.currentTime + 0.22);
        o.connect(g);
        g.connect(a2.destination);
        o.start(a2.currentTime);
        o.stop(a2.currentTime + 0.24);
      }, 110);
    } else if (type === 'win') {
      [523, 659, 784, 1046].forEach((f, i) => {
        setTimeout(() => {
          if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
          const a2 = ctx.audio.context;
          const o = a2.createOscillator();
          const g = a2.createGain();
          o.type = 'triangle';
          o.frequency.setValueAtTime(f, a2.currentTime);
          g.gain.setValueAtTime(0.11, a2.currentTime);
          g.gain.exponentialRampToValueAtTime(0.001, a2.currentTime + 0.22);
          o.connect(g);
          g.connect(a2.destination);
          o.start(a2.currentTime);
          o.stop(a2.currentTime + 0.24);
        }, i * 95);
      });
    } else if (type === 'warn') {
      makeOsc(320, 240, 0.18, 'sawtooth', 0.06);
    } else if (type === 'click') {
      makeOsc(660, 520, 0.06, 'sine', 0.07);
    }
  }

  function addPopup(text, x, y, color) {
    popups.push({ text, x, y, vy: -38, life: 1.15, maxLife: 1.15, color: color || '#1f555c' });
  }

  function burst(x, y, colors, count) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const sp = 60 + Math.random() * 120;
      particles.push({
        x, y,
        vx: Math.cos(ang) * sp,
        vy: Math.sin(ang) * sp - 25,
        r: 4 + Math.random() * 4,
        color: colors[i % colors.length],
        life: 0.75 + Math.random() * 0.35
      });
    }
  }

  function updateMuteIcon() {
    const on = ctx.audio ? ctx.audio.enabled : true;
    muteBtn.textContent = on ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-pressed', on ? 'false' : 'true');
  }

  function roundRect(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    c2d.beginPath();
    c2d.moveTo(x + rr, y);
    c2d.arcTo(x + w, y, x + w, y + h, rr);
    c2d.arcTo(x + w, y + h, x, y + h, rr);
    c2d.arcTo(x, y + h, x, y, rr);
    c2d.arcTo(x, y, x + w, y, rr);
    c2d.closePath();
  }

  function renderUI() {
    const cfg = STEPS[state.step];
    tabBtns.forEach(btn => {
      const s = Number(btn.dataset.step);
      const act = s === state.step;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-selected', act ? 'true' : 'false');
    });
    prevBtn.disabled = state.step <= 1;
    nextBtn.disabled = state.step >= 3;

    questionEl.textContent = cfg.question;
    choicesEl.innerHTML = '';
    cfg.choices.forEach((label, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ck-ui-choice' + (state.guessIdx === idx ? ' is-selected' : '');
      b.textContent = label;
      b.disabled = state.phase !== 'guess';
      b.addEventListener('click', () => onGuess(idx), { signal });
      choicesEl.appendChild(b);
    });

    if (state.phase === 'guess') {
      feedbackEl.classList.add('lab-hidden');
      quoteEl.classList.add('lab-hidden');
      opsEl.classList.add('lab-hidden');
      secWrap.classList.add('lab-hidden');
      canvas.setAttribute('aria-label', '請先猜猜看再操作');
    } else if (state.phase === 'act') {
      const right = state.guessIdx === cfg.correct;
      feedbackEl.textContent = (right ? '答對了！' : '沒關係，試試看！') + ' ' + cfg.actHint;
      feedbackEl.classList.remove('lab-hidden');
      quoteEl.classList.add('lab-hidden');
      opsEl.classList.remove('lab-hidden');
      secWrap.classList.remove('lab-hidden');
      renderOps();
    } else {
      const right = state.guessIdx === cfg.correct;
      feedbackEl.textContent = (right ? '你猜對了！' : '現在知道囉！') + ' ' + cfg.winText;
      feedbackEl.classList.remove('lab-hidden');
      quoteEl.textContent = cfg.quote;
      quoteEl.classList.remove('lab-hidden');
      opsEl.classList.remove('lab-hidden');
      secWrap.classList.remove('lab-hidden');
      renderOps();
    }
  }

  function renderOps() {
    opsEl.innerHTML = '';
    if (state.step === 1) {
      const pad = document.createElement('div');
      pad.className = 'lab-dpad';
      const cells = [
        null, { dir: 'up', label: '⬆️', aria: '往上' }, null,
        { dir: 'left', label: '⬅️', aria: '往左' },
        { dir: 'down', label: '⬇️', aria: '往下' },
        { dir: 'right', label: '➡️', aria: '往右' }
      ];
      cells.forEach(c => {
        if (!c) {
          const sp = document.createElement('span');
          sp.className = 'lab-dpad-spacer';
          pad.appendChild(sp);
        } else {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'ck-ui-op';
          b.textContent = c.label;
          b.setAttribute('aria-label', c.aria);
          b.disabled = state.phase === 'done';
          b.addEventListener('click', () => moveCar(c.dir), { signal });
          pad.appendChild(b);
        }
      });
      opsEl.appendChild(pad);
      const demo = document.createElement('button');
      demo.type = 'button';
      demo.className = 'ck-ui-op';
      demo.textContent = '✨ 示範';
      demo.addEventListener('click', runDemo, { signal });
      opsEl.appendChild(demo);
    } else if (state.step === 2) {
      const row = document.createElement('div');
      row.className = 'lab-ops-row';
      const up = document.createElement('button');
      up.type = 'button';
      up.className = 'ck-ui-op';
      up.textContent = '↑ 向上捲動';
      up.addEventListener('click', () => scrollBy(-0.4), { signal });
      const dn = document.createElement('button');
      dn.type = 'button';
      dn.className = 'ck-ui-op';
      dn.textContent = '↓ 向下捲動';
      dn.addEventListener('click', () => scrollBy(0.55), { signal });
      row.appendChild(up);
      row.appendChild(dn);
      opsEl.appendChild(row);
      const demo = document.createElement('button');
      demo.type = 'button';
      demo.className = 'ck-ui-op';
      demo.textContent = '✨ 示範';
      demo.addEventListener('click', runDemo, { signal });
      opsEl.appendChild(demo);
    } else {
      const row = document.createElement('div');
      row.className = 'lab-ops-row';
      const sv = document.createElement('button');
      sv.type = 'button';
      sv.className = 'ck-ui-op' + (state.saved ? ' is-on' : '');
      sv.textContent = '💾 儲存';
      sv.disabled = state.closed;
      sv.addEventListener('click', clickSave, { signal });
      const cl = document.createElement('button');
      cl.type = 'button';
      cl.className = 'ck-ui-op';
      cl.textContent = '❌ 關閉（X）';
      cl.disabled = state.closed;
      cl.addEventListener('click', clickClose, { signal });
      row.appendChild(sv);
      row.appendChild(cl);
      opsEl.appendChild(row);
      const demo = document.createElement('button');
      demo.type = 'button';
      demo.className = 'ck-ui-op';
      demo.textContent = '✨ 示範';
      demo.addEventListener('click', runDemo, { signal });
      opsEl.appendChild(demo);
    }
  }

  function resetStepState(step) {
    demoQueue = [];
    demoTimer = 0;
    particles = [];
    popups = [];
    flyDots = [];
    activeKeyFlash = { dir: '', t: 0 };
    warnShake = 0;
    catBounce = 0;
    state.step = step;
    state.phase = 'guess';
    state.guessed = false;
    state.guessIdx = -1;
    state.carPos = [0, 2];
    state.carAnim = [0, 2];
    state.scrollY = 0;
    state.scrollTarget = 0;
    state.saved = false;
    state.closed = false;
    renderUI();
  }

  function onGuess(idx) {
    if (state.phase !== 'guess') return;
    playTone('click');
    state.guessed = true;
    state.guessIdx = idx;
    state.phase = 'act';
    renderUI();
  }

  function moveCar(dir) {
    if (state.step !== 1 || state.phase === 'guess') return;
    if (state.phase === 'done') return;
    let [x, y] = state.carPos;
    let nx = x, ny = y;
    if (dir === 'up') ny -= 1;
    if (dir === 'down') ny += 1;
    if (dir === 'left') nx -= 1;
    if (dir === 'right') nx += 1;
    activeKeyFlash = { dir, t: 0.25 };
    if (nx < 0 || nx > 2 || ny < 0 || ny > 2) {
      playTone('bump');
      addPopup('到邊邊囉！', cw * 0.42, ch * 0.28, '#c2407a');
      return;
    }
    state.carPos = [nx, ny];
    playTone('beep');
    const g = hitZones.grid;
    const cx = g ? g.x + (nx + 0.5) * g.cell : cw * 0.4;
    const cy = g ? g.y + (ny + 0.5) * g.cell : ch * 0.5;
    addPopup('嘟嘟！', cx, cy - 28, '#2f7fc1');
    if (nx === 2 && ny === 0) {
      state.phase = 'done';
      playTone('win');
      burst(cx, cy, ['#e3a600', '#f2a28a', '#1f9e6e', '#2f7fc1'], 22);
      addPopup('到星星了！', cx - 10, cy - 42, '#e3a600');
      renderUI();
    }
  }

  function scrollBy(delta) {
    if (state.step !== 2 || state.phase === 'guess') return;
    const next = Math.max(0, Math.min(1, state.scrollTarget + delta));
    state.scrollTarget = next;
    playTone('click');
    if (next >= 0.88 && state.phase !== 'done') {
      state.phase = 'done';
      catBounce = 1.0;
      playTone('meow');
      const tb = hitZones.tablet;
      const cx = tb ? tb.x + tb.w * 0.5 : cw * 0.5;
      const cy = tb ? tb.y + tb.h * 0.72 : ch * 0.68;
      burst(cx, cy, ['#f2a28a', '#e3a600', '#1f9e6e'], 14);
      addPopup('喵～！', cx + 48, cy - 26, '#c2407a');
      renderUI();
    }
  }

  function clickSave() {
    if (state.step !== 3 || state.phase === 'guess' || state.closed) return;
    if (!state.saved) {
      state.saved = true;
      playTone('save');
      const sb = hitZones.saveBtn;
      const fd = hitZones.folder;
      const sx = sb ? sb.x + sb.w / 2 : cw * 0.65;
      const sy = sb ? sb.y + sb.h / 2 : ch * 0.25;
      const ex = fd ? fd.x + fd.w / 2 : cw * 0.2;
      const ey = fd ? fd.y + fd.h / 2 : ch * 0.78;
      for (let i = 0; i < 6; i++) {
        flyDots.push({ sx, sy, ex, ey, t: -i * 0.08, dur: 0.65 });
      }
      addPopup('已儲存 ✓', sx, sy + 44, '#1f9e6e');
      renderUI();
    } else {
      playTone('click');
      const sb = hitZones.saveBtn;
      addPopup('已經存好囉！', sb ? sb.x : cw * 0.6, (sb ? sb.y + sb.h : ch * 0.3) + 28, '#1f9e6e');
    }
  }

  function clickClose() {
    if (state.step !== 3 || state.phase === 'guess' || state.closed) return;
    if (!state.saved) {
      playTone('warn');
      warnShake = 0.5;
      addPopup('還沒儲存喔！', cw * 0.5, ch * 0.32, '#c2407a');
      const cb = hitZones.closeBtn;
      if (cb) burst(cb.x + cb.w / 2, cb.y + cb.h / 2, ['#c2407a', '#f2a28a'], 8);
      return;
    }
    state.closed = true;
    state.phase = 'done';
    playTone('win');
    burst(cw * 0.5, ch * 0.5, ['#1f9e6e', '#e3a600', '#2f7fc1'], 18);
    addPopup('安全關好了！', cw * 0.5, ch * 0.44, '#1f555c');
    renderUI();
  }

  function runDemo() {
    if (state.phase === 'guess') {
      onGuess(STEPS[state.step].correct);
    }
    demoQueue = [];
    demoTimer = 0.15;
    if (state.step === 1) {
      state.carPos = [0, 2];
      state.carAnim = [0, 2];
      state.phase = 'act';
      demoQueue = [
        () => moveCar('up'),
        () => moveCar('up'),
        () => moveCar('right'),
        () => moveCar('right')
      ];
    } else if (state.step === 2) {
      state.scrollY = 0;
      state.scrollTarget = 0;
      state.phase = 'act';
      demoQueue = [
        () => scrollBy(0.5),
        () => scrollBy(0.5)
      ];
    } else {
      state.saved = false;
      state.closed = false;
      state.phase = 'act';
      demoQueue = [
        () => clickSave(),
        () => clickClose()
      ];
    }
    renderUI();
  }

  function drawDeskBg() {
    const grad = c2d.createLinearGradient(0, 0, 0, ch);
    grad.addColorStop(0, '#fff7e8');
    grad.addColorStop(0.7, '#fdf0dc');
    grad.addColorStop(0.7, '#e6c8a2');
    grad.addColorStop(1, '#d8b489');
    c2d.fillStyle = grad;
    c2d.fillRect(0, 0, cw, ch);

    c2d.fillStyle = 'rgba(255,255,255,0.55)';
    roundRect(cw * 0.04, ch * 0.08, cw * 0.16, ch * 0.34, 12);
    c2d.fill();
    c2d.strokeStyle = '#e7d6be';
    c2d.lineWidth = 3;
    c2d.stroke();

    const cloudX = cw * 0.06 + ((time * 8) % (cw * 0.09));
    c2d.fillStyle = 'rgba(180,224,240,0.45)';
    c2d.fillRect(cw * 0.05, ch * 0.1, cw * 0.14, ch * 0.3);
    c2d.fillStyle = 'rgba(255,255,255,0.8)';
    c2d.beginPath();
    c2d.arc(cloudX, ch * 0.2, 10, 0, Math.PI * 2);
    c2d.arc(cloudX + 12, ch * 0.18, 12, 0, Math.PI * 2);
    c2d.arc(cloudX + 24, ch * 0.2, 9, 0, Math.PI * 2);
    c2d.fill();

    c2d.fillStyle = '#c89c6f';
    c2d.fillRect(0, ch * 0.7, cw, 5);
  }

  function drawStar(cx, cy, outerR, innerR, color) {
    c2d.save();
    c2d.translate(cx, cy);
    c2d.rotate(Math.sin(time * 2.2) * 0.12);
    c2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (Math.PI / 5) * i - Math.PI / 2;
      if (i === 0) c2d.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else c2d.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    c2d.closePath();
    c2d.fillStyle = color;
    c2d.fill();
    c2d.strokeStyle = '#ffffff';
    c2d.lineWidth = 2.5;
    c2d.stroke();
    c2d.restore();
  }

  function drawCar(cx, cy, s) {
    c2d.save();
    c2d.translate(cx, cy);
    c2d.fillStyle = 'rgba(0,0,0,0.16)';
    c2d.beginPath();
    c2d.ellipse(0, s * 0.34, s * 0.42, s * 0.12, 0, 0, Math.PI * 2);
    c2d.fill();

    c2d.fillStyle = '#e84a5f';
    roundRect(-s * 0.42, -s * 0.1, s * 0.84, s * 0.4, s * 0.14);
    c2d.fill();
    c2d.strokeStyle = '#b72b3e';
    c2d.lineWidth = 2;
    c2d.stroke();

    c2d.fillStyle = '#ff6f7d';
    roundRect(-s * 0.25, -s * 0.36, s * 0.5, s * 0.32, s * 0.12);
    c2d.fill();
    c2d.stroke();

    c2d.fillStyle = '#dff5ff';
    roundRect(-s * 0.17, -s * 0.29, s * 0.34, s * 0.18, s * 0.06);
    c2d.fill();

    c2d.fillStyle = '#2d3748';
    c2d.beginPath();
    c2d.arc(-s * 0.23, s * 0.28, s * 0.13, 0, Math.PI * 2);
    c2d.arc(s * 0.23, s * 0.28, s * 0.13, 0, Math.PI * 2);
    c2d.fill();
    c2d.fillStyle = '#e2e8f0';
    c2d.beginPath();
    c2d.arc(-s * 0.23, s * 0.28, s * 0.055, 0, Math.PI * 2);
    c2d.arc(s * 0.23, s * 0.28, s * 0.055, 0, Math.PI * 2);
    c2d.fill();
    c2d.restore();
  }

  function drawStep1() {
    const narrow = cw < 460;
    const pad = narrow ? 10 : 18;
    const scrW = narrow ? cw - 20 : cw * 0.56;
    const scrH = narrow ? ch * 0.56 : ch * 0.72;
    const scrX = narrow ? 10 : cw * 0.07;
    const scrY = narrow ? 10 : ch * 0.1;

    c2d.fillStyle = '#2f5d62';
    roundRect(scrX - 8, scrY - 8, scrW + 16, scrH + 22, 18);
    c2d.fill();
    c2d.fillStyle = '#1f4448';
    roundRect(scrX + scrW * 0.38, scrY + scrH + 14, scrW * 0.24, 18, 6);
    c2d.fill();
    roundRect(scrX + scrW * 0.26, scrY + scrH + 28, scrW * 0.48, 10, 5);
    c2d.fill();

    c2d.fillStyle = '#f2fbff';
    roundRect(scrX, scrY, scrW, scrH, 12);
    c2d.fill();

    const cell = Math.min((scrW - pad * 2) / 3, (scrH - pad * 2) / 3);
    const gx = scrX + (scrW - cell * 3) / 2;
    const gy = scrY + (scrH - cell * 3) / 2;
    hitZones = { grid: { x: gx, y: gy, cell }, arrows: {} };

    const colors = ['#fff3cd', '#dff5f0', '#e3f2fd'];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        c2d.fillStyle = colors[(r + c) % 3];
        roundRect(gx + c * cell + 3, gy + r * cell + 3, cell - 6, cell - 6, 10);
        c2d.fill();
        c2d.strokeStyle = '#cde0e2';
        c2d.lineWidth = 2;
        c2d.stroke();
      }
    }

    drawStar(gx + 2.5 * cell, gy + 0.5 * cell, cell * 0.34, cell * 0.16, '#f4b400');

    state.carAnim[0] += (state.carPos[0] - state.carAnim[0]) * 0.22;
    state.carAnim[1] += (state.carPos[1] - state.carAnim[1]) * 0.22;
    drawCar(gx + (state.carAnim[0] + 0.5) * cell, gy + (state.carAnim[1] + 0.5) * cell, cell * 0.85);

    const kSize = narrow ? Math.min(54, (cw - 56) / 4) : Math.min(64, (cw * 0.28) / 3);
    const baseCx = narrow ? cw * 0.5 : scrX + scrW + (cw - scrX - scrW) * 0.5;
    const baseCy = narrow ? scrY + scrH + 22 + kSize * 0.95 : ch * 0.5;

    const defs = narrow
      ? [
          { dir: 'left', x: baseCx - kSize * 1.65, y: baseCy - kSize * 0.45, sym: '←' },
          { dir: 'up', x: baseCx - kSize * 0.55, y: baseCy - kSize * 0.45, sym: '↑' },
          { dir: 'down', x: baseCx + kSize * 0.55, y: baseCy - kSize * 0.45, sym: '↓' },
          { dir: 'right', x: baseCx + kSize * 1.65, y: baseCy - kSize * 0.45, sym: '→' }
        ]
      : [
          { dir: 'up', x: baseCx, y: baseCy - kSize * 0.65, sym: '↑' },
          { dir: 'left', x: baseCx - kSize * 1.12, y: baseCy + kSize * 0.48, sym: '←' },
          { dir: 'down', x: baseCx, y: baseCy + kSize * 0.48, sym: '↓' },
          { dir: 'right', x: baseCx + kSize * 1.12, y: baseCy + kSize * 0.48, sym: '→' }
        ];

    const isPoster = ctx.shot === 'poster';
    defs.forEach(d => {
      const rx = d.x - kSize / 2;
      const ry = d.y - kSize / 2;
      hitZones.arrows[d.dir] = { x: rx, y: ry, w: kSize, h: kSize };
      const flash = activeKeyFlash.dir === d.dir && activeKeyFlash.t > 0;
      const glow = isPoster && (d.dir === 'up' || d.dir === 'right');
      c2d.fillStyle = flash || glow ? '#ffe082' : (state.phase === 'guess' ? '#e8eeee' : '#ffffff');
      roundRect(rx, ry, kSize, kSize, 14);
      c2d.fill();
      c2d.strokeStyle = flash || glow ? '#e3a600' : '#1f555c';
      c2d.lineWidth = flash || glow ? 4 : 2.5;
      c2d.stroke();
      c2d.fillStyle = '#1f3436';
      c2d.font = `bold ${Math.round(kSize * 0.5)}px system-ui, sans-serif`;
      c2d.textAlign = 'center';
      c2d.textBaseline = 'middle';
      c2d.fillText(d.sym, d.x, d.y + 1);
    });
  }

  function drawCat(cx, cy, s) {
    c2d.save();
    const hop = Math.sin(catBounce * Math.PI) * 16;
    c2d.translate(cx, cy - hop);
    c2d.fillStyle = '#f59e0b';
    c2d.beginPath();
    c2d.moveTo(-s * 0.34, -s * 0.1);
    c2d.lineTo(-s * 0.38, -s * 0.52);
    c2d.lineTo(-s * 0.08, -s * 0.3);
    c2d.closePath();
    c2d.fill();
    c2d.beginPath();
    c2d.moveTo(s * 0.34, -s * 0.1);
    c2d.lineTo(s * 0.38, -s * 0.52);
    c2d.lineTo(s * 0.08, -s * 0.3);
    c2d.closePath();
    c2d.fill();

    c2d.beginPath();
    c2d.arc(0, 0, s * 0.38, 0, Math.PI * 2);
    c2d.fill();
    c2d.strokeStyle = '#c27100';
    c2d.lineWidth = 2;
    c2d.stroke();

    c2d.fillStyle = '#1f3436';
    c2d.beginPath();
    c2d.arc(-s * 0.13, -s * 0.04, s * 0.055, 0, Math.PI * 2);
    c2d.arc(s * 0.13, -s * 0.04, s * 0.055, 0, Math.PI * 2);
    c2d.fill();

    c2d.fillStyle = '#f2a28a';
    c2d.beginPath();
    c2d.arc(0, s * 0.06, s * 0.05, 0, Math.PI * 2);
    c2d.fill();

    const wave = Math.sin(time * 6) * 0.35;
    c2d.save();
    c2d.translate(s * 0.35, s * 0.12);
    c2d.rotate(-0.6 + wave);
    c2d.fillStyle = '#fbbf24';
    roundRect(-s * 0.08, -s * 0.28, s * 0.16, s * 0.32, s * 0.08);
    c2d.fill();
    c2d.restore();
    c2d.restore();
  }

  function drawStep2() {
    const tbW = Math.min(cw - 40, 440);
    const tbH = ch * 0.82;
    const tbX = (cw - tbW) / 2;
    const tbY = (ch - tbH) / 2;
    hitZones = { tablet: { x: tbX, y: tbY, w: tbW, h: tbH } };

    c2d.fillStyle = '#264653';
    roundRect(tbX - 12, tbY - 12, tbW + 24, tbH + 24, 22);
    c2d.fill();
    c2d.fillStyle = '#5e7376';
    c2d.beginPath();
    c2d.arc(tbX - 6, tbY + tbH / 2, 4, 0, Math.PI * 2);
    c2d.fill();

    state.scrollY += (state.scrollTarget - state.scrollY) * 0.2;
    const contentH = tbH * 2.0;
    const maxScroll = contentH - tbH;
    const offY = -state.scrollY * maxScroll;

    c2d.save();
    roundRect(tbX, tbY, tbW, tbH, 12);
    c2d.clip();

    const pageGrad = c2d.createLinearGradient(0, tbY + offY, 0, tbY + offY + contentH);
    pageGrad.addColorStop(0, '#cfefff');
    pageGrad.addColorStop(0.55, '#eef8e8');
    pageGrad.addColorStop(1, '#ffe8d6');
    c2d.fillStyle = pageGrad;
    c2d.fillRect(tbX, tbY, tbW, tbH);

    // Sun & clouds (top)
    c2d.fillStyle = '#fbbf24';
    c2d.beginPath();
    c2d.arc(tbX + tbW * 0.24, tbY + offY + tbH * 0.28, 30, 0, Math.PI * 2);
    c2d.fill();
    c2d.fillStyle = '#ffffff';
    c2d.beginPath();
    c2d.arc(tbX + tbW * 0.62, tbY + offY + tbH * 0.34, 22, 0, Math.PI * 2);
    c2d.arc(tbX + tbW * 0.72, tbY + offY + tbH * 0.32, 26, 0, Math.PI * 2);
    c2d.arc(tbX + tbW * 0.8, tbY + offY + tbH * 0.36, 18, 0, Math.PI * 2);
    c2d.fill();

    c2d.fillStyle = '#1f555c';
    c2d.font = 'bold 20px system-ui, sans-serif';
    c2d.textAlign = 'center';
    c2d.fillText('太陽和白雲', tbX + tbW * 0.48, tbY + offY + tbH * 0.62);

    // Down hint
    const arrowY = tbY + offY + tbH * 0.82 + Math.sin(time * 4) * 5;
    c2d.fillStyle = '#2f7fc1';
    c2d.font = 'bold 20px system-ui, sans-serif';
    c2d.fillText('↓ 往下捲動 ↓', tbX + tbW * 0.48, arrowY);

    // Cat (bottom)
    drawCat(tbX + tbW * 0.46, tbY + offY + contentH - tbH * 0.36, Math.min(90, tbH * 0.36));
    c2d.fillStyle = '#c2407a';
    c2d.font = 'bold 20px system-ui, sans-serif';
    c2d.fillText('找到小橘貓了！', tbX + tbW * 0.46, tbY + offY + contentH - tbH * 0.08);
    c2d.restore();

    // Scrollbar
    const sbX = tbX + tbW - 14;
    c2d.fillStyle = 'rgba(31,52,54,0.14)';
    roundRect(sbX, tbY + 8, 8, tbH - 16, 4);
    c2d.fill();
    const thumbH = Math.max(42, (tbH - 16) * 0.45);
    const thumbY = tbY + 8 + state.scrollY * (tbH - 16 - thumbH);
    c2d.fillStyle = '#1f555c';
    roundRect(sbX, thumbY, 8, thumbH, 4);
    c2d.fill();
  }

  function drawRainbowHouse(cx, cy, s) {
    // Rainbow arc
    const rColors = ['#ef4444', '#f59e0b', '#eab308', '#22c55e', '#3b82f6'];
    rColors.forEach((col, i) => {
      c2d.strokeStyle = col;
      c2d.lineWidth = 6;
      c2d.beginPath();
      c2d.arc(cx, cy + s * 0.15, s * 0.65 - i * 6, Math.PI, 0);
      c2d.stroke();
    });
    // House body
    c2d.fillStyle = '#fff3cd';
    roundRect(cx - s * 0.32, cy - s * 0.12, s * 0.64, s * 0.48, 8);
    c2d.fill();
    c2d.strokeStyle = '#d4a373';
    c2d.lineWidth = 2.5;
    c2d.stroke();
    // Roof
    c2d.fillStyle = '#f28482';
    c2d.beginPath();
    c2d.moveTo(cx - s * 0.4, cy - s * 0.1);
    c2d.lineTo(cx, cy - s * 0.44);
    c2d.lineTo(cx + s * 0.4, cy - s * 0.1);
    c2d.closePath();
    c2d.fill();
    // Door
    c2d.fillStyle = '#6c757d';
    roundRect(cx - s * 0.09, cy + s * 0.1, s * 0.18, s * 0.26, 4);
    c2d.fill();
  }

  function drawStep3() {
    const winW = Math.min(cw - 32, 490);
    const winH = ch * 0.82;
    const shakeX = warnShake > 0 ? Math.sin(time * 48) * 6 : 0;
    const winX = (cw - winW) / 2 + shakeX;
    const winY = (ch - winH) / 2;
    hitZones = {
      saveBtn: null,
      closeBtn: null,
      folder: { x: winX - 6, y: winY + winH - 54, w: 54, h: 46 }
    };

    if (state.closed) {
      c2d.fillStyle = '#e6f5f7';
      roundRect(winX, winY, winW, winH, 16);
      c2d.fill();
      c2d.strokeStyle = '#1f9e6e';
      c2d.lineWidth = 3;
      c2d.stroke();

      c2d.fillStyle = '#1f9e6e';
      roundRect(cw * 0.5 - 38, ch * 0.34, 76, 56, 10);
      c2d.fill();
      c2d.fillStyle = '#ffffff';
      c2d.font = 'bold 28px system-ui, sans-serif';
      c2d.textAlign = 'center';
      c2d.fillText('✓', cw * 0.5, ch * 0.46);
      c2d.fillStyle = '#1f3436';
      c2d.font = 'bold 22px system-ui, sans-serif';
      c2d.fillText('圖畫安全保存好了！', cw * 0.5, ch * 0.68);
      return;
    }

    c2d.fillStyle = '#ffffff';
    roundRect(winX, winY, winW, winH, 16);
    c2d.fill();
    c2d.strokeStyle = '#2f5d62';
    c2d.lineWidth = 3;
    c2d.stroke();

    // Title bar
    c2d.fillStyle = '#e6f5f7';
    roundRect(winX, winY, winW, 58, 14);
    c2d.fill();
    c2d.fillStyle = '#1f3436';
    c2d.font = 'bold 18px system-ui, sans-serif';
    c2d.textAlign = 'left';
    c2d.textBaseline = 'middle';
    c2d.fillText('我的彩虹房子', winX + 14, winY + 29);

    // Big Save & Close buttons
    const btnH = 44;
    const closeW = 54;
    const saveW = cw < 420 ? 86 : 100;
    const cx = winX + winW - closeW - 8;
    const sx = cx - saveW - 8;
    const by = winY + 7;
    hitZones.saveBtn = { x: sx, y: by, w: saveW, h: btnH };
    hitZones.closeBtn = { x: cx, y: by, w: closeW, h: btnH };

    c2d.fillStyle = state.saved ? '#1f9e6e' : '#0f766e';
    roundRect(sx, by, saveW, btnH, 10);
    c2d.fill();
    c2d.fillStyle = '#ffffff';
    c2d.font = 'bold 18px system-ui, sans-serif';
    c2d.textAlign = 'center';
    c2d.fillText(state.saved ? '已儲存' : '💾 儲存', sx + saveW / 2, by + btnH / 2 + 1);

    c2d.fillStyle = '#dc2626';
    roundRect(cx, by, closeW, btnH, 10);
    c2d.fill();
    c2d.fillStyle = '#ffffff';
    c2d.font = 'bold 20px system-ui, sans-serif';
    c2d.fillText('✕', cx + closeW / 2, by + btnH / 2 + 1);

    drawRainbowHouse(winX + winW / 2, winY + winH * 0.6, Math.min(winW * 0.45, winH * 0.7));

    // Folder icon at bottom left
    const f = hitZones.folder;
    c2d.fillStyle = state.saved ? '#1f9e6e' : '#d7e6e8';
    roundRect(f.x + 12, f.y, 44, 34, 6);
    c2d.fill();
    c2d.fillStyle = state.saved ? '#ffffff' : '#5e7376';
    c2d.font = 'bold 16px system-ui, sans-serif';
    c2d.fillText(state.saved ? '✓' : '📁', f.x + 34, f.y + 18);
  }

  function drawOverlay() {
    // Flying save dots
    flyDots.forEach(d => {
      if (d.t < 0 || d.t > d.dur) return;
      const p = d.t / d.dur;
      const x = d.sx + (d.ex - d.sx) * p;
      const y = d.sy + (d.ey - d.sy) * p - Math.sin(p * Math.PI) * 55;
      c2d.fillStyle = '#c2407a';
      c2d.beginPath();
      c2d.arc(x, y, 7, 0, Math.PI * 2);
      c2d.fill();
      c2d.fillStyle = '#ffffff';
      c2d.beginPath();
      c2d.arc(x - 2, y - 2, 2.5, 0, Math.PI * 2);
      c2d.fill();
    });

    particles.forEach(p => {
      c2d.globalAlpha = Math.max(0, p.life);
      c2d.fillStyle = p.color;
      c2d.beginPath();
      c2d.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      c2d.fill();
    });
    c2d.globalAlpha = 1;

    popups.forEach(pp => {
      const a = Math.max(0, Math.min(1, pp.life / pp.maxLife));
      c2d.save();
      c2d.globalAlpha = a;
      c2d.font = 'bold 22px system-ui, sans-serif';
      c2d.textAlign = 'center';
      c2d.textBaseline = 'middle';
      const w = c2d.measureText(pp.text).width + 20;
      c2d.fillStyle = '#ffffff';
      roundRect(pp.x - w / 2, pp.y - 18, w, 36, 12);
      c2d.fill();
      c2d.strokeStyle = pp.color;
      c2d.lineWidth = 2.5;
      c2d.stroke();
      c2d.fillStyle = pp.color;
      c2d.fillText(pp.text, pp.x, pp.y);
      c2d.restore();
    });
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    cw = Math.max(280, Math.round(rect.width || 640));
    ch = Math.round(Math.max(280, Math.min(420, cw * 9 / 16)));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.style.height = ch + 'px';
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function tick(dtMs) {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    time += dt;
    if (activeKeyFlash.t > 0) activeKeyFlash.t -= dt;
    if (catBounce > 0) catBounce = Math.max(0, catBounce - dt * 1.4);
    if (warnShake > 0) warnShake = Math.max(0, warnShake - dt);

    if (demoQueue.length > 0) {
      demoTimer -= dt;
      if (demoTimer <= 0) {
        const fn = demoQueue.shift();
        fn();
        demoTimer = 0.55;
      }
    }

    particles.forEach(p => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 220 * dt;
      p.life -= dt;
    });
    particles = particles.filter(p => p.life > 0);

    popups.forEach(pp => {
      pp.y += pp.vy * dt;
      pp.vy *= 0.94;
      pp.life -= dt;
    });
    popups = popups.filter(pp => pp.life > 0);

    flyDots.forEach(d => { d.t += dt; });
    flyDots = flyDots.filter(d => d.t <= d.dur);

    drawDeskBg();
    if (state.step === 1) drawStep1();
    else if (state.step === 2) drawStep2();
    else drawStep3();
    drawOverlay();
  }

  function getCanvasPos(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function inRect(pt, rc) {
    return rc && pt.x >= rc.x && pt.x <= rc.x + rc.w && pt.y >= rc.y && pt.y <= rc.y + rc.h;
  }

  canvas.addEventListener('pointerdown', e => {
    if (state.phase === 'guess') return;
    const pt = getCanvasPos(e);
    if (state.step === 1 && hitZones.arrows) {
      for (const dir of ['up', 'down', 'left', 'right']) {
        if (inRect(pt, hitZones.arrows[dir])) {
          moveCar(dir);
          return;
        }
      }
    } else if (state.step === 2 && inRect(pt, hitZones.tablet)) {
      dragging = true;
      activePointerId = e.pointerId;
      dragStartY = pt.y;
      dragStartScroll = state.scrollTarget;
      canvas.setPointerCapture(e.pointerId);
    } else if (state.step === 3) {
      if (inRect(pt, hitZones.saveBtn)) clickSave();
      else if (inRect(pt, hitZones.closeBtn)) clickClose();
    }
  }, { signal });

  canvas.addEventListener('pointermove', e => {
    if (!dragging || e.pointerId !== activePointerId || state.step !== 2) return;
    const pt = getCanvasPos(e);
    const dy = dragStartY - pt.y;
    const next = Math.max(0, Math.min(1, dragStartScroll + dy / 170));
    state.scrollTarget = next;
    if (next >= 0.88 && state.phase !== 'done') {
      state.phase = 'done';
      catBounce = 1.0;
      playTone('meow');
      const tb = hitZones.tablet;
      const cx = tb ? tb.x + tb.w * 0.5 : cw * 0.5;
      const cy = tb ? tb.y + tb.h * 0.72 : ch * 0.68;
      burst(cx, cy, ['#f2a28a', '#e3a600', '#1f9e6e'], 14);
      addPopup('喵～！', cx + 48, cy - 26, '#c2407a');
      renderUI();
    }
  }, { signal });

  const endDrag = e => {
    if (!dragging) return;
    dragging = false;
    if (activePointerId !== null) {
      try { canvas.releasePointerCapture(activePointerId); } catch (_) {}
      activePointerId = null;
    }
  };
  canvas.addEventListener('pointerup', endDrag, { signal });
  canvas.addEventListener('pointercancel', endDrag, { signal });

  canvas.addEventListener('wheel', e => {
    if (state.step !== 2 || state.phase === 'guess') return;
    e.preventDefault();
    scrollBy(e.deltaY > 0 ? 0.2 : -0.2);
  }, { signal, passive: false });

  canvas.addEventListener('keydown', e => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      runDemo();
      return;
    }
    if (state.step === 1 && state.phase !== 'guess') {
      if (e.key === 'ArrowUp') { e.preventDefault(); moveCar('up'); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); moveCar('down'); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); moveCar('left'); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); moveCar('right'); }
    }
  }, { signal });

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      playTone('click');
      resetStepState(Number(btn.dataset.step));
    }, { signal });
  });
  prevBtn.addEventListener('click', () => {
    if (state.step > 1) { playTone('click'); resetStepState(state.step - 1); }
  }, { signal });
  nextBtn.addEventListener('click', () => {
    if (state.step < 3) { playTone('click'); resetStepState(state.step + 1); }
  }, { signal });
  retryBtn.addEventListener('click', () => {
    playTone('click');
    const keepGuess = state.guessIdx;
    resetStepState(state.step);
    state.guessed = true;
    state.guessIdx = keepGuess;
    state.phase = 'act';
    renderUI();
  }, { signal });
  muteBtn.addEventListener('click', () => {
    if (ctx.audio) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      updateMuteIcon();
      if (ctx.audio.enabled) playTone('click');
    }
  }, { signal });

  const ro = new ResizeObserver(() => resize());
  ro.observe(stage);
  signal.addEventListener('abort', () => ro.disconnect(), { once: true });

  resize();
  updateMuteIcon();

  if (ctx.shot === 'poster') {
    state.step = 1;
    state.phase = 'act';
    state.guessed = true;
    state.guessIdx = 0;
    state.carPos = [1, 1];
    state.carAnim = [1, 1];
    renderUI();
  } else {
    renderUI();
  }

  ctx.onTick(tick);

  window.__labs = window.__labs || {};
  window.__labs['L3_steer_and_scroll'] = {
    setStep(n) {
      const s = Math.max(1, Math.min(3, Number(n) || 1));
      resetStepState(s);
    },
    setParam(k, v) {
      if (k === 'phase') state.phase = v;
      else if (k === 'carPos' && Array.isArray(v)) { state.carPos = [v[0], v[1]]; state.carAnim = [v[0], v[1]]; }
      else if (k === 'scrollY') { state.scrollY = Number(v); state.scrollTarget = Number(v); }
      else if (k === 'saved') state.saved = Boolean(v);
      else if (k === 'closed') state.closed = Boolean(v);
      renderUI();
    },
    run() {
      runDemo();
    },
    state() {
      return {
        step: state.step,
        phase: state.phase,
        guessed: state.guessed,
        guessIdx: state.guessIdx,
        carPos: [state.carPos[0], state.carPos[1]],
        scrollY: Number(state.scrollY.toFixed(2)),
        saved: state.saved,
        closed: state.closed
      };
    }
  };

  return {
    reset() {
      resetStepState(1);
    },
    destroy() {
      ro.disconnect();
      demoQueue = [];
    }
  };
}
