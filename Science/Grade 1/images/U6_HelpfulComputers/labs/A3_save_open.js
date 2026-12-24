export const css = ".lab{--ck-bg:#f4f8f8;--ck-card:#ffffff;--ck-border:#d7e6e8;--ck-radius:14px;--ck-text:#1f3436;--ck-muted:#5e7376;--ck-primary:#1f555c;--ck-primary-soft:#e6f5f7;--ck-accent:#f2a28a;--ck-font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;font-family:var(--ck-font);color:var(--ck-text);background:var(--ck-bg);border:1px solid var(--ck-border);border-radius:var(--ck-radius);padding:12px;width:100%;max-width:800px;margin:0 auto;overflow-x:hidden;display:flex;flex-direction:column;gap:10px;box-sizing:border-box}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px}.lab .ck-ui-tabs{display:flex;flex-wrap:wrap;gap:6px;flex:1;min-width:0}.lab .ck-ui-tab{min-height:44px;flex:1 1 auto}.lab .ck-ui-icon{min-width:44px;min-height:44px;flex:0 0 auto}.lab-canvas-wrap{width:100%;border-radius:var(--ck-radius);border:1px solid var(--ck-border);background:#fbf4e8;overflow:hidden;line-height:0}.lab-canvas{display:block;width:100%;height:auto;touch-action:none;outline:none}.lab-canvas:focus-visible{outline:3px solid var(--ck-primary);outline-offset:-3px}.lab-below{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,0.95fr);gap:10px;align-items:stretch}.lab.is-narrow .lab-below{grid-template-columns:minmax(0,1fr)}.lab-msg,.lab-ctrl{background:var(--ck-card);border:1px solid var(--ck-border);border-radius:var(--ck-radius);padding:12px;display:flex;flex-direction:column;gap:8px;min-width:0}.lab-ctrl{justify-content:space-between}.lab-phase-tag{display:inline-block;align-self:flex-start;font-size:15px;font-weight:700;color:var(--ck-primary);background:var(--ck-primary-soft);padding:2px 10px;border-radius:999px}.lab-prompt{margin:0;font-size:16px;line-height:1.5;color:var(--ck-text);font-weight:600}.lab-sub{margin:0;font-size:15px;line-height:1.45;color:var(--ck-muted)}.lab-quote{margin:0;font-size:15px;line-height:1.45;color:var(--ck-primary);background:var(--ck-primary-soft);border-left:4px solid var(--ck-primary);border-radius:8px;padding:6px 10px}.lab-choices{display:flex;flex-direction:column;gap:8px}.lab .ck-ui-choice{width:100%;min-height:44px;display:flex;align-items:center;justify-content:flex-start;gap:8px}.lab-ctrl-top{display:flex;flex-direction:column;gap:8px}.lab-ops,.lab-sec{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-op,.lab .ck-ui-sec{min-height:44px;flex:1 1 auto}.lab .ck-ui-nav{display:flex;justify-content:flex-end;gap:8px;margin-top:auto;width:100%}.lab .ck-ui-prev,.lab .ck-ui-next{min-height:44px;flex:1 1 0}.lab-is-hidden{display:none !important}";
export const html = "<div class=\"lab\" role=\"region\" aria-label=\"儲存、打開、改錯字互動實驗\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" data-step=\"1\" aria-selected=\"true\">① 儲存</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"2\" aria-selected=\"false\">② 打開</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"3\" aria-selected=\"false\">③ 改錯字</button></div><button type=\"button\" class=\"ck-ui-icon\" data-act=\"mute\" aria-label=\"切換聲音\" aria-pressed=\"false\">🔊</button></div><div class=\"lab-canvas-wrap\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"電腦螢幕操作區\"></canvas></div><div class=\"lab-below\"><div class=\"lab-msg\" aria-live=\"polite\"><span class=\"lab-phase-tag\" data-el=\"tag\">先猜</span><p class=\"lab-prompt\" data-el=\"prompt\"></p><p class=\"lab-sub lab-is-hidden\" data-el=\"sub\"></p><p class=\"lab-quote lab-is-hidden\" data-el=\"quote\"></p><div class=\"lab-choices\" data-el=\"choices\"></div></div><div class=\"lab-ctrl\"><div class=\"lab-ctrl-top\"><div class=\"lab-ops lab-is-hidden\" data-el=\"opsWrap\"><button type=\"button\" class=\"ck-ui-op\" data-act=\"demo\">示範</button></div><div class=\"lab-sec lab-is-hidden\" data-el=\"secWrap\"><button type=\"button\" class=\"ck-ui-sec\" data-act=\"retry\">再試一次</button></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-act=\"prev\" disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-act=\"next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const LAB_ID = 'A3_save_open';
  const PRESET_NAMES = ['我的遊戲報告', '漢娜的報告', '農場報告'];
  const ORIG_LINE = 'What is your nome?';
  const FIXED_LINE = 'What is your name?';
  const LINE2 = '你最喜歡哪個遊戲？';
  const FONT = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
  const DBL_MS = 400;

  const STEPS = {
    1: {
      q: '晚餐時間到了，要怎樣才不會弄丟報告？',
      choices: ['💾 按儲存', '✖ 直接關掉', '🔌 拔掉插頭'],
      ans: 0,
      okTitle: '猜對了！報告存進資料夾了！',
      noTitle: '差一點！按儲存才不會弄丟喔。',
      found: '取了名字，之後才找得到。',
      quote: '課本說：她為自己的報告檔案命名，這樣之後就能找到它。'
    },
    2: {
      q: '要打開檔案，要怎麼做？',
      choices: ['🖱️🖱️ 在名字上點兩下', '🗑️ 拖到垃圾桶', '⌨️ 按退格鍵'],
      ans: 0,
      okTitle: '猜對了！點兩下，報告又回來了！',
      noTitle: '差一點！要在名字上點兩下。',
      found: '打開後和儲存時一模一樣。',
      quote: '課本說：漢娜在檔案名稱上點兩下，重新開啟她的報告。'
    },
    3: {
      q: '游標放在 o 後面，按退格鍵會怎樣？',
      choices: ['⬅️ 刪掉 o', '➡️ 刪掉 m', '➕ 多一個 o'],
      ans: 0,
      okTitle: '猜對了！退格鍵刪掉了 o！',
      noTitle: '差一點！退格鍵刪掉了 o。',
      found: '退格鍵會刪掉游標前面的字。',
      quote: '課本說：輕按了一下退格鍵，刪除了不正確的字母。'
    }
  };

  const labEl = root.querySelector('.lab');
  const wrapEl = root.querySelector('.lab-canvas-wrap');
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const tabEls = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-act="mute"]');
  const tagEl = root.querySelector('[data-el="tag"]');
  const promptEl = root.querySelector('[data-el="prompt"]');
  const subEl = root.querySelector('[data-el="sub"]');
  const quoteEl = root.querySelector('[data-el="quote"]');
  const choicesEl = root.querySelector('[data-el="choices"]');
  const opsWrap = root.querySelector('[data-el="opsWrap"]');
  const secWrap = root.querySelector('[data-el="secWrap"]');
  const demoBtn = root.querySelector('[data-act="demo"]');
  const retryBtn = root.querySelector('[data-act="retry"]');
  const prevBtn = root.querySelector('[data-act="prev"]');
  const nextBtn = root.querySelector('[data-act="next"]');

  const mqReduce = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  let reducedMotion = !!(mqReduce && mqReduce.matches);
  if (mqReduce && mqReduce.addEventListener) {
    mqReduce.addEventListener('change', (e) => { reducedMotion = e.matches; }, { signal: ctx.signal });
  }

  let muted = false;
  let localAudio = null;
  function getCtxAudioMuted() {
    if (ctx && ctx.audio) {
      if (typeof ctx.audio.isMuted === 'function') return !!ctx.audio.isMuted();
      if (typeof ctx.audio.muted === 'boolean') return ctx.audio.muted;
    }
    return muted;
  }
  function syncMuteUI() {
    const m = getCtxAudioMuted();
    muted = m;
    muteBtn.textContent = m ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-pressed', m ? 'true' : 'false');
    muteBtn.setAttribute('aria-label', m ? '開啟聲音' : '靜音');
  }
  function toggleMute() {
    muted = !muted;
    if (ctx && ctx.audio) {
      if (typeof ctx.audio.toggle === 'function') ctx.audio.toggle();
      else if (typeof ctx.audio.setMuted === 'function') ctx.audio.setMuted(muted);
      else if ('muted' in ctx.audio) ctx.audio.muted = muted;
    }
    syncMuteUI();
  }
  function tone(freq, endFreq, dur, type, vol, delay) {
    if (getCtxAudioMuted()) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      const ac = (ctx && ctx.audio && ctx.audio.ctx) || localAudio || (AC ? (localAudio = new AC()) : null);
      if (!ac) return;
      if (ac.state === 'suspended') ac.resume().catch(() => {});
      const now = ac.currentTime + (delay || 0);
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + dur);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol || 0.12, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_) {}
  }
  function sfx(kind) {
    if (isPoster || getCtxAudioMuted()) return;
    if (ctx && ctx.audio && typeof ctx.audio.play === 'function') {
      try {
        if (kind === 'ding') ctx.audio.play('chime');
        else if (kind === 'pop') ctx.audio.play('pop');
        else if (kind === 'click' || kind === 'key') ctx.audio.play('click');
        else if (kind === 'err') ctx.audio.play('boop');
        return;
      } catch (_) {}
    }
    if (kind === 'click') tone(740, 440, 0.04, 'triangle', 0.09, 0);
    else if (kind === 'key') tone(520, 310, 0.032, 'triangle', 0.08, 0);
    else if (kind === 'pop') tone(340, 680, 0.075, 'sine', 0.11, 0);
    else if (kind === 'ding') {
      tone(880, 880, 0.22, 'sine', 0.11, 0);
      tone(1318, 1318, 0.3, 'triangle', 0.09, 0.07);
    } else if (kind === 'err') tone(260, 185, 0.13, 'triangle', 0.09, 0);
  }

  const isPoster = !!(ctx && ctx.shot === 'poster');

  const st = {
    step: 1,
    phase: 'guess',
    guesses: { 1: null, 2: null, 3: null },
    saved1: false,
    fileName: '',
    closed: false,
    saveModalOpen: false,
    selected: null,
    opened: false,
    openedOwn: false,
    text: ORIG_LINE,
    caret: ORIG_LINE.length,
    fixed: false,
    saved3: false,
    actHint: ''
  };

  let cw = 640;
  let ch = 400;
  let dpr = 1;
  let isWide = true;
  let animTime = 0;
  let lastNow = performance.now();
  let destroyed = false;

  let hits = [];
  let charXs = [];
  let textGeom = { x: 0, y: 0, fontPx: 22 };
  let pointerPos = { x: -100, y: -100, inScreen: false, down: false };
  let lastClick = { name: null, at: 0 };
  let keyFlash = { id: '', t: 0 };
  let shakeT = 0;
  let flyAnim = null;
  let folderBounce = 0;
  let toast = null;
  let sparkles = [];
  let ripples = [];
  let demo = null;
  let lastBtnRects = {};

  function getOwnName() {
    return st.fileName.trim() || '漢娜的報告';
  }

  function isSavedNow() {
    if (st.step === 3) return st.fixed ? st.saved3 : st.saved1;
    return st.saved1;
  }

  function getStateSnapshot() {
    return {
      step: st.step,
      phase: st.phase,
      saved: isSavedNow(),
      fileName: st.fileName,
      closed: st.closed,
      selected: st.selected,
      opened: st.opened,
      openedOwn: st.openedOwn,
      caret: st.caret,
      text: st.text,
      fixed: st.fixed
    };
  }

  function addSparkles(x, y, n) {
    const colors = ['#f6c945', '#f2a28a', '#70c4cc', '#ffffff'];
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n + Math.random() * 0.5;
      const spd = 28 + Math.random() * 58;
      sparkles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 16,
        life: 0.7 + Math.random() * 0.35,
        maxLife: 1.0,
        r: 3 + Math.random() * 3.5,
        color: colors[i % colors.length]
      });
    }
  }

  function addRipple(x, y, color) {
    if (reducedMotion) return;
    ripples.push({ x, y, life: 0.42, maxLife: 0.42, color: color || '#1f555c' });
  }

  function setToast(msg, x, y, toneColor, dur) {
    toast = { msg, x, y, color: toneColor || '#1f555c', life: dur || 1.8, maxLife: dur || 1.8 };
  }

  function getActPrompt() {
    if (st.actHint) return st.actHint;
    if (st.step === 1) {
      if (st.saveModalOpen) {
        return st.fileName.trim()
          ? '好棒的名字！按彈出視窗的「儲存」！'
          : '選一個好名字，再按「儲存」！';
      }
      if (!st.saved1) return '點「💾 儲存」，幫報告取名字！';
      if (!st.closed) return '報告存進資料夾了！再按「✖ 關閉」！';
      return '報告已收進資料夾！';
    }
    if (st.step === 2) {
      if (st.opened && !st.openedOwn) return '這是莉西雅的，找自己的名字！';
      if (st.selected) return '再快快點一次！';
      return '找到你的報告，點兩下打開它！';
    }
    if (!st.fixed) {
      if (st.text === ORIG_LINE) {
        return st.caret === 15
          ? '按「⌫ 退格鍵」刪掉 o，再按「a」！'
          : '點字母「o」的後面，把游標放好！';
      }
      if (st.text === 'What is your nme?') {
        return st.caret === 14
          ? '對了！現在按「a」放進正確字母！'
          : '把游標點在 n 和 m 中間，再按「a」！';
      }
      if (st.text === 'What is your name') return '最後要保留問號 ? 喔！';
      if (st.text.length < 13) return '刪太多字囉！按「再試一次」重來。';
      return '用「⌫ 退格鍵」和字母改成 name！';
    }
    return st.saved3 ? '已儲存！改好錯字了！' : '字變成 name 了！記得按「儲存」！';
  }

  function renderChoices() {
    const info = STEPS[st.step];
    choicesEl.innerHTML = '';
    if (st.phase !== 'guess') {
      choicesEl.classList.add('lab-is-hidden');
      return;
    }
    choicesEl.classList.remove('lab-is-hidden');
    info.choices.forEach((label, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ck-ui-choice' + (st.guesses[st.step] === idx ? ' is-selected' : '');
      b.textContent = label;
      b.setAttribute('aria-pressed', st.guesses[st.step] === idx ? 'true' : 'false');
      b.addEventListener('click', () => onPickGuess(idx), { signal: ctx.signal });
      choicesEl.appendChild(b);
    });
  }

  function updateUI() {
    const info = STEPS[st.step];
    tabEls.forEach((b) => {
      const n = Number(b.dataset.step);
      const act = n === st.step;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-selected', act ? 'true' : 'false');
    });

    prevBtn.disabled = st.step <= 1;
    nextBtn.disabled = st.step >= 3;

    if (st.phase === 'guess') {
      tagEl.textContent = '先猜';
      promptEl.textContent = info.q;
      subEl.classList.add('lab-is-hidden');
      quoteEl.classList.add('lab-is-hidden');
      opsWrap.classList.add('lab-is-hidden');
      secWrap.classList.add('lab-is-hidden');
    } else if (st.phase === 'act') {
      tagEl.textContent = '動手';
      promptEl.textContent = getActPrompt();
      subEl.classList.add('lab-is-hidden');
      quoteEl.classList.add('lab-is-hidden');
      opsWrap.classList.remove('lab-is-hidden');
      secWrap.classList.remove('lab-is-hidden');
    } else {
      tagEl.textContent = '看結果';
      const right = st.guesses[st.step] === info.ans;
      promptEl.textContent = right ? info.okTitle : info.noTitle;
      subEl.textContent = info.found;
      subEl.classList.remove('lab-is-hidden');
      quoteEl.textContent = info.quote;
      quoteEl.classList.remove('lab-is-hidden');
      opsWrap.classList.add('lab-is-hidden');
      secWrap.classList.remove('lab-is-hidden');
    }

    demoBtn.classList.toggle('is-on', !!demo);
    demoBtn.disabled = !!demo;
    renderChoices();
    syncMuteUI();
  }

  function onPickGuess(idx) {
    sfx('pop');
    st.guesses[st.step] = idx;
    st.phase = 'act';
    st.actHint = '';
    if (st.step === 3 && st.text === ORIG_LINE) st.caret = ORIG_LINE.length;
    updateUI();
  }

  function stopDemo() {
    demo = null;
    demoBtn.classList.remove('is-on');
    demoBtn.disabled = false;
  }

  function retryStep() {
    stopDemo();
    sfx('click');
    st.actHint = '';
    toast = null;
    flyAnim = null;
    if (st.step === 1) {
      st.saved1 = false;
      st.fileName = '';
      st.closed = false;
      st.saveModalOpen = false;
    } else if (st.step === 2) {
      st.selected = null;
      st.opened = false;
      st.openedOwn = false;
      lastClick = { name: null, at: 0 };
    } else {
      st.text = ORIG_LINE;
      st.caret = ORIG_LINE.length;
      st.fixed = false;
      st.saved3 = false;
    }
    st.phase = 'act';
    updateUI();
  }

  function goToStep(n, keepGuess) {
    stopDemo();
    const target = Math.max(1, Math.min(3, Math.round(Number(n) || 1)));
    st.step = target;
    st.phase = 'guess';
    st.actHint = '';
    st.saveModalOpen = false;
    flyAnim = null;
    toast = null;
    if (!keepGuess) st.guesses[target] = null;
    if (target === 2) {
      if (!st.fileName.trim()) st.fileName = '漢娜的報告';
      st.saved1 = true;
      st.selected = null;
      st.opened = false;
      st.openedOwn = false;
      lastClick = { name: null, at: 0 };
    }
    if (target === 3) {
      st.text = ORIG_LINE;
      st.caret = ORIG_LINE.length;
      st.fixed = false;
      st.saved3 = false;
    }
    updateUI();
  }

  function resetAll() {
    stopDemo();
    st.step = 1;
    st.phase = 'guess';
    st.guesses = { 1: null, 2: null, 3: null };
    st.saved1 = false;
    st.fileName = '';
    st.closed = false;
    st.saveModalOpen = false;
    st.selected = null;
    st.opened = false;
    st.openedOwn = false;
    st.text = ORIG_LINE;
    st.caret = ORIG_LINE.length;
    st.fixed = false;
    st.saved3 = false;
    st.actHint = '';
    flyAnim = null;
    toast = null;
    sparkles = [];
    ripples = [];
    lastClick = { name: null, at: 0 };
    updateUI();
  }

  function getMonitor() {
    if (isWide) {
      const mw = Math.round(Math.min(cw * 0.67, ch * 1.15));
      const mh = Math.round(Math.min(ch * 0.77, mw * 0.74));
      const leftPad = cw >= 680 ? Math.round((cw - mw) * 0.52) : Math.round(Math.max(118, cw - mw - 24));
      const mx = Math.min(cw - mw - 12, Math.max(106, leftPad));
      const my = Math.round(Math.max(14, (ch - mh - 42) * 0.5));
      const bez = 11;
      const chin = 18;
      return {
        x: mx, y: my, w: mw, h: mh, bez, chin,
        sx: mx + bez, sy: my + bez, sw: mw - bez * 2, sh: mh - bez - chin
      };
    }
    const mw = cw - 12;
    const mh = Math.min(ch - 55, Math.round(ch * 0.82));
    const mx = 6;
    const my = 10;
    const bez = 8;
    const chin = 14;
    return {
      x: mx, y: my, w: mw, h: mh, bez, chin,
      sx: mx + bez, sy: my + bez, sw: mw - bez * 2, sh: mh - bez - chin
    };
  }

  function hitCenter(id, fallback) {
    const r = lastBtnRects[id];
    if (r) return { x: r.x + r.w / 2, y: r.y + r.h / 2 };
    return fallback || { x: cw / 2, y: ch / 2 };
  }

  function openSaveModal() {
    sfx('click');
    st.saveModalOpen = true;
    st.actHint = '';
    updateUI();
  }

  function submitSaveModal() {
    const name = st.fileName.trim();
    if (!name) {
      sfx('err');
      if (!reducedMotion) shakeT = 0.35;
      st.actHint = '先選一個名字喔！';
      updateUI();
      return false;
    }
    st.fileName = name.slice(0, 12);
    st.saveModalOpen = false;
    st.saved1 = true;
    st.actHint = '';
    sfx('pop');
    const paperPt = hitCenter('paperCenter', { x: cw * 0.45, y: ch * 0.45 });
    const folderPt = hitCenter('folderIcon', { x: cw * 0.72, y: ch * 0.45 });
    flyAnim = {
      active: true,
      t: 0,
      dur: 0.65,
      x0: paperPt.x, y0: paperPt.y,
      x1: folderPt.x, y1: folderPt.y,
      name: st.fileName,
      frozen: false
    };
    updateUI();
    return true;
  }

  function handleToolbarSave() {
    if (st.step === 1) {
      if (st.closed) return;
      if (st.saved1) {
        sfx('pop');
        const fp = hitCenter('folderIcon');
        setToast('已儲存！', fp.x, fp.y - 30, '#1f555c', 1.4);
        st.actHint = '報告存進資料夾了！再按「✖ 關閉」！';
        updateUI();
        return;
      }
      openSaveModal();
    } else if (st.step === 3) {
      if (!st.fixed) {
        sfx('err');
        st.actHint = '先改好錯字再儲存喔！';
        if (!reducedMotion) shakeT = 0.25;
        updateUI();
        return;
      }
      st.saved3 = true;
      st.actHint = '';
      sfx('ding');
      const sp = hitCenter('tb_save');
      addSparkles(sp.x, sp.y + 18, 16);
      setToast('已儲存！', sp.x + 28, sp.y + 42, '#1f555c', 2.2);
      st.phase = 'result';
      updateUI();
    }
  }

  function handleToolbarClose() {
    if (st.step === 1) {
      if (!st.saved1) {
        sfx('err');
        if (!reducedMotion) shakeT = 0.28;
        st.actHint = '還沒儲存喔！先按「💾 儲存」';
        updateUI();
        return;
      }
      sfx('click');
      st.closed = true;
      st.actHint = '';
      if (flyAnim && !flyAnim.frozen) {
        flyAnim = null;
        folderBounce = 0.35;
        const fp = hitCenter('folderIcon');
        addSparkles(fp.x, fp.y, 12);
      }
      st.phase = 'result';
      updateUI();
    } else if (st.step === 2 && st.opened) {
      sfx('click');
      st.opened = false;
      st.openedOwn = false;
      st.selected = null;
      st.actHint = '';
      lastClick = { name: null, at: 0 };
      updateUI();
    }
  }

  function openFolderFile(fileId, fileName) {
    st.opened = true;
    st.selected = fileName;
    if (fileId === 'own') {
      st.openedOwn = true;
      st.actHint = '';
      sfx('ding');
      const m = getMonitor();
      addSparkles(m.sx + m.sw * 0.5, m.sy + m.sh * 0.55, 18);
      setToast('一模一樣！', m.sx + m.sw * 0.5, m.sy + m.sh * 0.33, '#1f555c', 2.2);
      st.phase = 'result';
    } else {
      st.openedOwn = false;
      st.actHint = '這是莉西雅的，找自己的名字！';
      sfx('err');
    }
    updateUI();
  }

  function getStep2Files() {
    return [
      { id: 'licia_hw', name: '莉西雅的作業', kind: 'hw' },
      { id: 'licia_art', name: '畫畫', kind: 'art' },
      { id: 'own', name: getOwnName(), kind: 'own' }
    ];
  }

  function checkTextFixed() {
    const wasFixed = st.fixed;
    st.fixed = st.text === FIXED_LINE;
    if (st.fixed && !wasFixed) {
      sfx('ding');
      st.saved3 = false;
      addSparkles(textGeom.x + 120, textGeom.y - 10, 16);
      const sp = hitCenter('tb_save');
      setToast('記得儲存！', sp.x, sp.y + 40, '#c85a38', 2.6);
    }
    if (!st.fixed) st.saved3 = false;
  }

  function applyBackspace() {
    if (st.step !== 3 || st.phase !== 'act') return;
    sfx('key');
    keyFlash = { id: 'key_bs', t: 0.14 };
    if (st.caret > 0) {
      st.text = st.text.slice(0, st.caret - 1) + st.text.slice(st.caret);
      st.caret -= 1;
    }
    st.actHint = '';
    checkTextFixed();
    updateUI();
  }

  function applyInsertChar(chStr) {
    if (st.step !== 3 || st.phase !== 'act') return;
    if (st.text.length >= 24) return;
    sfx('key');
    if (chStr === 'a') keyFlash = { id: 'key_a', t: 0.14 };
    else if (chStr === 'o') keyFlash = { id: 'key_o', t: 0.14 };
    st.text = st.text.slice(0, st.caret) + chStr + st.text.slice(st.caret);
    st.caret += chStr.length;
    st.actHint = '';
    checkTextFixed();
    updateUI();
  }

  function handleHit(hit) {
    if (st.phase !== 'act' || demo) return;
    if (hit.id === 'tb_save') handleToolbarSave();
    else if (hit.id === 'tb_open') {
      if (st.step === 1) {
        sfx('err');
        st.actHint = st.saved1 ? '先按「✖ 關閉」喔！' : '先按「💾 儲存」喔！';
        updateUI();
      }
    } else if (hit.id === 'tb_close' || hit.id === 'tb_back') handleToolbarClose();
    else if (hit.id === 'modal_cancel') {
      sfx('click');
      st.saveModalOpen = false;
      st.actHint = '';
      updateUI();
    } else if (hit.id === 'modal_save') submitSaveModal();
    else if (hit.id.startsWith('preset_')) {
      const idx = Number(hit.id.slice(7));
      st.fileName = PRESET_NAMES[idx];
      st.actHint = '';
      sfx('pop');
      addRipple(hit.x + hit.w / 2, hit.y + hit.h / 2, '#f2a28a');
      updateUI();
    } else if (hit.id.startsWith('file_')) {
      const id = hit.id.slice(5);
      const file = getStep2Files().find((f) => f.id === id);
      if (!file) return;
      const now = performance.now();
      if (st.selected === file.name && now - lastClick.at <= DBL_MS) {
        lastClick = { name: null, at: 0 };
        addRipple(hit.x + hit.w / 2, hit.y + hit.h / 2, '#1f555c');
        openFolderFile(file.id, file.name);
      } else {
        st.selected = file.name;
        lastClick = { name: file.name, at: now };
        st.actHint = '再快快點一次！';
        sfx('click');
        addRipple(hit.x + hit.w / 2, hit.y + hit.h / 2, '#3a88a8');
        updateUI();
      }
    } else if (hit.id === 'key_bs') applyBackspace();
    else if (hit.id === 'key_a') applyInsertChar('a');
    else if (hit.id === 'key_o') applyInsertChar('o');
    else if (hit.id === 'text_line') {
      const px = hit.px;
      let best = 0;
      let bestDist = Infinity;
      for (let i = 0; i < charXs.length; i++) {
        const d = Math.abs(charXs[i] - px);
        if (d < bestDist) { bestDist = d; best = i; }
      }
      st.caret = best;
      st.actHint = '';
      sfx('click');
      addRipple(charXs[best] || px, textGeom.y - textGeom.fontPx * 0.35, '#1f555c');
      updateUI();
    }
  }

  function startDemo() {
    if (st.phase !== 'act' || demo) return;
    const m = getMonitor();
    const startPt = { x: m.sx + m.sw * 0.5, y: m.sy + m.sh * 0.55 };
    const queue = [];

    if (st.step === 1) {
      if (!st.saved1) {
        if (!st.saveModalOpen) {
          queue.push({ move: 'tb_save', dur: 0.42, act: () => openSaveModal() });
        }
        if (!st.fileName.trim()) {
          queue.push({ move: 'preset_1', dur: 0.42, act: () => { st.fileName = PRESET_NAMES[1]; sfx('pop'); updateUI(); } });
        }
        queue.push({ move: 'modal_save', dur: 0.42, act: () => submitSaveModal() });
        queue.push({ wait: 0.72 });
      }
      if (!st.closed) {
        queue.push({ move: 'tb_close', dur: 0.45, act: () => handleToolbarClose() });
      }
    } else if (st.step === 2) {
      if (st.opened && !st.openedOwn) {
        queue.push({ move: 'tb_back', dur: 0.38, act: () => handleToolbarClose() });
      }
      const ownName = getOwnName();
      queue.push({
        move: 'file_own', dur: 0.48,
        act: () => {
          st.selected = ownName;
          sfx('click');
          const c = hitCenter('file_own');
          addRipple(c.x, c.y, '#3a88a8');
          st.actHint = '再快快點一次！';
          updateUI();
        }
      });
      queue.push({
        wait: 0.22,
        act: () => {
          const c = hitCenter('file_own');
          addRipple(c.x, c.y, '#1f555c');
          openFolderFile('own', ownName);
        }
      });
    } else {
      if (st.text !== ORIG_LINE && st.text !== 'What is your nme?' && st.text !== FIXED_LINE) {
        st.text = ORIG_LINE;
        st.caret = ORIG_LINE.length;
        st.fixed = false;
        st.saved3 = false;
      }
      if (st.text === ORIG_LINE) {
        queue.push({
          move: () => ({ x: charXs[15] || (textGeom.x + 150), y: textGeom.y - textGeom.fontPx * 0.3 }),
          dur: 0.46,
          act: () => {
            st.caret = 15;
            sfx('click');
            addRipple(charXs[15] || textGeom.x + 150, textGeom.y - textGeom.fontPx * 0.3, '#1f555c');
            updateUI();
          }
        });
        queue.push({ move: 'key_bs', dur: 0.44, act: () => applyBackspace() });
      }
      if (st.text === ORIG_LINE || st.text === 'What is your nme?') {
        if (st.text === 'What is your nme?' && st.caret !== 14) {
          queue.push({
            move: () => ({ x: charXs[14] || (textGeom.x + 140), y: textGeom.y - textGeom.fontPx * 0.3 }),
            dur: 0.38,
            act: () => { st.caret = 14; sfx('click'); updateUI(); }
          });
        }
        queue.push({ move: 'key_a', dur: 0.44, act: () => applyInsertChar('a') });
      }
      if (!st.saved3) {
        queue.push({ wait: 0.35 });
        queue.push({ move: 'tb_save', dur: 0.48, act: () => handleToolbarSave() });
      }
    }

    if (!queue.length) return;
    demo = {
      queue,
      idx: 0,
      t: 0,
      cx: startPt.x,
      cy: startPt.y,
      sx: startPt.x,
      sy: startPt.y,
      clickT: 0
    };
    updateUI();
  }

  function stepDemo(dt) {
    if (!demo) return;
    demo.clickT = Math.max(0, demo.clickT - dt);
    const cur = demo.queue[demo.idx];
    if (!cur) {
      stopDemo();
      return;
    }
    if (cur.wait) {
      demo.t += dt;
      if (demo.t >= cur.wait) {
        if (cur.act) cur.act();
        demo.idx += 1;
        demo.t = 0;
        demo.sx = demo.cx;
        demo.sy = demo.cy;
      }
      return;
    }
    const target = typeof cur.move === 'function' ? cur.move() : hitCenter(cur.move, { x: demo.cx, y: demo.cy });
    demo.t += dt;
    const p = Math.min(1, demo.t / (cur.dur || 0.4));
    const e = p * p * (3 - 2 * p);
    demo.cx = demo.sx + (target.x - demo.sx) * e;
    demo.cy = demo.sy + (target.y - demo.sy) * e;
    if (p >= 1) {
      demo.clickT = 0.16;
      if (cur.act) cur.act();
      demo.idx += 1;
      demo.t = 0;
      demo.sx = demo.cx;
      demo.sy = demo.cy;
    }
  }

  function rr(x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rad, y);
    g.arcTo(x + w, y, x + w, y + h, rad);
    g.arcTo(x + w, y + h, x, y + h, rad);
    g.arcTo(x, y + h, x, y, rad);
    g.arcTo(x, y, x + w, y, rad);
    g.closePath();
  }

  function fitText(str, maxW) {
    if (g.measureText(str).width <= maxW) return str;
    let s = str;
    while (s.length > 1 && g.measureText(s + '…').width > maxW) s = s.slice(0, -1);
    return s + '…';
  }

  function drawFloppyIcon(cx, cy, s, color) {
    g.save();
    g.translate(cx - s / 2, cy - s / 2);
    g.fillStyle = color || '#2d7a8a';
    rr(0, 0, s, s, 3);
    g.fill();
    g.fillStyle = '#e8f5f7';
    g.fillRect(s * 0.22, s * 0.08, s * 0.56, s * 0.34);
    g.fillStyle = '#2d7a8a';
    g.fillRect(s * 0.58, s * 0.12, s * 0.12, s * 0.25);
    g.fillStyle = '#fffdf7';
    g.fillRect(s * 0.18, s * 0.54, s * 0.64, s * 0.38);
    g.restore();
  }

  function drawFolderIcon(cx, cy, w, h, hasPaper, bounce) {
    g.save();
    g.translate(cx, cy);
    if (bounce > 0 && !reducedMotion) {
      const k = 1 + Math.sin(bounce * Math.PI * 5) * 0.12 * bounce;
      g.scale(k, 2 - k);
    }
    const x = -w / 2;
    const y = -h / 2;
    g.fillStyle = 'rgba(31,52,54,0.14)';
    rr(x + 2, y + 6, w, h - 2, 6);
    g.fill();

    g.fillStyle = '#d99e26';
    rr(x, y, w * 0.44, h * 0.34, 5);
    g.fill();
    rr(x, y + h * 0.14, w, h * 0.84, 6);
    g.fill();

    if (hasPaper) {
      g.fillStyle = '#fffdf7';
      g.strokeStyle = '#d7e6e8';
      g.lineWidth = 1.5;
      rr(x + w * 0.16, y - h * 0.12, w * 0.68, h * 0.62, 3);
      g.fill();
      g.stroke();
      g.fillStyle = '#b4c9cc';
      g.fillRect(x + w * 0.26, y + h * 0.02, w * 0.42, 3);
      g.fillRect(x + w * 0.26, y + h * 0.12, w * 0.34, 3);
    }

    const grd = g.createLinearGradient(0, y + h * 0.24, 0, y + h);
    grd.addColorStop(0, '#ffd966');
    grd.addColorStop(1, '#efb734');
    g.fillStyle = grd;
    rr(x, y + h * 0.28, w, h * 0.72, 6);
    g.fill();
    g.fillStyle = 'rgba(255,255,255,0.35)';
    rr(x + 3, y + h * 0.31, w - 6, h * 0.18, 4);
    g.fill();
    g.restore();
  }

  function drawCloseIcon(cx, cy, s, color) {
    g.save();
    g.strokeStyle = color || '#b84b3a';
    g.lineWidth = 3;
    g.lineCap = 'round';
    const r = s * 0.38;
    g.beginPath();
    g.moveTo(cx - r, cy - r);
    g.lineTo(cx + r, cy + r);
    g.moveTo(cx + r, cy - r);
    g.lineTo(cx - r, cy + r);
    g.stroke();
    g.restore();
  }

  function drawBackIcon(cx, cy, s, color) {
    g.save();
    g.strokeStyle = color || '#1f555c';
    g.lineWidth = 3;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    const r = s * 0.38;
    g.beginPath();
    g.moveTo(cx + r, cy);
    g.lineTo(cx - r, cy);
    g.moveTo(cx - r * 0.1, cy - r * 0.75);
    g.lineTo(cx - r, cy);
    g.lineTo(cx - r * 0.1, cy + r * 0.75);
    g.stroke();
    g.restore();
  }

  function drawDocThumb(cx, cy, w, h, kind) {
    g.save();
    const x = cx - w / 2;
    const y = cy - h / 2;
    g.fillStyle = 'rgba(31,52,54,0.12)';
    rr(x + 2, y + 3, w, h, 5);
    g.fill();
    g.fillStyle = '#fffdf8';
    g.strokeStyle = kind === 'own' ? '#e59b7e' : '#bfd3d6';
    g.lineWidth = 2;
    rr(x, y, w, h, 5);
    g.fill();
    g.stroke();

    if (kind === 'own') {
      g.fillStyle = '#f2a28a';
      g.fillRect(x + 6, y + 7, w - 12, 5);
      g.fillStyle = '#5e7376';
      g.fillRect(x + 6, y + 17, w - 14, 3);
      g.fillRect(x + 6, y + 24, w - 18, 3);
      g.fillStyle = '#f6c945';
      g.beginPath();
      g.arc(x + w - 10, y + h - 10, 5, 0, Math.PI * 2);
      g.fill();
    } else if (kind === 'hw') {
      g.fillStyle = '#89b7d6';
      g.fillRect(x + 6, y + 7, w - 12, 5);
      g.fillStyle = '#8fa4a7';
      for (let i = 0; i < 3; i++) g.fillRect(x + 6, y + 17 + i * 7, w - 14 - i * 4, 3);
    } else {
      g.fillStyle = '#b4e1e6';
      rr(x + 5, y + 6, w - 10, h - 12, 3);
      g.fill();
      g.fillStyle = '#f6c945';
      g.beginPath();
      g.arc(x + w - 12, y + 13, 4.5, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#73a974';
      g.beginPath();
      g.arc(x + w * 0.4, y + h - 8, 9, Math.PI, 0);
      g.fill();
    }
    g.restore();
  }

  function drawSceneBg(t) {
    const wg = g.createLinearGradient(0, 0, 0, ch);
    wg.addColorStop(0, '#f9f1e2');
    wg.addColorStop(0.75, '#f2e4ce');
    wg.addColorStop(1, '#e6d4ba');
    g.fillStyle = wg;
    g.fillRect(0, 0, cw, ch);

    if (isWide) {
      const wx = 18;
      const wy = 22;
      const ww = Math.min(130, cw * 0.19);
      const wh = Math.min(135, ch * 0.36);
      g.save();
      g.fillStyle = '#d3b289';
      rr(wx - 6, wy - 6, ww + 12, wh + 14, 10);
      g.fill();
      rr(wx, wy, ww, wh, 6);
      g.clip();
      const sky = g.createLinearGradient(0, wy, 0, wy + wh);
      sky.addColorStop(0, '#4f6294');
      sky.addColorStop(0.55, '#9d89ae');
      sky.addColorStop(1, '#f5be98');
      g.fillStyle = sky;
      g.fillRect(wx, wy, ww, wh);

      const tw = 0.65 + 0.35 * Math.sin(t * 2.1);
      g.fillStyle = `rgba(255,244,195,${tw.toFixed(2)})`;
      g.beginPath(); g.arc(wx + 22, wy + 22, 2.2, 0, Math.PI * 2); g.fill();
      g.fillStyle = `rgba(255,244,195,${(0.6 + 0.4 * Math.sin(t * 1.7 + 2)).toFixed(2)})`;
      g.beginPath(); g.arc(wx + ww - 24, wy + 34, 1.8, 0, Math.PI * 2); g.fill();

      g.fillStyle = '#fff0b3';
      g.beginPath(); g.arc(wx + ww - 28, wy + 22, 9, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#5c6e9d';
      g.beginPath(); g.arc(wx + ww - 24, wy + 19, 8.5, 0, Math.PI * 2); g.fill();

      const cloudOff = (t * 6) % (ww + 50);
      g.fillStyle = 'rgba(255,235,220,0.68)';
      const cx1 = wx - 25 + cloudOff;
      g.beginPath();
      g.arc(cx1, wy + wh * 0.56, 12, 0, Math.PI * 2);
      g.arc(cx1 + 12, wy + wh * 0.53, 14, 0, Math.PI * 2);
      g.arc(cx1 + 25, wy + wh * 0.57, 10, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = '#6f6987';
      g.beginPath();
      g.moveTo(wx, wy + wh);
      g.quadraticCurveTo(wx + ww * 0.35, wy + wh * 0.72, wx + ww * 0.75, wy + wh * 0.85);
      g.lineTo(wx + ww, wy + wh * 0.78);
      g.lineTo(wx + ww, wy + wh);
      g.closePath();
      g.fill();
      g.restore();

      g.strokeStyle = '#d3b289';
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(wx + ww / 2, wy); g.lineTo(wx + ww / 2, wy + wh);
      g.moveTo(wx, wy + wh * 0.58); g.lineTo(wx + ww, wy + wh * 0.58);
      g.stroke();

      g.fillStyle = '#c49d72';
      rr(wx - 10, wy + wh + 2, ww + 20, 9, 4);
      g.fill();
    } else {
      g.save();
      const sky = g.createLinearGradient(0, 0, cw, 0);
      sky.addColorStop(0, '#6a7ca8');
      sky.addColorStop(1, '#f3c19e');
      g.fillStyle = sky;
      g.globalAlpha = 0.25;
      g.fillRect(0, 0, cw, 22);
      g.restore();
    }

    const deskY = isWide ? ch - 46 : ch - 44;
    const dg = g.createLinearGradient(0, deskY, 0, ch);
    dg.addColorStop(0, '#e3be93');
    dg.addColorStop(0.18, '#d4aa7a');
    dg.addColorStop(1, '#bd8e5c');
    g.fillStyle = dg;
    g.fillRect(0, deskY, cw, ch - deskY);
    g.fillStyle = '#f2d6b3';
    g.fillRect(0, deskY, cw, 3);

    g.strokeStyle = 'rgba(120,82,45,0.14)';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(0, deskY + 18); g.bezierCurveTo(cw * 0.3, deskY + 14, cw * 0.6, deskY + 23, cw, deskY + 17);
    g.stroke();

    if (isWide) {
      const px = cw - 42;
      const py = deskY + 4;
      const sway = Math.sin(t * 1.9) * 0.08;
      g.save();
      g.translate(px, py - 2);
      g.save();
      g.rotate(sway);
      g.fillStyle = '#6da672';
      g.beginPath(); g.ellipse(-8, -14, 7, 13, -0.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#84be82';
      g.beginPath(); g.ellipse(7, -16, 7, 14, 0.45, 0, Math.PI * 2); g.fill();
      g.restore();
      g.fillStyle = '#d98f71';
      rr(-14, -8, 28, 20, 4);
      g.fill();
      g.fillStyle = '#e5a489';
      rr(-16, -12, 32, 7, 3);
      g.fill();
      g.restore();
    }

    const mpx = cw - (isWide ? 94 : 46);
    const mpy = deskY + (isWide ? 22 : 24);
    g.fillStyle = '#b9d8db';
    g.beginPath(); g.ellipse(mpx, mpy + 2, isWide ? 24 : 18, 9, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#f8f9fa';
    g.strokeStyle = '#93aeb2';
    g.lineWidth = 1.5;
    g.beginPath(); g.ellipse(mpx, mpy, isWide ? 11 : 9, 6, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(mpx, mpy - 5); g.lineTo(mpx, mpy - 1); g.stroke();
  }

  function isBlinking(t, phaseOffset) {
    const cyc = (t + phaseOffset) % 3.9;
    return cyc > 3.72;
  }

  function drawHannah(x, y, s, t, happy) {
    const breath = Math.sin(t * 2.2) * 1.4;
    const bounce = happy ? Math.abs(Math.sin(t * 6.5)) * 4 : 0;
    const blink = isBlinking(t, 0.3);
    g.save();
    g.translate(x, y - bounce);
    g.scale(s, s);

    g.fillStyle = '#4a3022';
    g.beginPath(); g.ellipse(0, -14 + breath * 0.4, 30, 32, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(-23, 8 + breath * 0.4, 12, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(23, 8 + breath * 0.4, 12, 0, Math.PI * 2); g.fill();

    g.fillStyle = '#f08046';
    rr(-22, 16 + breath, 44, 38, 16);
    g.fill();
    g.fillStyle = '#fbd1b0';
    g.fillRect(-20, 26 + breath, 40, 6);
    g.fillRect(-20, 39 + breath, 40, 6);

    g.fillStyle = '#fce0c4';
    g.beginPath(); g.ellipse(0, -10 + breath * 0.4, 24, 22, 0, 0, Math.PI * 2); g.fill();

    g.fillStyle = '#4a3022';
    g.beginPath();
    g.arc(0, -18 + breath * 0.4, 24, Math.PI, 0);
    g.fill();
    g.fillStyle = '#6b4733';
    g.beginPath(); g.ellipse(-10, -26 + breath * 0.4, 8, 3, -0.3, 0, Math.PI * 2); g.fill();

    g.strokeStyle = '#f6c945';
    g.lineWidth = 6.5;
    g.lineCap = 'round';
    g.beginPath();
    g.arc(0, -11 + breath * 0.4, 24, Math.PI * 1.12, Math.PI * 1.88);
    g.stroke();

    g.fillStyle = 'rgba(242,140,120,0.45)';
    g.beginPath(); g.ellipse(-13, -4 + breath * 0.4, 4.8, 3, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(13, -4 + breath * 0.4, 4.8, 3, 0, 0, Math.PI * 2); g.fill();

    if (blink) {
      g.strokeStyle = '#2c221d';
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(-12, -10 + breath * 0.4); g.lineTo(-5, -10 + breath * 0.4);
      g.moveTo(5, -10 + breath * 0.4); g.lineTo(12, -10 + breath * 0.4);
      g.stroke();
    } else {
      g.fillStyle = '#2c221d';
      g.beginPath(); g.arc(-7.5, -10 + breath * 0.4, 3.6, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(9.5, -10 + breath * 0.4, 3.6, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(-6.4, -11.3 + breath * 0.4, 1.3, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(10.6, -11.3 + breath * 0.4, 1.3, 0, Math.PI * 2); g.fill();
    }

    g.strokeStyle = '#8b4a36';
    g.lineWidth = 2.3;
    g.lineCap = 'round';
    g.beginPath();
    if (happy) g.arc(1, -3 + breath * 0.4, 6.5, 0.1 * Math.PI, 0.9 * Math.PI);
    else g.arc(1, -4 + breath * 0.4, 5, 0.15 * Math.PI, 0.85 * Math.PI);
    g.stroke();
    g.restore();
  }

  function drawDad(x, y, s, t) {
    const breath = Math.sin(t * 1.6 + 1) * 1.4;
    const blink = isBlinking(t, 1.9);
    g.save();
    g.translate(x, y);
    g.scale(s, s);

    g.fillStyle = '#8abfe0';
    rr(-28, 22 + breath, 56, 46, 18);
    g.fill();
    g.fillStyle = '#b9def4';
    g.beginPath();
    g.moveTo(-10, 22 + breath); g.lineTo(0, 32 + breath); g.lineTo(10, 22 + breath);
    g.closePath();
    g.fill();

    g.fillStyle = '#f2d0b4';
    g.beginPath(); g.ellipse(0, -10 + breath * 0.5, 25, 27, 0, 0, Math.PI * 2); g.fill();

    g.fillStyle = '#3a3d45';
    g.beginPath();
    g.arc(0, -2 + breath * 0.5, 23, 0.14 * Math.PI, 0.86 * Math.PI);
    g.quadraticCurveTo(0, 22 + breath * 0.5, -21, 6 + breath * 0.5);
    g.fill();
    g.fillStyle = '#f2d0b4';
    g.beginPath(); g.ellipse(0, 1 + breath * 0.5, 19, 12, 0, 0, Math.PI * 2); g.fill();

    g.fillStyle = '#262930';
    g.beginPath(); g.arc(0, -17 + breath * 0.5, 26, Math.PI, 0); g.fill();
    g.fillRect(-25, -20 + breath * 0.5, 6, 14);
    g.fillRect(19, -20 + breath * 0.5, 6, 14);

    if (!blink) {
      g.fillStyle = '#24272c';
      g.beginPath(); g.arc(-9, -8 + breath * 0.5, 2.7, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(9, -8 + breath * 0.5, 2.7, 0, Math.PI * 2); g.fill();
    } else {
      g.strokeStyle = '#24272c'; g.lineWidth = 2;
      g.beginPath();
      g.moveTo(-12, -8 + breath * 0.5); g.lineTo(-6, -8 + breath * 0.5);
      g.moveTo(6, -8 + breath * 0.5); g.lineTo(12, -8 + breath * 0.5);
      g.stroke();
    }

    g.strokeStyle = '#2f3d44';
    g.lineWidth = 2;
    g.fillStyle = 'rgba(220,242,248,0.28)';
    g.beginPath(); g.arc(-9, -8 + breath * 0.5, 7.5, 0, Math.PI * 2); g.fill(); g.stroke();
    g.beginPath(); g.arc(9, -8 + breath * 0.5, 7.5, 0, Math.PI * 2); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(-1.5, -8 + breath * 0.5); g.lineTo(1.5, -8 + breath * 0.5); g.stroke();

    g.strokeStyle = '#754b38';
    g.lineWidth = 2;
    g.lineCap = 'round';
    g.beginPath(); g.arc(0, 1 + breath * 0.5, 5.5, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
    g.restore();
  }

  function drawMonitorFrame(m) {
    const cx = m.x + m.w / 2;
    g.fillStyle = 'rgba(31,52,54,0.16)';
    g.beginPath(); g.ellipse(cx, m.y + m.h + 26, m.w * 0.25, 8, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#476166';
    g.fillRect(cx - 18, m.y + m.h - 2, 36, 26);
    g.fillStyle = '#364d52';
    rr(cx - 48, m.y + m.h + 18, 96, 12, 6);
    g.fill();

    g.fillStyle = 'rgba(31,52,54,0.15)';
    rr(m.x + 3, m.y + 5, m.w, m.h, 16);
    g.fill();
    g.fillStyle = '#3b5357';
    rr(m.x, m.y, m.w, m.h, 15);
    g.fill();
    g.strokeStyle = '#58757a';
    g.lineWidth = 2;
    rr(m.x + 2, m.y + 2, m.w - 4, m.h - 4, 13);
    g.stroke();

    g.fillStyle = '#7ce0b2';
    g.beginPath(); g.arc(m.x + m.w - 20, m.y + m.h - m.chin / 2, 3.2, 0, Math.PI * 2); g.fill();

    g.fillStyle = '#dfeff1';
    rr(m.sx, m.sy, m.sw, m.sh, 8);
    g.fill();
  }

  function drawToolbarBtn(id, x, y, w, h, label, iconKind, glow, disabled) {
    lastBtnRects[id] = { x, y, w, h };
    if (st.phase === 'act' && !disabled && !st.saveModalOpen) {
      hits.push({ id, x, y, w, h });
    }
    const pulse = glow && !reducedMotion ? 0.5 + 0.5 * Math.sin(animTime * 6) : 0;
    g.save();
    if (glow) {
      g.fillStyle = `rgba(242,162,138,${(0.35 + pulse * 0.4).toFixed(2)})`;
      rr(x - 3, y - 3, w + 6, h + 6, 10);
      g.fill();
    }
    g.fillStyle = disabled ? '#eef4f4' : (glow ? '#fff2e8' : '#ffffff');
    g.strokeStyle = glow ? '#e07a5f' : '#bfd3d6';
    g.lineWidth = glow ? 2.5 : 1.5;
    rr(x, y, w, h, 8);
    g.fill();
    g.stroke();

    g.globalAlpha = disabled ? 0.45 : 1;
    const iconS = 18;
    const lx = x + w / 2;
    const ly = y + h / 2;
    const textW = label ? g.measureText(label).width : 0;
    const startX = lx - (iconS + (label ? 5 + textW : 0)) / 2 + iconS / 2;

    if (iconKind === 'save') drawFloppyIcon(startX, ly, iconS, '#1f555c');
    else if (iconKind === 'open') drawFolderIcon(startX, ly, 20, 16, false, 0);
    else if (iconKind === 'close') drawCloseIcon(startX, ly, iconS, '#b84b3a');
    else if (iconKind === 'back') drawBackIcon(startX, ly, iconS, '#1f555c');

    if (label) {
      g.fillStyle = '#1f3436';
      g.font = `700 15px ${FONT}`;
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.fillText(label, startX + iconS / 2 + 5, ly + 1);
    }
    g.restore();
  }

  function drawStep1(m, t) {
    const { sx, sy, sw, sh } = m;
    const folderW = sw < 360 ? 64 : 84;
    const folderH = sw < 360 ? 50 : 62;
    const folderX = sx + sw - folderW / 2 - (sw < 360 ? 6 : 12);
    const folderY = sy + Math.max(88, sh * 0.56);
    lastBtnRects.folderIcon = { x: folderX - folderW / 2, y: folderY - folderH / 2, w: folderW, h: folderH };

    g.save();
    g.fillStyle = 'rgba(255,255,255,0.45)';
    g.beginPath(); g.arc(sx + sw * 0.85, sy + sh * 0.2, 42, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.35)';
    g.beginPath(); g.arc(sx + sw * 0.15, sy + sh * 0.85, 55, 0, Math.PI * 2); g.fill();

    drawFolderIcon(folderX, folderY, folderW, folderH, st.saved1, folderBounce);
    g.fillStyle = '#1f3436';
    g.font = `700 15px ${FONT}`;
    g.textAlign = 'center';
    g.textBaseline = 'top';
    g.fillText('報告', folderX, folderY + folderH / 2 + 6);

    const bx = folderX + folderW * 0.36;
    const by = folderY - folderH * 0.42;
    g.fillStyle = st.saved1 ? '#1f555c' : '#89a3a7';
    g.beginPath(); g.arc(bx, by, 12, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffffff';
    g.font = `700 15px ${FONT}`;
    g.textBaseline = 'middle';
    g.fillText(st.saved1 ? '1' : '0', bx, by + 1);

    if (st.closed) {
      g.fillStyle = '#1f555c';
      g.font = `700 16px ${FONT}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      const msgX = sx + (sw - folderW) / 2;
      g.fillText('檔案已收進資料夾', msgX, sy + sh * 0.44);
      g.font = `600 15px ${FONT}`;
      g.fillStyle = '#5e7376';
      g.fillText(fitText(getOwnName(), sw - folderW - 24), msgX, sy + sh * 0.58);
      g.restore();
      return;
    }

    const winW = sw - folderW - (sw < 360 ? 14 : 24);
    const winX = sx + 4;
    const winY = sy + 4;
    const winH = sh - 8;

    g.fillStyle = '#ffffff';
    g.strokeStyle = '#bdd2d5';
    g.lineWidth = 1.5;
    rr(winX, winY, winW, winH, 8);
    g.fill();
    g.stroke();

    const tbH = 44;
    g.fillStyle = '#e6f5f7';
    rr(winX + 1, winY + 1, winW - 2, tbH, 7);
    g.fill();
    g.fillRect(winX + 1, winY + tbH - 6, winW - 2, 7);

    g.font = `700 15px ${FONT}`;
    const btnGap = 4;
    const availW = winW - 8;
    const bW = Math.floor((availW - btnGap * 2) / 3);
    const lblSave = bW >= 66 ? '儲存' : '';
    const lblOpen = bW >= 66 ? '打開' : '';
    const lblClose = bW >= 66 ? '關閉' : '';
    drawToolbarBtn('tb_save', winX + 4, winY + 2, bW, 40, lblSave, 'save', st.phase === 'act' && !st.saved1 && !st.saveModalOpen, false);
    drawToolbarBtn('tb_open', winX + 4 + bW + btnGap, winY + 2, bW, 40, lblOpen, 'open', false, true);
    drawToolbarBtn('tb_close', winX + 4 + (bW + btnGap) * 2, winY + 2, bW, 40, lblClose, 'close', st.phase === 'act' && st.saved1 && !flyAnim, false);

    const paperX = winX + 10;
    const paperY = winY + tbH + 10;
    const paperW = winW - 20;
    const paperH = winH - tbH - 20;
    lastBtnRects.paperCenter = { x: paperX, y: paperY, w: paperW, h: paperH };

    g.fillStyle = '#fffdf8';
    g.strokeStyle = '#e3ebe9';
    g.lineWidth = 1.5;
    rr(paperX, paperY, paperW, paperH, 6);
    g.fill();
    g.stroke();

    const fPx = paperW < 220 ? 15 : (paperW < 300 ? 18 : 21);
    g.font = `700 ${fPx}px ${FONT}`;
    g.fillStyle = '#1f3436';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    const tx = paperX + (paperW < 220 ? 8 : 14);
    const ty1 = paperY + paperH * 0.34;
    const ty2 = paperY + paperH * 0.66;
    g.fillText(fitText(ORIG_LINE, paperW - 18), tx, ty1);

    g.font = `600 ${Math.max(15, fPx - 1)}px ${FONT}`;
    g.fillText(fitText(LINE2, paperW - 26), tx, ty2);
    const w2 = g.measureText(fitText(LINE2, paperW - 26)).width;
    if (Math.floor(t * 2) % 2 === 0 || isPoster) {
      g.fillStyle = '#1f555c';
      g.fillRect(tx + w2 + 3, ty2 - fPx * 0.55, 2.5, fPx * 1.1);
    }

    if (st.saved1 && !flyAnim) {
      g.fillStyle = '#e6f5f7';
      rr(paperX + 8, paperY + paperH - 30, Math.min(paperW - 16, 130), 24, 12);
      g.fill();
      g.fillStyle = '#1f555c';
      g.font = `700 15px ${FONT}`;
      g.textAlign = 'center';
      g.fillText('已儲存！', paperX + 8 + Math.min(paperW - 16, 130) / 2, paperY + paperH - 18);
    }
    g.restore();
  }

  function drawSavePopup(t) {
    const pw = Math.min(cw - 16, isWide ? 340 : 300);
    const ph = Math.min(ch - 12, isWide ? 290 : 276);
    const shakeX = shakeT > 0 && !reducedMotion ? Math.sin(t * 50) * 6 * (shakeT / 0.35) : 0;
    const px = Math.round((cw - pw) / 2 + shakeX);
    const py = Math.round((ch - ph) / 2);

    g.save();
    g.fillStyle = 'rgba(31,52,54,0.34)';
    g.fillRect(0, 0, cw, ch);

    g.fillStyle = 'rgba(31,52,54,0.22)';
    rr(px + 3, py + 5, pw, ph, 14);
    g.fill();

    g.fillStyle = '#ffffff';
    g.strokeStyle = '#1f555c';
    g.lineWidth = 2.5;
    rr(px, py, pw, ph, 14);
    g.fill();
    g.stroke();

    g.fillStyle = '#1f555c';
    g.font = `700 17px ${FONT}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('幫檔案取名字', px + pw / 2, py + 22);

    const ix = px + 14;
    const iy = py + 38;
    const iw = pw - 28;
    const ih = 36;
    g.fillStyle = '#f4f8f8';
    g.strokeStyle = st.fileName.trim() ? '#1f555c' : '#a9c1c4';
    g.lineWidth = 2;
    rr(ix, iy, iw, ih, 8);
    g.fill();
    g.stroke();

    g.font = `600 16px ${FONT}`;
    g.textAlign = 'left';
    if (st.fileName) {
      g.fillStyle = '#1f3436';
      const showStr = fitText(st.fileName, iw - 24);
      g.fillText(showStr, ix + 10, iy + ih / 2 + 1);
      if (Math.floor(t * 2.2) % 2 === 0) {
        const fw = g.measureText(showStr).width;
        g.fillStyle = '#1f555c';
        g.fillRect(ix + 12 + fw, iy + 8, 2, ih - 16);
      }
    } else {
      g.fillStyle = '#738b8e';
      g.fillText('選下面的名字或打字', ix + 10, iy + ih / 2 + 1);
    }

    const rowH = ph >= 284 ? 44 : 42;
    const gap = 5;
    let by = iy + ih + 8;
    PRESET_NAMES.forEach((name, idx) => {
      const sel = st.fileName === name;
      const id = `preset_${idx}`;
      lastBtnRects[id] = { x: ix, y: by, w: iw, h: rowH };
      hits.push({ id, x: ix, y: by, w: iw, h: rowH });
      g.fillStyle = sel ? '#e6f5f7' : '#fffaf2';
      g.strokeStyle = sel ? '#1f555c' : '#d7e6e8';
      g.lineWidth = sel ? 2.5 : 1.5;
      rr(ix, by, iw, rowH, 10);
      g.fill();
      g.stroke();

      g.fillStyle = '#1f3436';
      g.font = `700 16px ${FONT}`;
      g.textAlign = 'center';
      g.fillText(name, ix + iw / 2, by + rowH / 2 + 1);
      by += rowH + gap;
    });

    const actY = py + ph - 50;
    const actW = (iw - 10) / 2;
    const hasName = !!st.fileName.trim();

    lastBtnRects.modal_cancel = { x: ix, y: actY, w: actW, h: 42 };
    hits.push({ id: 'modal_cancel', x: ix, y: actY, w: actW, h: 42 });
    g.fillStyle = '#f4f8f8';
    g.strokeStyle = '#bfd3d6';
    g.lineWidth = 1.5;
    rr(ix, actY, actW, 42, 10);
    g.fill();
    g.stroke();
    g.fillStyle = '#5e7376';
    g.font = `700 16px ${FONT}`;
    g.fillText('取消', ix + actW / 2, actY + 22);

    const sx2 = ix + actW + 10;
    lastBtnRects.modal_save = { x: sx2, y: actY, w: actW, h: 42 };
    hits.push({ id: 'modal_save', x: sx2, y: actY, w: actW, h: 42 });
    g.fillStyle = hasName ? '#1f555c' : '#9eb4b8';
    rr(sx2, actY, actW, 42, 10);
    g.fill();
    g.fillStyle = '#ffffff';
    g.fillText('儲存', sx2 + actW / 2, actY + 22);
    g.restore();
  }

  function drawStep2(m, t) {
    const { sx, sy, sw, sh } = m;
    g.save();
    g.fillStyle = '#ffffff';
    g.strokeStyle = '#bdd2d5';
    g.lineWidth = 1.5;
    rr(sx + 4, sy + 4, sw - 8, sh - 8, 8);
    g.fill();
    g.stroke();

    const tbH = 44;
    g.fillStyle = '#e6f5f7';
    rr(sx + 5, sy + 5, sw - 10, tbH, 7);
    g.fill();
    g.fillRect(sx + 5, sy + tbH - 2, sw - 10, 7);

    if (!st.opened) {
      drawFolderIcon(sx + 28, sy + 27, 26, 20, true, 0);
      g.fillStyle = '#1f3436';
      g.font = `700 16px ${FONT}`;
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.fillText('報告資料夾', sx + 48, sy + 28);

      const files = getStep2Files();
      const bodyY = sy + tbH + 10;
      const bodyH = sh - tbH - 18;
      const bodyX = sx + 12;
      const bodyW = sw - 24;

      if (sw < 400) {
        const gap = 5;
        const rowH = Math.floor((bodyH - gap * 2) / 3);
        files.forEach((f, i) => {
          const ry = bodyY + i * (rowH + gap);
          const sel = st.selected === f.name;
          const id = `file_${f.id}`;
          lastBtnRects[id] = { x: bodyX, y: ry, w: bodyW, h: rowH };
          if (st.phase === 'act') hits.push({ id, x: bodyX, y: ry, w: bodyW, h: rowH });

          g.fillStyle = sel ? '#d8edf5' : '#f9fcfc';
          g.strokeStyle = sel ? '#2f7fa3' : '#d7e6e8';
          g.lineWidth = sel ? 2.5 : 1.5;
          rr(bodyX, ry, bodyW, rowH, 10);
          g.fill();
          g.stroke();

          drawDocThumb(bodyX + 26, ry + rowH / 2, 28, Math.min(36, rowH - 10), f.kind);
          g.fillStyle = '#1f3436';
          g.font = `700 16px ${FONT}`;
          g.textAlign = 'left';
          g.textBaseline = 'middle';
          g.fillText(fitText(f.name, bodyW - 60), bodyX + 50, ry + rowH / 2 + 1);
        });
      } else {
        const gap = 10;
        const cardW = Math.floor((bodyW - gap * 2) / 3);
        const cardH = Math.min(bodyH - 10, 146);
        const cardY = bodyY + Math.round((bodyH - cardH) / 2);
        files.forEach((f, i) => {
          const cx = bodyX + i * (cardW + gap);
          const sel = st.selected === f.name;
          const id = `file_${f.id}`;
          lastBtnRects[id] = { x: cx, y: cardY, w: cardW, h: cardH };
          if (st.phase === 'act') hits.push({ id, x: cx, y: cardY, w: cardW, h: cardH });

          g.fillStyle = sel ? '#d8edf5' : '#f9fcfc';
          g.strokeStyle = sel ? '#2f7fa3' : '#d7e6e8';
          g.lineWidth = sel ? 3 : 1.5;
          rr(cx, cardY, cardW, cardH, 12);
          g.fill();
          g.stroke();

          drawDocThumb(cx + cardW / 2, cardY + cardH * 0.39, Math.min(54, cardW * 0.52), Math.min(64, cardH * 0.48), f.kind);
          g.fillStyle = '#1f3436';
          g.font = `700 15px ${FONT}`;
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText(fitText(f.name, cardW - 10), cx + cardW / 2, cardY + cardH * 0.8);
        });
      }
      g.restore();
      return;
    }

    const backW = Math.min(130, sw * 0.44);
    drawToolbarBtn('tb_back', sx + 10, sy + 7, backW, 38, '回資料夾', 'back', st.phase === 'act' && !st.openedOwn, false);
    g.fillStyle = '#1f3436';
    g.font = `700 15px ${FONT}`;
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText(fitText(st.selected || getOwnName(), sw - backW - 30), sx + backW + 20, sy + 27);

    const px = sx + 14;
    const py = sy + tbH + 12;
    const pw = sw - 28;
    const ph = sh - tbH - 24;
    g.fillStyle = '#fffdf8';
    g.strokeStyle = st.openedOwn ? '#1f555c' : '#e09a82';
    g.lineWidth = 2;
    rr(px, py, pw, ph, 8);
    g.fill();
    g.stroke();

    if (st.openedOwn) {
      const fPx = pw < 270 ? 16 : 21;
      g.fillStyle = '#1f3436';
      g.font = `700 ${fPx}px ${FONT}`;
      g.textAlign = 'left';
      g.fillText(fitText(ORIG_LINE, pw - 24), px + 14, py + ph * 0.36);
      g.font = `600 ${Math.max(15, fPx - 1)}px ${FONT}`;
      g.fillText(fitText(LINE2, pw - 24), px + 14, py + ph * 0.66);

      const bw = 114;
      const bh = 28;
      const bx = px + pw - bw - 8;
      const by = py + ph - bh - 8;
      g.fillStyle = '#e6f5f7';
      g.strokeStyle = '#1f555c';
      g.lineWidth = 1.5;
      rr(bx, by, bw, bh, 14);
      g.fill();
      g.stroke();
      g.fillStyle = '#1f555c';
      g.font = `700 15px ${FONT}`;
      g.textAlign = 'center';
      g.fillText('一模一樣！', bx + bw / 2, by + bh / 2 + 1);
    } else {
      const isArt = st.selected === '畫畫';
      g.textAlign = 'center';
      g.fillStyle = '#b85038';
      g.font = `700 16px ${FONT}`;
      g.fillText('這是莉西雅的檔案', px + pw / 2, py + 24);
      if (isArt) {
        const cx = px + pw / 2;
        const cy = py + ph * 0.6;
        g.fillStyle = '#f6c945';
        g.beginPath(); g.arc(cx + 42, cy - 18, 12, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#89c487';
        g.fillRect(cx - 58, cy + 16, 116, 10);
        g.fillStyle = '#fce0c4';
        g.fillRect(cx - 24, cy - 6, 48, 26);
        g.fillStyle = '#f28b70';
        g.beginPath(); g.moveTo(cx - 32, cy - 6); g.lineTo(cx, cy - 28); g.lineTo(cx + 32, cy - 6); g.closePath(); g.fill();
      } else {
        g.fillStyle = '#4e676a';
        g.font = `700 19px ${FONT}`;
        g.fillText('3 + 2 = 5', px + pw / 2, py + ph * 0.54);
        g.font = `600 16px ${FONT}`;
        g.fillText('4 + 1 = 5', px + pw / 2, py + ph * 0.74);
      }
    }
    g.restore();
  }

  function drawWavyLine(x1, x2, y) {
    g.save();
    g.strokeStyle = '#d9483b';
    g.lineWidth = 2.4;
    g.lineJoin = 'round';
    g.beginPath();
    const step = 6;
    let up = true;
    g.moveTo(x1, y);
    for (let x = x1 + step; x <= x2 + 2; x += step) {
      g.lineTo(Math.min(x, x2), y + (up ? -3 : 3));
      up = !up;
    }
    g.stroke();
    g.restore();
  }

  function drawStep3(m, t) {
    const { sx, sy, sw, sh } = m;
    g.save();
    g.fillStyle = '#ffffff';
    g.strokeStyle = '#bdd2d5';
    g.lineWidth = 1.5;
    rr(sx + 4, sy + 4, sw - 8, sh - 8, 8);
    g.fill();
    g.stroke();

    const tbH = 44;
    g.fillStyle = '#e6f5f7';
    rr(sx + 5, sy + 5, sw - 10, tbH, 7);
    g.fill();
    g.fillRect(sx + 5, sy + tbH - 2, sw - 10, 7);

    drawToolbarBtn('tb_save', sx + 10, sy + 7, 94, 38, '儲存', 'save', st.phase === 'act' && st.fixed && !st.saved3, false);
    g.fillStyle = st.saved3 ? '#1f555c' : '#5e7376';
    g.font = `700 15px ${FONT}`;
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText(st.saved3 ? '已儲存！' : (st.fixed ? '記得儲存！' : '改錯字'), sx + 114, sy + 27);

    const keyH = sh < 230 ? 52 : Math.min(68, Math.round(sh * 0.25));
    const keyY = sy + sh - keyH - 10;

    const px = sx + 10;
    const py = sy + tbH + 8;
    const pw = sw - 20;
    const ph = keyY - py - 8;
    const shakeX = shakeT > 0 && !reducedMotion ? Math.sin(t * 50) * 5 * (shakeT / 0.25) : 0;

    g.fillStyle = '#fffdf8';
    g.strokeStyle = st.fixed ? '#4ba37a' : '#e0e9e8';
    g.lineWidth = st.fixed ? 2.5 : 1.5;
    rr(px + shakeX, py, pw, ph, 8);
    g.fill();
    g.stroke();

    let fPx = pw < 290 ? 21 : (pw < 370 ? 25 : 30);
    g.font = `700 ${fPx}px ${FONT}`;
    let fullW = g.measureText(st.text).width;
    while (fullW > pw - 22 && fPx > 15) {
      fPx -= 1;
      g.font = `700 ${fPx}px ${FONT}`;
      fullW = g.measureText(st.text).width;
    }

    const startX = px + shakeX + (pw - fullW) / 2;
    const baseY = py + ph * 0.56;
    textGeom = { x: startX, y: baseY, fontPx: fPx };
    charXs = [startX];
    for (let i = 1; i <= st.text.length; i++) {
      charXs.push(startX + g.measureText(st.text.slice(0, i)).width);
    }

    if (st.phase === 'act') {
      hits.push({ id: 'text_line', x: px, y: py, w: pw, h: ph });
    }

    const mWord = /([a-zA-Z]+)\??$/.exec(st.text);
    if (mWord && mWord[1].toLowerCase() !== 'name') {
      const sIdx = mWord.index;
      const eIdx = sIdx + mWord[1].length;
      if (charXs[sIdx] !== undefined && charXs[eIdx] !== undefined) {
        drawWavyLine(charXs[sIdx], charXs[eIdx], baseY + fPx * 0.44);
      }
    }

    g.fillStyle = '#1f3436';
    g.font = `700 ${fPx}px ${FONT}`;
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText(st.text, startX, baseY);

    const caretIdx = st.phase === 'guess' ? 15 : Math.max(0, Math.min(st.text.length, st.caret));
    const caretX = charXs[caretIdx] !== undefined ? charXs[caretIdx] : startX + fullW;
    if (Math.floor(t * 2.4) % 2 === 0 || st.phase === 'guess') {
      g.fillStyle = '#1f555c';
      g.fillRect(caretX - 1.5, baseY - fPx * 0.62, 3, fPx * 1.24);
    }

    if (st.phase === 'act' && !st.fixed && ph >= 82) {
      let pill = '';
      if (st.text === ORIG_LINE && st.caret !== 15) pill = '點 o 後面';
      else if (st.text === ORIG_LINE && st.caret === 15) pill = '按 ⌫ 退格鍵';
      else if (st.text === 'What is your nme?' && st.caret === 14) pill = '按 a 放進去';
      if (pill) {
        g.font = `700 15px ${FONT}`;
        const bw = g.measureText(pill).width + 18;
        const bx = Math.max(px + 6, Math.min(px + pw - bw - 6, caretX - bw / 2));
        const by = py + 5;
        g.fillStyle = '#fcebe5';
        g.strokeStyle = '#f2a28a';
        g.lineWidth = 1.5;
        rr(bx, by, bw, 23, 12);
        g.fill();
        g.stroke();
        g.fillStyle = '#8b3e28';
        g.textAlign = 'center';
        g.fillText(pill, bx + bw / 2, by + 12);
      }
    }

    if (ph >= 90) {
      g.fillStyle = '#6f8588';
      g.font = `600 15px ${FONT}`;
      g.textAlign = 'center';
      g.fillText(LINE2, px + pw / 2, py + ph - 12);
    }

    const keys = [
      { id: 'key_bs', label: '⌫ 退格鍵', frac: 0.48 },
      { id: 'key_a', label: 'a', frac: 0.24 },
      { id: 'key_o', label: 'o', frac: 0.24 }
    ];
    const kgap = 8;
    const availKW = sw - 20 - kgap * 2;
    let kx = sx + 10;
    const targetKey = st.phase === 'act' && !st.fixed
      ? (st.text === ORIG_LINE && st.caret === 15 ? 'key_bs' : (st.text === 'What is your nme?' && st.caret === 14 ? 'key_a' : ''))
      : '';

    keys.forEach((k) => {
      const kw = Math.floor(availKW * k.frac);
      const pressed = keyFlash.id === k.id && keyFlash.t > 0;
      const glow = targetKey === k.id;
      const ky = keyY + (pressed ? 3 : 0);
      lastBtnRects[k.id] = { x: kx, y: keyY, w: kw, h: keyH };
      if (st.phase === 'act') hits.push({ id: k.id, x: kx, y: keyY, w: kw, h: keyH });

      if (!pressed) {
        g.fillStyle = glow ? '#d98468' : '#b7cdd0';
        rr(kx, keyY + 4, kw, keyH - 2, 10);
        g.fill();
      }
      g.fillStyle = pressed ? '#e6f5f7' : (glow ? '#fff3ec' : '#ffffff');
      g.strokeStyle = glow ? '#e07a5f' : '#bfd3d6';
      g.lineWidth = glow ? 2.5 : 1.5;
      rr(kx, ky, kw, keyH - 4, 10);
      g.fill();
      g.stroke();

      g.fillStyle = '#1f3436';
      g.font = `700 ${k.id === 'key_bs' ? 16 : 21}px ${FONT}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(k.label, kx + kw / 2, ky + (keyH - 4) / 2 + 1);
      kx += kw + kgap;
    });

    g.restore();
  }

  function drawFlyingPaper() {
    if (!flyAnim || !flyAnim.active) return;
    const p = flyAnim.frozen ? flyAnim.t : Math.min(1, flyAnim.t / flyAnim.dur);
    const e = p * p * (3 - 2 * p);
    const x = flyAnim.x0 + (flyAnim.x1 - flyAnim.x0) * e;
    const arc = Math.sin(e * Math.PI) * 58;
    const y = flyAnim.y0 + (flyAnim.y1 - flyAnim.y0) * e - arc;
    const sc = 1 - e * 0.42;

    g.save();
    g.translate(x, y);
    g.rotate((e - 0.3) * 0.45);
    g.scale(sc, sc);
    g.fillStyle = 'rgba(31,52,54,0.16)';
    rr(-20, -24, 44, 52, 5);
    g.fill();
    g.fillStyle = '#fffdf8';
    g.strokeStyle = '#1f555c';
    g.lineWidth = 2;
    rr(-22, -26, 44, 52, 5);
    g.fill();
    g.stroke();
    g.fillStyle = '#f2a28a';
    g.fillRect(-14, -15, 28, 5);
    g.fillStyle = '#8fa4a7';
    g.fillRect(-14, -4, 24, 3);
    g.fillRect(-14, 5, 20, 3);
    g.restore();
  }

  function drawOverlays() {
    ripples.forEach((r) => {
      const p = 1 - r.life / r.maxLife;
      g.save();
      g.strokeStyle = r.color;
      g.globalAlpha = (1 - p) * 0.7;
      g.lineWidth = 3;
      g.beginPath();
      g.arc(r.x, r.y, 10 + p * 28, 0, Math.PI * 2);
      g.stroke();
      g.restore();
    });

    sparkles.forEach((sp) => {
      const a = Math.max(0, sp.life / sp.maxLife);
      g.save();
      g.globalAlpha = a;
      g.fillStyle = sp.color;
      g.translate(sp.x, sp.y);
      g.beginPath();
      for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2;
        g.lineTo(Math.cos(ang) * sp.r * 1.5, Math.sin(ang) * sp.r * 1.5);
        g.lineTo(Math.cos(ang + Math.PI / 4) * sp.r * 0.45, Math.sin(ang + Math.PI / 4) * sp.r * 0.45);
      }
      g.closePath();
      g.fill();
      g.restore();
    });

    if (toast && toast.life > 0) {
      const a = Math.min(1, toast.life / 0.35);
      g.save();
      g.globalAlpha = a;
      g.font = `700 16px ${FONT}`;
      const tw = g.measureText(toast.msg).width + 24;
      const tx = Math.max(10, Math.min(cw - tw - 10, toast.x - tw / 2));
      const ty = Math.max(8, Math.min(ch - 38, toast.y - 16));
      g.fillStyle = toast.color;
      rr(tx, ty, tw, 32, 16);
      g.fill();
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(toast.msg, tx + tw / 2, ty + 17);
      g.restore();
    }
  }

  function drawArrowCursor(x, y, clicking) {
    g.save();
    g.translate(x, y);
    if (clicking) g.scale(0.86, 0.86);
    g.fillStyle = '#ffffff';
    g.strokeStyle = '#1f3436';
    g.lineWidth = 2.2;
    g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(0, 22);
    g.lineTo(6, 17);
    g.lineTo(10, 26);
    g.lineTo(14, 24);
    g.lineTo(10, 15);
    g.lineTo(17, 15);
    g.closePath();
    g.fill();
    g.stroke();
    g.restore();
  }

  function render() {
    hits = [];
    g.save();
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, cw, ch);

    const t = animTime;
    drawSceneBg(t);
    const m = getMonitor();
    const happy = st.phase === 'result' || st.fixed || isPoster;

    if (isWide) {
      const hs = Math.min(1.05, cw / 660);
      drawHannah(m.x * 0.52, ch - 52, hs, t, happy);
      if (cw >= 680 && st.step === 1) {
        drawDad(m.x + m.w + (cw - (m.x + m.w)) * 0.5, ch - 58, Math.min(0.95, cw / 780), t);
      }
    }

    drawMonitorFrame(m);

    g.save();
    rr(m.sx, m.sy, m.sw, m.sh, 8);
    g.clip();
    if (st.step === 1) drawStep1(m, t);
    else if (st.step === 2) drawStep2(m, t);
    else drawStep3(m, t);
    g.restore();

    if (st.step === 1 && st.saveModalOpen) drawSavePopup(t);
    drawFlyingPaper();
    drawOverlays();

    if (!isWide) {
      drawHannah(34, ch - 18, 0.58, t, happy);
    }

    if (demo) {
      drawArrowCursor(demo.cx, demo.cy, demo.clickT > 0);
    } else if (pointerPos.inScreen && st.phase === 'act') {
      drawArrowCursor(pointerPos.x, pointerPos.y, pointerPos.down);
    }

    g.restore();
  }

  function tick() {
    if (destroyed) return;
    const now = performance.now();
    const dt = Math.min(0.08, Math.max(0, (now - lastNow) / 1000));
    lastNow = now;
    if (!isPoster) animTime += dt;

    if (shakeT > 0) shakeT = Math.max(0, shakeT - dt);
    if (folderBounce > 0) folderBounce = Math.max(0, folderBounce - dt);
    if (keyFlash.t > 0) keyFlash.t = Math.max(0, keyFlash.t - dt);

    if (flyAnim && flyAnim.active && !flyAnim.frozen) {
      flyAnim.t += dt;
      if (flyAnim.t >= flyAnim.dur) {
        const fx = flyAnim.x1;
        const fy = flyAnim.y1;
        flyAnim = null;
        folderBounce = 0.45;
        sfx('ding');
        addSparkles(fx, fy, 16);
        setToast('已儲存！', fx - 14, fy - 38, '#1f555c', 2.0);
        updateUI();
      }
    }

    if (toast) {
      toast.life -= dt;
      if (toast.life <= 0) toast = null;
    }

    for (let i = ripples.length - 1; i >= 0; i--) {
      ripples[i].life -= dt;
      if (ripples[i].life <= 0) ripples.splice(i, 1);
    }

    for (let i = sparkles.length - 1; i >= 0; i--) {
      const sp = sparkles[i];
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vy += 80 * dt;
      sp.life -= dt;
      if (sp.life <= 0) sparkles.splice(i, 1);
    }

    if (!isPoster) stepDemo(dt);
    render();
  }

  function layout() {
    const rawW = Math.max(280, Math.round(wrapEl.clientWidth || labEl.clientWidth || 640));
    cw = Math.min(800, Math.max(300, rawW));
    isWide = cw >= 560;
    labEl.classList.toggle('is-narrow', !isWide);
    const aspect = isWide ? 1.6 : 1.1;
    ch = Math.round(Math.max(240, Math.min(480, cw / aspect)));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    canvas.style.height = ch + 'px';
    render();
  }

  function canvasPt(e) {
    const r = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * cw,
      y: ((e.clientY - r.top) / r.height) * ch
    };
  }

  function findHit(x, y) {
    for (let i = hits.length - 1; i >= 0; i--) {
      const h = hits[i];
      if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) {
        return { ...h, px: x, py: y };
      }
    }
    return null;
  }

  canvas.addEventListener('pointerdown', (e) => {
    const p = canvasPt(e);
    pointerPos.x = p.x;
    pointerPos.y = p.y;
    pointerPos.down = true;
    const m = getMonitor();
    pointerPos.inScreen = p.x >= m.sx && p.x <= m.sx + m.sw && p.y >= m.sy && p.y <= m.sy + m.sh;
    const hit = findHit(p.x, p.y);
    if (hit) handleHit(hit);
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', (e) => {
    const p = canvasPt(e);
    pointerPos.x = p.x;
    pointerPos.y = p.y;
    const m = getMonitor();
    pointerPos.inScreen = p.x >= m.sx && p.x <= m.sx + m.sw && p.y >= m.sy && p.y <= m.sy + m.sh;
    canvas.style.cursor = st.phase === 'act' && findHit(p.x, p.y) ? 'pointer' : (pointerPos.inScreen && st.phase === 'act' ? 'none' : 'default');
  }, { signal: ctx.signal });

  canvas.addEventListener('pointerup', () => { pointerPos.down = false; }, { signal: ctx.signal });
  canvas.addEventListener('pointercancel', () => { pointerPos.down = false; }, { signal: ctx.signal });
  canvas.addEventListener('pointerleave', () => { pointerPos.inScreen = false; pointerPos.down = false; }, { signal: ctx.signal });

  tabEls.forEach((b) => {
    b.addEventListener('click', () => {
      sfx('click');
      goToStep(Number(b.dataset.step));
    }, { signal: ctx.signal });
  });
  muteBtn.addEventListener('click', toggleMute, { signal: ctx.signal });
  demoBtn.addEventListener('click', startDemo, { signal: ctx.signal });
  retryBtn.addEventListener('click', retryStep, { signal: ctx.signal });
  prevBtn.addEventListener('click', () => {
    if (st.step > 1) { sfx('click'); goToStep(st.step - 1); }
  }, { signal: ctx.signal });
  nextBtn.addEventListener('click', () => {
    if (st.step < 3) { sfx('click'); goToStep(st.step + 1); }
  }, { signal: ctx.signal });

  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const isBtn = e.target && e.target.tagName === 'BUTTON';

    if (st.step === 1 && st.phase === 'act' && st.saveModalOpen) {
      if (e.key === 'Backspace') {
        e.preventDefault();
        st.fileName = st.fileName.slice(0, -1);
        sfx('key');
        updateUI();
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        submitSaveModal();
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        st.saveModalOpen = false;
        updateUI();
        return;
      }
      if (e.key.length === 1 && st.fileName.length < 12) {
        st.fileName += e.key;
        sfx('key');
        updateUI();
        return;
      }
    }

    if (st.step === 3 && st.phase === 'act') {
      if (e.key === 'Backspace') {
        e.preventDefault();
        applyBackspace();
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        st.caret = Math.max(0, st.caret - 1);
        sfx('key');
        updateUI();
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        st.caret = Math.min(st.text.length, st.caret + 1);
        sfx('key');
        updateUI();
        return;
      }
      if (e.key === 'Enter' && st.fixed && !st.saved3 && !isBtn) {
        e.preventDefault();
        handleToolbarSave();
        return;
      }
      if (e.key.length === 1 && e.key !== ' ' && /[a-zA-Z?]/.test(e.key)) {
        e.preventDefault();
        applyInsertChar(e.key);
        return;
      }
    }

    if (st.step === 2 && st.phase === 'act' && !st.opened) {
      const files = getStep2Files();
      const idx = files.findIndex((f) => f.name === st.selected);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        const nextIdx = idx <= 0 ? files.length - 1 : idx - 1;
        st.selected = files[nextIdx].name;
        sfx('click');
        updateUI();
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        const nextIdx = (idx + 1) % files.length;
        st.selected = files[nextIdx].name;
        sfx('click');
        updateUI();
        return;
      }
      if (e.key === 'Enter' && !isBtn && idx >= 0) {
        e.preventDefault();
        openFolderFile(files[idx].id, files[idx].name);
        return;
      }
    }

    if (e.code === 'Space' && !isBtn && st.phase === 'act') {
      e.preventDefault();
      startDemo();
    } else if (e.key === 'Enter' && !isBtn && st.phase === 'act') {
      if (st.step === 1 && st.saved1 && !st.closed) handleToolbarClose();
    }
  }, { signal: ctx.signal });

  const ro = new ResizeObserver(() => layout());
  ro.observe(wrapEl);

  if (isPoster) {
    st.step = 1;
    st.phase = 'act';
    st.fileName = '漢娜的報告';
    st.saved1 = true;
    animTime = 1.4;
    layout();
    const pp = hitCenter('paperCenter', { x: cw * 0.45, y: ch * 0.48 });
    const fp = hitCenter('folderIcon', { x: cw * 0.72, y: ch * 0.52 });
    flyAnim = { active: true, t: 0.52, dur: 0.65, x0: pp.x, y0: pp.y, x1: fp.x, y1: fp.y, name: st.fileName, frozen: true };
    addSparkles(fp.x, fp.y - 6, 12);
    toast = { msg: '已儲存！', x: fp.x - 10, y: fp.y - 40, color: '#1f555c', life: 2, maxLife: 2 };
  }

  updateUI();
  layout();
  ctx.onTick(tick);

  window.__labs = window.__labs || {};
  window.__labs[LAB_ID] = {
    setStep(n) {
      goToStep(n);
      render();
      return getStateSnapshot();
    },
    setParam(key, value) {
      if (key === 'fileName') st.fileName = String(value ?? '').slice(0, 12);
      else if (key === 'phase' && (value === 'guess' || value === 'act' || value === 'result')) st.phase = value;
      else if (key === 'guess' || key === 'choice') st.guesses[st.step] = value === null ? null : Number(value);
      else if (key === 'saved') {
        if (st.step === 3) st.saved3 = !!value;
        else st.saved1 = !!value;
      } else if (key === 'closed') st.closed = !!value;
      else if (key === 'saveModalOpen') st.saveModalOpen = !!value;
      else if (key === 'selected') st.selected = value === null ? null : String(value);
      else if (key === 'opened') st.opened = !!value;
      else if (key === 'openedOwn') st.openedOwn = !!value;
      else if (key === 'text') {
        st.text = String(value ?? '').slice(0, 24);
        st.caret = Math.min(st.caret, st.text.length);
        st.fixed = st.text === FIXED_LINE;
      } else if (key === 'caret') {
        st.caret = Math.max(0, Math.min(st.text.length, Number(value) || 0));
      } else if (key === 'muted') {
        muted = !!value;
      }
      updateUI();
      render();
      return getStateSnapshot();
    },
    run() {
      if (st.phase === 'guess') {
        st.phase = 'act';
        updateUI();
      }
      render();
      startDemo();
      return getStateSnapshot();
    },
    state() {
      return getStateSnapshot();
    }
  };

  return {
    reset: () => {
      resetAll();
      render();
    },
    destroy: () => {
      destroyed = true;
      stopDemo();
      ro.disconnect();
      if (localAudio && localAudio.close) {
        localAudio.close().catch(() => {});
        localAudio = null;
      }
    }
  };
}
