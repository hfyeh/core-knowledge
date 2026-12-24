export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--pri:#1f555c;--pri-soft:#e6f5f7;--accent:#f2a28a;--ok:#2e8b57;--err:#d94b4b;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:14px;max-width:800px;margin:0 auto;box-sizing:border-box;font-size:15px;line-height:1.5}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px}.ck-ui-tabs{display:flex;gap:6px;flex:1;min-width:0}.ck-ui-tab{min-height:44px;padding:6px 10px;white-space:nowrap;flex:1}.ck-ui-icon{min-width:44px;min-height:44px;flex-shrink:0}.stage-grid{display:grid;grid-template-columns:1.25fr 1fr;gap:12px;margin-bottom:12px;align-items:stretch}.console-box{background:#dfecee;border:2px solid #b8d2d6;border-radius:16px;padding:10px 10px 12px;display:flex;flex-direction:column;gap:10px}.screen-frame{background:#23383b;border-radius:12px;padding:6px;box-shadow:inset 0 2px 6px rgba(0,0,0,0.28)}.lab canvas{display:block;width:100%;border-radius:8px;touch-action:none;outline:none}.lab canvas:focus-visible{box-shadow:0 0 0 3px var(--accent)}.pad-row{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.pad-row button{min-height:44px;padding:6px 8px;font-size:15px;white-space:nowrap}.code-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;gap:8px}.code-hdr{display:flex;align-items:center;justify-content:space-between;font-weight:700;font-size:15px;color:var(--pri);border-bottom:1px solid var(--border);padding-bottom:6px}.code-hint{font-size:13px;font-weight:400;color:var(--muted)}.code-list{display:flex;flex-direction:column;gap:6px;position:relative}.code-line{display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding:8px 10px;border-radius:10px;background:#f7fbfb;border:1.5px solid #dce9eb;font-size:14px;min-height:44px;transition:border-color 0.15s,background 0.15s}.code-line.is-editable{cursor:pointer}.code-line.is-editable:hover,.code-line.is-editing{border-color:var(--pri);background:var(--pri-soft)}.code-line.is-fixed{border-color:#9ad1b3;background:#eef9f2}.ln-num{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:6px;background:#e1eef0;color:var(--pri);font-weight:700;font-size:13px;flex-shrink:0}.blk-kw{font-weight:700;color:#2b5b63}.blk-key{display:inline-block;padding:1px 7px;border-radius:6px;background:#fff4e2;border:1px solid #f0cfa0;font-weight:700;color:#8a5200}.blk-act{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:8px;background:#ffffff;border:1.5px solid var(--pri);font-weight:700;color:var(--pri)}.act-menu{display:flex;flex-wrap:wrap;gap:6px;padding:8px;margin-top:4px;background:#eef6f7;border:1.5px solid var(--pri);border-radius:10px}.act-menu button{min-height:44px;padding:6px 10px;font-size:14px;flex:1 1 auto}.code-msg{min-height:22px;font-size:13px;color:#b4432a;font-weight:600}.bottom-grid{display:grid;grid-template-columns:1.45fr 1fr;gap:12px;margin-bottom:12px}.msg-card,.ctrl-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px 14px}.msg-card{display:flex;flex-direction:column;gap:10px}.q-title{font-weight:700;font-size:16px;color:var(--pri)}.choice-row{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{min-height:44px;padding:8px 12px;flex:1 1 auto;white-space:nowrap}.status-tip{font-size:14px;color:var(--ink);background:var(--pri-soft);padding:8px 10px;border-radius:10px}.res-box{background:#eef8f2;border:1px solid #b9e0c9;border-radius:10px;padding:10px 12px;font-size:14px}.res-box strong{color:var(--ok)}.quote-line{margin-top:4px;color:var(--pri);font-weight:600}.ctrl-card{display:flex;flex-direction:column;justify-content:center;gap:8px}.ctrl-card.is-hidden{display:none}.ctrl-ops{display:flex;flex-wrap:wrap;gap:8px}.ctrl-ops button,.ctrl-sec button{min-height:44px;width:100%;white-space:nowrap}.ck-ui-nav{display:flex;justify-content:flex-end;gap:8px;width:100%}.ck-ui-nav button{min-height:44px;padding:8px 16px;white-space:nowrap}@media (max-width:559px){.lab{padding:10px}.ck-ui-tab{font-size:12px;padding:6px 4px}.stage-grid{grid-template-columns:1fr}.bottom-grid{grid-template-columns:1fr}.pad-row button{font-size:14px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 測試</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 除錯</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 再測試</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換音效\" title=\"切換音效\">🔊</button></div><div class=\"stage-grid\"><div class=\"console-box\"><div class=\"screen-frame\"><canvas tabindex=\"0\" aria-label=\"喀噠找骨頭小遊戲畫面，可用方向鍵操作\"></canvas></div><div class=\"pad-row\"><button type=\"button\" class=\"ck-ui-op\" data-act=\"left\">←</button><button type=\"button\" class=\"ck-ui-op\" data-act=\"right\">→</button><button type=\"button\" class=\"ck-ui-op\" data-act=\"up\">↑ 跳</button></div></div><div class=\"code-card\"><div class=\"code-hdr\"><span>遊戲程式碼</span><span class=\"code-hint\">點程式行可修改</span></div><div class=\"code-list\" data-code-list></div><div class=\"code-msg\" data-code-msg aria-live=\"polite\"></div></div></div><div class=\"bottom-grid\"><div class=\"msg-card\" data-msg-card></div><div class=\"ctrl-card is-hidden\" data-ctrl-card><div class=\"ctrl-ops\"><button type=\"button\" class=\"ck-ui-op\" data-start-ctrl>開始測試</button><button type=\"button\" class=\"ck-ui-op\" data-demo>示範</button></div><div class=\"ctrl-sec\"><button type=\"button\" class=\"ck-ui-sec\" data-retry>再試一次</button></div></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div>";
export function mount(root, ctx) {
  const signal = ctx.signal;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const canvas = root.querySelector('canvas');
  const g = canvas.getContext('2d');
  const tabs = [...root.querySelectorAll('.ck-ui-tab')];
  const muteBtn = root.querySelector('[data-mute]');
  const codeList = root.querySelector('[data-code-list]');
  const codeMsg = root.querySelector('[data-code-msg]');
  const msgCard = root.querySelector('[data-msg-card]');
  const ctrlCard = root.querySelector('[data-ctrl-card]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  const padBtns = [...root.querySelectorAll('[data-act]')];
  const startBtns = [...root.querySelectorAll('[data-start-ctrl]')];
  const demoBtn = root.querySelector('[data-demo]');
  const retryBtn = root.querySelector('[data-retry]');

  const STEPS = {
    1: {
      q: '先猜一猜：這個遊戲有沒有臭蟲？要怎麼知道？',
      choices: ['看一眼就知道', '玩玩看才知道'],
      ans: 1,
      tip: '按「開始測試」，把 →、←、↑ 三個方向鍵都按過一遍！',
      resOk: '猜對了！按 ← 卻往右走，這就是臭蟲！',
      resNo: '要玩玩看才知道喔！按 ← 卻往右走，這就是臭蟲！',
      quote: '課本說：程式必須經過測試，試玩看看對不對。'
    },
    2: {
      q: '先猜一猜：臭蟲藏在第幾行？',
      choices: ['第 2 行', '第 3 行', '第 4 行'],
      ans: 1,
      tip: '點右邊有問題的那一行，把「往右走」改成正確動作。',
      resOk: '猜對了！第 3 行把 ← 寫成往右走，改好就是除錯。',
      resNo: '在第 3 行喔！把「往右走」改成「往左走」就是除錯。',
      quote: '課本說：問題必須被修復，也就是除錯。'
    },
    3: {
      q: '先猜一猜：修好之後，還需要再測試嗎？',
      choices: ['需要', '不需要'],
      ans: 0,
      tip: '按「開始測試」檢查三個按鍵，再讓喀噠跳過小坑撿骨頭！',
      resOk: '猜對了！修好第 4 行「往右跳」才過坑拿到骨頭。',
      resNo: '還需要再測試喔！修好第 4 行才順利拿到骨頭。',
      quote: '課本說：修好臭蟲後還要進行更多測試，直到全部正確！'
    }
  };

  const ACT_LABEL = {
    right: '往右走',
    left: '往左走',
    jump: '跳',
    jumpRight: '往右跳',
    none: '不動'
  };

  const KEY_GLYPH = ['→', '←', '↑'];

  let step = 1;
  let phase = 'guess'; // 'guess' | 'play' | 'done'
  let guessIdx = null;
  let code = ['right', 'right', 'jump'];
  let tests = { right: null, left: null, jump: null };
  let x = 0.14; // normalized 0..1 along road
  let y = 0; // height above ground
  let vx = 0;
  let vy = 0;
  let facing = 1;
  let gotBone = false;
  let testing = false;
  let editingLine = null; // 0, 1, 2 for code[0..2]
  let fallCooldown = 0;
  let demoQueue = [];
  let demoTimer = 0;
  let walkPhase = 0;
  let time = 0;
  let cssW = 420;
  let cssH = 250;

  let particles = [];
  let popups = [];
  let marks = []; // persistent comparison marks

  function tone(freq, dur, type = 'sine', vol = 0.12) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + dur);
  }

  function sfxStep() { tone(360 + Math.random() * 60, 0.07, 'triangle', 0.08); }
  function sfxJump() { tone(440, 0.14, 'sine', 0.12); setTimeout(() => tone(620, 0.12, 'sine', 0.1), 50); }
  function sfxBug() { tone(210, 0.18, 'sawtooth', 0.11); }
  function sfxFix() { tone(523, 0.1, 'triangle', 0.12); setTimeout(() => tone(659, 0.15, 'triangle', 0.12), 80); }
  function sfxWin() {
    [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.16, 'triangle', 0.13), i * 85));
  }

  function addPopup(text, nx, ny, color = '#1f555c') {
    if (reducedMotion && text !== '？' && !text.includes('通過')) return;
    popups.push({ text, nx, ny, color, age: 0, maxAge: 1.15 });
  }

  function addBurst(nx, ny, color, count = 12) {
    if (reducedMotion) count = 3;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 0.12 + Math.random() * 0.22;
      particles.push({ nx, ny, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 0.12, color, age: 0, maxAge: 0.65 });
    }
  }

  function countBugs() {
    let b = 0;
    if (code[0] !== 'right') b++;
    if (code[1] !== 'left') b++;
    if (step === 3) {
      if (code[2] !== 'jumpRight') b++;
    } else if (code[2] !== 'jump' && code[2] !== 'jumpRight') {
      b++;
    }
    return b;
  }

  function resetActor() {
    x = 0.14;
    y = 0;
    vx = 0;
    vy = 0;
    facing = 1;
    gotBone = false;
    fallCooldown = 0;
  }

  function setupStep(n, keepCode = false) {
    step = n;
    phase = 'guess';
    guessIdx = null;
    editingLine = null;
    demoQueue = [];
    testing = false;
    tests = { right: null, left: null, jump: null };
    resetActor();
    codeMsg.textContent = '';

    if (!keepCode) {
      if (step === 1) {
        code = ['right', 'right', 'jump'];
      } else if (step === 2) {
        code = ['right', 'right', 'jump'];
      } else {
        code = ['right', 'left', 'jump'];
      }
    }
    renderUI();
  }

  function retryStep() {
    editingLine = null;
    demoQueue = [];
    codeMsg.textContent = '';
    tests = { right: null, left: null, jump: null };
    resetActor();
    if (step === 1) code = ['right', 'right', 'jump'];
    if (step === 2) code = ['right', 'right', 'jump'];
    if (step === 3) code = ['right', 'left', 'jump'];
    if (phase !== 'guess') {
      phase = 'play';
      testing = true;
    }
    renderUI();
  }

  function selectGuess(idx) {
    guessIdx = idx;
    phase = 'play';
    testing = step !== 2;
    tone(480, 0.08, 'sine', 0.09);
    renderUI();
  }

  function startTesting() {
    if (phase === 'guess') return;
    testing = true;
    editingLine = null;
    codeMsg.textContent = '';
    tone(520, 0.09, 'triangle', 0.1);
    renderUI();
  }

  function execAction(key) {
    if (phase === 'guess' || fallCooldown > 0) return;
    if (!testing) testing = true;

    const idx = key === 'right' ? 0 : key === 'left' ? 1 : 2;
    const act = code[idx];
    const prevX = x;

    if (act === 'right') {
      vx = 0.34;
      facing = 1;
      sfxStep();
      addPopup('噠噠！', x, y + 0.16, '#1f555c');
    } else if (act === 'left') {
      vx = -0.34;
      facing = -1;
      sfxStep();
      addPopup('噠噠！', x, y + 0.16, '#1f555c');
    } else if (act === 'jump') {
      if (y === 0) {
        vy = 0.72;
        vx = 0;
        sfxJump();
        addPopup('跳！', x, 0.22, '#2e8b57');
      }
    } else if (act === 'jumpRight') {
      if (y === 0) {
        vy = 0.76;
        vx = 0.42;
        facing = 1;
        sfxJump();
        addPopup('咻～跳！', x, 0.22, '#2e8b57');
      }
    } else {
      addPopup('……', x, y + 0.16, '#5e7376');
    }

    // Record test checklist result
    if (key === 'right') {
      tests.right = act === 'right';
      marks.push({ x: Math.min(0.85, prevX + 0.06), label: '→', ok: tests.right });
    } else if (key === 'left') {
      tests.left = act === 'left';
      if (!tests.left) {
        sfxBug();
        addPopup('？', x, y + 0.28, '#d94b4b');
      }
      marks.push({ x: prevX, label: '←', ok: tests.left });
    } else if (key === 'up') {
      tests.jump = act === 'jump' || act === 'jumpRight';
      marks.push({ x: prevX, label: '↑', ok: tests.jump });
    }

    checkCompletion();
    renderUI();
  }

  function checkCompletion() {
    if (step === 1) {
      if (tests.right !== null && tests.left !== null && tests.jump !== null && tests.left === false) {
        phase = 'done';
      }
    } else if (step === 2) {
      if (code[1] === 'left') {
        phase = 'done';
      }
    } else if (step === 3) {
      if (tests.right && tests.left && tests.jump && gotBone && code[2] === 'jumpRight') {
        phase = 'done';
      }
    }
  }

  function changeCodeLine(lineIdx, newAct) {
    if (phase === 'guess') return;
    if (step === 2 && lineIdx !== 1) {
      sfxBug();
      codeMsg.textContent = '這一行本來就是對的，再看看別的行。';
      editingLine = null;
      renderUI();
      return;
    }
    if (step === 3 && lineIdx !== 2) {
      sfxBug();
      codeMsg.textContent = '這一行本來就是對的，再看看別的行。';
      editingLine = null;
      renderUI();
      return;
    }

    code[lineIdx] = newAct;
    editingLine = null;
    codeMsg.textContent = '';

    if (step === 2 && lineIdx === 1 && newAct === 'left') {
      sfxFix();
      addPopup('喀！修好了', 0.5, 0.35, '#2e8b57');
      addBurst(0.5, 0.35, '#2e8b57', 14);
      phase = 'done';
    } else if (step === 3 && lineIdx === 2 && newAct === 'jumpRight') {
      sfxFix();
      addPopup('喀！改好第4行', 0.5, 0.35, '#2e8b57');
      addBurst(0.5, 0.35, '#2e8b57', 14);
      tests.jump = null; // invite re-test
    }
    renderUI();
  }

  function runDemo() {
    if (phase === 'guess') selectGuess(STEPS[step].ans);
    demoQueue = [];
    demoTimer = 0.15;
    if (step === 1) {
      resetActor();
      tests = { right: null, left: null, jump: null };
      testing = true;
      demoQueue = ['right', 'left', 'up'];
    } else if (step === 2) {
      editingLine = 1;
      renderUI();
      setTimeout(() => changeCodeLine(1, 'left'), 420);
    } else if (step === 3) {
      resetActor();
      tests = { right: null, left: null, jump: null };
      testing = true;
      if (code[2] !== 'jumpRight') {
        changeCodeLine(2, 'jumpRight');
      }
      demoQueue = ['left', 'right', 'up', 'right'];
    }
  }

  function renderCode() {
    codeList.innerHTML = '';
    const line1 = document.createElement('div');
    line1.className = 'code-line';
    line1.innerHTML = `<span class="ln-num">1</span><span class="blk-kw">重複執行：</span>`;
    codeList.appendChild(line1);

    for (let i = 0; i < 3; i++) {
      const ln = i + 2;
      const row = document.createElement('div');
      const editable = phase !== 'guess' && (step === 2 || step === 3);
      const isFixed = (step >= 2 && i === 1 && code[1] === 'left') || (step === 3 && i === 2 && code[2] === 'jumpRight');
      row.className = 'code-line' + (editable ? ' is-editable' : '') + (editingLine === i ? ' is-editing' : '') + (isFixed ? ' is-fixed' : '');
      row.tabIndex = 0;
      row.setAttribute('role', 'button');
      row.setAttribute('aria-label', `第 ${ln} 行：如果按下 ${KEY_GLYPH[i]}，就 ${ACT_LABEL[code[i]]}`);
      row.innerHTML = `
        <span class="ln-num">${ln}</span>
        <span>如果 按下</span>
        <span class="blk-key">${KEY_GLYPH[i]}</span>
        <span>，就</span>
        <span class="blk-act">${ACT_LABEL[code[i]]} ▾</span>
      `;
      const toggleEdit = () => {
        if (phase === 'guess') {
          codeMsg.textContent = '請先回答下方的猜一猜問題喔！';
          return;
        }
        if (step === 1) {
          codeMsg.textContent = '這一步先試玩測試，下一步再來改程式！';
          return;
        }
        codeMsg.textContent = '';
        editingLine = editingLine === i ? null : i;
        renderCode();
      };
      row.addEventListener('click', toggleEdit, { signal });
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleEdit();
        }
      }, { signal });
      codeList.appendChild(row);

      if (editingLine === i) {
        const menu = document.createElement('div');
        menu.className = 'act-menu';
        const opts = step === 3 ? ['right', 'left', 'jump', 'jumpRight', 'none'] : ['right', 'left', 'jump', 'none'];
        opts.forEach((opKey) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'ck-ui-choice' + (code[i] === opKey ? ' is-selected' : '');
          b.textContent = ACT_LABEL[opKey];
          b.addEventListener('click', (ev) => {
            ev.stopPropagation();
            changeCodeLine(i, opKey);
          }, { signal });
          menu.appendChild(b);
        });
        codeList.appendChild(menu);
      }
    }
  }

  function renderUI() {
    tabs.forEach((t) => {
      const s = Number(t.dataset.step);
      t.classList.toggle('is-active', s === step);
    });

    if (ctx.audio) {
      muteBtn.textContent = ctx.audio.enabled ? '🔊' : '🔇';
    }

    const info = STEPS[step];
    const locked = phase === 'guess';

    padBtns.forEach((b) => { b.disabled = locked || step === 2; });
    startBtns.forEach((b) => {
      b.disabled = locked || step === 2;
      b.classList.toggle('is-on', testing && !locked && step !== 2);
    });
    ctrlCard.classList.toggle('is-hidden', locked);

    prevBtn.disabled = step === 1;
    nextBtn.disabled = step === 3;

    // Build message card
    let html = `<div class="q-title">${info.q}</div><div class="choice-row">`;
    info.choices.forEach((c, i) => {
      const sel = guessIdx === i ? ' is-selected' : '';
      html += `<button type="button" class="ck-ui-choice${sel}" data-guess="${i}">${c}</button>`;
    });
    html += `</div>`;

    if (phase === 'play') {
      html += `<div class="status-tip">${info.tip}</div>`;
    } else if (phase === 'done') {
      const ok = guessIdx === info.ans;
      html += `<div class="res-box"><strong>${ok ? info.resOk : info.resNo}</strong><div class="quote-line">${info.quote}</div></div>`;
    }
    msgCard.innerHTML = html;

    msgCard.querySelectorAll('[data-guess]').forEach((btn) => {
      btn.addEventListener('click', () => selectGuess(Number(btn.dataset.guess)), { signal });
    });

    renderCode();
  }

  // Event bindings
  tabs.forEach((t) => {
    t.addEventListener('click', () => setupStep(Number(t.dataset.step)), { signal });
  });

  muteBtn.addEventListener('click', () => {
    if (ctx.audio) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      renderUI();
    }
  }, { signal });

  padBtns.forEach((b) => {
    b.addEventListener('click', () => execAction(b.dataset.act), { signal });
  });

  startBtns.forEach((b) => {
    b.addEventListener('click', startTesting, { signal });
  });

  demoBtn.addEventListener('click', runDemo, { signal });
  retryBtn.addEventListener('click', retryStep, { signal });
  prevBtn.addEventListener('click', () => { if (step > 1) setupStep(step - 1); }, { signal });
  nextBtn.addEventListener('click', () => { if (step < 3) setupStep(step + 1); }, { signal });

  root.addEventListener('keydown', (e) => {
    if (e.target && e.target.classList && e.target.classList.contains('code-line')) {
      if (e.key === 'Enter') return;
    }
    if (e.key === 'ArrowRight') { e.preventDefault(); execAction('right'); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); execAction('left'); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); execAction('up'); }
    else if (e.key === 'Enter' && document.activeElement === canvas) { e.preventDefault(); startTesting(); }
    else if (e.key === 'r' || e.key === 'R') { e.preventDefault(); retryStep(); }
  }, { signal });

  // Canvas sizing with ResizeObserver
  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    cssW = Math.max(260, Math.floor(rect.width - 12));
    cssH = Math.max(240, Math.min(340, Math.round(cssW * 0.58)));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = cssW * dpr;
    canvas.height = cssH * dpr;
    canvas.style.height = cssH + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  const ro = new ResizeObserver(resizeCanvas);
  ro.observe(canvas.parentElement);
  resizeCanvas();

  // Shared drawing helpers
  function roundRect(x0, y0, w, h, r) {
    g.beginPath();
    g.roundRect(x0, y0, w, h, r);
  }

  function drawPuppy(px, py, dir, bob) {
    g.save();
    g.translate(px, py);
    // Soft ground shadow
    g.fillStyle = 'rgba(31,52,54,0.18)';
    g.beginPath();
    g.ellipse(0, 2, 22, 6, 0, 0, Math.PI * 2);
    g.fill();

    g.scale(dir, 1);
    g.translate(0, -bob);

    // Wagging tail
    const wag = Math.sin(time * 10) * 0.35;
    g.save();
    g.translate(-18, -18);
    g.rotate(-0.5 + wag);
    g.fillStyle = '#9c5a2b';
    roundRect(-4, -14, 8, 16, 4);
    g.fill();
    g.restore();

    // Legs
    const stride = Math.sin(walkPhase) * 4;
    g.fillStyle = '#f5efe6';
    roundRect(-13 + stride, -10, 7, 11, 3);
    g.fill();
    roundRect(6 - stride, -10, 7, 11, 3);
    g.fill();

    // Body (white + brown patch)
    const bodyGrad = g.createLinearGradient(0, -28, 0, -6);
    bodyGrad.addColorStop(0, '#fffdf9');
    bodyGrad.addColorStop(1, '#e8dfd1');
    g.fillStyle = bodyGrad;
    roundRect(-19, -26, 36, 19, 9);
    g.fill();

    g.fillStyle = '#a86232';
    g.beginPath();
    g.ellipse(-4, -19, 10, 7, -0.2, 0, Math.PI * 2);
    g.fill();

    // Red collar + gold tag
    g.fillStyle = '#d9383a';
    roundRect(8, -26, 7, 16, 3);
    g.fill();
    g.fillStyle = '#f5c542';
    g.beginPath();
    g.arc(14, -12, 3.2, 0, Math.PI * 2);
    g.fill();

    // Head
    g.fillStyle = '#fffdf9';
    g.beginPath();
    g.arc(16, -29, 13, 0, Math.PI * 2);
    g.fill();

    // Brown ear
    g.fillStyle = '#8f4f24';
    roundRect(6, -37, 9, 16, 5);
    g.fill();

    // Eye (blinks periodically)
    const blink = (time % 3.6) > 3.45;
    g.fillStyle = '#1f3436';
    if (blink) {
      g.fillRect(19, -31, 5, 2);
    } else {
      g.beginPath();
      g.arc(21, -31, 2.5, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(22, -32, 0.9, 0, Math.PI * 2);
      g.fill();
    }

    // Nose
    g.fillStyle = '#2b211c';
    g.beginPath();
    g.arc(28, -27, 2.8, 0, Math.PI * 2);
    g.fill();

    g.restore();
  }

  function drawBone(bx, by) {
    g.save();
    g.translate(bx, by + Math.sin(time * 3.5) * 3);
    g.rotate(-0.2);
    g.fillStyle = 'rgba(31,52,54,0.14)';
    g.beginPath();
    g.ellipse(0, 14, 16, 4, 0, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = '#fff9ec';
    g.strokeStyle = '#d8c5a3';
    g.lineWidth = 1.5;
    roundRect(-13, -4, 26, 8, 3);
    g.fill();
    g.stroke();
    [[-13, -4], [-13, 4], [13, -4], [13, 4]].forEach(([cx, cy]) => {
      g.beginPath();
      g.arc(cx, cy, 4.5, 0, Math.PI * 2);
      g.fill();
      g.stroke();
    });
    g.restore();
  }

  function drawScene() {
    const w = cssW;
    const h = cssH;
    const roadY = Math.round(h * 0.76);

    // Sky gradient
    const sky = g.createLinearGradient(0, 0, 0, roadY);
    sky.addColorStop(0, '#bfe6f7');
    sky.addColorStop(1, '#eaf7fb');
    g.fillStyle = sky;
    g.fillRect(0, 0, w, roadY);

    // Drifting clouds
    g.fillStyle = 'rgba(255,255,255,0.85)';
    [0.18, 0.56, 0.86].forEach((base, i) => {
      const cx = ((base * w + time * (8 + i * 3)) % (w + 90)) - 45;
      const cy = h * (0.32 + (i % 2) * 0.08);
      g.beginPath();
      g.arc(cx, cy, 16, 0, Math.PI * 2);
      g.arc(cx + 15, cy - 4, 20, 0, Math.PI * 2);
      g.arc(cx + 32, cy, 15, 0, Math.PI * 2);
      g.fill();
    });

    // Soft distant hills
    g.fillStyle = '#b9dec9';
    g.beginPath();
    g.moveTo(0, roadY);
    g.quadraticCurveTo(w * 0.28, roadY - 52, w * 0.58, roadY);
    g.quadraticCurveTo(w * 0.82, roadY - 40, w, roadY);
    g.fill();

    // Grass & dirt path
    g.fillStyle = '#7cc48c';
    g.fillRect(0, roadY, w, h - roadY);
    const pathGrad = g.createLinearGradient(0, roadY + 4, 0, h);
    pathGrad.addColorStop(0, '#ebd3a7');
    pathGrad.addColorStop(1, '#d4b37f');
    g.fillStyle = pathGrad;
    g.fillRect(0, roadY + 6, w, h - roadY - 6);

    // Swaying grass tufts
    g.strokeStyle = '#4e9e63';
    g.lineWidth = 2;
    const sway = Math.sin(time * 2.5) * 2.5;
    [0.08, 0.34, 0.72, 0.93].forEach((gx) => {
      const px = gx * w;
      g.beginPath();
      g.moveTo(px, roadY + 5);
      g.lineTo(px - 3 + sway, roadY - 4);
      g.moveTo(px + 4, roadY + 5);
      g.lineTo(px + 6 + sway, roadY - 5);
      g.stroke();
    });

    // Pit in Step 3
    const pitX1 = 0.50;
    const pitX2 = 0.65;
    if (step === 3) {
      const px1 = pitX1 * w;
      const pw = (pitX2 - pitX1) * w;
      g.fillStyle = '#6e583b';
      roundRect(px1, roadY + 4, pw, h - roadY - 4, 6);
      g.fill();
      g.fillStyle = '#4d3b26';
      roundRect(px1 + 4, roadY + 10, pw - 8, h - roadY - 10, 4);
      g.fill();
    }

    // Persistent comparison marks
    marks.slice(-6).forEach((m) => {
      const mx = m.x * w;
      g.save();
      g.fillStyle = m.ok ? 'rgba(46,139,87,0.22)' : 'rgba(217,75,75,0.22)';
      g.beginPath();
      g.arc(mx, roadY + 18, 9, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = m.ok ? '#1f6e43' : '#b83232';
      g.font = 'bold 14px system-ui, sans-serif';
      g.textAlign = 'center';
      g.fillText(m.label, mx, roadY + 23);
      g.restore();
    });

    // Bone at right side & clear banner in sky when obtained
    const boneX = 0.84 * w;
    if (!gotBone) {
      drawBone(boneX, roadY - 6);
    } else {
      g.save();
      g.fillStyle = 'rgba(255,255,255,0.92)';
      const badgeW = 128;
      const badgeH = 28;
      const badgeX = Math.min(w - badgeW - 10, Math.max(10, boneX - badgeW / 2));
      const badgeY = Math.max(84, roadY - 78);
      roundRect(badgeX, badgeY, badgeW, badgeH, 14);
      g.fill();
      g.strokeStyle = '#9ad1b3';
      g.lineWidth = 1.5;
      g.stroke();

      g.fillStyle = '#2e8b57';
      g.font = 'bold 15px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('✓ 測試通過！', badgeX + badgeW / 2, badgeY + badgeH / 2 + 1);
      g.restore();
    }

    // Speed lines when moving horizontally
    if (Math.abs(vx) > 0.05 && !reducedMotion) {
      g.strokeStyle = 'rgba(255,255,255,0.8)';
      g.lineWidth = 2;
      const dir = Math.sign(vx);
      for (let i = 0; i < 3; i++) {
        const lx = x * w - dir * (26 + i * 7);
        const ly = roadY - 14 - y * h - i * 7;
        g.beginPath();
        g.moveTo(lx, ly);
        g.lineTo(lx - dir * 16, ly);
        g.stroke();
      }
    }

    // Kada puppy
    const bob = Math.abs(vx) > 0.02 && y === 0 ? Math.abs(Math.sin(walkPhase)) * 3 : 0;
    drawPuppy(x * w, roadY + 4 - y * h, facing, bob);

    // Checklist HUD at top of game screen (stacks into 3 lines on narrow screens)
    const items = [
      { key: 'right', text: '按 → 會往右' },
      { key: 'left', text: '按 ← 會往左' },
      { key: 'jump', text: '按 ↑ 會跳' }
    ];
    const padX = 8;
    const boxW = w - padX * 2;
    const narrow = w < 390;
    const hudH = narrow ? 66 : 34;

    g.fillStyle = 'rgba(255,255,255,0.92)';
    roundRect(padX, 8, boxW, hudH, 9);
    g.fill();
    g.strokeStyle = '#c5dce0';
    g.lineWidth = 1;
    g.stroke();

    g.textBaseline = 'middle';
    if (narrow) {
      g.font = 'bold 13px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'left';
      items.forEach((it, idx) => {
        const st = tests[it.key];
        const mark = st === true ? '☑' : st === false ? '☒' : '☐';
        g.fillStyle = st === true ? '#2e8b57' : st === false ? '#d94b4b' : '#1f3436';
        g.fillText(`${mark} ${it.text}`, padX + 12, 20 + idx * 20);
      });
    } else {
      const colW = boxW / 3;
      g.font = 'bold 14px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      items.forEach((it, idx) => {
        const st = tests[it.key];
        const mark = st === true ? '☑' : st === false ? '☒' : '☐';
        g.fillStyle = st === true ? '#2e8b57' : st === false ? '#d94b4b' : '#1f3436';
        g.fillText(`${mark} ${it.text}`, padX + colW * (idx + 0.5), 25);
      });
    }

    // Particles & popups
    particles.forEach((p) => {
      const a = 1 - p.age / p.maxAge;
      g.fillStyle = p.color;
      g.globalAlpha = Math.max(0, a);
      g.beginPath();
      g.arc(p.nx * w, roadY - p.ny * h, 4, 0, Math.PI * 2);
      g.fill();
      g.globalAlpha = 1;
    });

    popups.forEach((p) => {
      const a = 1 - p.age / p.maxAge;
      g.save();
      g.globalAlpha = Math.max(0, a);
      g.font = 'bold 16px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.fillStyle = p.color;
      g.fillText(p.text, p.nx * w, roadY - p.ny * h - p.age * 24);
      g.restore();
    });
  }

  // Fixed-step update via ctx.onTick
  ctx.onTick((dtMs) => {
    const dt = Math.min(0.05, dtMs / 1000);
    time += dt;

    if (demoQueue.length > 0) {
      demoTimer -= dt;
      if (demoTimer <= 0 && y === 0) {
        const nextAct = demoQueue.shift();
        execAction(nextAct);
        demoTimer = 0.62;
      }
    }

    if (fallCooldown > 0) {
      fallCooldown -= dt;
      if (fallCooldown <= 0) {
        resetActor();
        renderUI();
      }
    } else {
      // Horizontal motion
      if (Math.abs(vx) > 0.001) {
        x += vx * dt;
        walkPhase += dt * 18;
        if (y === 0) {
          vx *= Math.pow(0.015, dt);
          if (Math.abs(vx) < 0.02) vx = 0;
        }
      }
      x = Math.max(0.08, Math.min(0.90, x));

      // Vertical jump physics
      if (y > 0 || vy !== 0) {
        y += vy * dt;
        vy -= 2.1 * dt;
        if (y <= 0) {
          y = 0;
          vy = 0;
          vx = 0;
        }
      }

      // Pit check in Step 3
      if (step === 3 && y === 0 && x > 0.52 && x < 0.63 && fallCooldown === 0) {
        y = -0.06;
        vx = 0;
        fallCooldown = 0.75;
        sfxBug();
        addPopup('噗通～回起點再試！', 0.57, 0.14, '#d94b4b');
        codeMsg.textContent = '「跳」只會原地往上跳，跨不過小坑！點第 4 行改改看。';
      }

      // Bone pickup check
      if (!gotBone && x >= 0.79 && y <= 0.08) {
        gotBone = true;
        sfxWin();
        addBurst(0.84, 0.12, '#2e8b57', 18);
        addPopup('汪！太棒了！', 0.80, 0.34, '#2e8b57');
        checkCompletion();
        renderUI();
      }
    }

    particles.forEach((p) => {
      p.age += dt;
      p.nx += p.vx * dt;
      p.ny += p.vy * dt;
      p.vy -= 0.6 * dt;
    });
    particles = particles.filter((p) => p.age < p.maxAge);

    popups.forEach((p) => { p.age += dt; });
    popups = popups.filter((p) => p.age < p.maxAge);

    drawScene();
  });

  // Poster mode snapshot
  if (ctx.shot === 'poster') {
    step = 3;
    phase = 'play';
    guessIdx = 0;
    code = ['right', 'left', 'jumpRight'];
    tests = { right: true, left: true, jump: true };
    x = 0.58;
    y = 0.22;
    facing = 1;
    addPopup('咻～跳！', 0.58, 0.36, '#2e8b57');
    addBurst(0.84, 0.12, '#f5c542', 12);
  }

  renderUI();
  drawScene();

  // Test hook
  (window.__labs ||= {})['L4_debug'] = {
    setStep(n) { setupStep(Math.max(1, Math.min(3, Number(n) || 1))); },
    setParam(key, value) {
      if (key === 'code' && Array.isArray(value)) {
        code = value.slice(0, 3);
        checkCompletion();
        renderUI();
      } else if (key === 'line0' || key === 'line1' || key === 'line2') {
        changeCodeLine(Number(key.slice(4)), value);
      } else if (key === 'guess') {
        selectGuess(Number(value));
      } else if (key === 'x') {
        x = Number(value);
      }
    },
    run() { runDemo(); },
    state() {
      return {
        step,
        phase,
        code: [...code],
        tests: { ...tests },
        x: Number(x.toFixed(3)),
        gotBone,
        bugs: countBugs()
      };
    }
  };

  return {
    reset() {
      marks = [];
      particles = [];
      popups = [];
      setupStep(1);
    },
    destroy() {
      ro.disconnect();
    }
  };
}
