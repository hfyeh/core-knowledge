export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden;user-select:none}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.topbar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex-wrap:nowrap;gap:6px;flex:1;min-width:0}.ck-ui-tab{flex:1;min-width:0;min-height:44px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ck-ui-icon{flex:0 0 44px;width:44px;min-height:44px}.stage-wrap{position:relative;width:100%;border:1px solid var(--border);border-radius:14px;overflow:hidden;background:#eaf3f4;margin-bottom:10px}.stage-canvas{display:block;width:100%;touch-action:none;outline:none}.stage-canvas:focus-visible{box-shadow:inset 0 0 0 3px var(--primary)}.panels{display:grid;grid-template-columns:1.25fr 1fr;gap:10px;margin-bottom:10px}.card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:10px}.step-badge{display:inline-block;align-self:flex-start;background:var(--primary-soft);color:var(--primary);font-weight:700;font-size:13px;padding:3px 10px;border-radius:999px}.msg-text{margin:0;font-size:15px;line-height:1.55;font-weight:600}.sub-text{margin:0;font-size:14px;line-height:1.5;color:var(--ink)}.quote-box{margin:0;padding:8px 10px;background:var(--primary-soft);border-left:3px solid var(--primary);border-radius:8px;font-size:13px;line-height:1.5;color:var(--primary)}.choices{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{flex:1 1 120px;min-height:44px;white-space:nowrap}.ctrl-btns{display:flex;flex-direction:column;gap:8px}.ctrl-row{display:flex;flex-wrap:wrap;gap:8px}.ctrl-btns button{min-height:44px;flex:1 1 auto;white-space:nowrap}.hint-note{margin:0;font-size:13px;color:var(--muted);line-height:1.45}.matrix-wrap{margin-top:2px}.matrix-title{font-size:13px;font-weight:700;color:var(--primary);margin:0 0 6px 0}.compat-table{width:100%;border-collapse:collapse;font-size:13px;text-align:center;table-layout:fixed}.compat-table th,.compat-table td{border:1px solid var(--border);padding:5px 2px;height:30px}.compat-table th{background:var(--primary-soft);color:var(--primary);font-weight:700}.compat-table td.cell-ok{background:#e6f7ed;color:#15803d;font-weight:700}.compat-table td.cell-no{background:#fdecec;color:#b91c1c;font-weight:700}.ck-ui-nav{display:flex;justify-content:flex-end;align-items:center;gap:8px;width:100%}.ck-ui-prev,.ck-ui-next{min-height:44px;white-space:nowrap}.hidden{display:none !important}@media (max-width:559px){.panels{grid-template-columns:1fr}}@media (max-width:520px){.lab{padding:8px}.ck-ui-tab{font-size:12px;padding-left:4px;padding-right:4px}}";
export const html = "<div class=\"lab\"><div class=\"topbar\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\">① 一樣的血型</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\">② 選錯會怎樣</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\">③ 幫病人找血</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換音效\" title=\"切換音效\">🔊</button></div><div class=\"stage-wrap\"><canvas class=\"stage-canvas\" tabindex=\"0\" aria-label=\"輸血模擬病房：左邊是病人與血管放大鏡，右邊是血庫冰箱，可拖曳血袋到點滴架\"></canvas></div><div class=\"panels\"><div class=\"card msg-card\"><span class=\"step-badge\" data-badge>步驟 ①</span><p class=\"msg-text\" data-prompt></p><div class=\"choices\" data-choices></div><p class=\"sub-text hidden\" data-result></p><p class=\"quote-box hidden\" data-quote></p></div><div class=\"card ctrl-card\"><p class=\"hint-note\" data-ctrl-hint>先回答左邊的問題，再開始操作喔！</p><div class=\"ctrl-btns hidden\" data-ctrl-btns><button type=\"button\" class=\"ck-ui-op\" data-demo>示範</button><div class=\"ctrl-row\"><button type=\"button\" class=\"ck-ui-sec hidden\" data-next-patient>換一位病人</button><button type=\"button\" class=\"ck-ui-sec\" data-retry>再試一次</button></div></div><div class=\"matrix-wrap hidden\" data-matrix-wrap><p class=\"matrix-title\">輸血配對紀錄（列：病人／欄：血袋）</p><table class=\"compat-table\" aria-label=\"血型相容紀錄表\"><thead><tr><th>病人＼血袋</th><th>A</th><th>B</th><th>AB</th><th>O</th></tr></thead><tbody data-matrix-body></tbody></table></div></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div>";
export function mount(root, ctx) {
  const TYPES = ['A', 'B', 'AB', 'O'];
  const COMPAT = {
    A: ['A', 'O'],
    B: ['B', 'O'],
    AB: ['A', 'B', 'AB', 'O'],
    O: ['O']
  };
  const BAG_COLORS = {
    A: { main: '#e25555', dark: '#b83737', light: '#fde8e8' },
    B: { main: '#3b82f6', dark: '#1d4ed8', light: '#e8f1fe' },
    AB: { main: '#8b5cf6', dark: '#6d28d9', light: '#f1ebfe' },
    O: { main: '#10b981', dark: '#047857', light: '#e4f8f0' }
  };

  const STEPS = {
    1: {
      badge: '步驟 ① 一樣的血型',
      question: 'A 型的病人，給他 A 型的血會怎樣？',
      choices: ['沒問題', '會生病'],
      correctChoice: 0,
      playPrompt: '把血庫裡的「A 型」血袋拖到點滴架上，或按「示範」。',
      resultText: '血型一樣，新血液和身體的血合得來！',
      quote: ''
    },
    2: {
      badge: '步驟 ② 選錯會怎樣',
      question: '如果給 A 型病人 B 型的血呢？',
      choices: ['沒問題', '身體的血會攻擊新血液'],
      correctChoice: 1,
      playPrompt: '把血庫裡的「B 型」血袋拖到點滴架上看看。',
      resultText: '選錯血型，身體的血會攻擊新血液，讓人生病。所以醫生一定要先查血型！',
      quote: '課本說：「如果一個人輸入了錯誤血型的血液，其體內的血液會攻擊新血液並使人生病。」'
    },
    3: {
      badge: '步驟 ③ 幫每位病人找血',
      question: 'O 型的血可以給幾種血型的病人？',
      choices: ['1 種', '4 種'],
      correctChoice: 1,
      playPrompt: '幫每位病人掛上合得來的血袋（按「換一位病人」切換）。',
      resultText: 'O 型的血可以給四種血型的人，AB 型的病人可以接受四種血。健康的人去捐血，就能幫助需要血的人。',
      quote: '課本說：「健康的人可以捐血，以便為可能需要血液的人提供儲備。」'
    }
  };

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const st = {
    step: 1,
    phase: 'guess', // 'guess' | 'play' | 'anim' | 'done'
    guessIdx: null,
    patient: 'A',
    bag: null,
    selectedBag: 'A',
    result: null, // 'ok' | 'clump' | null
    grid: {},
    patientsDone: [],
    animTime: 0,
    clamped: false,
    softHint: ''
  };

  // Visual simulation entities
  let timeAcc = 0;
  let hostCells = [];
  let donorCells = [];
  let particles = [];
  let popups = [];
  let drag = { active: false, bag: null, x: 0, y: 0, pointerId: null };
  let layout = { w: 640, h: 360, narrow: false, bed: {}, stand: {}, mag: {}, fridge: {}, bags: {} };

  const q = (sel) => root.querySelector(sel);
  const canvas = q('.stage-canvas');
  const g = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = q('[data-mute]');
  const badgeEl = q('[data-badge]');
  const promptEl = q('[data-prompt]');
  const choicesEl = q('[data-choices]');
  const resultEl = q('[data-result]');
  const quoteEl = q('[data-quote]');
  const ctrlHintEl = q('[data-ctrl-hint]');
  const ctrlBtnsEl = q('[data-ctrl-btns]');
  const demoBtn = q('[data-demo]');
  const nextPatientBtn = q('[data-next-patient]');
  const retryBtn = q('[data-retry]');
  const matrixWrapEl = q('[data-matrix-wrap]');
  const matrixBodyEl = q('[data-matrix-body]');
  const prevBtn = q('[data-prev]');
  const nextBtn = q('[data-next]');

  // Web Audio synthesis
  function playTone(type) {
    const ac = ctx.audio && ctx.audio.context;
    if (!ac || !ctx.audio.enabled) return;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain);
    gain.connect(ac.destination);

    if (type === 'hang') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.12);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.start(now);
      osc.stop(now + 0.16);
    } else if (type === 'ok') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.1);
      osc.frequency.setValueAtTime(783.99, now + 0.2);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      osc.start(now);
      osc.stop(now + 0.45);
    } else if (type === 'clump') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.linearRampToValueAtTime(165, now + 0.28);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc.start(now);
      osc.stop(now + 0.34);
    } else if (type === 'clamp') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.08);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.start(now);
      osc.stop(now + 0.1);
    }
  }

  function isCompat(patient, bag) {
    return COMPAT[patient].includes(bag);
  }

  function allowedBagsForStep() {
    if (st.step === 1) return ['A'];
    if (st.step === 2) return ['B'];
    return TYPES;
  }

  function initCells() {
    hostCells = [];
    for (let i = 0; i < 8; i++) {
      hostCells.push({
        x: (i / 8) * 2 - 1,
        y: ((i * 37) % 100) / 100 * 1.3 - 0.65,
        spd: 0.32 + (i % 3) * 0.06,
        phase: i * 1.1
      });
    }
    donorCells = [];
    particles = [];
    popups = [];
  }

  function spawnPopup(text, x, y, color) {
    popups.push({ text, x, y, color, t: 0, dur: 1.4 });
  }

  function spawnSparkles(x, y, color, count = 10) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      const spd = 25 + Math.random() * 45;
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 2.5 + Math.random() * 2.5,
        color,
        t: 0,
        dur: 0.65
      });
    }
  }

  function startTransfusion(bagType) {
    if (st.phase === 'guess') return;
    const allowed = allowedBagsForStep();
    if (!allowed.includes(bagType)) {
      st.softHint = st.step === 1 ? '這一步先掛「A 型」血袋試試看！' : '這一步只能選「B 型」血袋喔！';
      updateUI();
      return;
    }
    st.softHint = '';
    st.bag = bagType;
    st.selectedBag = bagType;
    st.phase = 'anim';
    st.animTime = 0;
    st.clamped = false;
    const ok = isCompat(st.patient, bagType);
    st.result = ok ? 'ok' : 'clump';
    donorCells = [];
    for (let i = 0; i < 7; i++) {
      donorCells.push({
        x: -1.1 - i * 0.28,
        y: ((i * 53) % 100) / 100 * 1.1 - 0.55,
        spd: 0.42,
        angle: (i / 7) * Math.PI * 2,
        clumped: false
      });
    }
    playTone('hang');
    if (layout.stand && layout.stand.hookX) {
      spawnPopup('掛上！', layout.stand.hookX, layout.stand.hookY + 18, BAG_COLORS[bagType].dark);
    }
    updateUI();
  }

  function finishTransfusion() {
    st.phase = 'done';
    const ok = st.result === 'ok';
    if (st.step === 3 && st.bag) {
      st.grid[`${st.patient}-${st.bag}`] = ok;
      if (ok && !st.patientsDone.includes(st.patient)) {
        st.patientsDone.push(st.patient);
      }
    }
    if (layout.mag && layout.mag.cx) {
      const popY = layout.mag.cy + layout.mag.r * 0.46;
      if (ok) {
        playTone('ok');
        spawnPopup('合得來！', layout.mag.cx, popY, '#15803d');
        spawnSparkles(layout.mag.cx, layout.mag.cy, '#22c55e', 12);
      } else {
        playTone('clump');
        spawnPopup('凝集！', layout.mag.cx, popY, '#b91c1c');
      }
    }
    updateUI();
  }

  function setStep(n) {
    const stepNum = Math.max(1, Math.min(3, Number(n) || 1));
    st.step = stepNum;
    st.phase = 'guess';
    st.guessIdx = null;
    st.bag = null;
    st.result = null;
    st.animTime = 0;
    st.clamped = false;
    st.softHint = '';
    if (stepNum === 1) {
      st.patient = 'A';
      st.selectedBag = 'A';
    } else if (stepNum === 2) {
      st.patient = 'A';
      st.selectedBag = 'B';
    } else {
      st.patient = 'A';
      st.selectedBag = 'O';
    }
    initCells();
    updateUI();
  }

  function retryCurrent() {
    if (st.phase === 'guess') return;
    st.phase = 'play';
    st.bag = null;
    st.result = null;
    st.animTime = 0;
    st.clamped = false;
    st.softHint = '';
    initCells();
    updateUI();
  }

  function nextPatient() {
    if (st.step !== 3 || st.phase === 'guess') return;
    const idx = TYPES.indexOf(st.patient);
    st.patient = TYPES[(idx + 1) % TYPES.length];
    st.phase = 'play';
    st.bag = null;
    st.result = null;
    st.animTime = 0;
    st.clamped = false;
    st.softHint = '';
    initCells();
    updateUI();
  }

  function runDemo() {
    if (st.phase === 'guess') {
      st.guessIdx = STEPS[st.step].correctChoice;
      st.phase = 'play';
    }
    let demoBag = 'A';
    if (st.step === 1) demoBag = 'A';
    else if (st.step === 2) demoBag = 'B';
    else {
      // Pick first untested compatible bag, or 'O'
      const untested = COMPAT[st.patient].find(b => st.grid[`${st.patient}-${b}`] === undefined);
      demoBag = untested || COMPAT[st.patient][0];
    }
    startTransfusion(demoBag);
  }

  function renderMatrix() {
    let html = '';
    for (const p of TYPES) {
      const activeMark = st.step === 3 && st.patient === p ? '▶ ' : '';
      html += `<tr><th>${activeMark}${p} 型</th>`;
      for (const b of TYPES) {
        const val = st.grid[`${p}-${b}`];
        if (val === true) html += `<td class="cell-ok">✔</td>`;
        else if (val === false) html += `<td class="cell-no">✘</td>`;
        else html += `<td></td>`;
      }
      html += `</tr>`;
    }
    matrixBodyEl.innerHTML = html;
  }

  function updateUI() {
    tabBtns.forEach(btn => {
      const s = Number(btn.dataset.step);
      btn.classList.toggle('is-active', s === st.step);
      btn.setAttribute('aria-selected', s === st.step ? 'true' : 'false');
    });

    if (muteBtn && ctx.audio) {
      muteBtn.textContent = ctx.audio.enabled ? '🔊' : '🔇';
    }

    const spec = STEPS[st.step];
    badgeEl.textContent = spec.badge;

    // Choices
    choicesEl.innerHTML = '';
    spec.choices.forEach((label, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ck-ui-choice' + (st.guessIdx === idx ? ' is-selected' : '');
      btn.textContent = label;
      btn.addEventListener('click', () => {
        st.guessIdx = idx;
        if (st.phase === 'guess') st.phase = 'play';
        updateUI();
      }, { signal: ctx.signal });
      choicesEl.appendChild(btn);
    });

    // Prompts, results, controls
    const isGuess = st.phase === 'guess';
    ctrlHintEl.classList.toggle('hidden', !isGuess);
    ctrlBtnsEl.classList.toggle('hidden', isGuess);
    nextPatientBtn.classList.toggle('hidden', st.step !== 3);
    matrixWrapEl.classList.toggle('hidden', st.step !== 3);
    if (st.step === 3) renderMatrix();

    if (isGuess) {
      promptEl.textContent = spec.question;
      resultEl.classList.add('hidden');
      quoteEl.classList.add('hidden');
    } else if (st.step < 3) {
      if (st.phase === 'done') {
        const guessedRight = st.guessIdx === spec.correctChoice;
        const prefix = guessedRight ? '猜對了！' : '看看結果：';
        promptEl.textContent = spec.question;
        resultEl.textContent = prefix + spec.resultText;
        resultEl.classList.remove('hidden');
        if (spec.quote) {
          quoteEl.textContent = spec.quote;
          quoteEl.classList.remove('hidden');
        } else {
          quoteEl.classList.add('hidden');
        }
      } else {
        promptEl.textContent = st.softHint || spec.playPrompt;
        resultEl.classList.add('hidden');
        quoteEl.classList.add('hidden');
      }
    } else {
      // Step 3
      const doneCount = st.patientsDone.length;
      if (doneCount >= 4) {
        const guessedRight = st.guessIdx === spec.correctChoice;
        const prefix = guessedRight ? '猜對了！' : '看看紀錄表：';
        promptEl.textContent = `太棒了！四位病人都找到合得來的血了（4/4）！`;
        resultEl.textContent = prefix + spec.resultText;
        resultEl.classList.remove('hidden');
        quoteEl.textContent = spec.quote;
        quoteEl.classList.remove('hidden');
      } else {
        let statusLine = `現在病人是「${st.patient} 型」，幫他找合得來的血！（已完成 ${doneCount}/4 位）`;
        if (st.phase === 'done') {
          statusLine = st.result === 'ok'
            ? `${st.patient} 型病人接受了 ${st.bag} 型血，合得來！按「換一位病人」繼續（已完成 ${doneCount}/4 位）。`
            : `${st.patient} 型病人和 ${st.bag} 型血合不來，血管裡凝集了！再試另一袋看看。`;
        }
        promptEl.textContent = statusLine;
        resultEl.classList.add('hidden');
        quoteEl.classList.add('hidden');
      }
    }

    prevBtn.disabled = st.step === 1;
    nextBtn.disabled = st.step === 3;
  }

  // Geometry computation for responsive layout
  function computeLayout(w, h) {
    const narrow = w < 560;
    layout = { w, h, narrow, bed: {}, stand: {}, mag: {}, fridge: {}, bags: {} };

    if (!narrow) {
      // 16:9 side-by-side layout
      const bedW = w * 0.44;
      const bedH = h * 0.56;
      const bedX = w * 0.04;
      const bedY = h * 0.34;
      layout.bed = { x: bedX, y: bedY, w: bedW, h: bedH };

      const hookX = bedX + bedW * 0.86;
      const hookY = h * 0.24;
      layout.stand = {
        poleX: hookX + 18,
        topY: h * 0.14,
        botY: bedY + bedH,
        hookX,
        hookY,
        armX: bedX + bedW * 0.64,
        armY: bedY + bedH * 0.52
      };

      const magR = Math.min(w * 0.115, h * 0.24);
      layout.mag = {
        cx: bedX + bedW * 0.34,
        cy: bedY - magR * 0.35,
        r: Math.max(46, magR)
      };

      const frW = w * 0.31;
      const frH = h * 0.78;
      const frX = w * 0.65;
      const frY = h * 0.13;
      layout.fridge = { x: frX, y: frY, w: frW, h: frH };

      const bagW = Math.max(46, (frW - 36) / 2);
      const bagH = Math.max(58, (frH - 64) / 2);
      TYPES.forEach((t, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        layout.bags[t] = {
          x: frX + 14 + col * (bagW + 10),
          y: frY + 42 + row * (bagH + 12),
          w: bagW,
          h: bagH
        };
      });
    } else {
      // Stacked layout for <560px (e.g. 375px): top bed+stand+magnifier, bottom blood bank fridge
      const topH = h * 0.62;
      const bedW = w * 0.56;
      const bedH = topH * 0.56;
      const bedX = w * 0.04;
      const bedY = topH * 0.38;
      layout.bed = { x: bedX, y: bedY, w: bedW, h: bedH };

      const hookX = bedX + bedW * 0.86;
      const hookY = topH * 0.24;
      layout.stand = {
        poleX: hookX + 14,
        topY: topH * 0.12,
        botY: bedY + bedH,
        hookX,
        hookY,
        armX: bedX + bedW * 0.64,
        armY: bedY + bedH * 0.52
      };

      const magR = Math.min(w * 0.16, topH * 0.25);
      layout.mag = {
        cx: w * 0.81,
        cy: topH * 0.54,
        r: Math.max(44, magR)
      };

      const frX = w * 0.04;
      const frY = topH + 8;
      const frW = w * 0.92;
      const frH = h - frY - 8;
      layout.fridge = { x: frX, y: frY, w: frW, h: frH };

      const gap = 10;
      const bagW = Math.max(48, (frW - 24 - gap * 3) / 4);
      const bagH = Math.max(56, frH - 46);
      TYPES.forEach((t, i) => {
        layout.bags[t] = {
          x: frX + 12 + i * (bagW + gap),
          y: frY + 34,
          w: bagW,
          h: bagH
        };
      });
    }
  }

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const cssW = Math.max(300, Math.round(rect.width));
    const rawH = cssW < 560 ? Math.round(cssW * 1.12) : Math.round(cssW * 9 / 16);
    const cssH = Math.max(240, Math.min(520, rawH));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.style.height = cssH + 'px';
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    computeLayout(cssW, cssH);
  }

  // Shared drawing helpers
  function roundRect(ctx2, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx2.beginPath();
    ctx2.moveTo(x + rad, y);
    ctx2.arcTo(x + w, y, x + w, y + h, rad);
    ctx2.arcTo(x + w, y + h, x, y + h, rad);
    ctx2.arcTo(x, y + h, x, y, rad);
    ctx2.arcTo(x, y, x + w, y, rad);
    ctx2.closePath();
  }

  function drawBloodBag(x, y, w, h, type, opts = {}) {
    const col = BAG_COLORS[type];
    g.save();
    if (opts.dim) g.globalAlpha = 0.35;

    // Soft drop shadow
    g.fillStyle = 'rgba(20, 45, 50, 0.14)';
    roundRect(g, x + 2, y + 4, w, h, 10);
    g.fill();

    // Top hanger loop
    g.strokeStyle = '#94a3b8';
    g.lineWidth = 2.5;
    g.beginPath();
    g.arc(x + w / 2, y - 2, 6, Math.PI, 0);
    g.stroke();

    // Plastic pouch outer
    const grad = g.createLinearGradient(x, y, x + w, y + h);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(1, '#e2eef0');
    g.fillStyle = grad;
    g.strokeStyle = opts.selected ? '#1f555c' : '#9ab4b8';
    g.lineWidth = opts.selected ? 3 : 1.5;
    roundRect(g, x, y, w, h, 10);
    g.fill();
    g.stroke();

    // Inner blood fill
    const fillRatio = opts.fillRatio !== undefined ? opts.fillRatio : 0.78;
    const pad = 4;
    const innerH = (h - pad * 2) * fillRatio;
    const innerY = y + h - pad - innerH;
    const bGrad = g.createLinearGradient(x, innerY, x, y + h - pad);
    bGrad.addColorStop(0, '#ef4444');
    bGrad.addColorStop(1, '#b91c1c');
    g.fillStyle = bGrad;
    roundRect(g, x + pad, innerY, w - pad * 2, innerH, 7);
    g.fill();

    // Glossy highlight on pouch
    g.fillStyle = 'rgba(255,255,255,0.32)';
    roundRect(g, x + 6, y + 6, 5, h - 14, 3);
    g.fill();

    // Type badge
    const badgeW = Math.min(w - 10, 42);
    const badgeH = 24;
    const bx = x + (w - badgeW) / 2;
    const by = y + (h - badgeH) / 2;
    g.fillStyle = col.main;
    roundRect(g, bx, by, badgeW, badgeH, 6);
    g.fill();

    g.fillStyle = '#ffffff';
    g.font = 'bold 14px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(type, bx + badgeW / 2, by + badgeH / 2 + 1);

    // Bottom port
    g.fillStyle = '#cbd5e1';
    g.fillRect(x + w / 2 - 3, y + h, 6, 5);
    g.restore();
  }

  function drawRBC(x, y, r, isDonor) {
    g.save();
    g.translate(x, y);
    const grad = g.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r);
    if (isDonor) {
      grad.addColorStop(0, '#ff8a80');
      grad.addColorStop(0.7, '#ef4444');
      grad.addColorStop(1, '#b91c1c');
    } else {
      grad.addColorStop(0, '#f87171');
      grad.addColorStop(0.7, '#dc2626');
      grad.addColorStop(1, '#991b1b');
    }
    g.fillStyle = grad;
    g.beginPath();
    g.arc(0, 0, r, 0, Math.PI * 2);
    g.fill();

    // Biconcave center dimple
    g.fillStyle = 'rgba(127, 29, 29, 0.32)';
    g.beginPath();
    g.arc(0, 0, r * 0.45, 0, Math.PI * 2);
    g.fill();

    // Rim highlight
    g.strokeStyle = isDonor ? 'rgba(255, 255, 255, 0.75)' : 'rgba(255, 220, 220, 0.45)';
    g.lineWidth = 1.4;
    g.beginPath();
    g.arc(-r * 0.15, -r * 0.15, r * 0.72, Math.PI * 1.1, Math.PI * 1.7);
    g.stroke();
    g.restore();
  }

  function drawAntibody(x, y, ang) {
    g.save();
    g.translate(x, y);
    g.rotate(ang);
    g.strokeStyle = '#f59e0b';
    g.lineWidth = 2.4;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(0, -8);
    g.moveTo(0, -8);
    g.lineTo(-5, -13);
    g.moveTo(0, -8);
    g.lineTo(5, -13);
    g.stroke();
    g.restore();
  }

  function drawBackground() {
    const { w, h, narrow } = layout;
    // Soft hospital wall gradient
    const wallGrad = g.createLinearGradient(0, 0, 0, h);
    wallGrad.addColorStop(0, '#eef7f8');
    wallGrad.addColorStop(0.78, '#dfeff1');
    wallGrad.addColorStop(0.78, '#cde2e5');
    wallGrad.addColorStop(1, '#bfd8dc');
    g.fillStyle = wallGrad;
    g.fillRect(0, 0, w, h);

    // Subtle window on upper-left wall
    const winW = narrow ? 76 : 110;
    const winH = narrow ? 54 : 76;
    const winX = w * 0.06;
    const winY = h * 0.06;
    g.fillStyle = '#d8f1ff';
    roundRect(g, winX, winY, winW, winH, 8);
    g.fill();
    g.strokeStyle = '#ffffff';
    g.lineWidth = 3;
    g.stroke();

    // Gentle drifting cloud inside window
    g.save();
    roundRect(g, winX, winY, winW, winH, 8);
    g.clip();
    const cloudOffset = reducedMotion ? 0 : ((timeAcc * 6) % (winW + 40)) - 20;
    g.fillStyle = 'rgba(255,255,255,0.85)';
    g.beginPath();
    g.arc(winX + cloudOffset, winY + winH * 0.45, 11, 0, Math.PI * 2);
    g.arc(winX + cloudOffset + 12, winY + winH * 0.42, 14, 0, Math.PI * 2);
    g.arc(winX + cloudOffset + 25, winY + winH * 0.47, 10, 0, Math.PI * 2);
    g.fill();
    g.restore();

    // Window crossbars
    g.strokeStyle = '#ffffff';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(winX + winW / 2, winY);
    g.lineTo(winX + winW / 2, winY + winH);
    g.moveTo(winX, winY + winH / 2);
    g.lineTo(winX + winW, winY + winH / 2);
    g.stroke();
  }

  function drawBedAndPatient() {
    const { bed, stand, narrow } = layout;
    const breathe = reducedMotion ? 0 : Math.sin(timeAcc * 2.2) * 1.6;
    const blink = !reducedMotion && (timeAcc % 4.2) > 4.02;

    // Bed frame & headboard
    g.fillStyle = '#7ea8ae';
    roundRect(g, bed.x, bed.y - 16, 12, bed.h + 24, 6);
    g.fill();
    roundRect(g, bed.x + bed.w - 10, bed.y + 6, 10, bed.h + 2, 5);
    g.fill();

    // Mattress
    g.fillStyle = '#ffffff';
    roundRect(g, bed.x + 8, bed.y + bed.h * 0.38, bed.w - 14, bed.h * 0.44, 10);
    g.fill();
    g.strokeStyle = '#b8d4d8';
    g.lineWidth = 1.5;
    g.stroke();

    // Pillow
    g.fillStyle = '#f1f8f9';
    roundRect(g, bed.x + 14, bed.y + bed.h * 0.24, 44, 24, 10);
    g.fill();

    // Patient head
    const headX = bed.x + 38;
    const headY = bed.y + bed.h * 0.26 + breathe * 0.4;
    g.fillStyle = '#fde0c8';
    g.beginPath();
    g.arc(headX, headY, 20, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#e5b899';
    g.lineWidth = 1.5;
    g.stroke();

    // Cute hair cap
    g.fillStyle = '#4a3b32';
    g.beginPath();
    g.arc(headX, headY - 3, 20, Math.PI * 1.05, Math.PI * 1.95);
    g.fill();

    // Eyes
    g.strokeStyle = '#2d241e';
    g.fillStyle = '#2d241e';
    g.lineWidth = 2;
    if (blink) {
      g.beginPath();
      g.moveTo(headX - 8, headY - 1);
      g.lineTo(headX - 3, headY - 1);
      g.moveTo(headX + 3, headY - 1);
      g.lineTo(headX + 8, headY - 1);
      g.stroke();
    } else {
      g.beginPath();
      g.arc(headX - 5.5, headY - 1, 2.1, 0, Math.PI * 2);
      g.arc(headX + 5.5, headY - 1, 2.1, 0, Math.PI * 2);
      g.fill();
    }

    // Expression based on transfusion state
    const isOk = st.result === 'ok' && (st.phase === 'done' || st.animTime > 1.2);
    const isClump = st.result === 'clump' && (st.phase === 'done' || st.animTime > 0.9);
    g.beginPath();
    if (isOk) {
      // Comfortable smile + rosy cheeks
      g.fillStyle = 'rgba(244, 114, 114, 0.35)';
      g.beginPath();
      g.arc(headX - 10, headY + 4, 3.5, 0, Math.PI * 2);
      g.arc(headX + 10, headY + 4, 3.5, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#c2410c';
      g.beginPath();
      g.arc(headX, headY + 4, 6, 0.15 * Math.PI, 0.85 * Math.PI);
      g.stroke();
    } else if (isClump) {
      // Mild worried frown (not exaggerated)
      g.strokeStyle = '#64748b';
      g.beginPath();
      g.arc(headX, headY + 11, 5.5, 1.15 * Math.PI, 1.85 * Math.PI);
      g.stroke();
    } else {
      // Calm waiting gentle smile
      g.strokeStyle = '#7c5c48';
      g.beginPath();
      g.arc(headX, headY + 5, 4.5, 0.15 * Math.PI, 0.85 * Math.PI);
      g.stroke();
    }

    // Blanket over body
    const blGrad = g.createLinearGradient(bed.x + 48, bed.y + bed.h * 0.25, bed.x + bed.w - 12, bed.y + bed.h * 0.78);
    blGrad.addColorStop(0, '#9bd0d6');
    blGrad.addColorStop(1, '#73b5bd');
    g.fillStyle = blGrad;
    roundRect(g, bed.x + 50, bed.y + bed.h * 0.26 - breathe * 0.5, bed.w - 62, bed.h * 0.52 + breathe * 0.5, 12);
    g.fill();

    // Patient arm resting outside blanket for IV tube
    g.fillStyle = '#fde0c8';
    roundRect(g, stand.armX - 16, stand.armY - 7, 26, 13, 6);
    g.fill();

    // Bed-side blood type plaque (hung on lower headboard rail, clear of magnifier)
    const tagW = 62;
    const tagH = 28;
    const tagX = narrow ? bed.x - 4 : bed.x + 14;
    const tagY = narrow ? bed.y - 44 : bed.y + bed.h - 32;
    g.fillStyle = '#ffffff';
    g.strokeStyle = BAG_COLORS[st.patient].main;
    g.lineWidth = 2.5;
    roundRect(g, tagX, tagY, tagW, tagH, 8);
    g.fill();
    g.stroke();
    g.fillStyle = BAG_COLORS[st.patient].dark;
    g.font = 'bold 14px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(`${st.patient} 型`, tagX + tagW / 2, tagY + tagH / 2 + 1);

    // IV Stand
    g.strokeStyle = '#64748b';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(stand.poleX, stand.topY);
    g.lineTo(stand.poleX, stand.botY + 6);
    g.moveTo(stand.poleX - 16, stand.botY + 6);
    g.lineTo(stand.poleX + 16, stand.botY + 6);
    g.moveTo(stand.poleX, stand.topY + 8);
    g.lineTo(stand.hookX, stand.topY + 8);
    g.lineTo(stand.hookX, stand.hookY);
    g.stroke();

    // Drop target ring on IV hook when dragging or playing
    if (st.phase === 'play' || drag.active) {
      g.save();
      g.strokeStyle = drag.active ? '#10b981' : '#1f555c';
      g.setLineDash([4, 4]);
      g.lineWidth = 2;
      roundRect(g, stand.hookX - 24, stand.hookY + 2, 48, 62, 10);
      g.stroke();
      if (!st.bag) {
        g.fillStyle = '#1f555c';
        g.font = 'bold 13px system-ui, "Noto Sans TC", sans-serif';
        g.textAlign = 'center';
        g.fillText('掛這裡', stand.hookX, stand.hookY + 34);
      }
      g.restore();
    }

    // Hung bag on IV stand
    if (st.bag) {
      const drain = st.phase === 'anim' ? Math.min(0.35, st.animTime * 0.12) : (st.phase === 'done' ? 0.35 : 0);
      drawBloodBag(stand.hookX - 22, stand.hookY + 4, 44, 56, st.bag, { fillRatio: 0.8 - drain });
    }

    // IV Tube from hook/bag to patient arm
    const tubeStartY = st.bag ? stand.hookY + 64 : stand.hookY + 12;
    g.strokeStyle = st.bag ? '#ef4444' : '#94a3b8';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(stand.hookX, tubeStartY);
    g.bezierCurveTo(stand.hookX, stand.armY + 16, stand.armX + 12, stand.armY + 16, stand.armX, stand.armY);
    g.stroke();

    // Flowing drop pulse inside tube during active transfusion
    if (st.phase === 'anim' && !st.clamped) {
      const p = (timeAcc * 1.4) % 1;
      const tx = stand.hookX + (stand.armX - stand.hookX) * p;
      const ty = tubeStartY + (stand.armY - tubeStartY) * p + Math.sin(p * Math.PI) * 10;
      g.fillStyle = '#fca5a5';
      g.beginPath();
      g.arc(tx, ty, 3.5, 0, Math.PI * 2);
      g.fill();
    }

    // IV Clamp at 2.0s when incompatible
    if (st.clamped) {
      const cx = (stand.hookX + stand.armX) * 0.52;
      const cy = (tubeStartY + stand.armY) * 0.56 + 6;
      g.fillStyle = '#f59e0b';
      g.strokeStyle = '#92400e';
      g.lineWidth = 1.5;
      roundRect(g, cx - 10, cy - 6, 20, 12, 3);
      g.fill();
      g.stroke();
      g.fillStyle = '#92400e';
      g.font = 'bold 13px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.fillText('已夾住停止', cx + 14, cy + 1);
      g.textBaseline = 'alphabetic';
    }
  }

  function drawMagnifier() {
    const { cx, cy, r } = layout.mag;
    const { stand } = layout;

    // Connector line from arm to magnifier
    g.strokeStyle = 'rgba(31, 85, 92, 0.35)';
    g.lineWidth = 2;
    g.setLineDash([4, 3]);
    g.beginPath();
    g.moveTo(stand.armX, stand.armY);
    g.lineTo(cx, cy + r);
    g.stroke();
    g.setLineDash([]);

    // Magnifier glass interior (blood vessel plasma)
    g.save();
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.clip();

    const pGrad = g.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
    pGrad.addColorStop(0, '#ffe4e6');
    pGrad.addColorStop(1, '#fecdd3');
    g.fillStyle = pGrad;
    g.fillRect(cx - r, cy - r, r * 2, r * 2);

    // Vessel wall top & bottom curves
    g.fillStyle = '#fda4af';
    g.fillRect(cx - r, cy - r, r * 2, r * 0.22);
    g.fillRect(cx - r, cy + r * 0.78, r * 2, r * 0.22);

    // Host RBCs
    const cellR = Math.max(7, r * 0.14);
    for (const c of hostCells) {
      drawRBC(cx + c.x * (r * 0.78), cy + c.y * (r * 0.5), cellR, false);
    }

    // Donor RBCs & Antibodies
    const isClump = st.result === 'clump';
    for (let i = 0; i < donorCells.length; i++) {
      const dc = donorCells[i];
      const dx = cx + dc.x * (r * 0.78);
      const dy = cy + dc.y * (r * 0.5);
      if (dx > cx - r - 12 && dx < cx + r + 12) {
        drawRBC(dx, dy, cellR, true);
        if (isClump && dc.clumped) {
          drawAntibody(dx + cellR * 0.7, dy - cellR * 0.7, 0.7);
          drawAntibody(dx - cellR * 0.7, dy + cellR * 0.7, -2.4);
        }
      }
    }

    // Status icon overlay inside magnifier
    if (st.result === 'ok' && (st.phase === 'done' || st.animTime > 1.3)) {
      g.fillStyle = 'rgba(22, 163, 74, 0.9)';
      g.beginPath();
      g.arc(cx + r * 0.52, cy - r * 0.45, 13, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#ffffff';
      g.lineWidth = 2.8;
      g.beginPath();
      g.moveTo(cx + r * 0.52 - 5, cy - r * 0.45);
      g.lineTo(cx + r * 0.52 - 1, cy - r * 0.45 + 4);
      g.lineTo(cx + r * 0.52 + 6, cy - r * 0.45 - 4);
      g.stroke();
    } else if (st.result === 'clump' && (st.phase === 'done' || st.animTime > 1.0)) {
      g.fillStyle = 'rgba(220, 38, 38, 0.92)';
      g.beginPath();
      g.arc(cx + r * 0.52, cy - r * 0.45, 13, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.font = 'bold 16px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('!', cx + r * 0.52, cy - r * 0.45 + 1);
    }
    g.restore();

    // Magnifier metallic rim
    g.strokeStyle = '#1f555c';
    g.lineWidth = 4;
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.stroke();

    // Label pill
    g.fillStyle = '#1f555c';
    roundRect(g, cx - 34, cy + r - 10, 68, 20, 10);
    g.fill();
    g.fillStyle = '#ffffff';
    g.font = 'bold 13px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('血管裡', cx, cy + r);
  }

  function drawBloodBank() {
    const { fridge, bags } = layout;
    // Fridge body
    const fGrad = g.createLinearGradient(fridge.x, fridge.y, fridge.x + fridge.w, fridge.y + fridge.h);
    fGrad.addColorStop(0, '#f8fcfd');
    fGrad.addColorStop(1, '#dcebef');
    g.fillStyle = fGrad;
    g.strokeStyle = '#7ea8ae';
    g.lineWidth = 2.5;
    roundRect(g, fridge.x, fridge.y, fridge.w, fridge.h, 14);
    g.fill();
    g.stroke();

    // Header bar
    g.fillStyle = '#1f555c';
    roundRect(g, fridge.x + 6, fridge.y + 6, fridge.w - 12, 24, 8);
    g.fill();
    g.fillStyle = '#ffffff';
    g.font = 'bold 13px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('血庫（拖血袋到點滴架）', fridge.x + fridge.w / 2, fridge.y + 18);

    const allowed = allowedBagsForStep();
    const locked = st.phase === 'guess';

    TYPES.forEach((t, idx) => {
      const b = bags[t];
      const isDim = locked || !allowed.includes(t);
      const isSel = !locked && st.selectedBag === t;
      drawBloodBag(b.x, b.y, b.w, b.h, t, { dim: isDim, selected: isSel });

      // Key hint badge (1-4)
      if (!isDim) {
        g.fillStyle = 'rgba(31, 85, 92, 0.85)';
        roundRect(g, b.x + 2, b.y + 2, 16, 16, 4);
        g.fill();
        g.fillStyle = '#ffffff';
        g.font = 'bold 11px system-ui, sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(String(idx + 1), b.x + 10, b.y + 10);
      }
    });
  }

  function drawEffects() {
    // Sparkles
    for (const p of particles) {
      const alpha = Math.max(0, 1 - p.t / p.dur);
      g.fillStyle = p.color;
      g.globalAlpha = alpha;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;

    // Popups
    for (const pop of popups) {
      const prog = pop.t / pop.dur;
      const scale = prog < 0.2 ? 0.7 + (prog / 0.2) * 0.4 : 1.1 - (prog - 0.2) * 0.15;
      const alpha = prog > 0.7 ? Math.max(0, (1 - prog) / 0.3) : 1;
      const drawY = Math.max(18, pop.y - prog * 10);
      g.save();
      g.globalAlpha = alpha;
      g.translate(pop.x, drawY);
      g.scale(scale, scale);
      g.font = 'bold 16px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineWidth = 4;
      g.strokeStyle = '#ffffff';
      g.strokeText(pop.text, 0, 0);
      g.fillStyle = pop.color;
      g.fillText(pop.text, 0, 0);
      g.restore();
    }

    // Dragging ghost bag
    if (drag.active && drag.bag) {
      drawBloodBag(drag.x - 24, drag.y - 30, 48, 60, drag.bag, { selected: true });
    }
  }

  function render() {
    drawBackground();
    drawBedAndPatient();
    drawMagnifier();
    drawBloodBank();
    drawEffects();
  }

  function tick(dtMs) {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    timeAcc += dt;

    // Host cells gently circulate
    for (const c of hostCells) {
      c.x += c.spd * dt;
      if (c.x > 1.15) c.x = -1.15;
    }

    // Active transfusion animation (3.0s)
    if (st.phase === 'anim') {
      st.animTime += dt;
      if (st.result === 'clump' && st.animTime >= 2.0 && !st.clamped) {
        st.clamped = true;
        playTone('clamp');
        if (layout.stand && layout.stand.hookX) {
          spawnPopup('喀！停止輸血', (layout.stand.hookX + layout.stand.armX) * 0.5, layout.stand.armY - 14, '#b45309');
        }
      }

      const isClump = st.result === 'clump';
      for (let i = 0; i < donorCells.length; i++) {
        const dc = donorCells[i];
        if (!isClump) {
          dc.x += dc.spd * dt;
          if (dc.x > 1.15) dc.x = -1.15;
        } else {
          // Move into vessel then clump together around center
          if (dc.x < -0.15 && !dc.clumped) {
            dc.x += dc.spd * dt;
          } else {
            dc.clumped = true;
            const targetX = Math.cos(dc.angle) * 0.22;
            const targetY = Math.sin(dc.angle) * 0.22;
            dc.x += (targetX - dc.x) * Math.min(1, dt * 4);
            dc.y += (targetY - dc.y) * Math.min(1, dt * 4);
          }
        }
      }

      if (st.animTime >= 3.0) {
        finishTransfusion();
      }
    } else if (st.phase === 'done' && st.result === 'ok') {
      // Keep donor cells smoothly flowing with host cells
      for (const dc of donorCells) {
        dc.x += dc.spd * dt;
        if (dc.x > 1.15) dc.x = -1.15;
      }
    }

    // Update particles & popups
    particles = particles.filter(p => {
      p.t += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      return p.t < p.dur;
    });
    popups = popups.filter(pop => {
      pop.t += dt;
      return pop.t < pop.dur;
    });

    render();
  }

  // Pointer drag interactions
  function getCanvasPos(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (st.phase === 'guess') return;
    const pos = getCanvasPos(e);
    const allowed = allowedBagsForStep();
    for (const t of TYPES) {
      const b = layout.bags[t];
      if (!b) continue;
      if (pos.x >= b.x - 6 && pos.x <= b.x + b.w + 6 && pos.y >= b.y - 6 && pos.y <= b.y + b.h + 6) {
        st.selectedBag = t;
        if (!allowed.includes(t)) {
          st.softHint = st.step === 1 ? '這一步先掛「A 型」血袋試試看！' : '這一步只能選「B 型」血袋喔！';
          updateUI();
          return;
        }
        drag = { active: true, bag: t, x: pos.x, y: pos.y, pointerId: e.pointerId };
        canvas.setPointerCapture(e.pointerId);
        updateUI();
        return;
      }
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', (e) => {
    if (!drag.active || e.pointerId !== drag.pointerId) return;
    const pos = getCanvasPos(e);
    drag.x = pos.x;
    drag.y = pos.y;
  }, { signal: ctx.signal });

  function endDrag(e) {
    if (!drag.active || e.pointerId !== drag.pointerId) return;
    const pos = getCanvasPos(e);
    const { hookX, hookY } = layout.stand;
    const bagType = drag.bag;
    drag.active = false;
    drag.bag = null;
    // Generous drop zone around IV stand / left half
    const nearStand = Math.hypot(pos.x - hookX, pos.y - (hookY + 32)) < 95 ||
      (!layout.narrow && pos.x < layout.w * 0.58) ||
      (layout.narrow && pos.y < layout.h * 0.62);
    if (nearStand && bagType) {
      startTransfusion(bagType);
    }
  }
  canvas.addEventListener('pointerup', endDrag, { signal: ctx.signal });
  canvas.addEventListener('pointercancel', endDrag, { signal: ctx.signal });

  // Keyboard shortcuts
  root.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    const key = e.key.toLowerCase();
    if (['1', '2', '3', '4'].includes(key)) {
      if (st.phase === 'guess') return;
      const idx = Number(key) - 1;
      const bagType = TYPES[idx];
      st.selectedBag = bagType;
      updateUI();
      e.preventDefault();
    } else if (e.key === 'Enter' && document.activeElement === canvas) {
      if (st.phase !== 'guess' && st.selectedBag) {
        startTransfusion(st.selectedBag);
        e.preventDefault();
      }
    } else if (key === 'n') {
      if (st.step === 3 && st.phase !== 'guess') {
        nextPatient();
        e.preventDefault();
      }
    } else if (key === 'r') {
      if (st.phase !== 'guess') {
        retryCurrent();
        e.preventDefault();
      }
    }
  }, { signal: ctx.signal });

  // Button bindings
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => setStep(Number(btn.dataset.step)), { signal: ctx.signal });
  });
  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      if (ctx.audio) {
        ctx.audio.setEnabled(!ctx.audio.enabled);
        updateUI();
      }
    }, { signal: ctx.signal });
  }
  demoBtn.addEventListener('click', runDemo, { signal: ctx.signal });
  nextPatientBtn.addEventListener('click', nextPatient, { signal: ctx.signal });
  retryBtn.addEventListener('click', retryCurrent, { signal: ctx.signal });
  prevBtn.addEventListener('click', () => setStep(st.step - 1), { signal: ctx.signal });
  nextBtn.addEventListener('click', () => setStep(st.step + 1), { signal: ctx.signal });

  // ResizeObserver
  const ro = new ResizeObserver(() => {
    resizeCanvas();
    render();
  });
  ro.observe(canvas.parentElement);

  // Initialize
  resizeCanvas();
  setStep(1);

  if (ctx.shot === 'poster') {
    st.step = 3;
    st.phase = 'done';
    st.guessIdx = 1;
    st.patient = 'AB';
    st.bag = 'O';
    st.selectedBag = 'O';
    st.result = 'ok';
    st.grid = { 'A-A': true, 'A-B': false, 'B-O': true, 'AB-O': true };
    st.patientsDone = ['A', 'B', 'AB'];
    donorCells = [
      { x: -0.4, y: -0.2, spd: 0.4, angle: 0, clumped: false },
      { x: 0.1, y: 0.25, spd: 0.4, angle: 1, clumped: false },
      { x: 0.5, y: -0.15, spd: 0.4, angle: 2, clumped: false }
    ];
    updateUI();
    render();
  }

  ctx.onTick(tick);

  // Test hook
  (window.__labs ||= {})['L4_bloodtype'] = {
    setStep(n) { setStep(n); },
    setParam(key, value) {
      if (key === 'patient' && TYPES.includes(value)) {
        st.patient = value;
        updateUI();
      } else if (key === 'bag' && (value === null || TYPES.includes(value))) {
        st.selectedBag = value || 'A';
        updateUI();
      } else if (key === 'guess' && typeof value === 'number') {
        st.guessIdx = value;
        if (st.phase === 'guess') st.phase = 'play';
        updateUI();
      }
    },
    run() { runDemo(); },
    state() {
      return {
        step: st.step,
        phase: st.phase === 'anim' ? 'play' : st.phase,
        patient: st.patient,
        bag: st.bag,
        result: st.result,
        grid: Object.assign({}, st.grid),
        patientsDone: st.patientsDone.slice()
      };
    }
  };

  function reset() {
    st.grid = {};
    st.patientsDone = [];
    setStep(1);
  }

  function destroy() {
    ro.disconnect();
  }

  return { reset, destroy };
}
