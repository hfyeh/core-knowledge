export const css = ".lab{--bg-card:#ffffff;--bg-soft:#f4f8f8;--border:#d7e6e8;--text:#1f3436;--text-muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg-soft);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-topbar{display:flex;align-items:center;gap:6px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex:1 1 auto;min-width:0;gap:4px}.ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ck-ui-icon{flex:0 0 44px;width:44px;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{width:100%;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;cursor:pointer}.lab-bottom{display:flex;flex-direction:column;gap:10px}@media (min-width:560px){.lab-bottom{flex-direction:row;align-items:stretch}.lab-msg-card{flex:1.35 1 0;min-width:0}.lab-ctrl-card{flex:1 1 0;min-width:220px}}.lab-card{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:12px 14px;display:flex;flex-direction:column;justify-content:space-between;gap:10px}.lab-step-badge{display:inline-block;align-self:flex-start;background:var(--primary-soft);color:var(--primary);font-weight:700;font-size:13px;padding:3px 10px;border-radius:999px}.lab-question{margin:0;font-size:16px;font-weight:700;line-height:1.45;color:var(--text)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{flex:1 1 130px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.lab-feedback{display:flex;flex-direction:column;gap:6px;font-size:15px;line-height:1.5}.lab-feedback p{margin:0}.lab-fb-judge{font-weight:700;color:var(--primary)}.lab-fb-conclusion{background:var(--primary-soft);border-left:4px solid var(--primary);padding:8px 10px;border-radius:8px;font-weight:700}.lab-quote{font-size:13px;color:var(--text-muted);background:var(--bg-soft);padding:7px 10px;border-radius:8px;line-height:1.45}.lab-ops{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-op{flex:1 1 100%;min-height:44px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.lab-sec-row{display:flex;gap:8px}.ck-ui-sec{flex:1 1 100%;min-height:44px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.ck-ui-nav{display:flex;gap:8px;margin-top:auto}.ck-ui-prev,.ck-ui-next{flex:1 1 0;min-height:44px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.lab-hint{margin:0;font-size:12px;color:var(--text-muted);text-align:right}.lab-hidden{display:none !important}";
export const html = "<div class=\"lab\" data-lab=\"L2_straw\"><div class=\"lab-topbar\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" data-step=\"1\" aria-selected=\"true\">① 不按手指</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"2\" aria-selected=\"false\">② 按住提起</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"3\" aria-selected=\"false\">③ 數三放開</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"吸管魔術互動場景：可點擊吸管或手指進行操作\"></canvas></div><div class=\"lab-bottom\"><section class=\"lab-card lab-msg-card\" aria-live=\"polite\"><span class=\"lab-step-badge\" data-badge>步驟 ① · 先猜猜看</span><p class=\"lab-question\" data-question></p><div class=\"lab-choices\" data-choices></div><div class=\"lab-feedback lab-hidden\" data-feedback></div><div class=\"lab-quote\" data-quote></div></section><section class=\"lab-card lab-ctrl-card\"><div class=\"lab-ops lab-hidden\" data-ops><button type=\"button\" class=\"ck-ui-op\" data-op-finger>手指按住</button><button type=\"button\" class=\"ck-ui-op\" data-op-lift>把吸管提起來</button><button type=\"button\" class=\"ck-ui-op\" data-op-demo>示範</button></div><div class=\"lab-sec-row lab-hidden\" data-sec-row><button type=\"button\" class=\"ck-ui-sec\" data-retry>再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div><p class=\"lab-hint\">快捷鍵：空白鍵 按住/放開 · U 提起/放回 · R 重來</p></section></div></div>";
export function mount(root, ctx) {
  const canvas = root.querySelector('.lab-canvas');
  const c = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const badgeEl = root.querySelector('[data-badge]');
  const questionEl = root.querySelector('[data-question]');
  const choicesEl = root.querySelector('[data-choices]');
  const feedbackEl = root.querySelector('[data-feedback]');
  const quoteEl = root.querySelector('[data-quote]');
  const opsEl = root.querySelector('[data-ops]');
  const fingerBtn = root.querySelector('[data-op-finger]');
  const liftBtn = root.querySelector('[data-op-lift]');
  const demoBtn = root.querySelector('[data-op-demo]');
  const secRow = root.querySelector('[data-sec-row]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const STEPS = {
    1: {
      title: '步驟 ① 不按手指',
      question: '手指沒按住吸管頂端，把吸管提起來，裡面的水會怎樣？',
      choices: [
        { id: 'drain', label: '💧 全部流回杯子', correct: true },
        { id: 'stay', label: '🧊 留在吸管裡面', correct: false }
      ],
      quote: '課本說：「他小心翼翼地把一根吸管放進裝滿水的高水杯中……」',
      resultCorrect: '猜對了！水全部流回杯子裡。',
      resultWrong: '看清楚囉！水沒有留下來，全部流回杯子裡。',
      observation: '手指沒按住，水全部流走了。',
      bookLink: '課本說：頂端沒堵住，上下都有空氣推，水就往下流。',
      markText: '① 沒按：水流光',
      markColor: '#d97757'
    },
    2: {
      title: '步驟 ② 按住提起',
      question: '先用手指按住吸管頂端，再把吸管提起來，水會掉下來嗎？',
      choices: [
        { id: 'stay', label: '✨ 水留在吸管裡', correct: true },
        { id: 'drain', label: '💧 還是會全部流光', correct: false }
      ],
      quote: '課本說：「用一根手指按住吸管頂端，然後把整根吸管從杯子裡拿了出來。」',
      resultCorrect: '答對了！水穩穩留在吸管裡。',
      resultWrong: '哇，看仔細！水其實沒有掉下來，留在吸管裡了。',
      observation: '水沒有掉下來！下面的空氣往上推，托住了水。',
      bookLink: '課本說：手指按住頂端，上面的空氣進不去，下面的空氣就托住水。',
      markText: '② 按住：水留住',
      markColor: '#2f7fc1'
    },
    3: {
      title: '步驟 ③ 數到三，放開',
      question: '吸管在空中時，把按住頂端的手指放開，會發生什麼事？',
      choices: [
        { id: 'pour', label: '💦 水立刻傾瀉而下', correct: true },
        { id: 'float', label: '🎈 水繼續停在空中', correct: false }
      ],
      quote: '課本說：「當丹把按在吸管頂端的手指移開時……只見水從吸管中傾瀉而出，落回杯子裡。」',
      resultCorrect: '猜對了！手指一移開，水就傾瀉而出。',
      resultWrong: '看！手指一移開，水就傾瀉而出了。',
      observation: '手指一放開，空氣從上面進去往下推，水就掉下來了。空氣看不見，但它會推東西，這就是氣壓（air pressure）。',
      bookLink: '課本說：這其實和丹最近學到的一個科學奧祕有關：氣壓（air pressure）。',
      markText: '③ 放開：水傾瀉',
      markColor: '#1f555c'
    }
  };

  const CUP_BASE_LEVEL = 0.72;
  const HELD_STRAW_LEVEL = 0.90;

  const st = {
    step: 1,
    phase: 'guess',
    selectedChoice: null,
    finger: false,
    lifted: false,
    waterInStraw: CUP_BASE_LEVEL,
    liftAnim: 0,
    fingerAnim: 0,
    time: 0,
    rippleAmp: 0,
    ripplePhase: 0,
    drops: [],
    popups: [],
    marks: {},
    demoQueue: [],
    demoTimer: 0
  };

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cssW = 600;
  let cssH = 380;
  let dpr = 1;

  function playSound(kind) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;

    if (kind === 'tap') {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.07);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.09);
    } else if (kind === 'lift') {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.16);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.19);
    } else if (kind === 'splash') {
      const bufSize = Math.floor(ac.sampleRate * 0.45);
      const buf = ac.createBuffer(1, bufSize, ac.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.35));
      }
      const noise = ac.createBufferSource();
      noise.buffer = buf;
      const filter = ac.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(680, now);
      filter.frequency.exponentialRampToValueAtTime(260, now + 0.42);
      filter.Q.value = 1.4;
      const gain = ac.createGain();
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ac.destination);
      noise.start(now);
    }
  }

  function addPopup(text, x, y, color = '#1f555c') {
    if (reducedMotion) return;
    st.popups.push({ text, x, y, color, life: 1.0 });
  }

  function spawnDrops(count) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      st.drops.push({
        dx: (Math.random() - 0.5) * 9,
        dy: i * 9,
        vy: 150 + Math.random() * 110,
        r: 2.8 + Math.random() * 2.2
      });
    }
  }

  function updateMuteUI() {
    const on = ctx.audio ? ctx.audio.enabled : true;
    muteBtn.textContent = on ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-pressed', String(!on));
  }

  function getWhatHappenedText() {
    if (st.phase === 'guess') {
      return '先在下方選一個猜測，再來動手試試看！';
    }
    if (st.step === 1) {
      if (st.lifted) return '手指沒按住，水全部流走了。';
      return '吸管在杯子裡，裡面的水和杯子一樣高。';
    }
    if (st.step === 2) {
      if (st.lifted && st.finger && st.waterInStraw > 0.8) {
        return '水沒有掉下來！下面的空氣往上推，托住了水。';
      }
      if (st.lifted && !st.finger) {
        return '手指沒按住頂端，空氣從上面進去，水流走了！';
      }
      if (!st.lifted && st.finger) {
        return '手指按住吸管頂端了！現在把吸管提起來看看。';
      }
      return '先按「手指按住」，再把吸管提起來。';
    }
    if (st.step === 3) {
      if (st.lifted && st.finger) {
        return '吸管在空中，下面的空氣托住水。數到三，放開手指！';
      }
      if (st.lifted && !st.finger) {
        return '手指一放開，空氣從上面進去往下推，水就掉下來了！';
      }
      return '把吸管提起來並按住，再放開手指觀察。';
    }
    return '';
  }

  function renderUI() {
    const spec = STEPS[st.step];
    tabBtns.forEach(btn => {
      const s = Number(btn.dataset.step);
      const active = s === st.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    prevBtn.disabled = st.step === 1;
    nextBtn.disabled = st.step === 3;
    quoteEl.textContent = spec.quote;

    if (st.phase === 'guess') {
      badgeEl.textContent = `${spec.title} · 先猜猜看`;
      questionEl.textContent = spec.question;
      questionEl.classList.remove('lab-hidden');
      choicesEl.classList.remove('lab-hidden');
      feedbackEl.classList.add('lab-hidden');
      opsEl.classList.add('lab-hidden');
      secRow.classList.add('lab-hidden');

      choicesEl.innerHTML = '';
      spec.choices.forEach(ch => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice';
        if (st.selectedChoice === ch.id) b.classList.add('is-selected');
        b.textContent = ch.label;
        b.addEventListener('click', () => {
          st.selectedChoice = ch.id;
          st.phase = 'act';
          playSound('tap');
          renderUI();
        }, { signal: ctx.signal });
        choicesEl.appendChild(b);
      });
    } else {
      opsEl.classList.remove('lab-hidden');
      secRow.classList.remove('lab-hidden');

      if (st.step === 1) {
        fingerBtn.classList.add('lab-hidden');
        liftBtn.classList.remove('lab-hidden');
      } else if (st.step === 2) {
        fingerBtn.classList.remove('lab-hidden');
        liftBtn.classList.remove('lab-hidden');
      } else {
        fingerBtn.classList.remove('lab-hidden');
        liftBtn.classList.toggle('lab-hidden', st.lifted);
      }

      fingerBtn.textContent = st.finger ? '手指放開' : '手指按住';
      fingerBtn.classList.toggle('is-on', st.finger);

      liftBtn.textContent = st.lifted ? '放回杯子' : '把吸管提起來';
      liftBtn.classList.toggle('is-on', st.lifted);

      if (st.phase === 'act') {
        badgeEl.textContent = `${spec.title} · 動手試試看`;
        questionEl.textContent = spec.question;
        questionEl.classList.remove('lab-hidden');
        choicesEl.classList.add('lab-hidden');
        feedbackEl.classList.add('lab-hidden');
      } else {
        badgeEl.textContent = `${spec.title} · 看結果`;
        questionEl.classList.add('lab-hidden');
        choicesEl.classList.add('lab-hidden');
        feedbackEl.classList.remove('lab-hidden');

        const chosen = spec.choices.find(c => c.id === st.selectedChoice);
        const judgeText = chosen
          ? (chosen.correct ? spec.resultCorrect : spec.resultWrong)
          : spec.resultCorrect;

        if (st.step === 3) {
          feedbackEl.innerHTML =
            `<p class="lab-fb-judge">${judgeText}</p>` +
            `<p class="lab-fb-conclusion">結論：${spec.observation}</p>`;
        } else {
          feedbackEl.innerHTML =
            `<p class="lab-fb-judge">${judgeText}</p>` +
            `<p>${spec.observation}</p>` +
            `<p>${spec.bookLink}</p>`;
        }
      }
    }
  }

  function triggerDrainFeedback() {
    st.rippleAmp = 1.0;
    spawnDrops(12);
    playSound('splash');
    const g = getGeometry();
    addPopup('嘩啦！', g.strawX + 46, g.cupTopY - 6, '#2f7fc1');
  }

  function setFinger(val) {
    const next = Boolean(val);
    if (st.finger === next) return;
    const wasHoldingInAir = st.lifted && st.finger && !next && st.waterInStraw > 0.2;
    st.finger = next;
    playSound('tap');

    const g = getGeometry();
    if (next) {
      addPopup('按住！', g.strawX + 44, g.strawTopY - 8, '#1f555c');
    } else {
      addPopup('放開！', g.strawX + 44, g.strawTopY - 8, '#d97757');
    }

    if (wasHoldingInAir) {
      triggerDrainFeedback();
      if (st.step === 3) {
        st.phase = 'done';
        st.marks[3] = STEPS[3];
      }
    }
    renderUI();
  }

  function setLifted(val) {
    const next = Boolean(val);
    if (st.lifted === next) return;
    st.lifted = next;
    const g = getGeometry();

    if (next) {
      playSound('lift');
      if (st.finger) {
        st.waterInStraw = HELD_STRAW_LEVEL;
        addPopup('吸住！', g.strawX + 44, g.strawBottomY + 8, '#2f7fc1');
        if (st.step === 2) {
          st.phase = 'done';
          st.marks[2] = STEPS[2];
        }
      } else {
        triggerDrainFeedback();
        if (st.step === 1) {
          st.phase = 'done';
          st.marks[1] = STEPS[1];
        }
      }
    } else {
      playSound('tap');
      st.waterInStraw = CUP_BASE_LEVEL;
      st.rippleAmp = 0.55;
    }
    renderUI();
  }

  function initStepState(stepNum, keepMarks = true) {
    const prevMarks = keepMarks ? { ...st.marks } : {};
    st.step = Math.max(1, Math.min(3, Number(stepNum) || 1));
    st.phase = 'guess';
    st.selectedChoice = null;
    st.drops = [];
    st.popups = [];
    st.demoQueue = [];
    st.demoTimer = 0;
    st.marks = prevMarks;

    if (st.step === 3) {
      st.finger = true;
      st.lifted = true;
      st.waterInStraw = HELD_STRAW_LEVEL;
      st.liftAnim = 1;
      st.fingerAnim = 1;
    } else {
      st.finger = false;
      st.lifted = false;
      st.waterInStraw = CUP_BASE_LEVEL;
      st.liftAnim = 0;
      st.fingerAnim = 0;
    }
    renderUI();
  }

  function runDemo() {
    if (st.phase === 'guess') {
      const right = STEPS[st.step].choices.find(c => c.correct);
      st.selectedChoice = right ? right.id : null;
      st.phase = 'act';
    }
    st.demoQueue = [];
    st.demoTimer = 0.05;

    if (st.step === 1) {
      if (st.lifted) {
        setLifted(false);
        st.demoQueue.push({ delay: 0.45, fn: () => setLifted(true) });
      } else {
        st.demoQueue.push({ delay: 0.05, fn: () => setLifted(true) });
      }
    } else if (st.step === 2) {
      if (st.lifted) setLifted(false);
      if (st.finger) setFinger(false);
      st.demoQueue.push({ delay: 0.15, fn: () => setFinger(true) });
      st.demoQueue.push({ delay: 0.55, fn: () => setLifted(true) });
    } else if (st.step === 3) {
      if (!st.lifted || !st.finger) {
        st.finger = true;
        st.lifted = true;
        st.waterInStraw = HELD_STRAW_LEVEL;
        renderUI();
      }
      st.demoQueue.push({ delay: 0.35, fn: () => setFinger(false) });
    }
    renderUI();
  }

  function getGeometry() {
    const isNarrow = cssW < 520;
    const tableY = cssH - 26;
    const cupX = isNarrow ? Math.round(cssW * 0.42) : Math.round(cssW * 0.40);
    const cupW = isNarrow ? 72 : 94;
    const cupH = isNarrow ? 104 : 124;
    const cupBottomY = tableY - 4;
    const cupTopY = cupBottomY - cupH;

    // Wide, clearly visible straw that stays completely inside the scene when lifted
    const strawW = isNarrow ? 18 : 22;
    const strawH = isNarrow ? 108 : 132;
    const restBottomY = cupBottomY - 10;
    // Bottom opening sits just slightly above cupTopY when lifted, leaving room for the upward arrow
    const liftedBottomY = cupTopY - (isNarrow ? 30 : 36);
    const strawBottomY = restBottomY + (liftedBottomY - restBottomY) * st.liftAnim;
    const strawTopY = strawBottomY - strawH;

    const boxX = isNarrow ? Math.round(cssW * 0.58) : Math.round(cssW * 0.58);
    const boxW = cssW - boxX - 12;
    const boxY = isNarrow ? 38 : 38;
    const boxH = isNarrow ? 156 : 168;

    return {
      isNarrow, tableY,
      cupX, cupW, cupH, cupTopY, cupBottomY,
      strawX: cupX, strawW, strawH, strawTopY, strawBottomY,
      boxX, boxY, boxW, boxH
    };
  }

  function roundRectPath(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rr, y);
    c.arcTo(x + w, y, x + w, y + h, rr);
    c.arcTo(x + w, y + h, x, y + h, rr);
    c.arcTo(x, y + h, x, y, rr);
    c.arcTo(x, y, x + w, y, rr);
    c.closePath();
  }

  function drawAirArrow(x, y, dir, emphasize) {
    // dir: -1 = up, +1 = down
    const color = '#2f7fc1';
    const scale = emphasize ? 1.12 : 1.0;
    const len = 24 * scale;
    const headW = 13 * scale;
    const headH = 11 * scale;
    const shaftW = 6 * scale;

    c.save();
    c.translate(x, y);
    if (emphasize) {
      c.shadowColor = 'rgba(47, 127, 193, 0.4)';
      c.shadowBlur = 8;
    }

    c.fillStyle = color;
    c.strokeStyle = '#ffffff';
    c.lineWidth = 2;

    c.beginPath();
    if (dir === -1) {
      c.moveTo(0, -len / 2);
      c.lineTo(headW, -len / 2 + headH);
      c.lineTo(shaftW / 2, -len / 2 + headH);
      c.lineTo(shaftW / 2, len / 2);
      c.lineTo(-shaftW / 2, len / 2);
      c.lineTo(-shaftW / 2, -len / 2 + headH);
      c.lineTo(-headW, -len / 2 + headH);
    } else {
      c.moveTo(0, len / 2);
      c.lineTo(headW, len / 2 - headH);
      c.lineTo(shaftW / 2, len / 2 - headH);
      c.lineTo(shaftW / 2, -len / 2);
      c.lineTo(-shaftW / 2, -len / 2);
      c.lineTo(-shaftW / 2, len / 2 - headH);
      c.lineTo(-headW, len / 2 - headH);
    }
    c.closePath();
    c.fill();
    c.stroke();
    c.restore();
  }

  function wrapLines(text, maxW) {
    const lines = [];
    let line = '';
    for (const ch of text) {
      const test = line + ch;
      if (c.measureText(test).width > maxW && line.length > 0) {
        lines.push(line);
        line = ch;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function drawHandWithIndexFinger(g) {
    c.save();
    // Moves upward together with strawTopY; separates slightly when finger=false
    const awayX = g.strawX - (g.isNarrow ? 34 : 42);
    const awayY = g.strawTopY - (g.isNarrow ? 18 : 22);
    const pressX = g.strawX - 4;
    const pressY = g.strawTopY - 3;
    const fx = awayX + (pressX - awayX) * st.fingerAnim;
    const fy = awayY + (pressY - awayY) * st.fingerAnim;

    c.translate(fx, fy);
    c.rotate(-0.22 + 0.16 * st.fingerAnim);

    const sc = g.isNarrow ? 0.86 : 1.0;
    c.scale(sc, sc);

    const skinGrad = c.createLinearGradient(-72, -20, 16, 22);
    skinGrad.addColorStop(0, '#f6be94');
    skinGrad.addColorStop(1, '#f0aa78');
    c.fillStyle = skinGrad;
    c.strokeStyle = '#9c6038';
    c.lineWidth = 2.2;
    c.lineJoin = 'round';

    // Wrist + palm + folded thumb/middle fingers + extended index finger
    c.beginPath();
    // Top of wrist -> back of hand -> extended index finger
    c.moveTo(-76, -15);
    c.lineTo(-42, -16);
    c.quadraticCurveTo(-28, -17, -18, -10);
    c.lineTo(6, -9);
    // Index fingertip (presses straw top at ~ (4, 3))
    c.quadraticCurveTo(18, -8, 18, 1);
    c.quadraticCurveTo(18, 10, 6, 10);
    c.lineTo(-22, 10);
    // Curled middle finger
    c.quadraticCurveTo(-16, 19, -27, 21);
    c.lineTo(-36, 21);
    // Curled ring finger
    c.quadraticCurveTo(-24, 29, -35, 31);
    c.lineTo(-46, 30);
    // Bottom of palm -> wrist
    c.quadraticCurveTo(-56, 28, -62, 18);
    c.lineTo(-76, 17);
    c.closePath();
    c.fill();
    c.stroke();

    // Folded thumb tucked over palm
    c.beginPath();
    c.moveTo(-46, -6);
    c.quadraticCurveTo(-30, -4, -27, 5);
    c.quadraticCurveTo(-30, 12, -44, 10);
    c.stroke();

    // Knuckle crease lines on index finger
    c.strokeStyle = 'rgba(156, 96, 56, 0.55)';
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(-8, -5);
    c.lineTo(-8, 4);
    c.moveTo(-20, -6);
    c.lineTo(-20, 5);
    c.stroke();

    // Fingernail on index finger
    c.fillStyle = '#fde8d7';
    c.beginPath();
    c.ellipse(10, -2.5, 5.5, 3.4, -0.08, 0, Math.PI * 2);
    c.fill();
    c.restore();

    // Seal ring when finger covers the top opening
    if (st.fingerAnim > 0.85) {
      c.save();
      c.strokeStyle = '#1f555c';
      c.lineWidth = 2.2;
      c.beginPath();
      c.ellipse(g.strawX, g.strawTopY, g.strawW * 0.68, 4.5, 0, 0, Math.PI * 2);
      c.stroke();
      c.restore();
    }
  }

  function drawScene() {
    const g = getGeometry();
    c.clearRect(0, 0, cssW, cssH);

    // 1. Warm science-room background
    const wallGrad = c.createLinearGradient(0, 0, 0, g.tableY);
    wallGrad.addColorStop(0, '#f9f6ee');
    wallGrad.addColorStop(1, '#eaf4f5');
    c.fillStyle = wallGrad;
    c.fillRect(0, 0, cssW, g.tableY);

    // Window & sunlight on top-left
    c.save();
    c.fillStyle = '#e3f3f8';
    roundRectPath(12, 12, 64, 76, 8);
    c.fill();
    c.strokeStyle = '#d3e3e6';
    c.lineWidth = 2;
    c.stroke();
    c.fillStyle = '#bfe0c8';
    c.beginPath();
    c.arc(32, 86, 24, Math.PI, 0);
    c.arc(60, 86, 19, Math.PI, 0);
    c.fill();
    c.beginPath();
    c.moveTo(44, 12);
    c.lineTo(44, 88);
    c.moveTo(12, 50);
    c.lineTo(76, 50);
    c.stroke();

    const beam = c.createLinearGradient(16, 16, 160, g.tableY);
    beam.addColorStop(0, 'rgba(255, 251, 232, 0.45)');
    beam.addColorStop(1, 'rgba(255, 251, 232, 0)');
    c.fillStyle = beam;
    c.beginPath();
    c.moveTo(12, 12);
    c.lineTo(76, 12);
    c.lineTo(200, g.tableY);
    c.lineTo(32, g.tableY);
    c.closePath();
    c.fill();

    if (!reducedMotion) {
      c.fillStyle = 'rgba(255, 245, 200, 0.75)';
      for (let i = 0; i < 5; i++) {
        const mx = 28 + i * 24 + Math.sin(st.time * 0.9 + i) * 5;
        const my = 36 + i * 28 + Math.cos(st.time * 0.7 + i * 1.4) * 4;
        c.beginPath();
        c.arc(mx, my, 2, 0, Math.PI * 2);
        c.fill();
      }
    }
    c.restore();

    // Wooden tabletop
    const woodGrad = c.createLinearGradient(0, g.tableY, 0, cssH);
    woodGrad.addColorStop(0, '#dfb992');
    woodGrad.addColorStop(0.25, '#d2a679');
    woodGrad.addColorStop(1, '#bd8e60');
    c.fillStyle = woodGrad;
    c.fillRect(0, g.tableY, cssW, cssH - g.tableY);
    c.strokeStyle = '#b9895b';
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(0, g.tableY);
    c.lineTo(cssW, g.tableY);
    c.stroke();

    // 2. Comparison badges at bottom-left above tabletop (wraps cleanly at 375px, never covered)
    const markKeys = [1, 2, 3].filter(k => st.marks[k]);
    if (markKeys.length > 0) {
      c.save();
      c.font = '700 12px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      const narrowBadges = cssW < 560;
      const maxBadgeAreaW = narrowBadges ? Math.max(60, g.cupX - g.cupW / 2 - 12) : Math.max(96, g.cupX - g.cupW / 2 - 14);
      // Narrow: short labels (drop the action words) so they fit left of the cup
      const badgeText = (m) => narrowBadges ? m.markText.replace(/ .*：/, ' ') : m.markText;
      const badgeH = 23;
      const gapX = 5;
      const gapY = 5;

      // Lay out badges into wrapped rows first
      const rows = [[]];
      let curRowW = 0;
      markKeys.forEach(k => {
        const m = st.marks[k];
        const tw = Math.min(maxBadgeAreaW, c.measureText(badgeText(m)).width + 12);
        if (rows[rows.length - 1].length > 0 && curRowW + gapX + tw > maxBadgeAreaW) {
          rows.push([]);
          curRowW = 0;
        }
        rows[rows.length - 1].push({ m, tw });
        curRowW += (rows[rows.length - 1].length > 1 ? gapX : 0) + tw;
      });

      const totalH = rows.length * badgeH + (rows.length - 1) * gapY;
      let startY = g.tableY - 8 - totalH;
      rows.forEach(row => {
        let rx = 8;
        row.forEach(item => {
          c.fillStyle = '#ffffff';
          c.strokeStyle = item.m.markColor;
          c.lineWidth = 1.5;
          roundRectPath(rx, startY, item.tw, badgeH, 11);
          c.fill();
          c.stroke();
          c.fillStyle = item.m.markColor;
          c.textAlign = 'left';
          c.textBaseline = 'middle';
          c.fillText(badgeText(item.m), rx + 6, startY + badgeH / 2 + 0.5);
          rx += item.tw + gapX;
        });
        startY += badgeH + gapY;
      });
      c.restore();
    }

    // 3. Tall Glass Cup (back layer & water)
    c.save();
    c.fillStyle = 'rgba(31, 52, 54, 0.12)';
    c.beginPath();
    c.ellipse(g.cupX, g.cupBottomY + 2, g.cupW * 0.52, 6, 0, 0, Math.PI * 2);
    c.fill();

    const glassBack = c.createLinearGradient(g.cupX - g.cupW / 2, g.cupTopY, g.cupX + g.cupW / 2, g.cupTopY);
    glassBack.addColorStop(0, 'rgba(215, 242, 248, 0.55)');
    glassBack.addColorStop(0.5, 'rgba(255, 255, 255, 0.35)');
    glassBack.addColorStop(1, 'rgba(195, 232, 242, 0.55)');
    c.fillStyle = glassBack;
    roundRectPath(g.cupX - g.cupW / 2, g.cupTopY, g.cupW, g.cupH, 8);
    c.fill();

    const drainedBonus = (1 - st.waterInStraw) * 0.045;
    const cupWaterRatio = Math.min(0.84, CUP_BASE_LEVEL + drainedBonus);
    const cupWaterH = (g.cupH - 10) * cupWaterRatio;
    const cupWaterY = g.cupBottomY - 6 - cupWaterH;

    const waterGrad = c.createLinearGradient(0, cupWaterY, 0, g.cupBottomY);
    waterGrad.addColorStop(0, 'rgba(92, 198, 242, 0.72)');
    waterGrad.addColorStop(1, 'rgba(46, 152, 212, 0.85)');
    c.fillStyle = waterGrad;

    c.beginPath();
    const wx0 = g.cupX - g.cupW / 2 + 4;
    const wx1 = g.cupX + g.cupW / 2 - 4;
    c.moveTo(wx0, cupWaterY);
    for (let x = wx0; x <= wx1; x += 4) {
      const wave = Math.sin((x - wx0) * 0.14 + st.ripplePhase) * (1.2 + st.rippleAmp * 3.5);
      c.lineTo(x, cupWaterY + wave);
    }
    c.lineTo(wx1, g.cupBottomY - 8);
    c.quadraticCurveTo(wx1, g.cupBottomY - 4, wx1 - 5, g.cupBottomY - 4);
    c.lineTo(wx0 + 5, g.cupBottomY - 4);
    c.quadraticCurveTo(wx0, g.cupBottomY - 4, wx0, g.cupBottomY - 8);
    c.closePath();
    c.fill();

    c.fillStyle = 'rgba(165, 232, 255, 0.65)';
    c.beginPath();
    c.ellipse(g.cupX, cupWaterY, (g.cupW - 8) / 2, 4, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();

    // 4. Falling water droplets when draining
    if (st.drops.length > 0) {
      c.save();
      c.fillStyle = '#39a7e0';
      st.drops.forEach(d => {
        const dx = g.strawX + d.dx;
        const dy = g.strawBottomY + d.dy;
        if (dy < cupWaterY + 4) {
          c.beginPath();
          c.arc(dx, dy, d.r, 0, Math.PI * 2);
          c.fill();
        }
      });
      c.restore();
    }

    // 5. Large Upright Transparent Straw & Clear Blue Water Column Inside
    c.save();
    const sx = g.strawX - g.strawW / 2;
    c.fillStyle = 'rgba(255, 255, 255, 0.68)';
    c.strokeStyle = '#6aa8b8';
    c.lineWidth = 2.2;
    roundRectPath(sx, g.strawTopY, g.strawW, g.strawH, 5);
    c.fill();
    c.stroke();

    // Blue water column inside straw (controlled by waterInStraw)
    if (st.waterInStraw > 0.01) {
      const innerH = g.strawH - 6;
      const swH = innerH * Math.max(0, Math.min(1, st.waterInStraw));
      const swY = g.strawBottomY - 2 - swH;
      const sWater = c.createLinearGradient(sx, swY, sx + g.strawW, swY);
      sWater.addColorStop(0, '#2795d1');
      sWater.addColorStop(0.45, '#59c4f5');
      sWater.addColorStop(1, '#1f83bc');
      c.fillStyle = sWater;
      c.fillRect(sx + 2.5, swY, g.strawW - 5, swH);

      // Meniscus surface at top of water column
      c.fillStyle = '#b4ebff';
      c.beginPath();
      c.ellipse(g.strawX, swY, (g.strawW - 5) / 2, 2.8, 0, 0, Math.PI * 2);
      c.fill();
    }

    // Hanging droplet at bottom opening when held in air
    if (st.lifted && st.finger && st.waterInStraw > 0.8) {
      const wobble = reducedMotion ? 0 : Math.sin(st.time * 4.5) * 0.8;
      c.fillStyle = '#38a6e0';
      c.beginPath();
      c.moveTo(g.strawX - 4.5, g.strawBottomY);
      c.quadraticCurveTo(g.strawX - 5.5, g.strawBottomY + 7 + wobble, g.strawX, g.strawBottomY + 9 + wobble);
      c.quadraticCurveTo(g.strawX + 5.5, g.strawBottomY + 7 + wobble, g.strawX + 4.5, g.strawBottomY);
      c.closePath();
      c.fill();
    }

    // Glossy highlight stripe on straw wall
    c.fillStyle = 'rgba(255, 255, 255, 0.68)';
    c.fillRect(sx + 3, g.strawTopY + 4, 3, g.strawH - 8);

    // Top & bottom rim ellipses
    c.strokeStyle = '#53909e';
    c.lineWidth = 2;
    c.beginPath();
    c.ellipse(g.strawX, g.strawTopY + 1, g.strawW / 2, 3.5, 0, 0, Math.PI * 2);
    c.stroke();
    c.beginPath();
    c.ellipse(g.strawX, g.strawBottomY - 1, g.strawW / 2, 3.5, 0, 0, Math.PI * 2);
    c.stroke();
    c.restore();

    // 6. Glass Front Highlights & Rim
    c.save();
    c.strokeStyle = '#7bb4c2';
    c.lineWidth = 2.4;
    roundRectPath(g.cupX - g.cupW / 2, g.cupTopY, g.cupW, g.cupH, 8);
    c.stroke();
    c.beginPath();
    c.ellipse(g.cupX, g.cupTopY + 1, g.cupW / 2, 4.5, 0, 0, Math.PI * 2);
    c.stroke();
    c.fillStyle = 'rgba(255, 255, 255, 0.5)';
    roundRectPath(g.cupX - g.cupW / 2 + 7, g.cupTopY + 10, 6, g.cupH - 22, 3);
    c.fill();
    c.restore();

    // 7. Hand & Index Finger (moves together with straw)
    drawHandWithIndexFinger(g);

    // 8. Air-Pressure Arrows (#2f7fc1)
    // Only shown when straw is lifted out of the cup
    if (st.lifted && st.liftAnim > 0.65) {
      const bob = reducedMotion ? 0 : Math.sin(st.time * 4) * 3;
      if (st.finger) {
        // Finger holding: upward arrow right below straw's bottom opening
        const arrowY = g.strawBottomY + 18 - bob;
        drawAirArrow(g.strawX, arrowY, -1, true);

        c.save();
        c.font = '700 13px system-ui, -apple-system, "Noto Sans TC", sans-serif';
        c.fillStyle = '#2f7fc1';
        c.textAlign = 'right';
        c.textBaseline = 'middle';
        c.fillText('空氣往上推', g.strawX - 18, arrowY);
        c.restore();
      } else {
        // Finger released: upward arrow gone; downward arrow above straw's top opening
        const arrowY = g.strawTopY - 18 + bob;
        drawAirArrow(g.strawX, arrowY, 1, true);

        c.save();
        c.font = '700 13px system-ui, -apple-system, "Noto Sans TC", sans-serif';
        c.fillStyle = '#2f7fc1';
        c.textAlign = 'center';
        c.textBaseline = 'bottom';
        c.fillText('空氣從上面推', g.strawX, arrowY - 15);
        c.restore();
      }
    }

    // 9. Right-side "發生了什麼？" Box
    c.save();
    c.shadowColor = 'rgba(31, 52, 54, 0.08)';
    c.shadowBlur = 10;
    c.shadowOffsetY = 3;
    c.fillStyle = '#ffffff';
    roundRectPath(g.boxX, g.boxY, g.boxW, g.boxH, 14);
    c.fill();
    c.shadowColor = 'transparent';
    c.strokeStyle = '#d7e6e8';
    c.lineWidth = 2;
    c.stroke();

    c.fillStyle = '#e6f5f7';
    roundRectPath(g.boxX + 10, g.boxY + 10, g.boxW - 20, 28, 8);
    c.fill();
    c.fillStyle = '#1f555c';
    c.font = '700 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.fillText('發生了什麼？', g.boxX + 16, g.boxY + 24);

    c.fillStyle = '#1f3436';
    c.font = '600 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    c.textBaseline = 'top';
    const msg = getWhatHappenedText();
    const lines = wrapLines(msg, g.boxW - 22);
    lines.forEach((ln, idx) => {
      c.fillText(ln, g.boxX + 11, g.boxY + 46 + idx * 21);
    });
    c.restore();

    // 10. Floating Onomatopoeia Popups
    if (st.popups.length > 0) {
      c.save();
      c.font = '800 16px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      c.textAlign = 'center';
      st.popups.forEach(p => {
        c.globalAlpha = Math.max(0, p.life);
        const sc = 1 + (1 - p.life) * 0.25;
        c.save();
        c.translate(p.x, p.y - (1 - p.life) * 16);
        c.scale(sc, sc);
        c.strokeStyle = '#ffffff';
        c.lineWidth = 4;
        c.strokeText(p.text, 0, 0);
        c.fillStyle = p.color;
        c.fillText(p.text, 0, 0);
        c.restore();
      });
      c.restore();
    }
  }

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    cssW = Math.max(280, Math.floor(rect.width || 600));
    cssH = cssW < 520
      ? Math.max(320, Math.min(370, Math.round(cssW * 0.88)))
      : Math.max(330, Math.min(410, Math.round(cssW * 0.56)));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.style.height = cssH + 'px';
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawScene();
  }

  const ro = new ResizeObserver(() => resizeCanvas());
  ro.observe(canvas.parentElement);

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      playSound('tap');
      initStepState(Number(btn.dataset.step), true);
    }, { signal: ctx.signal });
  });

  muteBtn.addEventListener('click', () => {
    if (ctx.audio) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      updateMuteUI();
      if (ctx.audio.enabled) playSound('tap');
    }
  }, { signal: ctx.signal });

  fingerBtn.addEventListener('click', () => {
    if (st.phase === 'guess') return;
    setFinger(!st.finger);
  }, { signal: ctx.signal });

  liftBtn.addEventListener('click', () => {
    if (st.phase === 'guess') return;
    setLifted(!st.lifted);
  }, { signal: ctx.signal });

  demoBtn.addEventListener('click', () => {
    runDemo();
  }, { signal: ctx.signal });

  retryBtn.addEventListener('click', () => {
    playSound('tap');
    initStepState(st.step, true);
  }, { signal: ctx.signal });

  prevBtn.addEventListener('click', () => {
    if (st.step > 1) {
      playSound('tap');
      initStepState(st.step - 1, true);
    }
  }, { signal: ctx.signal });

  nextBtn.addEventListener('click', () => {
    if (st.step < 3) {
      playSound('tap');
      initStepState(st.step + 1, true);
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointerdown', e => {
    if (st.phase === 'guess') return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const g = getGeometry();

    const nearTop = Math.abs(px - g.strawX) < 58 && Math.abs(py - g.strawTopY) < 42;
    const nearStraw = Math.abs(px - g.strawX) < 48 && py >= g.strawTopY - 10 && py <= g.strawBottomY + 25;

    if (st.step === 1) {
      if (nearStraw || nearTop) setLifted(!st.lifted);
    } else if (st.step === 2) {
      if (nearTop) setFinger(!st.finger);
      else if (nearStraw) setLifted(!st.lifted);
    } else if (st.step === 3) {
      if (nearTop || nearStraw) setFinger(!st.finger);
    }
  }, { signal: ctx.signal });

  window.addEventListener('keydown', e => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.code === 'Space') {
      if (tag === 'BUTTON') return;
      e.preventDefault();
      if (st.phase === 'guess') {
        const right = STEPS[st.step].choices.find(ch => ch.correct);
        st.selectedChoice = right ? right.id : null;
        st.phase = 'act';
        renderUI();
      } else if (st.step !== 1) {
        setFinger(!st.finger);
      }
    } else if (e.code === 'KeyU') {
      e.preventDefault();
      if (st.phase === 'guess') {
        const right = STEPS[st.step].choices.find(ch => ch.correct);
        st.selectedChoice = right ? right.id : null;
        st.phase = 'act';
        renderUI();
      }
      setLifted(!st.lifted);
    } else if (e.code === 'KeyR') {
      e.preventDefault();
      playSound('tap');
      initStepState(st.step, true);
    }
  }, { signal: ctx.signal });

  ctx.onTick(dt => {
    const dtSec = Math.min(0.05, (dt || 16.67) / 1000);
    st.time += dtSec;

    if (st.demoQueue.length > 0) {
      st.demoTimer -= dtSec;
      if (st.demoTimer <= 0) {
        const item = st.demoQueue.shift();
        item.fn();
        st.demoTimer = st.demoQueue.length > 0 ? st.demoQueue[0].delay : 0;
      }
    }

    const targetLift = st.lifted ? 1 : 0;
    st.liftAnim += (targetLift - st.liftAnim) * Math.min(1, dtSec * 12);
    if (Math.abs(targetLift - st.liftAnim) < 0.005) st.liftAnim = targetLift;

    const targetFinger = st.finger ? 1 : 0;
    st.fingerAnim += (targetFinger - st.fingerAnim) * Math.min(1, dtSec * 16);
    if (Math.abs(targetFinger - st.fingerAnim) < 0.005) st.fingerAnim = targetFinger;

    if (!st.lifted) {
      st.waterInStraw += (CUP_BASE_LEVEL - st.waterInStraw) * Math.min(1, dtSec * 10);
    } else if (!st.finger) {
      st.waterInStraw = Math.max(0, st.waterInStraw - dtSec * 2.6);
    } else if (st.waterInStraw > 0.8) {
      st.waterInStraw = HELD_STRAW_LEVEL;
    }

    st.ripplePhase += dtSec * 7;
    st.rippleAmp = Math.max(0, st.rippleAmp - dtSec * 1.4);

    for (let i = st.drops.length - 1; i >= 0; i--) {
      const d = st.drops[i];
      d.dy += d.vy * dtSec;
      d.vy += 420 * dtSec;
      if (d.dy > 95) st.drops.splice(i, 1);
    }

    for (let i = st.popups.length - 1; i >= 0; i--) {
      st.popups[i].life -= dtSec * 1.25;
      if (st.popups[i].life <= 0) st.popups.splice(i, 1);
    }

    drawScene();
  });

  function reset() {
    initStepState(1, false);
    drawScene();
  }

  function destroy() {
    ro.disconnect();
    if (ctx.audio && ctx.audio.context && ctx.audio.context.state === 'running') {
      ctx.audio.context.suspend().catch(() => {});
    }
  }

  (window.__labs ||= {})['L2_straw'] = {
    setStep(n) {
      initStepState(n, true);
      drawScene();
    },
    setParam(key, value) {
      if (st.phase === 'guess') {
        const right = STEPS[st.step].choices.find(ch => ch.correct);
        st.selectedChoice = right ? right.id : null;
        st.phase = 'act';
      }
      if (key === 'finger') setFinger(Boolean(value));
      else if (key === 'lifted') setLifted(Boolean(value));
      else if (key === 'waterInStraw') st.waterInStraw = Number(value);
      else if (key === 'phase') {
        st.phase = String(value);
        renderUI();
      }
      drawScene();
    },
    run() {
      runDemo();
    },
    state() {
      return {
        step: st.step,
        phase: st.phase,
        finger: st.finger,
        lifted: st.lifted,
        waterInStraw: Number(st.waterInStraw.toFixed(3))
      };
    }
  };

  updateMuteUI();
  if (ctx.shot === 'poster') {
    st.step = 2;
    st.phase = 'done';
    st.selectedChoice = 'stay';
    st.finger = true;
    st.lifted = true;
    st.waterInStraw = HELD_STRAW_LEVEL;
    st.liftAnim = 1;
    st.fingerAnim = 1;
    st.marks[1] = STEPS[1];
    st.marks[2] = STEPS[2];
    renderUI();
  } else {
    initStepState(1, false);
  }
  resizeCanvas();

  return { reset, destroy };
}
