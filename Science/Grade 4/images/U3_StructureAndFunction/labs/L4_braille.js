export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--ink:#1f3436;--muted:#5e7376;--accent:#1f555c;--accent-soft:#e6f5f7;--warm:#f2a28a;--border:#d7e6e8;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex-wrap:nowrap;gap:6px;flex:1;min-width:0}.ck-ui-tab{flex:1;min-width:0;min-height:44px;padding:6px 6px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center}.ck-ui-icon{flex:0 0 44px;width:44px;min-height:44px;padding:0;display:inline-flex;align-items:center;justify-content:center}.canvas-wrap{width:100%;border-radius:var(--radius);overflow:hidden;border:1px solid var(--border);background:#efe6d5;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.panel-grid{display:grid;grid-template-columns:1fr 210px;gap:10px;margin-bottom:10px}.msg-card,.ctrl-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px}.ctrl-card{display:flex;flex-direction:column;justify-content:space-between;gap:8px}.op-group,.sec-group{display:flex;flex-direction:column;gap:8px}.op-group button,.sec-group button{width:100%;min-height:44px;padding:8px 12px;white-space:nowrap}.prompt-text{margin:0 0 8px 0;font-size:16px;line-height:1.5;font-weight:600}.sub-text{margin:0 0 8px 0;font-size:15px;line-height:1.5;color:var(--ink)}.quote-text{margin:6px 0 0 0;padding:8px 10px;background:var(--accent-soft);border-left:3px solid var(--accent);border-radius:6px;font-size:14px;line-height:1.45;color:var(--accent)}.choice-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.choice-row .ck-ui-choice{flex:1 1 auto;min-width:84px;min-height:44px;padding:8px 10px;white-space:nowrap}.letter-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-top:8px}.letter-grid .ck-ui-choice{min-height:44px;padding:6px 4px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center}.slot-row{display:flex;gap:6px;margin:6px 0}.slot-row .ck-ui-choice{flex:1 1 0;min-width:0;min-height:44px;padding:6px 4px;white-space:nowrap}.ck-ui-nav{display:flex;justify-content:flex-end;gap:8px;width:100%}.ck-ui-nav button{min-height:44px;padding:8px 16px;white-space:nowrap}.is-hidden{display:none !important}@media (max-width:559px){.panel-grid{grid-template-columns:1fr}.ctrl-card{flex-direction:row;flex-wrap:wrap}.op-group,.sec-group{flex:1 1 140px;flex-direction:row}}@media (max-width:520px){.lab{padding:8px}.ck-ui-tabs{gap:4px}.ck-ui-tab{font-size:12px;padding:4px 2px}.choice-row{flex-wrap:nowrap}.choice-row .ck-ui-choice{min-width:0;padding:6px 4px}.slot-row{flex-wrap:wrap}.slot-row .ck-ui-choice{flex:1 1 calc(50% - 6px)}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 做字母</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 摸單字</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 寫密語</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"canvas-wrap\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"點字互動實驗畫布\"></canvas></div><div class=\"panel-grid\"><div class=\"msg-card\" data-msg></div><div class=\"ctrl-card\" data-ctrl><div class=\"op-group\" data-ops></div><div class=\"sec-group\" data-secs></div></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div>";
const LETTERS = ['a','b','c','d','e','f','g','h','i','j'];
const BRAILLE_MAP = {
  a: [1,0,0,0,0,0],
  b: [1,1,0,0,0,0],
  c: [1,0,0,1,0,0],
  d: [1,0,0,1,1,0],
  e: [1,0,0,0,1,0],
  f: [1,1,0,1,0,0],
  g: [1,1,0,1,1,0],
  h: [1,1,0,0,1,0],
  i: [0,1,0,1,0,0],
  j: [0,1,0,1,1,0]
};
const WORD_CELLS = ['b', 'e', 'a', 'd'];

function matchLetter(dots) {
  for (const ch of LETTERS) {
    const ref = BRAILLE_MAP[ch];
    let ok = true;
    for (let i = 0; i < 6; i++) {
      if (Boolean(dots[i]) !== Boolean(ref[i])) { ok = false; break; }
    }
    if (ok) return ch;
  }
  return null;
}

export function mount(root, ctx) {
  const signal = ctx?.signal;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const labEl = root.querySelector('.lab');
  const canvas = root.querySelector('.lab-canvas');
  const c2d = canvas.getContext('2d');
  const msgEl = root.querySelector('[data-msg]');
  const opsEl = root.querySelector('[data-ops]');
  const secsEl = root.querySelector('[data-secs]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  const muteBtn = root.querySelector('[data-mute]');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));

  const st = {
    step: 1,
    phase: 'guess', // 'guess' | 'act' | 'done'
    guess1: null,
    guess2: null,
    dots: [false, false, false, false, false, false],
    dotAnim: [0, 0, 0, 0, 0, 0],
    savedLetters: [], // collected valid a-j letters in Step 1
    fingerCell: null, // 0..3 or null
    fingerX: 0.15, // normalized 0..1 across word strip
    fingerTargetX: null,
    activeSlot: 0,
    answers2: [null, null, null, null],
    cellDotReveal: [
      [0,0,0,0,0,0],
      [0,0,0,0,0,0],
      [0,0,0,0,0,0],
      [0,0,0,0,0,0]
    ],
    cellScale: [1, 1, 1, 1],
    secret3: [], // up to 4 letters in Step 3
    secretAnim: [1, 1, 1, 1],
    demoTimer: 0,
    demoQueue: [],
    time: 0,
    particles: [],
    pops: [],
    hitTargets: [], // {type, idx, x, y, r, w, h}
    draggingFinger: false,
    cssW: 640,
    cssH: 360
  };

  function playTone(freq, dur = 0.08, vol = 0.12) {
    if (!ctx?.audio?.enabled || !ctx?.audio?.context) return;
    try {
      const ac = ctx.audio.context;
      if (ac.state === 'suspended') ac.resume();
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.72, now + dur);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur);
    } catch (_) {}
  }

  function addPop(x, y, text) {
    if (reducedMotion) return;
    st.pops.push({ x, y, text, life: 1 });
  }

  function addSpark(x, y) {
    if (reducedMotion) return;
    for (let i = 0; i < 7; i++) {
      const a = (Math.PI * 2 * i) / 7 + Math.random() * 0.4;
      const spd = 28 + Math.random() * 45;
      st.particles.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, life: 1 });
    }
  }

  function updateMuteIcon() {
    const on = ctx?.audio?.enabled ?? true;
    muteBtn.textContent = on ? '🔊' : '🔇';
  }

  function isSolved() {
    if (st.step === 1) return matchLetter(st.dots) === 'c';
    if (st.step === 2) return WORD_CELLS.every((ch, i) => st.answers2[i] === ch);
    if (st.step === 3) return st.secret3.length > 0;
    return false;
  }

  function recordStep1Letter(ch) {
    if (ch && !st.savedLetters.includes(ch)) {
      st.savedLetters.push(ch);
    }
  }

  function setStep(n) {
    st.step = Math.max(1, Math.min(3, n));
    st.demoQueue = [];
    st.draggingFinger = false;
    if (st.step === 1) {
      st.phase = st.guess1 ? (matchLetter(st.dots) === 'c' ? 'done' : 'act') : 'guess';
    } else if (st.step === 2) {
      st.phase = st.guess2 ? (WORD_CELLS.every((c, i) => st.answers2[i] === c) ? 'done' : 'act') : 'guess';
      st.fingerCell = null;
      st.fingerTargetX = null;
    } else {
      st.phase = 'act';
      st.fingerCell = null;
    }
    syncUI();
  }

  function toggleDot1(idx, fromDemo = false) {
    if (st.step !== 1 || st.phase === 'guess') return;
    st.dots[idx] = !st.dots[idx];
    const target = st.hitTargets.find(t => t.type === 'dot1' && t.idx === idx);
    if (st.dots[idx]) {
      playTone(420 + idx * 35, 0.09, 0.14);
      if (target) {
        addPop(target.x, target.y - 18, '凸！');
        addSpark(target.x, target.y);
      }
    } else {
      playTone(260, 0.06, 0.08);
      if (target) addPop(target.x, target.y - 16, '平');
    }
    const ch = matchLetter(st.dots);
    if (ch) recordStep1Letter(ch);
    if (ch === 'c') {
      st.phase = 'done';
      playTone(660, 0.16, 0.14);
    } else if (!fromDemo && st.phase === 'done') {
      st.phase = 'act';
    }
    syncUI();
  }

  function enterFingerCell(cellIdx) {
    if (st.fingerCell === cellIdx) return;
    st.fingerCell = cellIdx;
    if (cellIdx !== null && cellIdx >= 0 && cellIdx < 4) {
      st.activeSlot = cellIdx;
      const ch = WORD_CELLS[cellIdx];
      const pattern = BRAILLE_MAP[ch];
      st.cellDotReveal[cellIdx] = [0,0,0,0,0,0];
      let delay = 0;
      for (let i = 0; i < 6; i++) {
        if (pattern[i]) {
          const d = delay;
          setTimeout(() => {
            if (st.step === 2 && st.fingerCell === cellIdx) {
              st.cellDotReveal[cellIdx][i] = 1;
              playTone(360 + i * 32, 0.07, 0.11);
            }
          }, d);
          delay += 75;
        }
      }
    }
    syncUI();
  }

  function runDemo() {
    st.demoQueue = [];
    if (st.step === 1) {
      if (st.phase === 'guess') return;
      st.dots = [false, false, false, false, false, false];
      st.phase = 'act';
      syncUI();
      st.demoQueue = [
        { t: 0.15, fn: () => toggleDot1(0, true) },
        { t: 0.55, fn: () => toggleDot1(3, true) }
      ];
      st.demoTimer = 0;
    } else if (st.step === 2) {
      if (st.phase === 'guess') return;
      st.fingerX = 0.04;
      st.fingerTargetX = null;
      st.demoQueue = [
        { t: 0.1, fn: () => { st.fingerTargetX = 0.14; enterFingerCell(0); } },
        { t: 0.9, fn: () => { st.fingerTargetX = 0.38; enterFingerCell(1); } },
        { t: 1.7, fn: () => { st.fingerTargetX = 0.62; enterFingerCell(2); } },
        { t: 2.5, fn: () => { st.fingerTargetX = 0.86; enterFingerCell(3); } }
      ];
      st.demoTimer = 0;
    } else if (st.step === 3) {
      st.secret3 = [];
      st.phase = 'act';
      syncUI();
      const demoWord = ['c', 'a', 'f', 'e'];
      st.demoQueue = demoWord.map((ch, idx) => ({
        t: 0.15 + idx * 0.38,
        fn: () => addSecretLetter(ch)
      }));
      st.demoTimer = 0;
    }
  }

  function addSecretLetter(ch) {
    if (st.secret3.length >= 4) return;
    st.secret3.push(ch);
    st.secretAnim[st.secret3.length - 1] = 0.1;
    playTone(400 + st.secret3.length * 45, 0.08, 0.12);
    st.phase = 'done';
    syncUI();
  }

  function retryCurrentStep() {
    st.demoQueue = [];
    if (st.step === 1) {
      st.dots = [false, false, false, false, false, false];
      st.dotAnim = [0,0,0,0,0,0];
      st.phase = st.guess1 ? 'act' : 'guess';
    } else if (st.step === 2) {
      st.fingerCell = null;
      st.fingerX = 0.14;
      st.fingerTargetX = null;
      st.activeSlot = 0;
      st.answers2 = [null, null, null, null];
      st.cellDotReveal = [[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0]];
      st.phase = st.guess2 ? 'act' : 'guess';
    } else {
      st.secret3 = [];
      st.phase = 'act';
    }
    syncUI();
  }

  function syncUI() {
    tabBtns.forEach(btn => {
      const s = Number(btn.dataset.step);
      btn.classList.toggle('is-active', s === st.step);
    });
    prevBtn.disabled = st.step === 1;
    nextBtn.disabled = st.step === 3;
    updateMuteIcon();

    msgEl.innerHTML = '';
    opsEl.innerHTML = '';
    secsEl.innerHTML = '';

    const showOps = !(st.step <= 2 && st.phase === 'guess');
    opsEl.classList.toggle('is-hidden', !showOps);

    if (showOps) {
      const demoBtn = document.createElement('button');
      demoBtn.type = 'button';
      demoBtn.className = 'ck-ui-op';
      demoBtn.textContent = '示範';
      demoBtn.addEventListener('click', runDemo, { signal });
      opsEl.appendChild(demoBtn);
    }

    if (st.step === 3 && st.secret3.length > 0) {
      const backBtn = document.createElement('button');
      backBtn.type = 'button';
      backBtn.className = 'ck-ui-sec';
      backBtn.textContent = '退一格';
      backBtn.addEventListener('click', () => {
        st.secret3.pop();
        if (st.secret3.length === 0) st.phase = 'act';
        syncUI();
      }, { signal });
      secsEl.appendChild(backBtn);
    }

    const retryBtn = document.createElement('button');
    retryBtn.type = 'button';
    retryBtn.className = 'ck-ui-sec';
    retryBtn.textContent = '再試一次';
    retryBtn.addEventListener('click', retryCurrentStep, { signal });
    secsEl.appendChild(retryBtn);

    if (st.step === 1) {
      if (st.phase === 'guess') {
        const p = document.createElement('p');
        p.className = 'prompt-text';
        p.textContent = '先猜猜看：字母 a 要凸起幾個點？';
        msgEl.appendChild(p);

        const row = document.createElement('div');
        row.className = 'choice-row';
        ['1 個', '3 個', '6 個'].forEach(opt => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'ck-ui-choice';
          b.textContent = opt;
          b.addEventListener('click', () => {
            st.guess1 = opt;
            st.phase = 'act';
            playTone(500, 0.07, 0.1);
            syncUI();
          }, { signal });
          row.appendChild(b);
        });
        msgEl.appendChild(row);
      } else if (st.phase === 'act') {
        const p = document.createElement('p');
        p.className = 'prompt-text';
        p.textContent = '請對照右卡，點出字母 c 的凸點！';
        msgEl.appendChild(p);
        const s = document.createElement('p');
        s.className = 'sub-text';
        s.textContent = '點圓點可切換凸起，或按鍵盤 1–6。';
        msgEl.appendChild(s);
      } else {
        const rightGuess = st.guess1 === '1 個';
        const p = document.createElement('p');
        p.className = 'prompt-text';
        p.textContent = (rightGuess ? '你猜對了，a 只要 1 個點！' : '其實 a 只要 1 個點喔！') + '答對了！c 是 1 號和 4 號點。';
        msgEl.appendChild(p);
        const q = document.createElement('p');
        q.className = 'quote-text';
        q.textContent = '課本說：「每個點字字元由最多六個點以不同的排列樣式組成。」';
        msgEl.appendChild(q);
      }
    } else if (st.step === 2) {
      if (st.phase === 'guess') {
        const p = document.createElement('p');
        p.className = 'prompt-text';
        p.textContent = '先猜猜看：點字要怎麼讀？';
        msgEl.appendChild(p);

        const row = document.createElement('div');
        row.className = 'choice-row';
        ['用眼睛看顏色', '用手指摸凸點'].forEach(opt => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'ck-ui-choice';
          b.textContent = opt;
          b.addEventListener('click', () => {
            st.guess2 = opt;
            st.phase = 'act';
            playTone(500, 0.07, 0.1);
            syncUI();
          }, { signal });
          row.appendChild(b);
        });
        msgEl.appendChild(row);
      } else {
        if (st.phase === 'done') {
          const rightGuess = st.guess2 === '用手指摸凸點';
          const p = document.createElement('p');
          p.className = 'prompt-text';
          p.textContent = (rightGuess ? '猜對了，要用手指摸凸點！' : '其實是用手指摸凸點喔！') + '你讀出了 bead（珠子）！';
          msgEl.appendChild(p);
          const q = document.createElement('p');
          q.className = 'quote-text';
          q.textContent = '課本說：「他們觸摸每個字母，感受點的排列圖樣。」';
          msgEl.appendChild(q);
        } else {
          const p = document.createElement('p');
          p.className = 'prompt-text';
          p.textContent = '拖動手指摸紙卡，再選出每格字母：';
          msgEl.appendChild(p);
        }

        const slotRow = document.createElement('div');
        slotRow.className = 'slot-row';
        for (let i = 0; i < 4; i++) {
          const sb = document.createElement('button');
          sb.type = 'button';
          sb.className = 'ck-ui-choice' + (st.activeSlot === i ? ' is-selected' : '');
          sb.textContent = `第${i + 1}格：${st.answers2[i] || '?'}`;
          sb.addEventListener('click', () => {
            st.activeSlot = i;
            syncUI();
          }, { signal });
          slotRow.appendChild(sb);
        }
        msgEl.appendChild(slotRow);

        const grid = document.createElement('div');
        grid.className = 'letter-grid';
        LETTERS.forEach(ch => {
          const lb = document.createElement('button');
          lb.type = 'button';
          lb.className = 'ck-ui-choice' + (st.answers2[st.activeSlot] === ch ? ' is-selected' : '');
          lb.textContent = ch;
          lb.addEventListener('click', () => {
            st.answers2[st.activeSlot] = ch;
            playTone(460, 0.06, 0.1);
            if (st.activeSlot < 3) {
              st.activeSlot++;
            }
            if (WORD_CELLS.every((c, idx) => st.answers2[idx] === c)) {
              st.phase = 'done';
              playTone(680, 0.18, 0.15);
            }
            syncUI();
          }, { signal });
          grid.appendChild(lb);
        });
        msgEl.appendChild(grid);
      }
    } else if (st.step === 3) {
      const p = document.createElement('p');
      p.className = 'prompt-text';
      p.textContent = st.secret3.length > 0
        ? '你寫出了點字！路易．布萊葉十五歲就發明了它。'
        : '點選下方字母，排出最多 4 個字的密語：';
      msgEl.appendChild(p);

      const grid = document.createElement('div');
      grid.className = 'letter-grid';
      LETTERS.forEach(ch => {
        const lb = document.createElement('button');
        lb.type = 'button';
        lb.className = 'ck-ui-choice';
        lb.textContent = ch;
        lb.disabled = st.secret3.length >= 4;
        lb.addEventListener('click', () => addSecretLetter(ch), { signal });
        grid.appendChild(lb);
      });
      msgEl.appendChild(grid);

      if (st.secret3.length > 0) {
        const q = document.createElement('p');
        q.className = 'quote-text';
        q.textContent = '課本說：「在他十五歲時，路易研發出了一套全新的凸點系統……如今被稱為點字（braille）。」';
        msgEl.appendChild(q);
      }
    }
  }

  // Drawing helpers
  function roundRect(ctx2, x, y, w, h, r) {
    ctx2.beginPath();
    ctx2.roundRect(x, y, w, h, r);
  }

  function drawBrailleDot(ctx2, cx, cy, r, raisedAmt, numLabel = null) {
    // Base shallow dimple
    ctx2.save();
    ctx2.beginPath();
    ctx2.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2.fillStyle = '#e7decb';
    ctx2.fill();
    ctx2.lineWidth = 1.2;
    ctx2.strokeStyle = '#cbbda3';
    ctx2.stroke();

    if (raisedAmt > 0.02) {
      const rr = r * (0.85 + 0.18 * raisedAmt);
      // Drop shadow
      ctx2.beginPath();
      ctx2.arc(cx + 2.5 * raisedAmt, cy + 3.5 * raisedAmt, rr, 0, Math.PI * 2);
      ctx2.fillStyle = `rgba(65, 48, 26, ${0.28 * raisedAmt})`;
      ctx2.fill();

      // 3D hemisphere gradient
      const grad = ctx2.createRadialGradient(
        cx - rr * 0.35, cy - rr * 0.35, rr * 0.1,
        cx, cy, rr
      );
      grad.addColorStop(0, '#fffdf8');
      grad.addColorStop(0.35, '#e8cfa6');
      grad.addColorStop(0.82, '#b88c52');
      grad.addColorStop(1, '#8c6432');

      ctx2.beginPath();
      ctx2.arc(cx, cy - 1.5 * raisedAmt, rr, 0, Math.PI * 2);
      ctx2.fillStyle = grad;
      ctx2.fill();

      // Specular highlight
      ctx2.beginPath();
      ctx2.arc(cx - rr * 0.3, cy - rr * 0.32 - 1.5 * raisedAmt, rr * 0.24, 0, Math.PI * 2);
      ctx2.fillStyle = `rgba(255,255,255,${0.75 * raisedAmt})`;
      ctx2.fill();
    }

    if (numLabel) {
      ctx2.font = `600 ${Math.max(13, Math.round(r * 0.65))}px system-ui, sans-serif`;
      ctx2.textAlign = 'center';
      ctx2.textBaseline = 'middle';
      ctx2.fillStyle = raisedAmt > 0.5 ? '#3a2711' : '#7b6f5b';
      ctx2.fillText(String(numLabel), cx, cy - 1.5 * raisedAmt);
    }
    ctx2.restore();
  }

  function drawMiniCell(ctx2, x, y, w, h, pattern, animArr = null) {
    roundRect(ctx2, x, y, w, h, 8);
    ctx2.fillStyle = '#f5eedf';
    ctx2.fill();
    ctx2.strokeStyle = '#d4c6ab';
    ctx2.lineWidth = 1;
    ctx2.stroke();

    const colX = [x + w * 0.33, x + w * 0.67];
    const rowY = [y + h * 0.22, y + h * 0.5, y + h * 0.78];
    const dotR = Math.min(w * 0.13, h * 0.095);

    for (let i = 0; i < 6; i++) {
      const col = i < 3 ? 0 : 1;
      const row = i % 3;
      const amt = animArr ? animArr[i] : (pattern[i] ? 1 : 0);
      drawBrailleDot(ctx2, colX[col], rowY[row], dotR, amt, null);
    }
  }

  function drawPaperCard(ctx2, x, y, w, h) {
    ctx2.save();
    // Soft shadow
    roundRect(ctx2, x + 3, y + 5, w, h, 14);
    ctx2.fillStyle = 'rgba(45, 35, 20, 0.14)';
    ctx2.fill();

    // Cardstock body
    const pg = ctx2.createLinearGradient(x, y, x, y + h);
    pg.addColorStop(0, '#fdfaf3');
    pg.addColorStop(1, '#f4ecdc');
    roundRect(ctx2, x, y, w, h, 14);
    ctx2.fillStyle = pg;
    ctx2.fill();
    ctx2.lineWidth = 1.5;
    ctx2.strokeStyle = '#dfd2b8';
    ctx2.stroke();

    // Subtle paper fiber lines
    ctx2.strokeStyle = 'rgba(180, 160, 125, 0.14)';
    ctx2.lineWidth = 1;
    for (let py = y + 18; py < y + h - 10; py += 22) {
      ctx2.beginPath();
      ctx2.moveTo(x + 14, py);
      ctx2.lineTo(x + w - 14, py);
      ctx2.stroke();
    }
    ctx2.restore();
  }

  function drawFinger(ctx2, tipX, tipY, pressing) {
    ctx2.save();
    ctx2.translate(tipX, tipY);
    ctx2.rotate(-0.18);

    // Shadow
    roundRect(ctx2, -14, -4, 34, 72, 16);
    ctx2.fillStyle = 'rgba(40, 28, 15, 0.18)';
    ctx2.fill();

    // Finger body
    const fg = ctx2.createLinearGradient(-16, 0, 18, 0);
    fg.addColorStop(0, '#f6c8a8');
    fg.addColorStop(0.5, '#fbd9bf');
    fg.addColorStop(1, '#e4ae89');
    roundRect(ctx2, -16, -8, 32, 70, 16);
    ctx2.fillStyle = fg;
    ctx2.fill();
    ctx2.strokeStyle = '#c88c66';
    ctx2.lineWidth = 1.5;
    ctx2.stroke();

    // Fingernail hint
    roundRect(ctx2, -9, -2, 18, 15, 8);
    ctx2.fillStyle = 'rgba(255, 245, 238, 0.65)';
    ctx2.fill();

    if (pressing) {
      ctx2.beginPath();
      ctx2.arc(0, 0, 20 + Math.sin(st.time * 8) * 3, 0, Math.PI * 2);
      ctx2.strokeStyle = 'rgba(31, 85, 92, 0.45)';
      ctx2.lineWidth = 2;
      ctx2.stroke();
    }
    ctx2.restore();
  }

  function drawScene() {
    const w = st.cssW;
    const h = st.cssH;
    const isNarrow = w < 560;
    st.hitTargets = [];

    // Warm wooden desk background + window light
    const bgGrad = c2d.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, '#f6efe2');
    bgGrad.addColorStop(0.55, '#ebdfc9');
    bgGrad.addColorStop(1, '#dfcfb2');
    c2d.fillStyle = bgGrad;
    c2d.fillRect(0, 0, w, h);

    // Soft window sunlight patch
    const sunGrad = c2d.createRadialGradient(w * 0.18, h * 0.12, 10, w * 0.25, h * 0.2, w * 0.55);
    sunGrad.addColorStop(0, 'rgba(255, 253, 244, 0.55)');
    sunGrad.addColorStop(1, 'rgba(255, 253, 244, 0)');
    c2d.fillStyle = sunGrad;
    c2d.fillRect(0, 0, w, h);

    // Breathing dust motes
    if (!reducedMotion) {
      c2d.fillStyle = 'rgba(255, 250, 235, 0.55)';
      for (let i = 0; i < 6; i++) {
        const mx = ((i * 137 + st.time * (6 + i)) % (w - 20)) + 10;
        const my = ((i * 89 + Math.sin(st.time * 0.8 + i) * 14) % (h - 20)) + 10;
        c2d.beginPath();
        c2d.arc(mx, my, 2 + (i % 2), 0, Math.PI * 2);
        c2d.fill();
      }
    }

    // Layout regions
    const pad = isNarrow ? 10 : 14;
    let mainBox, refBox, savedBox;
    if (isNarrow) {
      const mainH = Math.round(h * 0.56);
      mainBox = { x: pad, y: pad, w: w - pad * 2, h: mainH };
      refBox = { x: pad, y: pad + mainH + 8, w: w - pad * 2, h: h - mainH - pad * 2 - 8 };
      savedBox = null;
    } else {
      const leftW = Math.round((w - pad * 3) * 0.57);
      const rightW = w - pad * 3 - leftW;
      mainBox = { x: pad, y: pad, w: leftW, h: h - pad * 2 };
      const hasSaved = st.savedLetters.length > 0 && st.step === 1;
      const refH = hasSaved ? Math.round((h - pad * 3) * 0.64) : (h - pad * 2);
      refBox = { x: pad * 2 + leftW, y: pad, w: rightW, h: refH };
      savedBox = hasSaved ? { x: pad * 2 + leftW, y: pad * 2 + refH, w: rightW, h: h - pad * 3 - refH } : null;
    }

    // 1. Main Braille Card
    drawPaperCard(c2d, mainBox.x, mainBox.y, mainBox.w, mainBox.h);

    if (st.step === 1) {
      // Title badge
      c2d.font = '700 15px system-ui, sans-serif';
      c2d.fillStyle = '#1f555c';
      c2d.textAlign = 'left';
      c2d.textBaseline = 'top';
      c2d.fillText('點字格（點圓點凸起）', mainBox.x + 14, mainBox.y + 12);

      // Large interactive 6-dot cell
      const cellH = mainBox.h - 74;
      const cellW = Math.min(mainBox.w * 0.52, cellH * 0.78);
      const cx0 = mainBox.x + (mainBox.w - cellW) / 2;
      const cy0 = mainBox.y + 38;

      roundRect(c2d, cx0, cy0, cellW, cellH, 12);
      c2d.fillStyle = '#f3ead7';
      c2d.fill();
      c2d.strokeStyle = '#cbbba0';
      c2d.lineWidth = 1.5;
      c2d.stroke();

      const colX = [cx0 + cellW * 0.32, cx0 + cellW * 0.68];
      const rowY = [cy0 + cellH * 0.21, cy0 + cellH * 0.5, cy0 + cellH * 0.79];
      const dotR = Math.max(15, Math.min(cellW * 0.15, cellH * 0.11));

      for (let i = 0; i < 6; i++) {
        const col = i < 3 ? 0 : 1;
        const row = i % 3;
        const dx = colX[col];
        const dy = rowY[row];
        drawBrailleDot(c2d, dx, dy, dotR, st.dotAnim[i], i + 1);
        st.hitTargets.push({ type: 'dot1', idx: i, x: dx, y: dy, r: Math.max(24, dotR + 8) });
      }

      // Live readout at bottom of main card
      const det = matchLetter(st.dots);
      const anyDot = st.dots.some(Boolean);
      const readout = det ? `這是字母：${det}` : (anyDot ? '不是 a–j 的字母' : '這是字母：?');
      c2d.font = '700 16px system-ui, sans-serif';
      c2d.fillStyle = det === 'c' ? '#1f555c' : '#1f3436';
      c2d.textAlign = 'center';
      c2d.textBaseline = 'middle';
      c2d.fillText(readout, mainBox.x + mainBox.w / 2, mainBox.y + mainBox.h - 18);

      // On narrow screen, show compact saved badge if any
      if (isNarrow && st.savedLetters.length > 0) {
        c2d.font = '600 13px system-ui, sans-serif';
        c2d.fillStyle = '#5e7376';
        c2d.textAlign = 'right';
        c2d.fillText('已做出：' + st.savedLetters.join(' '), mainBox.x + mainBox.w - 12, mainBox.y + 14);
      }
    } else if (st.step === 2) {
      c2d.font = '700 15px system-ui, sans-serif';
      c2d.fillStyle = '#1f555c';
      c2d.textAlign = 'left';
      c2d.textBaseline = 'top';
      c2d.fillText('用手指滑過 4 格點字（讀出英文單字）', mainBox.x + 14, mainBox.y + 12);

      const stripX = mainBox.x + 16;
      const stripW = mainBox.w - 32;
      const cellGap = isNarrow ? 8 : 12;
      const cellW = (stripW - cellGap * 3) / 4;
      const cellH = Math.min(mainBox.h * 0.56, cellW * 1.42);
      const stripY = mainBox.y + 44;

      st.hitTargets.push({ type: 'wordStrip', x: stripX, y: stripY, w: stripW, h: cellH + 34 });

      for (let i = 0; i < 4; i++) {
        const scale = st.cellScale[i];
        const baseCx = stripX + i * (cellW + cellGap) + cellW / 2;
        const baseCy = stripY + cellH / 2;
        const cw = cellW * scale;
        const ch = cellH * scale;
        const cx = baseCx - cw / 2;
        const cy = baseCy - ch / 2;

        const hovered = st.fingerCell === i;
        if (hovered) {
          roundRect(c2d, cx - 3, cy - 3, cw + 6, ch + 6, 11);
          c2d.strokeStyle = '#1f555c';
          c2d.lineWidth = 2;
          c2d.stroke();
        }

        const pat = BRAILLE_MAP[WORD_CELLS[i]];
        const reveal = hovered ? st.cellDotReveal[i] : pat.map(v => v ? 0.55 : 0);
        drawMiniCell(c2d, cx, cy, cw, ch, pat, reveal);

        // Answer slot indicator under each cell
        const ans = st.answers2[i];
        c2d.font = '700 15px system-ui, sans-serif';
        c2d.textAlign = 'center';
        c2d.textBaseline = 'top';
        c2d.fillStyle = ans === WORD_CELLS[i] ? '#1f555c' : '#5e7376';
        c2d.fillText(ans ? ans : `(${i + 1})`, baseCx, stripY + cellH + 8);
      }

      // Magnified tactile bubble when hovering a cell
      if (st.fingerCell !== null && st.fingerCell >= 0 && st.fingerCell < 4) {
        const i = st.fingerCell;
        const baseCx = stripX + i * (cellW + cellGap) + cellW / 2;
        const bubW = isNarrow ? 54 : 64;
        const bubH = isNarrow ? 68 : 80;
        const bx = Math.min(mainBox.x + mainBox.w - bubW - 10, Math.max(mainBox.x + 10, baseCx + cellW * 0.25));
        const by = Math.max(mainBox.y + 34, stripY - 12);

        roundRect(c2d, bx, by, bubW, bubH, 10);
        c2d.fillStyle = 'rgba(255, 253, 247, 0.96)';
        c2d.fill();
        c2d.strokeStyle = '#1f555c';
        c2d.lineWidth = 1.8;
        c2d.stroke();

        const pat = BRAILLE_MAP[WORD_CELLS[i]];
        drawMiniCell(c2d, bx + 5, by + 5, bubW - 10, bubH - 10, pat, st.cellDotReveal[i]);
      }

      // Draw finger cursor
      const fx = stripX + st.fingerX * stripW;
      const fy = stripY + cellH * 0.62;
      drawFinger(c2d, fx, fy, st.fingerCell !== null);
    } else if (st.step === 3) {
      c2d.font = '700 15px system-ui, sans-serif';
      c2d.fillStyle = '#1f555c';
      c2d.textAlign = 'left';
      c2d.textBaseline = 'top';
      c2d.fillText('我的點字密語（最多 4 字）', mainBox.x + 14, mainBox.y + 12);

      const stripX = mainBox.x + 16;
      const stripW = mainBox.w - 32;
      const cellGap = isNarrow ? 8 : 12;
      const cellW = (stripW - cellGap * 3) / 4;
      const cellH = Math.min(mainBox.h * 0.56, cellW * 1.42);
      const stripY = mainBox.y + 44;

      for (let i = 0; i < 4; i++) {
        const cx = stripX + i * (cellW + cellGap);
        const ch = st.secret3[i];
        if (ch) {
          const pat = BRAILLE_MAP[ch];
          const anim = pat.map(v => v ? st.secretAnim[i] : 0);
          drawMiniCell(c2d, cx, stripY, cellW, cellH, pat, anim);
          c2d.font = '700 16px system-ui, sans-serif';
          c2d.fillStyle = '#1f3436';
          c2d.textAlign = 'center';
          c2d.textBaseline = 'top';
          c2d.fillText(ch, cx + cellW / 2, stripY + cellH + 8);
        } else {
          roundRect(c2d, cx, stripY, cellW, cellH, 8);
          c2d.setLineDash([4, 4]);
          c2d.strokeStyle = '#c5b79c';
          c2d.lineWidth = 1.2;
          c2d.stroke();
          c2d.setLineDash([]);
        }
      }
    }

    // 2. Reference Chart Card (a-j)
    drawPaperCard(c2d, refBox.x, refBox.y, refBox.w, refBox.h);
    c2d.font = '700 14px system-ui, sans-serif';
    c2d.fillStyle = '#1f555c';
    c2d.textAlign = 'left';
    c2d.textBaseline = 'top';
    c2d.fillText('點字對照表（a–j）', refBox.x + 12, refBox.y + 10);

    const gridTop = refBox.y + 32;
    const gridH = refBox.h - 38;
    const gridLeft = refBox.x + 10;
    const gridW = refBox.w - 20;
    const cols = 5;
    const rows = 2;
    const itemW = gridW / cols;
    const itemH = gridH / rows;

    LETTERS.forEach((ch, idx) => {
      const r = Math.floor(idx / cols);
      const c = idx % cols;
      const ix = gridLeft + c * itemW;
      const iy = gridTop + r * itemH;
      const labelH = 18;
      const mcH = Math.max(24, itemH - labelH - 4);
      const mcW = Math.min(itemW - 6, mcH * 0.76);
      const mcx = ix + (itemW - mcW) / 2;

      drawMiniCell(c2d, mcx, iy, mcW, mcH, BRAILLE_MAP[ch]);

      c2d.font = '700 14px system-ui, sans-serif';
      c2d.fillStyle = '#1f3436';
      c2d.textAlign = 'center';
      c2d.textBaseline = 'top';
      c2d.fillText(ch, ix + itemW / 2, iy + mcH + 2);
    });

    // 3. Saved Letters Card (desktop Step 1)
    if (savedBox) {
      drawPaperCard(c2d, savedBox.x, savedBox.y, savedBox.w, savedBox.h);
      c2d.font = '700 14px system-ui, sans-serif';
      c2d.fillStyle = '#1f555c';
      c2d.textAlign = 'left';
      c2d.textBaseline = 'top';
      c2d.fillText('做過的字母', savedBox.x + 12, savedBox.y + 8);

      const maxShow = Math.min(5, st.savedLetters.length);
      const sAreaX = savedBox.x + 10;
      const sAreaW = savedBox.w - 20;
      const slotW = sAreaW / 5;
      const cellH = Math.max(22, savedBox.h - 46);
      const cellW = Math.min(slotW - 6, cellH * 0.76);

      for (let i = 0; i < maxShow; i++) {
        const ch = st.savedLetters[st.savedLetters.length - maxShow + i];
        const sx = sAreaX + i * slotW + (slotW - cellW) / 2;
        const sy = savedBox.y + 28;
        drawMiniCell(c2d, sx, sy, cellW, cellH, BRAILLE_MAP[ch]);
        c2d.font = '700 13px system-ui, sans-serif';
        c2d.fillStyle = '#1f3436';
        c2d.textAlign = 'center';
        c2d.textBaseline = 'top';
        c2d.fillText(ch, sx + cellW / 2, sy + cellH + 1);
      }
    }

    // Particles & onomatopoeia pops
    for (const pt of st.particles) {
      c2d.beginPath();
      c2d.arc(pt.x, pt.y, 3 * pt.life, 0, Math.PI * 2);
      c2d.fillStyle = `rgba(242, 162, 138, ${pt.life})`;
      c2d.fill();
    }
    for (const pop of st.pops) {
      c2d.save();
      c2d.font = '800 16px system-ui, sans-serif';
      c2d.textAlign = 'center';
      c2d.textBaseline = 'middle';
      c2d.fillStyle = `rgba(31, 85, 92, ${pop.life})`;
      c2d.fillText(pop.text, pop.x, pop.y);
      c2d.restore();
    }
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(300, Math.round(rect.width));
    const isNarrow = w < 560;
    const rawH = isNarrow ? 410 : Math.round((w * 9) / 16);
    const h = Math.max(240, Math.min(520, rawH));
    st.cssW = w;
    st.cssH = h;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.height = `${h}px`;
    c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawScene();
  }

  function getCanvasPos(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function handleFingerPointer(pos) {
    const strip = st.hitTargets.find(t => t.type === 'wordStrip');
    if (!strip) return;
    const norm = Math.max(0, Math.min(1, (pos.x - strip.x) / strip.w));
    st.fingerX = norm;
    const cellIdx = Math.min(3, Math.floor(norm * 4));
    enterFingerCell(cellIdx);
  }

  canvas.addEventListener('pointerdown', e => {
    const pos = getCanvasPos(e);
    if (st.step === 1 && st.phase !== 'guess') {
      for (const t of st.hitTargets) {
        if (t.type === 'dot1' && Math.hypot(pos.x - t.x, pos.y - t.y) <= t.r) {
          toggleDot1(t.idx);
          return;
        }
      }
    } else if (st.step === 2 && st.phase !== 'guess') {
      const strip = st.hitTargets.find(t => t.type === 'wordStrip');
      if (strip && pos.y >= strip.y - 20 && pos.y <= strip.y + strip.h + 40) {
        st.draggingFinger = true;
        st.fingerTargetX = null;
        canvas.setPointerCapture(e.pointerId);
        handleFingerPointer(pos);
      }
    }
  }, { signal });

  canvas.addEventListener('pointermove', e => {
    if (st.draggingFinger && st.step === 2) {
      handleFingerPointer(getCanvasPos(e));
    }
  }, { signal });

  canvas.addEventListener('pointerup', () => {
    st.draggingFinger = false;
  }, { signal });

  canvas.addEventListener('pointercancel', () => {
    st.draggingFinger = false;
  }, { signal });

  // Keyboard controls
  labEl.addEventListener('keydown', e => {
    if (e.key === 'r' || e.key === 'R') {
      reset();
      return;
    }
    if (st.step === 1 && st.phase !== 'guess' && e.key >= '1' && e.key <= '6') {
      toggleDot1(Number(e.key) - 1);
    } else if (st.step === 2 && st.phase !== 'guess') {
      if (e.key === 'ArrowRight') {
        const next = st.fingerCell === null ? 0 : Math.min(3, st.fingerCell + 1);
        st.fingerTargetX = (next + 0.5) / 4;
        enterFingerCell(next);
      } else if (e.key === 'ArrowLeft') {
        const prev = st.fingerCell === null ? 0 : Math.max(0, st.fingerCell - 1);
        st.fingerTargetX = (prev + 0.5) / 4;
        enterFingerCell(prev);
      }
    }
  }, { signal });

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => setStep(Number(btn.dataset.step)), { signal });
  });
  prevBtn.addEventListener('click', () => setStep(st.step - 1), { signal });
  nextBtn.addEventListener('click', () => setStep(st.step + 1), { signal });
  muteBtn.addEventListener('click', () => {
    if (ctx?.audio?.setEnabled) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      updateMuteIcon();
    }
  }, { signal });

  const ro = new ResizeObserver(resize);
  ro.observe(canvas.parentElement);

  const stopTick = ctx.onTick(dtMs => {
    const dt = dtMs / 1000;
    st.time += dt;

    // Smooth dot elevation in Step 1
    for (let i = 0; i < 6; i++) {
      const target = st.dots[i] ? 1 : 0;
      st.dotAnim[i] += (target - st.dotAnim[i]) * Math.min(1, dt * 16);
    }

    // Smooth cell hover scale in Step 2
    for (let i = 0; i < 4; i++) {
      const targetScale = st.fingerCell === i ? 1.07 : 1;
      st.cellScale[i] += (targetScale - st.cellScale[i]) * Math.min(1, dt * 14);
    }

    // Smooth finger glide during demo or arrow keys
    if (st.fingerTargetX !== null && !st.draggingFinger) {
      st.fingerX += (st.fingerTargetX - st.fingerX) * Math.min(1, dt * 7);
    }

    // Smooth secret letter pop-in in Step 3
    for (let i = 0; i < 4; i++) {
      st.secretAnim[i] += (1 - st.secretAnim[i]) * Math.min(1, dt * 12);
    }

    // Demo queue
    if (st.demoQueue.length > 0) {
      st.demoTimer += dt;
      while (st.demoQueue.length > 0 && st.demoTimer >= st.demoQueue[0].t) {
        const item = st.demoQueue.shift();
        item.fn();
      }
    }

    // Particles & pops
    for (let i = st.particles.length - 1; i >= 0; i--) {
      const pt = st.particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.life -= dt * 2.4;
      if (pt.life <= 0) st.particles.splice(i, 1);
    }
    for (let i = st.pops.length - 1; i >= 0; i--) {
      const pop = st.pops[i];
      pop.y -= 24 * dt;
      pop.life -= dt * 1.6;
      if (pop.life <= 0) st.pops.splice(i, 1);
    }

    drawScene();
  });

  function reset() {
    st.step = 1;
    st.phase = 'guess';
    st.guess1 = null;
    st.guess2 = null;
    st.dots = [false, false, false, false, false, false];
    st.dotAnim = [0, 0, 0, 0, 0, 0];
    st.savedLetters = [];
    st.fingerCell = null;
    st.fingerX = 0.14;
    st.fingerTargetX = null;
    st.activeSlot = 0;
    st.answers2 = [null, null, null, null];
    st.cellDotReveal = [[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0]];
    st.secret3 = [];
    st.demoQueue = [];
    st.particles = [];
    st.pops = [];
    syncUI();
    drawScene();
  }

  function destroy() {
    ro.disconnect();
    if (typeof stopTick === 'function') stopTick();
  }

  // Poster shot state
  if (ctx?.shot === 'poster') {
    st.step = 2;
    st.phase = 'act';
    st.guess2 = '用手指摸凸點';
    st.fingerCell = 1;
    st.fingerX = 0.38;
    st.cellDotReveal[1] = [1, 0, 0, 0, 1, 0];
    st.answers2 = ['b', null, null, null];
    st.savedLetters = ['a', 'c'];
  }

  syncUI();
  resize();

  (window.__labs ||= {})['L4_braille'] = {
    setStep,
    setParam(key, value) {
      if (key === 'dots' && Array.isArray(value)) {
        st.dots = value.slice(0, 6).map(Boolean);
        st.dotAnim = st.dots.map(v => v ? 1 : 0);
        const ch = matchLetter(st.dots);
        if (ch) recordStep1Letter(ch);
        if (st.step === 1 && ch === 'c') st.phase = 'done';
        syncUI();
      } else if (key === 'guess') {
        if (st.step === 1) st.guess1 = value;
        if (st.step === 2) st.guess2 = value;
        st.phase = 'act';
        syncUI();
      } else if (key === 'answers' && Array.isArray(value)) {
        if (st.step === 2) {
          st.answers2 = value.slice(0, 4);
          if (WORD_CELLS.every((c, i) => st.answers2[i] === c)) st.phase = 'done';
        } else if (st.step === 3) {
          st.secret3 = value.slice(0, 4);
          if (st.secret3.length > 0) st.phase = 'done';
        }
        syncUI();
      } else if (key === 'fingerCell') {
        enterFingerCell(value);
      }
    },
    run: runDemo,
    state() {
      let currentDots = [...st.dots];
      let currentLetter = matchLetter(st.dots);
      let answers = [];
      if (st.step === 2) {
        if (st.fingerCell !== null && st.fingerCell >= 0 && st.fingerCell < 4) {
          const ch = WORD_CELLS[st.fingerCell];
          currentDots = BRAILLE_MAP[ch].map(Boolean);
          currentLetter = ch;
        } else {
          currentDots = [false, false, false, false, false, false];
          currentLetter = null;
        }
        answers = [...st.answers2];
      } else if (st.step === 3) {
        const lastCh = st.secret3[st.secret3.length - 1] || null;
        currentDots = lastCh ? BRAILLE_MAP[lastCh].map(Boolean) : [false, false, false, false, false, false];
        currentLetter = lastCh;
        answers = [...st.secret3];
      }
      return {
        step: st.step,
        phase: st.phase,
        dots: currentDots,
        letter: currentLetter,
        fingerCell: st.step === 2 ? st.fingerCell : null,
        answers,
        solved: isSolved()
      };
    }
  };

  return { reset, destroy };
}
