export const css = ".lab{--bg-card:#ffffff;--bg-soft:#f4f8f8;--border:#d7e6e8;--text-main:#1f3436;--text-sub:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--signal:#1f9e6e;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text-main);background:var(--bg-soft);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;width:100%;max-width:820px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-header{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex:1;min-width:0;gap:6px}.ck-ui-tab{flex:1;min-width:0;min-height:44px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;white-space:nowrap}.lab-stage{background:var(--bg-card);border:1px solid var(--border);border-radius:14px;overflow:hidden;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;cursor:pointer}.lab-code-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 10px;padding:8px 12px;background:var(--primary-soft);border-top:1px solid var(--border);font-size:14px}.lab-code-title{font-weight:700;color:var(--primary);white-space:nowrap}.lab-code-list{display:flex;flex-wrap:wrap;gap:6px}.lab-code-item{background:var(--bg-card);border:1px solid var(--border);border-radius:8px;padding:2px 8px;font-weight:700;color:var(--text-main);letter-spacing:0.5px;white-space:nowrap}.lab-code-item span{color:var(--signal);margin-left:3px}.lab-bottom{display:grid;grid-template-columns:1.25fr 1fr;gap:10px;align-items:stretch}.lab-msg-card,.lab-ctrl-card{background:var(--bg-card);border:1px solid var(--border);border-radius:14px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;gap:10px}.lab-prompt{margin:0;font-size:16px;font-weight:700;line-height:1.45;color:var(--text-main)}.lab-sub{margin:4px 0 0;font-size:14px;line-height:1.45;color:var(--text-sub)}.lab-quote{margin:6px 0 0;padding:6px 10px;background:var(--bg-soft);border-left:3px solid var(--primary);border-radius:6px;font-size:13px;line-height:1.45;color:var(--text-main)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{flex:1 1 auto;min-height:44px;white-space:nowrap}.lab-ops-row{display:flex;gap:8px;width:100%}.lab-ops-row[hidden],.lab-sec-row[hidden],.lab-choices[hidden],.lab-sub[hidden],.lab-quote[hidden]{display:none}.ck-ui-op{flex:1;min-width:0;min-height:44px;white-space:nowrap}.lab-sec-row{display:flex;gap:8px;width:100%}.ck-ui-sec{flex:1;min-height:44px;white-space:nowrap}.ck-ui-nav{display:flex;gap:8px;width:100%;margin-top:auto}.ck-ui-prev,.ck-ui-next{flex:1;min-height:44px;white-space:nowrap}.lab-kbd-hint{font-size:12px;color:var(--text-sub);text-align:right}@media (max-width:559px){.lab-bottom{grid-template-columns:1fr}}@media (max-width:520px){.lab{padding:8px}.ck-ui-tabs{gap:4px}.ck-ui-tab{font-size:12px;padding-left:4px;padding-right:4px}.lab-code-bar{padding:6px 8px;font-size:13px}.lab-ops-row{gap:6px}.ck-ui-op{font-size:13px;padding-left:6px;padding-right:6px}.lab-kbd-hint{display:none}}";
export const html = "<div class=\"lab\"><div class=\"lab-header\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 點和劃</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 送出 HI</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 解密</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"摩斯密碼電報機互動場景：左邊發報電鍵與報務員、中間電線桿與綠色電訊號、右邊收報機與紙條\"></canvas><div class=\"lab-code-bar\" aria-label=\"摩斯密碼小代碼表\"><span class=\"lab-code-title\">小代碼表（點 · ／ 劃 —）</span><div class=\"lab-code-list\"><span class=\"lab-code-item\">S<span>···</span></span><span class=\"lab-code-item\">O<span>———</span></span><span class=\"lab-code-item\">H<span>····</span></span><span class=\"lab-code-item\">I<span>··</span></span><span class=\"lab-code-item\">E<span>·</span></span><span class=\"lab-code-item\">T<span>—</span></span></div></div></div><div class=\"lab-bottom\"><div class=\"lab-msg-card\"><div><p class=\"lab-prompt\" data-prompt></p><p class=\"lab-sub\" data-sub hidden></p><p class=\"lab-quote\" data-quote hidden></p></div><div class=\"lab-choices\" data-choices></div></div><div class=\"lab-ctrl-card\"><div class=\"lab-ops-row\" data-ops><button type=\"button\" class=\"ck-ui-op\" data-act=\"dot\">點 ·</button><button type=\"button\" class=\"ck-ui-op\" data-act=\"dash\">劃 —</button><button type=\"button\" class=\"ck-ui-op\" data-act=\"demo\">示範</button></div><div class=\"lab-sec-row\" data-sec><button type=\"button\" class=\"ck-ui-sec\" data-act=\"retry\">再試一次</button></div><div class=\"lab-kbd-hint\">鍵盤：按住空白鍵發報｜. 點｜- 劃｜R 重來</div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-nav=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-nav=\"next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const signal = ctx.signal;
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const tabs = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const promptEl = root.querySelector('[data-prompt]');
  const subEl = root.querySelector('[data-sub]');
  const quoteEl = root.querySelector('[data-quote]');
  const choicesEl = root.querySelector('[data-choices]');
  const opsRow = root.querySelector('[data-ops]');
  const secRow = root.querySelector('[data-sec]');
  const dotBtn = root.querySelector('[data-act="dot"]');
  const dashBtn = root.querySelector('[data-act="dash"]');
  const demoBtn = root.querySelector('[data-act="demo"]');
  const retryBtn = root.querySelector('[data-act="retry"]');
  const prevBtn = root.querySelector('[data-nav="prev"]');
  const nextBtn = root.querySelector('[data-nav="next"]');

  const CODE_MAP = {
    '···': 'S',
    '———': 'O',
    '····': 'H',
    '··': 'I',
    '·': 'E',
    '—': 'T'
  };

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let cssW = 640;
  let cssH = 360;
  let step = 1;
  let phase = 'guess'; // 'guess' | 'play' | 'done'
  let selectedChoice = null;

  // Telegraph & signal state
  let keyDown = false;
  let keyHoldMs = 0;
  let keyDownStamp = 0;
  let pointerIdActive = null;
  let spaceDown = false;

  let currentLetterSyms = '';
  let completedGroups = [];
  let decodedLetters = [];
  let gapTimerMs = 0;
  let gotDot = false;
  let gotDash = false;

  // Visual elements
  let pulses = []; // { type: 'dot'|'dash', progress: 0..1 }
  let tapeSymbols = []; // array of '·' | '—' | ' '
  let pops = []; // { text, x, y, life, maxLife }
  let sparks = []; // { x, y, vx, vy, life }
  let sounderPulse = 0;
  let animTime = 0;

  // Automated playback queue (for demo or step 3 SOS signal)
  let scriptQueue = []; // { action: 'press'|'pause', sym?: '·'|'—', durMs: number, finalize?: boolean }
  let scriptTimer = 0;
  let activeScript = null;

  // Audio synthesis (600 Hz)
  let holdOsc = null;
  let holdGain = null;

  function startTone() {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    stopTone();
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.value = 600;
    const now = ac.currentTime;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.18, now + 0.015);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    holdOsc = osc;
    holdGain = gain;
  }

  function stopTone() {
    if (holdOsc && holdGain && ctx.audio && ctx.audio.context) {
      const ac = ctx.audio.context;
      const now = ac.currentTime;
      try {
        holdGain.gain.cancelScheduledValues(now);
        holdGain.gain.setValueAtTime(Math.max(0.001, holdGain.gain.value), now);
        holdGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.02);
        holdOsc.stop(now + 0.025);
      } catch (_) {}
    }
    holdOsc = null;
    holdGain = null;
  }

  function playBeep(durSec, freq = 600, vol = 0.18) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    const now = ac.currentTime;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.012);
    gain.gain.setValueAtTime(vol, now + Math.max(0.02, durSec - 0.02));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durSec);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + durSec + 0.01);
  }

  function playClick(isDash) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(isDash ? 220 : 320, ac.currentTime);
    osc.frequency.exponentialRampToValueAtTime(90, ac.currentTime + 0.045);
    gain.gain.setValueAtTime(0.14, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + 0.055);
  }

  function updateMuteIcon() {
    const on = ctx.audio ? ctx.audio.enabled : true;
    muteBtn.textContent = on ? '🔊' : '🔇';
  }

  function clearSignalState() {
    keyDown = false;
    keyHoldMs = 0;
    pointerIdActive = null;
    spaceDown = false;
    stopTone();
    currentLetterSyms = '';
    completedGroups = [];
    decodedLetters = [];
    gapTimerMs = 0;
    gotDot = false;
    gotDash = false;
    pulses = [];
    tapeSymbols = [];
    pops = [];
    sparks = [];
    sounderPulse = 0;
    scriptQueue = [];
    activeScript = null;
    scriptTimer = 0;
  }

  function getSymbolsString() {
    const parts = completedGroups.slice();
    if (currentLetterSyms) parts.push(currentLetterSyms);
    return parts.join(' ');
  }

  function getDecodedString() {
    return decodedLetters.join('');
  }

  function spawnPop(text, x, y) {
    pops.push({ text, x, y, life: 0, maxLife: 900 });
  }

  function spawnSparks(x, y, count) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const ang = -Math.PI * Math.random();
      const spd = 30 + Math.random() * 55;
      sparks.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 15,
        life: 320
      });
    }
  }

  function commitSymbol(sym) {
    const isDash = sym === '—';
    if (isDash) gotDash = true;
    else gotDot = true;

    currentLetterSyms += sym;
    gapTimerMs = 0;

    pulses.push({
      type: isDash ? 'dash' : 'dot',
      progress: 0
    });

    const L = getLayout();
    spawnPop(isDash ? '嗶——' : '嗶！', L.knobPos.x, L.knobPos.y - 22);
    spawnSparks(L.anvilPos.x, L.anvilPos.y, isDash ? 7 : 4);

    if (step === 1 && phase === 'play' && gotDot && gotDash) {
      phase = 'done';
      updateUI();
    }
  }

  function finalizeLetter() {
    if (!currentLetterSyms) return;
    const ch = CODE_MAP[currentLetterSyms] || '?';
    completedGroups.push(currentLetterSyms);
    decodedLetters.push(ch);
    tapeSymbols.push(' ');
    currentLetterSyms = '';
    gapTimerMs = 0;

    if (step === 2 && phase === 'play') {
      const dec = getDecodedString();
      if (dec === 'HI' || dec.endsWith('HI')) {
        phase = 'done';
      }
    }
    updateUI();
  }

  function pressKeyStart() {
    if (step === 3 || phase === 'guess' || activeScript) return;
    if (keyDown) return;
    keyDown = true;
    keyHoldMs = 0;
    keyDownStamp = performance.now();
    startTone();
  }

  function pressKeyEnd() {
    if (!keyDown) return;
    keyDown = false;
    stopTone();
    const elapsedWall = performance.now() - keyDownStamp;
    const dur = Math.max(keyHoldMs, elapsedWall);
    keyHoldMs = 0;
    const sym = dur >= 250 ? '—' : '·';
    commitSymbol(sym);
    updateUI();
  }

  function sendInstantSymbol(sym) {
    if (step === 3 || phase === 'guess' || activeScript) return;
    if (keyDown) {
      keyDown = false;
      stopTone();
    }
    const isDash = sym === '—';
    playBeep(isDash ? 0.36 : 0.12);
    commitSymbol(sym);
    updateUI();
  }

  function startScript(items) {
    clearSignalState();
    scriptQueue = items.slice();
    activeScript = null;
    scriptTimer = 0;
    updateUI();
  }

  function runDemoForStep(s) {
    if (s === 1) {
      if (phase === 'guess') {
        selectedChoice = '劃比較長';
        phase = 'play';
      }
      startScript([
        { action: 'press', sym: '·', durMs: 130 },
        { action: 'pause', durMs: 420 },
        { action: 'press', sym: '—', durMs: 380 },
        { action: 'pause', durMs: 1050, finalize: true }
      ]);
    } else if (s === 2) {
      phase = 'play';
      startScript([
        { action: 'press', sym: '·', durMs: 110 },
        { action: 'pause', durMs: 160 },
        { action: 'press', sym: '·', durMs: 110 },
        { action: 'pause', durMs: 160 },
        { action: 'press', sym: '·', durMs: 110 },
        { action: 'pause', durMs: 160 },
        { action: 'press', sym: '·', durMs: 110 },
        { action: 'pause', durMs: 1080, finalize: true },
        { action: 'press', sym: '·', durMs: 110 },
        { action: 'pause', durMs: 160 },
        { action: 'press', sym: '·', durMs: 110 },
        { action: 'pause', durMs: 1080, finalize: true }
      ]);
    } else if (s === 3) {
      playMysterySOS();
    }
  }

  function playMysterySOS() {
    startScript([
      { action: 'press', sym: '·', durMs: 130 },
      { action: 'pause', durMs: 180 },
      { action: 'press', sym: '·', durMs: 130 },
      { action: 'pause', durMs: 180 },
      { action: 'press', sym: '·', durMs: 130 },
      { action: 'pause', durMs: 1060, finalize: true },
      { action: 'press', sym: '—', durMs: 360 },
      { action: 'pause', durMs: 180 },
      { action: 'press', sym: '—', durMs: 360 },
      { action: 'pause', durMs: 180 },
      { action: 'press', sym: '—', durMs: 360 },
      { action: 'pause', durMs: 1060, finalize: true },
      { action: 'press', sym: '·', durMs: 130 },
      { action: 'pause', durMs: 180 },
      { action: 'press', sym: '·', durMs: 130 },
      { action: 'pause', durMs: 180 },
      { action: 'press', sym: '·', durMs: 130 },
      { action: 'pause', durMs: 1060, finalize: true }
    ]);
    updateUI();
  }

  function setStep(n) {
    step = Math.max(1, Math.min(3, Number(n) || 1));
    selectedChoice = null;
    clearSignalState();

    if (step === 1) {
      phase = 'guess';
    } else if (step === 2) {
      phase = 'play';
    } else if (step === 3) {
      phase = 'guess';
      playMysterySOS();
    }
    updateUI();
  }

  function handleChoice(choice) {
    selectedChoice = choice;
    if (step === 1) {
      phase = 'play';
      clearSignalState();
    } else if (step === 3) {
      phase = 'done';
      if (!decodedLetters.length && !activeScript && !scriptQueue.length) {
        completedGroups = ['···', '———', '···'];
        decodedLetters = ['S', 'O', 'S'];
        tapeSymbols = ['·', '·', '·', ' ', '—', '—', '—', ' ', '·', '·', '·', ' '];
      }
    }
    updateUI();
  }

  function updateUI() {
    tabs.forEach((t) => {
      const s = Number(t.dataset.step);
      const active = s === step;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    prevBtn.disabled = step === 1;
    nextBtn.disabled = step === 3;

    choicesEl.innerHTML = '';
    subEl.hidden = true;
    quoteEl.hidden = true;

    if (step === 1) {
      if (phase === 'guess') {
        promptEl.textContent = '先猜猜看：「點（dot）」和「劃（dash）」哪個比較長？';
        choicesEl.hidden = false;
        opsRow.hidden = true;
        secRow.hidden = true;
        ['點比較長', '劃比較長', '一樣長'].forEach((opt) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ck-ui-choice' + (selectedChoice === opt ? ' is-selected' : '');
          btn.textContent = opt;
          btn.addEventListener('click', () => handleChoice(opt), { signal });
          choicesEl.appendChild(btn);
        });
      } else {
        choicesEl.hidden = true;
        opsRow.hidden = false;
        secRow.hidden = false;
        dotBtn.hidden = false;
        dashBtn.hidden = false;
        demoBtn.textContent = '示範';
        dotBtn.disabled = !!activeScript;
        dashBtn.disabled = !!activeScript;
        demoBtn.disabled = !!activeScript;

        if (phase === 'play') {
          const need = !gotDot && !gotDash ? '請按電鍵送出 1 個「點」和 1 個「劃」。'
            : !gotDot ? '已送出「劃」，再短按 1 個「點」！'
            : '已送出「點」，再長按 1 個「劃」！';
          promptEl.textContent = `你猜「${selectedChoice}」。現在動手試試看！`;
          subEl.textContent = need;
          subEl.hidden = false;
        } else {
          const right = selectedChoice === '劃比較長';
          promptEl.textContent = right
            ? '猜對了！「劃」比較長。'
            : `你猜「${selectedChoice}」，其實是「劃」比較長。`;
          subEl.textContent = '點是短的喀嗒，劃是長的喀嗒。';
          subEl.hidden = false;
          quoteEl.textContent = '課本說：「點」是一聲短促的喀嗒聲；「劃」則是一聲喀嗒聲，隨後停頓相當於兩聲喀嗒聲的長度。';
          quoteEl.hidden = false;
        }
      }
    } else if (step === 2) {
      choicesEl.hidden = true;
      opsRow.hidden = false;
      secRow.hidden = false;
      dotBtn.hidden = false;
      dashBtn.hidden = false;
      demoBtn.textContent = '示範';
      dotBtn.disabled = !!activeScript;
      dashBtn.disabled = !!activeScript;
      demoBtn.disabled = !!activeScript;

      if (phase === 'play') {
        promptEl.textContent = '照代碼表，送出 H（····）和 I（··）。';
        subEl.textContent = '先送 4 個點，停 1 秒解出 H，再送 2 個點解出 I。';
        subEl.hidden = false;
      } else {
        promptEl.textContent = '對方收到了「HI」！代碼是一種符號的規律。';
        subEl.textContent = '短和長的訊號排成規律，就能把字母送到遠方。';
        subEl.hidden = false;
        quoteEl.textContent = '課本說：摩斯密碼使用代表字母與數字的點（dot）和劃（dash）規律。點和劃被轉換為長短不一的喀嗒聲規律。';
        quoteEl.hidden = false;
      }
    } else if (step === 3) {
      dotBtn.hidden = true;
      dashBtn.hidden = true;
      demoBtn.textContent = '再聽一次';
      demoBtn.disabled = !!activeScript;

      choicesEl.hidden = false;
      ['SOS', 'HI', 'TOE'].forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ck-ui-choice' + (selectedChoice === opt ? ' is-selected' : '');
        btn.textContent = opt;
        btn.addEventListener('click', () => handleChoice(opt), { signal });
        choicesEl.appendChild(btn);
      });

      if (phase === 'guess') {
        promptEl.textContent = '收報機收到「··· ——— ···」，猜猜這是什麼字？';
        subEl.textContent = '對照下方的「小代碼表」，把三組符號解出來！';
        subEl.hidden = false;
        opsRow.hidden = false;
        secRow.hidden = true;
      } else {
        opsRow.hidden = false;
        secRow.hidden = false;
        const right = selectedChoice === 'SOS';
        promptEl.textContent = right
          ? '猜對了！是 SOS！以前的船遇到危險，就用它求救。'
          : `你猜「${selectedChoice}」，答案是 SOS！以前的船遇到危險，就用它求救。`;
        quoteEl.textContent = '課本說：在無線電通訊和電話發明之前，人們使用摩斯密碼進行長途通訊。';
        quoteEl.hidden = false;
      }
    }
  }

  function getLayout() {
    const narrow = cssW <= 520;
    const tilt = keyDown ? 0.14 : -0.06;

    if (narrow) {
      const bandH = cssH / 3;
      const senderBox = { x: 10, y: 8, w: cssW - 20, h: bandH - 12 };
      const deskY = senderBox.y + senderBox.h * 0.72;
      const baseW = Math.min(130, senderBox.w * 0.38);
      const baseH = 12;
      const baseX = senderBox.x + senderBox.w - baseW - 14;
      const baseY = deskY - baseH + 2;
      const pivotX = baseX + baseW * 0.76;
      const pivotY = baseY - 11;
      const armLen = baseW * 0.56;
      const knobLocalX = -armLen * 0.92;
      const knobLocalY = -5;
      const knobPos = {
        x: pivotX + knobLocalX * Math.cos(tilt) - knobLocalY * Math.sin(tilt),
        y: pivotY + knobLocalX * Math.sin(tilt) + knobLocalY * Math.cos(tilt)
      };
      const anvilPos = { x: baseX + baseW * 0.24, y: baseY - 5 };
      const shoulderPos = { x: senderBox.x + senderBox.w * 0.34, y: deskY - 22 };

      return {
        narrow: true,
        senderBox,
        deskY,
        baseX,
        baseY,
        baseW,
        baseH,
        pivotX,
        pivotY,
        armLen,
        tilt,
        knobPos,
        anvilPos,
        shoulderPos,
        wireStart: { x: 46, y: bandH + bandH * 0.46 },
        wireEnd: { x: cssW - 46, y: bandH + bandH * 0.46 },
        poles: [46, cssW * 0.5, cssW - 46],
        recvBox: { x: 10, y: bandH * 2 + 4, w: cssW - 20, h: bandH - 12 }
      };
    }

    const leftW = cssW * 0.33;
    const rightW = cssW * 0.30;
    const midStart = leftW + 8;
    const midEnd = cssW - rightW - 8;
    const wireY = cssH * 0.38;
    const senderBox = { x: 12, y: 14, w: leftW - 14, h: cssH - 28 };
    const deskY = senderBox.y + senderBox.h * 0.68;
    const baseW = Math.min(124, senderBox.w * 0.50);
    const baseH = 14;
    const baseX = senderBox.x + senderBox.w - baseW - 14;
    const baseY = deskY - baseH + 2;
    const pivotX = baseX + baseW * 0.76;
    const pivotY = baseY - 13;
    const armLen = baseW * 0.58;
    const knobLocalX = -armLen * 0.92;
    const knobLocalY = -6;
    const knobPos = {
      x: pivotX + knobLocalX * Math.cos(tilt) - knobLocalY * Math.sin(tilt),
      y: pivotY + knobLocalX * Math.sin(tilt) + knobLocalY * Math.cos(tilt)
    };
    const anvilPos = { x: baseX + baseW * 0.24, y: baseY - 6 };
    const shoulderPos = { x: senderBox.x + senderBox.w * 0.28, y: deskY - 28 };

    return {
      narrow: false,
      senderBox,
      deskY,
      baseX,
      baseY,
      baseW,
      baseH,
      pivotX,
      pivotY,
      armLen,
      tilt,
      knobPos,
      anvilPos,
      shoulderPos,
      wireStart: { x: midStart, y: wireY },
      wireEnd: { x: midEnd, y: wireY },
      poles: [midStart + 14, (midStart + midEnd) * 0.5, midEnd - 14],
      recvBox: { x: cssW - rightW + 2, y: 14, w: rightW - 14, h: cssH - 28 }
    };
  }

  function roundRect(x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rad, y);
    g.arcTo(x + w, y, x + w, y + h, rad);
    g.arcTo(x + w, y + h, x, y + h, rad);
    g.arcTo(x, y + h, x, y, rad);
    g.arcTo(x, y, x + w, y, rad);
    g.closePath();
  }

  function drawScene() {
    const L = getLayout();
    g.clearRect(0, 0, cssW, cssH);

    // Sky & rolling hills backdrop
    const sky = g.createLinearGradient(0, 0, 0, cssH);
    sky.addColorStop(0, '#dff1f7');
    sky.addColorStop(0.62, '#f3faf7');
    sky.addColorStop(1, '#e4efe3');
    g.fillStyle = sky;
    g.fillRect(0, 0, cssW, cssH);

    // Soft drifting clouds
    const drift = reducedMotion ? 0 : Math.sin(animTime * 0.0005) * 8;
    g.fillStyle = 'rgba(255,255,255,0.75)';
    drawCloud(cssW * 0.38 + drift, cssH * 0.14, 24);
    drawCloud(cssW * 0.62 - drift * 0.7, cssH * 0.19, 19);

    // Distant hills
    g.fillStyle = '#cbe2d1';
    g.beginPath();
    g.moveTo(0, cssH * 0.78);
    g.quadraticCurveTo(cssW * 0.28, cssH * 0.64, cssW * 0.55, cssH * 0.76);
    g.quadraticCurveTo(cssW * 0.80, cssH * 0.65, cssW, cssH * 0.77);
    g.lineTo(cssW, cssH);
    g.lineTo(0, cssH);
    g.closePath();
    g.fill();

    g.fillStyle = '#b9d6c0';
    g.fillRect(0, cssH * 0.82, cssW, cssH * 0.18);

    // Draw middle wire & poles first so sender/receiver overlap cleanly
    drawWireAndPoles(L);
    drawSenderStation(L);
    drawReceiverStation(L);
    drawParticlesAndPops();
  }

  function drawCloud(cx, cy, r) {
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.arc(cx + r * 0.85, cy + 3, r * 0.75, 0, Math.PI * 2);
    g.arc(cx - r * 0.85, cy + 4, r * 0.7, 0, Math.PI * 2);
    g.fill();
  }

  function drawWireAndPoles(L) {
    const { wireStart, wireEnd, poles, narrow } = L;
    const poleTopY = wireStart.y - 8;
    const poleBotY = narrow ? wireStart.y + 42 : cssH * 0.85;

    // Wooden utility poles
    poles.forEach((px) => {
      const grad = g.createLinearGradient(px - 4, 0, px + 4, 0);
      grad.addColorStop(0, '#7c5838');
      grad.addColorStop(0.5, '#9b714b');
      grad.addColorStop(1, '#68472b');
      g.fillStyle = grad;
      g.fillRect(px - 4, poleTopY, 8, poleBotY - poleTopY);

      // Crossbar & glass insulator
      g.fillStyle = '#6f4e32';
      g.fillRect(px - 14, wireStart.y - 2, 28, 4);
      g.fillStyle = '#6ec6d9';
      g.beginPath();
      g.arc(px, wireStart.y - 4, 4.5, 0, Math.PI * 2);
      g.fill();
    });

    // Sagging copper-dark telegraph wire
    g.strokeStyle = '#334b4e';
    g.lineWidth = 2.5;
    g.beginPath();
    g.moveTo(wireStart.x, wireStart.y);
    for (let i = 0; i < poles.length - 1; i++) {
      const x1 = poles[i];
      const x2 = poles[i + 1];
      const mx = (x1 + x2) / 2;
      g.quadraticCurveTo(mx, wireStart.y + 12, x2, wireStart.y);
    }
    g.lineTo(wireEnd.x, wireEnd.y);
    g.stroke();

    // Active wire glow when key is held
    if (keyDown || activeScript) {
      g.strokeStyle = 'rgba(31, 158, 110, 0.38)';
      g.lineWidth = 7;
      g.stroke();
    }

    // Green light signals (#1f9e6e) traveling along wire
    pulses.forEach((p) => {
      const span = wireEnd.x - wireStart.x;
      const headX = wireStart.x + span * p.progress;
      const len = p.type === 'dash' ? Math.min(46, span * 0.22) : 12;
      const tailX = Math.max(wireStart.x, headX - len);
      const tNorm = Math.max(0, Math.min(1, p.progress));
      const sag = Math.sin(tNorm * Math.PI * 2) * 5 + 3;
      const py = wireStart.y + sag;

      g.save();
      g.shadowColor = '#1f9e6e';
      g.shadowBlur = 12;
      g.strokeStyle = '#1f9e6e';
      g.lineCap = 'round';
      g.lineWidth = p.type === 'dash' ? 8 : 9;
      g.beginPath();
      g.moveTo(tailX, py);
      g.lineTo(headX, py);
      g.stroke();

      g.strokeStyle = '#b9f6db';
      g.lineWidth = 3;
      g.stroke();
      g.restore();
    });

    // Wire label
    g.fillStyle = '#1f555c';
    g.font = '700 13px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.fillText('電線傳送電訊號', (wireStart.x + wireEnd.x) / 2, wireStart.y - 14);
  }

  function drawSenderStation(L) {
    const {
      senderBox, deskY, baseX, baseY, baseW, baseH,
      pivotX, pivotY, armLen, tilt, knobPos, anvilPos, shoulderPos, narrow
    } = L;

    // Room card
    g.fillStyle = 'rgba(255,255,255,0.90)';
    roundRect(senderBox.x, senderBox.y, senderBox.w, senderBox.h, 12);
    g.fill();
    g.strokeStyle = '#c8dde0';
    g.lineWidth = 1.5;
    g.stroke();

    // Title badge
    g.fillStyle = '#1f555c';
    g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'left';
    g.fillText('發報台', senderBox.x + 10, senderBox.y + 20);

    // Operator seated behind the desk
    const opX = shoulderPos.x;
    const headR = narrow ? 11 : 15;
    const headY = shoulderPos.y - (narrow ? 16 : 22);
    const blink = !reducedMotion && (Math.floor(animTime / 2800) % 2 === 0 && (animTime % 2800) < 130);

    // Chair back behind operator
    g.fillStyle = '#7b5638';
    roundRect(opX - headR - 10, headY + 4, 8, deskY - (headY + 4) + 6, 4);
    g.fill();

    // Torso seated behind desk (extends down behind tabletop)
    const torsoW = narrow ? 28 : 38;
    const torsoH = Math.max(16, deskY - (shoulderPos.y - 6) + 8);
    g.fillStyle = '#2d6e78';
    roundRect(opX - torsoW * 0.52, shoulderPos.y - 6, torsoW, torsoH, 10);
    g.fill();

    // White collar accent
    g.fillStyle = '#e6f5f7';
    g.beginPath();
    g.moveTo(opX - 5, shoulderPos.y - 5);
    g.lineTo(opX + 7, shoulderPos.y - 5);
    g.lineTo(opX + 2, shoulderPos.y + 4);
    g.closePath();
    g.fill();

    // Head facing right toward the telegraph key
    g.fillStyle = '#f8d3b4';
    g.beginPath();
    g.arc(opX, headY, headR, 0, Math.PI * 2);
    g.fill();

    // Hair & operator cap
    g.fillStyle = '#2c3639';
    g.beginPath();
    g.arc(opX - 1, headY - 2, headR, Math.PI * 0.88, Math.PI * 0.05);
    g.fill();
    g.fillStyle = '#1f555c';
    roundRect(opX - headR + 1, headY - headR - 2, headR * 1.9, 6, 3);
    g.fill();
    // Cap visor pointing right
    g.fillStyle = '#153d42';
    g.fillRect(opX + 2, headY - headR + 2, headR + 3, 3);

    // Eye looking at key
    g.fillStyle = '#1f3436';
    const eyeX = opX + headR * 0.42;
    const eyeY = headY - 1;
    if (blink) {
      g.fillRect(eyeX - 2, eyeY, 5, 1.5);
    } else {
      g.beginPath();
      g.arc(eyeX, eyeY, 2, 0, Math.PI * 2);
      g.fill();
    }

    // Wooden desk surface & front apron
    const deskX = senderBox.x + 6;
    const deskW = senderBox.w - 12;
    const deskBot = senderBox.y + senderBox.h - 4;
    const apronH = Math.max(12, deskBot - deskY);

    // Desk front panel
    const apronGrad = g.createLinearGradient(0, deskY, 0, deskBot);
    apronGrad.addColorStop(0, '#c89b6e');
    apronGrad.addColorStop(1, '#a97b50');
    g.fillStyle = apronGrad;
    roundRect(deskX + 4, deskY + 4, deskW - 8, apronH - 4, 6);
    g.fill();

    // Tabletop slab
    g.fillStyle = '#8b5a2b';
    roundRect(deskX, deskY - 2, deskW, 8, 4);
    g.fill();

    // Subtle interactive highlight around telegraph key when playable
    const canPress = step !== 3 && phase !== 'guess' && !activeScript;
    if (canPress) {
      g.save();
      g.strokeStyle = keyDown ? '#1f9e6e' : 'rgba(31, 85, 92, 0.35)';
      g.lineWidth = keyDown ? 2.5 : 1.5;
      g.setLineDash(keyDown ? [] : [4, 3]);
      roundRect(baseX - 8, pivotY - 18, baseW + 16, baseH + 32, 10);
      g.stroke();
      g.restore();
    }

    // Brass & Wood Telegraph Key resting on desk
    const woodGrad = g.createLinearGradient(baseX, baseY, baseX, baseY + baseH);
    woodGrad.addColorStop(0, '#6e4321');
    woodGrad.addColorStop(1, '#4d2d14');
    g.fillStyle = woodGrad;
    roundRect(baseX, baseY, baseW, baseH, 4);
    g.fill();

    // Brass fulcrum & contact anvil
    g.fillStyle = '#d4a638';
    g.fillRect(pivotX - 5, baseY - 13, 10, 13);
    g.fillRect(anvilPos.x - 6, baseY - 6, 12, 6);

    // Lever arm (tilts down when pressed)
    g.save();
    g.translate(pivotX, pivotY);
    g.rotate(tilt);

    const brassGrad = g.createLinearGradient(-armLen, -3, 14, 3);
    brassGrad.addColorStop(0, '#f3d16b');
    brassGrad.addColorStop(0.5, '#c99728');
    brassGrad.addColorStop(1, '#f0cb63');
    g.fillStyle = brassGrad;
    roundRect(-armLen, -3, armLen + 14, 6, 3);
    g.fill();

    // Black insulated finger knob
    g.fillStyle = '#233133';
    g.beginPath();
    g.ellipse(-armLen * 0.92, -5.5, 12, 5, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#4c6266';
    g.beginPath();
    g.ellipse(-armLen * 0.94, -7, 5.5, 1.8, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();

    // Operator's arm and hand resting right on top of the finger knob (moves down with key!)
    const elbowX = (shoulderPos.x + knobPos.x) * 0.46;
    const elbowY = Math.max(shoulderPos.y + 8, knobPos.y + 2);
    const handX = knobPos.x - 4;
    const handY = knobPos.y - 5;

    // Sleeve (upper arm + forearm)
    g.save();
    g.strokeStyle = '#2d6e78';
    g.lineWidth = narrow ? 9 : 11;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(shoulderPos.x + 4, shoulderPos.y + 2);
    g.lineTo(elbowX, elbowY);
    g.lineTo(handX - 6, handY);
    g.stroke();

    // Cuff
    g.strokeStyle = '#e6f5f7';
    g.lineWidth = narrow ? 9.5 : 11.5;
    g.beginPath();
    g.moveTo(handX - 9, handY);
    g.lineTo(handX - 5, handY);
    g.stroke();

    // Hand & fingers pressing on top of the black knob
    g.fillStyle = '#f8d3b4';
    g.beginPath();
    g.ellipse(handX + 3, handY, 8.5, 5, 0.12, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#d6a47e';
    g.lineWidth = 1;
    g.stroke();
    g.restore();

    // Contact spark glow when pressed
    if (keyDown) {
      g.fillStyle = '#1f9e6e';
      g.beginPath();
      g.arc(anvilPos.x, anvilPos.y, 5, 0, Math.PI * 2);
      g.fill();
    }

    // Status label on desk apron
    g.fillStyle = '#fffdf8';
    g.font = '700 13px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    const keyLabel = keyDown
      ? (keyHoldMs >= 250 ? '長按 → 劃（dash）' : '按住中… 點（dot）')
      : '發報電鍵（按住發報）';
    g.fillText(keyLabel, senderBox.x + senderBox.w / 2, Math.min(deskBot - 5, deskY + apronH * 0.68));
  }

  function drawReceiverStation(L) {
    const { recvBox, narrow } = L;
    g.fillStyle = 'rgba(255,255,255,0.92)';
    roundRect(recvBox.x, recvBox.y, recvBox.w, recvBox.h, 12);
    g.fill();
    g.strokeStyle = '#c8dde0';
    g.lineWidth = 1.5;
    g.stroke();

    // Header
    g.fillStyle = '#1f555c';
    g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'left';
    g.fillText('遠方收報機', recvBox.x + 10, recvBox.y + 20);

    // Sounder coil & indicator lamp
    const lampX = recvBox.x + recvBox.w - 22;
    const lampY = recvBox.y + 16;
    g.fillStyle = sounderPulse > 0 ? '#1f9e6e' : '#b8cccf';
    g.beginPath();
    g.arc(lampX, lampY, 6, 0, Math.PI * 2);
    g.fill();

    // Paper tape strip
    const tapeX = recvBox.x + 10;
    const tapeY = narrow ? recvBox.y + 28 : recvBox.y + 34;
    const tapeW = narrow ? recvBox.w * 0.56 : recvBox.w - 20;
    const tapeH = narrow ? recvBox.h - 36 : 36;

    g.fillStyle = '#fffdf5';
    roundRect(tapeX, tapeY, tapeW, tapeH, 6);
    g.fill();
    g.strokeStyle = '#d2c8a8';
    g.lineWidth = 1.5;
    g.stroke();

    // Symbols printed on tape
    const symStr = getSymbolsString() || tapeSymbols.join('').trim();
    g.fillStyle = '#1f9e6e';
    g.font = '800 18px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'left';
    const maxChars = narrow ? 14 : 13;
    const shownSyms = symStr.length > maxChars ? '…' + symStr.slice(-(maxChars - 1)) : symStr;
    g.fillText(shownSyms || '（等待訊號）', tapeX + 8, tapeY + tapeH * 0.66);

    // Decoded letters box
    const decX = narrow ? tapeX + tapeW + 8 : recvBox.x + 10;
    const decY = narrow ? tapeY : tapeY + tapeH + 12;
    const decW = narrow ? recvBox.w - tapeW - 26 : recvBox.w - 20;
    const decH = narrow ? tapeH : recvBox.h - (decY - recvBox.y) - 10;

    g.fillStyle = '#e6f5f7';
    roundRect(decX, decY, decW, decH, 8);
    g.fill();

    g.fillStyle = '#5e7376';
    g.font = '700 13px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.fillText('解出字母', decX + decW / 2, decY + 17);

    const decText = getDecodedString() || '—';
    g.fillStyle = '#1f3436';
    g.font = '800 22px system-ui, "Noto Sans TC", sans-serif';
    g.fillText(decText, decX + decW / 2, decY + (narrow ? decH * 0.80 : decH * 0.68));
  }

  function drawParticlesAndPops() {
    // Sparks
    sparks.forEach((s) => {
      g.fillStyle = `rgba(31, 158, 110, ${Math.max(0, s.life / 320)})`;
      g.beginPath();
      g.arc(s.x, s.y, 2.5, 0, Math.PI * 2);
      g.fill();
    });

    // Onomatopoeia popups
    pops.forEach((p) => {
      const t = p.life / p.maxLife;
      const alpha = 1 - t;
      const scale = 0.85 + Math.sin(Math.min(1, t * 2) * Math.PI * 0.5) * 0.25;
      g.save();
      g.translate(p.x, p.y - t * 18);
      g.scale(scale, scale);
      g.fillStyle = `rgba(31, 85, 92, ${alpha})`;
      g.font = '800 15px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.fillText(p.text, 0, 0);
      g.restore();
    });
  }

  function tick(dt) {
    animTime += dt;

    if (keyDown) {
      keyHoldMs += dt;
    }

    // Scripted sequence playback (demo or step 3 SOS)
    if (!activeScript && scriptQueue.length > 0) {
      activeScript = scriptQueue.shift();
      scriptTimer = 0;
      if (activeScript.action === 'press') {
        keyDown = true;
        keyHoldMs = activeScript.sym === '—' ? 300 : 80;
        playBeep(activeScript.durMs / 1000);
        commitSymbol(activeScript.sym);
      }
      updateUI();
    }

    if (activeScript) {
      scriptTimer += dt;
      if (scriptTimer >= activeScript.durMs) {
        if (activeScript.action === 'press') {
          keyDown = false;
          keyHoldMs = 0;
        }
        if (activeScript.finalize) {
          finalizeLetter();
        }
        activeScript = null;
        scriptTimer = 0;
        if (scriptQueue.length === 0) {
          finalizeLetter();
          updateUI();
        }
      }
    }

    // Letter completion after 1.0s pause when user stops pressing
    if (!keyDown && !activeScript && scriptQueue.length === 0 && currentLetterSyms.length > 0) {
      gapTimerMs += dt;
      if (gapTimerMs >= 1000) {
        finalizeLetter();
      }
    }

    // Advance green pulses along telegraph wire
    const L = getLayout();
    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i];
      p.progress += dt / 420;
      if (p.progress >= 1) {
        const isDash = p.type === 'dash';
        tapeSymbols.push(isDash ? '—' : '·');
        sounderPulse = isDash ? 280 : 140;
        playClick(isDash);
        spawnPop(isDash ? '喀嗒——' : '喀！', L.recvBox.x + L.recvBox.w * 0.5, L.recvBox.y + 8);
        pulses.splice(i, 1);
      }
    }

    if (sounderPulse > 0) {
      sounderPulse = Math.max(0, sounderPulse - dt);
    }

    for (let i = pops.length - 1; i >= 0; i--) {
      pops[i].life += dt;
      if (pops[i].life >= pops[i].maxLife) pops.splice(i, 1);
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += (s.vx * dt) / 1000;
      s.y += (s.vy * dt) / 1000;
      s.vy += (160 * dt) / 1000;
      s.life -= dt;
      if (s.life <= 0) sparks.splice(i, 1);
    }

    drawScene();
  }

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    cssW = Math.max(300, Math.floor(rect.width));
    const ratioH = cssW <= 520 ? Math.round(cssW * 0.96) : Math.round(cssW * (9 / 16));
    cssH = Math.max(240, Math.min(520, ratioH));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.style.height = cssH + 'px';
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawScene();
  }

  const ro = new ResizeObserver(() => resizeCanvas());
  ro.observe(canvas.parentElement);

  // Pointer interaction on canvas telegraph key
  canvas.addEventListener('pointerdown', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const L = getLayout();
    const hitArea = L.senderBox;
    if (x >= hitArea.x && x <= hitArea.x + hitArea.w && y >= hitArea.y && y <= hitArea.y + hitArea.h) {
      pointerIdActive = e.pointerId;
      canvas.setPointerCapture(e.pointerId);
      pressKeyStart();
    }
  }, { signal });

  canvas.addEventListener('pointerup', (e) => {
    if (pointerIdActive === e.pointerId) {
      pointerIdActive = null;
      pressKeyEnd();
    }
  }, { signal });

  canvas.addEventListener('pointercancel', (e) => {
    if (pointerIdActive === e.pointerId) {
      pointerIdActive = null;
      pressKeyEnd();
    }
  }, { signal });

  // Button listeners
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => setStep(Number(tab.dataset.step)), { signal });
  });

  muteBtn.addEventListener('click', () => {
    if (ctx.audio) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      if (!ctx.audio.enabled) stopTone();
      updateMuteIcon();
    }
  }, { signal });

  dotBtn.addEventListener('click', () => sendInstantSymbol('·'), { signal });
  dashBtn.addEventListener('click', () => sendInstantSymbol('—'), { signal });
  demoBtn.addEventListener('click', () => runDemoForStep(step), { signal });
  retryBtn.addEventListener('click', () => {
    if (step === 1) {
      clearSignalState();
      phase = 'play';
      updateUI();
    } else if (step === 2) {
      clearSignalState();
      phase = 'play';
      updateUI();
    } else if (step === 3) {
      playMysterySOS();
    }
  }, { signal });

  prevBtn.addEventListener('click', () => setStep(step - 1), { signal });
  nextBtn.addEventListener('click', () => setStep(step + 1), { signal });

  // Keyboard controls: Space (hold key), . (dot), - (dash), R (reset)
  window.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (e.code === 'Space') {
      if (document.activeElement === canvas || root.contains(document.activeElement) || document.activeElement === document.body) {
        e.preventDefault();
        if (!e.repeat && !spaceDown) {
          spaceDown = true;
          pressKeyStart();
        }
      }
    } else if (e.key === '.') {
      e.preventDefault();
      sendInstantSymbol('·');
    } else if (e.key === '-' || e.key === '_') {
      e.preventDefault();
      sendInstantSymbol('—');
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      setStep(step);
    }
  }, { signal });

  window.addEventListener('keyup', (e) => {
    if (e.code === 'Space' && spaceDown) {
      e.preventDefault();
      spaceDown = false;
      pressKeyEnd();
    }
  }, { signal });

  function reset() {
    setStep(1);
  }

  function destroy() {
    stopTone();
    ro.disconnect();
  }

  // Expose testing hooks
  (window.__labs ||= {})['L4_morse'] = {
    setStep(n) {
      setStep(n);
    },
    setParam(key, value) {
      if (key === 'step') setStep(value);
      else if (key === 'choice') handleChoice(value);
      else if (key === 'symbol') sendInstantSymbol(value);
    },
    run() {
      runDemoForStep(step);
    },
    state() {
      return {
        step,
        phase,
        symbols: getSymbolsString(),
        decoded: getDecodedString(),
        sending: Boolean(keyDown || activeScript || pulses.length > 0)
      };
    }
  };

  // Initial setup
  updateMuteIcon();
  resizeCanvas();

  if (ctx.shot === 'poster') {
    step = 2;
    phase = 'done';
    completedGroups = ['····', '··'];
    decodedLetters = ['H', 'I'];
    tapeSymbols = ['·', '·', '·', '·', ' ', '·', '·'];
    pulses = [
      { type: 'dot', progress: 0.32 },
      { type: 'dash', progress: 0.78 }
    ];
    sounderPulse = 200;
    updateUI();
    drawScene();
  } else {
    setStep(1);
  }

  ctx.onTick(tick);
  return { reset, destroy };
}
