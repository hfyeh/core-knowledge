export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--bd:#d7e6e8;--ink:#1f3436;--mut:#5e7376;--pri:#1f555c;--pri-lt:#e6f5f7;--acc:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--bd);border-radius:14px;padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex-wrap:nowrap;gap:6px;flex:1;min-width:0}.ck-ui-tab{flex:1;min-width:0;min-height:44px;padding:6px 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px}.lab-stage{background:var(--card);border:1px solid var(--bd);border-radius:14px;overflow:hidden;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-panels{display:grid;grid-template-columns:1.35fr 1fr;gap:10px;margin-bottom:10px}.lab-msg,.lab-ctrl{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:12px}.lab-ctrl{display:flex;flex-direction:column;gap:8px;justify-content:center}.lab-ctrl.is-hidden{display:none}.lab-q{margin:0 0 8px;font-size:16px;font-weight:700;line-height:1.45}.lab-p{margin:0 0 6px;font-size:15px;line-height:1.5}.lab-quote{margin:8px 0 0;padding:8px 10px;background:var(--pri-lt);border-left:3px solid var(--pri);border-radius:8px;font-size:14px;color:var(--ink);line-height:1.45}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice,.ck-ui-op,.ck-ui-sec{min-height:44px;padding:8px 14px;white-space:nowrap}.ck-ui-choice{flex:1 1 130px}.lab-ops{display:flex;flex-wrap:wrap;gap:8px}.lab-ops .ck-ui-op{flex:1 1 100px}.ck-ui-nav{display:flex;justify-content:flex-end;gap:8px;width:100%}.ck-ui-prev,.ck-ui-next{min-height:44px;padding:8px 16px;white-space:nowrap}@media (max-width:559px){.lab{padding:8px}.lab-panels{grid-template-columns:1fr}}@media (max-width:520px){.ck-ui-tab{font-size:12px;padding:6px 4px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 順序很重要</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 如果／就</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 變數：批數</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換音效\" title=\"切換音效\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"貝果烘焙坊演算法互動場景\"></canvas></div><div class=\"lab-panels\"><div class=\"lab-msg\" aria-live=\"polite\"></div><div class=\"lab-ctrl\"><div class=\"lab-ops\"><button type=\"button\" class=\"ck-ui-op\" data-act=\"run\">▶ 執行</button><button type=\"button\" class=\"ck-ui-op\" data-act=\"demo\">✨ 示範</button><button type=\"button\" class=\"ck-ui-op\" data-act=\"fruit\" hidden>藍莓 ↔ 櫻桃</button></div><button type=\"button\" class=\"ck-ui-sec\" data-act=\"retry\">↻ 再試一次</button></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\">下一步 →</button></div></div>";
export function mount(root, ctx) {
  const lab = root.querySelector('.lab');
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const msgEl = root.querySelector('.lab-msg');
  const ctrlEl = root.querySelector('.lab-ctrl');
  const tabs = [...root.querySelectorAll('.ck-ui-tab')];
  const muteBtn = root.querySelector('[data-mute]');
  const runBtn = root.querySelector('[data-act="run"]');
  const demoBtn = root.querySelector('[data-act="demo"]');
  const fruitBtn = root.querySelector('[data-act="fruit"]');
  const retryBtn = root.querySelector('[data-act="retry"]');
  const prevBtn = root.querySelector('.ck-ui-prev');
  const nextBtn = root.querySelector('.ck-ui-next');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const BASE_CARDS = [
    { id: 'mix', label: '混合麵粉、酵母和鹽', color: '#f6d58e', icon: '🥣' },
    { id: 'water', label: '加水', color: '#a8dcf0', icon: '💧' },
    { id: 'fruit', label: '加入藍莓乾', color: '#c7b8f5', icon: '🫐' },
    { id: 'knead', label: '攪拌麵團 5 分鐘', color: '#f5be9b', icon: '🥄' },
    { id: 'shape', label: '把麵團做成圈圈', color: '#f3d1a4', icon: '🥯' },
    { id: 'bake', label: '放進烤箱烤', color: '#f2a28a', icon: '🔥' }
  ];
  const COND_CARD = { id: 'cond', label: '如果 麵團太乾，就 加一點水', color: '#b7e4c7', icon: '❓' };

  const STEP_META = {
    1: {
      q: '先猜一猜：把步驟順序弄亂，貝果會怎樣？',
      choices: ['還是一樣好吃', '做不出來'],
      ans: 1,
      winSummary: '演算法就是有順序的步驟。順序錯了，電腦（和機器人）就做不好。',
      quote: '課本說：如果演算法的步驟不完整或順序錯誤，那麼電腦裝置就無法完成它該做的事。'
    },
    2: {
      q: '先猜一猜：如果麵團太乾，機器人會怎麼做？',
      choices: ['加一點水', '直接烤'],
      ans: 0,
      winSummary: '如果／就條件句：如果發生某件事，就做另一件事。',
      quote: '課本說：如果做了或沒做某件事，那麼另一件事就會發生或不會發生。'
    },
    3: {
      q: '先猜一猜：每做好一批，「批數」會？',
      choices: ['加 1', '不變'],
      ans: 0,
      winSummary: '批數是變數：每次執行都可能不一樣。換食材不會改變步驟。',
      quote: '課本說：林爸爸製作貝果的次數就是食譜程式中的一個變數。'
    }
  };

  let st = {
    step: 1,
    phase: 'guess',
    guessPicked: null,
    slots: Array(6).fill(null),
    trayOrder: [],
    result: null,
    failAt: null,
    failMsg: '',
    batches: 0,
    dough: 'ok',
    fruit: 'blueberry',
    activeSlot: -1,
    selectedCard: null,
    step2Count: 0,
    step2Seen: { ok: false, dry: false },
    step3CherryDone: false,
    lastNote: ''
  };

  let anim = {
    t: 0,
    runTimer: 0,
    runIdx: -1,
    flashTimer: 0,
    popText: '',
    popTimer: 0,
    popX: 0,
    popY: 0,
    particles: [],
    condAction: ''
  };

  let drag = {
    active: false,
    id: null,
    fromSlot: -1,
    x: 0,
    y: 0,
    startX: 0,
    startY: 0,
    moved: false
  };

  let layout = { w: 600, h: 360, narrow: false, slotRects: [], cardRects: [], robotBox: null, boardBox: null };

  function tone(freq, dur = 0.12, type = 'sine', vol = 0.12) {
    const ac = ctx.audio && ctx.audio.context;
    if (!ac || !ctx.audio.enabled) return;
    try {
      if (ac.state === 'suspended') ac.resume();
      const o = ac.createOscillator();
      const gain = ac.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, ac.currentTime);
      gain.gain.setValueAtTime(vol, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
      o.connect(gain);
      gain.connect(ac.destination);
      o.start();
      o.stop(ac.currentTime + dur);
    } catch {}
  }

  function playStepSound(ok) {
    if (ok) {
      tone(523, 0.1, 'triangle', 0.14);
      setTimeout(() => tone(659, 0.12, 'triangle', 0.14), 90);
      setTimeout(() => tone(784, 0.22, 'triangle', 0.16), 180);
    } else {
      tone(220, 0.16, 'sawtooth', 0.12);
      setTimeout(() => tone(175, 0.24, 'sawtooth', 0.12), 140);
    }
  }

  function getCardsForStep(step = st.step) {
    const list = BASE_CARDS.map(c => c.id === 'fruit'
      ? { ...c, label: st.fruit === 'cherry' ? '加入櫻桃乾' : '加入藍莓乾', icon: st.fruit === 'cherry' ? '🍒' : '🫐', color: st.fruit === 'cherry' ? '#f7b2bd' : '#c7b8f5' }
      : { ...c });
    if (step === 2) list.push({ ...COND_CARD });
    return list;
  }

  function cardById(id) {
    return getCardsForStep(st.step).find(c => c.id === id) || (id === 'cond' ? COND_CARD : BASE_CARDS.find(c => c.id === id));
  }

  function shuffledIds(step) {
    return step === 2
      ? ['bake', 'knead', 'cond', 'mix', 'shape', 'water', 'fruit']
      : ['bake', 'knead', 'mix', 'shape', 'water', 'fruit'];
  }

  function expectedOrder(step = st.step) {
    return step === 2
      ? ['mix', 'water', 'fruit', 'knead', 'cond', 'shape', 'bake']
      : ['mix', 'water', 'fruit', 'knead', 'shape', 'bake'];
  }

  function nextStep2Dough() {
    if (st.step2Count === 0) return 'ok';
    if (st.step2Count === 1) return 'dry';
    return Math.random() < 0.5 ? 'ok' : 'dry';
  }

  function spawnParticles(x, y, color, count = 12) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const sp = 40 + Math.random() * 80;
      anim.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 20, life: 0.7, color });
    }
  }

  function triggerPop(text, x, y) {
    anim.popText = text;
    anim.popX = x;
    anim.popY = y;
    anim.popTimer = 0.75;
  }

  function initStep(step, keepBatches = false) {
    st.step = step;
    st.phase = 'guess';
    st.guessPicked = null;
    const len = step === 2 ? 7 : 6;
    st.slots = Array(len).fill(null);
    st.trayOrder = shuffledIds(step);
    st.result = null;
    st.failAt = null;
    st.failMsg = '';
    st.activeSlot = -1;
    st.selectedCard = null;
    st.lastNote = '';
    anim.runIdx = -1;
    anim.condAction = '';
    if (!keepBatches) st.batches = 0;
    if (step === 2) {
      st.step2Count = 0;
      st.dough = 'ok';
      st.step2Seen = { ok: false, dry: false };
    } else {
      st.dough = 'ok';
    }
    if (step !== 3) {
      st.fruit = 'blueberry';
    } else {
      st.batches = 0;
      st.fruit = 'blueberry';
      st.step3CherryDone = false;
    }
    computeLayout();
    renderUI();
  }

  function evaluateSlots() {
    const exp = expectedOrder(st.step);
    const s = st.slots;
    for (let i = 0; i < exp.length; i++) {
      if (!s[i]) {
        return { ok: false, failAt: i + 1, msg: `第 ${i + 1} 格還是空的：少了步驟，沒辦法完成！` };
      }
      if (s[i] !== exp[i]) {
        const cur = s[i];
        const idxWater = s.indexOf('water');
        const idxMix = s.indexOf('mix');
        const idxKnead = s.indexOf('knead');
        const idxShape = s.indexOf('shape');
        if (cur === 'knead' && (idxWater === -1 || idxWater > i)) {
          return { ok: false, failAt: i + 1, msg: '還沒加水就攪拌：粉粉的散掉了！' };
        }
        if (cur === 'bake' && (idxShape === -1 || idxShape > i)) {
          return { ok: false, failAt: i + 1, msg: '先烤再做圈圈：烤出一塊硬餅！' };
        }
        if (cur === 'shape' && (idxKnead === -1 || idxKnead > i)) {
          return { ok: false, failAt: i + 1, msg: '少了攪拌就塑形：麵團太黏散開了！' };
        }
        if (cur === 'water' && (idxMix === -1 || idxMix > i)) {
          return { ok: false, failAt: i + 1, msg: '還沒放麵粉就先加水：結成粉塊了！' };
        }
        if (cur === 'cond' && (idxKnead === -1 || idxKnead > i)) {
          return { ok: false, failAt: i + 1, msg: '還沒攪拌就檢查麵團：太早判斷了！' };
        }
        if (st.step === 2 && exp[i] === 'cond') {
          return {
            ok: false,
            failAt: i + 1,
            msg: st.dough === 'dry'
              ? '攪拌後沒放條件卡：麵團太乾，烤出硬貝果！'
              : '攪拌後要放「如果／就」條件卡來檢查麵團喔！'
          };
        }
        return { ok: false, failAt: i + 1, msg: `第 ${i + 1} 格順序不對：步驟排錯，做不出貝果！` };
      }
    }
    return { ok: true, failAt: null, msg: '' };
  }

  function startRun(instant = false) {
    if (st.phase === 'guess' || st.phase === 'running') return;
    if (st.step === 2 && st.result === 'ok') {
      st.dough = nextStep2Dough();
    }
    st.result = null;
    st.failAt = null;
    st.failMsg = '';
    st.selectedCard = null;
    anim.condAction = '';
    const check = evaluateSlots();
    const stopAt = check.ok ? st.slots.length - 1 : check.failAt - 1;
    if (instant) {
      st.activeSlot = stopAt;
      finishRun(check);
      return;
    }
    st.phase = 'running';
    anim.runIdx = 0;
    anim.runTimer = 0.72;
    st.activeSlot = 0;
    onStepEnter(0, check);
    renderUI();
  }

  function onStepEnter(idx, check) {
    const id = st.slots[idx];
    const rb = layout.robotBox;
    const rx = rb ? rb.x + rb.w * 0.5 : 150;
    const ry = rb ? rb.y + rb.h * 0.45 : 140;
    const isFailHere = !check.ok && check.failAt === idx + 1;
    if (isFailHere) {
      tone(210, 0.18, 'sawtooth', 0.11);
      triggerPop('哎呀！', rx, ry);
      return;
    }
    tone(360 + idx * 55, 0.09, 'sine', 0.1);
    const pops = { mix: '沙沙～', water: '咕嚕～', fruit: '咚咚！', knead: '揉揉～', shape: '捏捏！', bake: '叮！' };
    if (id === 'cond') {
      if (st.dough === 'dry') {
        anim.condAction = 'add';
        triggerPop('太乾→加水！', rx, ry);
        spawnParticles(rx, ry, '#74c69d', 8);
      } else {
        anim.condAction = 'skip';
        triggerPop('剛好→跳過！', rx, ry);
      }
    } else if (pops[id]) {
      triggerPop(pops[id], rx, ry);
    }
  }

  function finishRun(check) {
    st.phase = 'result';
    anim.runIdx = -1;
    const rb = layout.robotBox;
    const rx = rb ? rb.x + rb.w * 0.5 : 150;
    const ry = rb ? rb.y + rb.h * 0.45 : 140;
    if (check.ok) {
      st.result = 'ok';
      st.failAt = null;
      st.batches += 1;
      playStepSound(true);
      spawnParticles(rx, ry, '#ffd166', 16);
      if (st.step === 2) {
        st.step2Seen[st.dough] = true;
        st.step2Count += 1;
        st.lastNote = st.dough === 'dry'
          ? '這次麵團「太乾」，條件成立，機器人多加了一點水！'
          : '這次麵團「剛好」，條件不成立，機器人直接跳過加水！';
      } else if (st.step === 3 && st.fruit === 'cherry') {
        st.step3CherryDone = true;
      }
    } else {
      st.result = 'fail';
      st.failAt = check.failAt;
      st.failMsg = check.msg;
      anim.flashTimer = 1.2;
      playStepSound(false);
    }
    renderUI();
  }

  function demoArrange() {
    if (st.phase === 'guess' || st.phase === 'running') return;
    st.slots = expectedOrder(st.step).slice();
    st.result = null;
    st.failAt = null;
    st.failMsg = '';
    st.activeSlot = -1;
    st.selectedCard = null;
    st.phase = 'play';
    tone(480, 0.1, 'triangle', 0.12);
    renderUI();
  }

  function retryStep() {
    if (st.phase === 'guess' || st.phase === 'running') return;
    if (st.step === 2) {
      if (st.result === 'ok') {
        st.dough = nextStep2Dough();
      }
    }
    if (st.step === 3 && st.result === 'ok') {
      st.result = null;
      st.failAt = null;
      st.failMsg = '';
      st.activeSlot = -1;
      st.phase = 'play';
      anim.condAction = '';
      renderUI();
      return;
    }
    st.slots = Array(st.step === 2 ? 7 : 6).fill(null);
    st.result = null;
    st.failAt = null;
    st.failMsg = '';
    st.activeSlot = -1;
    st.selectedCard = null;
    st.phase = 'play';
    anim.condAction = '';
    renderUI();
  }

  function placeCardInSlot(cardId, slotIdx) {
    if (st.phase === 'guess' || st.phase === 'running') return;
    if (slotIdx < 0 || slotIdx >= st.slots.length) return;
    const prevIdx = st.slots.indexOf(cardId);
    const existing = st.slots[slotIdx];
    if (prevIdx !== -1) {
      st.slots[prevIdx] = existing || null;
    }
    st.slots[slotIdx] = cardId;
    st.selectedCard = null;
    st.result = null;
    st.failAt = null;
    st.failMsg = '';
    st.activeSlot = -1;
    st.phase = 'play';
    tone(420, 0.07, 'sine', 0.1);
    renderUI();
  }

  function renderUI() {
    tabs.forEach(t => t.classList.toggle('is-active', Number(t.dataset.step) === st.step));
    muteBtn.textContent = ctx.audio && !ctx.audio.enabled ? '🔇' : '🔊';
    prevBtn.disabled = st.step <= 1;
    nextBtn.disabled = st.step >= 3;

    const meta = STEP_META[st.step];
    const inGuess = st.phase === 'guess';
    ctrlEl.classList.toggle('is-hidden', inGuess);
    fruitBtn.hidden = st.step !== 3;
    fruitBtn.classList.toggle('is-on', st.fruit === 'cherry');
    fruitBtn.textContent = st.fruit === 'cherry' ? '🍒 櫻桃（點此換藍莓）' : '🫐 藍莓（點此換櫻桃）';

    const busy = st.phase === 'running';
    runBtn.disabled = busy;
    demoBtn.disabled = busy;
    retryBtn.disabled = busy;
    fruitBtn.disabled = busy;

    if (inGuess) {
      msgEl.innerHTML = `<p class="lab-q">${meta.q}</p>
        <div class="lab-choices">${meta.choices.map((c, i) =>
          `<button type="button" class="ck-ui-choice${st.guessPicked === i ? ' is-selected' : ''}" data-choice="${i}">${c}</button>`
        ).join('')}</div>`;
      return;
    }

    const guessedRight = st.guessPicked === meta.ans;
    const guessPrefix = guessedRight ? '你猜對了！' : `其實會「${meta.choices[meta.ans]}」喔！`;

    if (st.result === 'fail') {
      msgEl.innerHTML = `<p class="lab-q">❌ 還沒成功喔！</p>
        <p class="lab-p">${st.failMsg}</p>
        <p class="lab-p">調整格子裡的步驟，再按「執行」試試看！</p>`;
      return;
    }

    if (st.result === 'ok') {
      if (st.step === 1) {
        msgEl.innerHTML = `<p class="lab-q">🥯 香噴噴的貝果出爐了！</p>
          <p class="lab-p">${guessPrefix}${meta.winSummary}</p>
          <div class="lab-quote">${meta.quote}</div>`;
      } else if (st.step === 2) {
        const bothDone = st.step2Seen.ok && st.step2Seen.dry;
        const nextHint = bothDone
          ? `${guessPrefix}${meta.winSummary}`
          : `${st.lastNote}請按「再試一次」測測看另一種麵團狀態！`;
        msgEl.innerHTML = `<p class="lab-q">${bothDone ? '🎉 兩種狀態都測試完成！' : '✅ 這一批成功了！'}</p>
          <p class="lab-p">${nextHint}</p>
          ${bothDone ? `<div class="lab-quote">${meta.quote}</div>` : ''}`;
      } else if (st.step === 3) {
        const done3 = st.batches >= 3 && st.step3CherryDone;
        let tip = '';
        if (st.batches < 3) {
          tip = `目前做好 ${st.batches} 批！再按「執行」多做幾批（目標 3 批）。`;
        } else if (!st.step3CherryDone) {
          tip = `已經 3 批了！按「藍莓 ↔ 櫻桃」換食材，再按「執行」看看！`;
        } else {
          tip = `${guessPrefix}${meta.winSummary}`;
        }
        msgEl.innerHTML = `<p class="lab-q">🥯 已完成 ${st.batches} 批貝果！</p>
          <p class="lab-p">${tip}</p>
          ${done3 ? `<div class="lab-quote">${meta.quote}</div>` : ''}`;
      }
      return;
    }

    if (st.step === 1) {
      msgEl.innerHTML = `<p class="lab-q">把 6 張步驟卡拖進右邊 ①～⑥ 格子裡</p>
        <p class="lab-p">也可以先點一張卡片、再點格子；排好後按「執行」！</p>`;
    } else if (st.step === 2) {
      const dLabel = st.dough === 'dry' ? '太乾' : '剛好';
      msgEl.innerHTML = `<p class="lab-q">現在麵團狀態：【${dLabel}】</p>
        <p class="lab-p">把「如果 麵團太乾，就 加一點水」放進攪拌後的格子，執行「剛好」和「太乾」各一次！</p>`;
    } else {
      msgEl.innerHTML = `<p class="lab-q">觀察「批數」變數（目前：${st.batches}）</p>
        <p class="lab-p">用「示範」排好並「執行」3 次，再按「藍莓 ↔ 櫻桃」換食材試試看！</p>`;
    }
  }

  function computeLayout() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(300, Math.min(800, Math.round(rect.width || 600)));
    const narrow = w < 560;
    const slotCount = st.step === 2 ? 7 : 6;

    const slotRects = [];
    const cardRects = [];
    let robotBox, boardBox, h;

    if (!narrow) {
      h = Math.max(320, Math.min(440, Math.round(w * 0.56)));
      robotBox = { x: 12, y: 12, w: Math.round(w * 0.37), h: h - 24 };
      boardBox = { x: robotBox.x + robotBox.w + 12, y: 12, w: w - robotBox.w - 36, h: h - 24 };
      const topBarH = 44;
      const trayH = slotCount === 7 ? 104 : 88;
      const slotsAreaY = boardBox.y + topBarH + 8;
      const slotsAreaH = boardBox.h - topBarH - trayH - 18;
      const slotH = Math.floor((slotsAreaH - (slotCount - 1) * 4) / slotCount);
      for (let i = 0; i < slotCount; i++) {
        slotRects.push({
          x: boardBox.x + 10,
          y: slotsAreaY + i * (slotH + 4),
          w: boardBox.w - 20,
          h: Math.max(26, slotH)
        });
      }
      const trayY = slotsAreaY + slotsAreaH + 8;
      const cols = 2;
      const rows = Math.ceil(slotCount / cols);
      const cw = Math.floor((boardBox.w - 26) / cols);
      const ch = Math.max(26, Math.floor((trayH - (rows - 1) * 4) / rows));
      st.trayOrder.forEach((id, idx) => {
        const r = Math.floor(idx / cols);
        const c = idx % cols;
        cardRects.push({ id, x: boardBox.x + 10 + c * (cw + 6), y: trayY + r * (ch + 4), w: cw, h: ch });
      });
    } else {
      const topH = 128;
      const boardY = topH + 14;
      const topBarH = 38;
      const rows = Math.ceil(slotCount / 2);
      const cellH = 44;
      const gap = 6;
      const slotsY = boardY + topBarH + 6;
      const slotsH = rows * cellH + (rows - 1) * gap;
      const trayY = slotsY + slotsH + 10;
      const trayH = rows * cellH + (rows - 1) * gap;
      const boardH = (trayY + trayH + 10) - boardY;
      h = boardY + boardH + 8;

      robotBox = { x: 8, y: 8, w: w - 16, h: topH };
      boardBox = { x: 8, y: boardY, w: w - 16, h: boardH };
      const cw = Math.floor((boardBox.w - 22) / 2);

      for (let i = 0; i < slotCount; i++) {
        const r = Math.floor(i / 2);
        const c = i % 2;
        slotRects.push({
          x: boardBox.x + 8 + c * (cw + 6),
          y: slotsY + r * (cellH + gap),
          w: cw,
          h: cellH
        });
      }
      st.trayOrder.forEach((id, idx) => {
        const r = Math.floor(idx / 2);
        const c = idx % 2;
        cardRects.push({
          id,
          x: boardBox.x + 8 + c * (cw + 6),
          y: trayY + r * (cellH + gap),
          w: cw,
          h: cellH
        });
      });
    }

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.height = h + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    layout = { w, h, narrow, slotRects, cardRects, robotBox, boardBox };
  }

  function rr(x, y, w, h, r) {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
  }

  function drawBagel(cx, cy, r, hasTopping = true) {
    g.save();
    g.fillStyle = 'rgba(0,0,0,0.12)';
    g.beginPath();
    g.ellipse(cx, cy + r * 0.85, r * 0.9, r * 0.3, 0, 0, Math.PI * 2);
    g.fill();

    const grad = g.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
    grad.addColorStop(0, '#f7c97e');
    grad.addColorStop(0.7, '#d98a3c');
    grad.addColorStop(1, '#a95c1e');
    g.fillStyle = grad;
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.arc(cx, cy, r * 0.33, 0, Math.PI * 2, true);
    g.fill();

    if (hasTopping) {
      g.fillStyle = st.fruit === 'cherry' ? '#d92648' : '#4a3f8c';
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 + 0.3;
        g.beginPath();
        g.arc(cx + Math.cos(a) * r * 0.65, cy + Math.sin(a) * r * 0.65, Math.max(2, r * 0.13), 0, Math.PI * 2);
        g.fill();
      }
    }
    g.restore();
  }

  function drawKitchen(box) {
    g.save();
    const wallGrad = g.createLinearGradient(box.x, box.y, box.x, box.y + box.h);
    wallGrad.addColorStop(0, '#fff7eb');
    wallGrad.addColorStop(1, '#fbe6cc');
    g.fillStyle = wallGrad;
    rr(box.x, box.y, box.w, box.h, 12);
    g.fill();
    g.strokeStyle = '#e5cbb0';
    g.lineWidth = 1.5;
    g.stroke();

    const winW = Math.min(72, box.w * 0.28);
    const winH = Math.min(54, box.h * 0.22);
    const winX = box.x + 12;
    const winY = box.y + 12;
    g.fillStyle = '#dff3fa';
    rr(winX, winY, winW, winH, 6);
    g.fill();
    g.strokeStyle = '#c59b76';
    g.stroke();
    g.beginPath();
    g.moveTo(winX + winW / 2, winY);
    g.lineTo(winX + winW / 2, winY + winH);
    g.moveTo(winX, winY + winH / 2);
    g.lineTo(winX + winW, winY + winH / 2);
    g.stroke();

    if (st.step === 2) {
      const bw = 118, bh = 28;
      const bx = box.x + box.w - bw - 8;
      const by = box.y + 8;
      g.fillStyle = st.dough === 'dry' ? '#fde2e4' : '#d8f3dc';
      rr(bx, by, bw, bh, 8);
      g.fill();
      g.strokeStyle = st.dough === 'dry' ? '#e56b6f' : '#52b788';
      g.stroke();
      g.fillStyle = '#1f3436';
      g.font = 'bold 13px sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(`麵團：${st.dough === 'dry' ? '太乾 🏜️' : '剛好 ✨'}`, bx + bw / 2, by + bh / 2);
    }

    const tableY = box.y + box.h * 0.72;
    g.fillStyle = '#d49a6a';
    g.fillRect(box.x + 2, tableY, box.w - 4, box.h - (tableY - box.y) - 2);
    g.fillStyle = '#b97a45';
    g.fillRect(box.x + 2, tableY, box.w - 4, 5);

    const ovW = Math.min(76, box.w * 0.3);
    const ovH = Math.min(62, box.h * 0.28);
    const ovX = box.x + box.w - ovW - 10;
    const ovY = tableY - ovH + 4;
    g.fillStyle = '#6c7a89';
    rr(ovX, ovY, ovW, ovH, 8);
    g.fill();
    const activeId = st.activeSlot >= 0 ? st.slots[st.activeSlot] : null;
    g.fillStyle = activeId === 'bake' ? '#ff9f1c' : '#2c3e50';
    rr(ovX + 8, ovY + 14, ovW - 16, ovH - 22, 4);
    g.fill();
    if (st.result === 'ok') {
      drawBagel(ovX + ovW / 2, ovY + ovH * 0.56, Math.min(16, ovW * 0.22));
    }

    const bob = Math.sin(anim.t * 3) * 2.5;
    const cx = box.x + box.w * 0.36;
    const cy = tableY - 26 + bob;
    const rw = 54, rh = 44;

    g.fillStyle = '#ffffff';
    g.strokeStyle = '#cbd5e1';
    g.lineWidth = 1.5;
    g.beginPath();
    g.arc(cx - 12, cy - rh - 8, 10, 0, Math.PI * 2);
    g.arc(cx, cy - rh - 12, 12, 0, Math.PI * 2);
    g.arc(cx + 12, cy - rh - 8, 10, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.fillRect(cx - 16, cy - rh - 8, 32, 8);

    const headGrad = g.createLinearGradient(cx - rw / 2, cy - rh, cx + rw / 2, cy);
    headGrad.addColorStop(0, '#90e0ef');
    headGrad.addColorStop(1, '#48cae4');
    g.fillStyle = headGrad;
    rr(cx - rw / 2, cy - rh, rw, rh, 10);
    g.fill();
    g.strokeStyle = '#1f555c';
    g.lineWidth = 2;
    g.stroke();

    const blink = Math.sin(anim.t * 1.7) > 0.96;
    g.fillStyle = '#1f3436';
    if (st.result === 'fail') {
      g.font = 'bold 14px sans-serif';
      g.textAlign = 'center';
      g.fillText('×   ×', cx, cy - rh * 0.52);
    } else if (blink) {
      g.fillRect(cx - 16, cy - rh * 0.56, 10, 3);
      g.fillRect(cx + 6, cy - rh * 0.56, 10, 3);
    } else {
      g.beginPath();
      g.arc(cx - 11, cy - rh * 0.56, 4.5, 0, Math.PI * 2);
      g.arc(cx + 11, cy - rh * 0.56, 4.5, 0, Math.PI * 2);
      g.fill();
    }

    g.beginPath();
    if (st.result === 'fail') {
      g.arc(cx, cy - rh * 0.2, 7, Math.PI * 1.15, Math.PI * 1.85);
    } else {
      g.arc(cx, cy - rh * 0.32, 8, 0.15 * Math.PI, 0.85 * Math.PI);
    }
    g.stroke();

    g.fillStyle = '#caf0f8';
    rr(cx - 20, cy + 2, 40, 22, 6);
    g.fill();
    g.stroke();

    const bowlX = cx + 44;
    const bowlY = tableY - 6;
    g.fillStyle = '#f2a28a';
    g.beginPath();
    g.arc(bowlX, bowlY - 8, 18, 0, Math.PI);
    g.fill();
    g.strokeStyle = '#b56576';
    g.stroke();

    if (st.result === 'fail') {
      g.fillStyle = '#8d6e63';
      g.beginPath();
      g.arc(bowlX, bowlY - 10, 11, Math.PI, Math.PI * 2);
      g.fill();
    } else if (activeId === 'knead' || activeId === 'shape' || activeId === 'cond') {
      g.fillStyle = '#f7d6a3';
      g.beginPath();
      g.arc(bowlX, bowlY - 10, 12, Math.PI, Math.PI * 2);
      g.fill();
    }

    g.restore();
  }

  function drawBoard() {
    const b = layout.boardBox;
    g.save();
    g.fillStyle = '#f8fbfb';
    rr(b.x, b.y, b.w, b.h, 12);
    g.fill();
    g.strokeStyle = '#cbdce0';
    g.lineWidth = 1.5;
    g.stroke();

    g.fillStyle = '#1f555c';
    g.font = 'bold 14px sans-serif';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    const hdrY = b.y + 20;
    g.fillText('演算法', b.x + 12, hdrY);

    const shownBagels = Math.min(6, st.batches);
    for (let i = 0; i < shownBagels; i++) {
      drawBagel(b.x + 68 + i * 22, hdrY, 8);
    }

    const badgeW = 78;
    g.fillStyle = '#e6f5f7';
    rr(b.x + b.w - badgeW - 10, hdrY - 13, badgeW, 26, 8);
    g.fill();
    g.fillStyle = '#1f555c';
    g.font = 'bold 14px sans-serif';
    g.textAlign = 'center';
    g.fillText(`批數：${st.batches}`, b.x + b.w - badgeW / 2 - 10, hdrY);

    const nums = ['①', '②', '③', '④', '⑤', '⑥', '⑦'];
    layout.slotRects.forEach((sr, i) => {
      const id = st.slots[i];
      const isCur = st.activeSlot === i;
      const isFail = st.result === 'fail' && st.failAt === i + 1;
      const flashRed = isFail && (Math.sin(anim.flashTimer * 18) > 0 || anim.flashTimer <= 0);

      g.fillStyle = isCur ? '#fff3b0' : id ? '#ffffff' : '#eef5f6';
      rr(sr.x, sr.y, sr.w, sr.h, 8);
      g.fill();

      g.lineWidth = (isCur || flashRed) ? 2.5 : 1.2;
      g.strokeStyle = flashRed ? '#e63946' : isCur ? '#f77f00' : id ? '#7aa6ad' : '#b8cfd3';
      if (!id) g.setLineDash([4, 3]);
      g.stroke();
      g.setLineDash([]);

      g.fillStyle = '#5e7376';
      g.font = 'bold 13px sans-serif';
      g.textAlign = 'left';
      g.fillText(nums[i], sr.x + 7, sr.y + sr.h / 2);

      if (id) {
        const c = cardById(id);
        g.fillStyle = c.color;
        rr(sr.x + 28, sr.y + 3, sr.w - 32, sr.h - 6, 6);
        g.fill();
        g.fillStyle = '#1f3436';
        g.font = 'bold 13px sans-serif';
        g.fillText(`${c.icon} ${c.label}`, sr.x + 34, sr.y + sr.h / 2, sr.w - 40);
      } else {
        g.fillStyle = '#8fa3a6';
        g.font = '13px sans-serif';
        g.fillText(st.selectedCard ? '點此放入' : '拖入步驟', sr.x + 32, sr.y + sr.h / 2);
      }
    });

    layout.cardRects.forEach((cr, idx) => {
      const c = cardById(cr.id);
      const used = st.slots.includes(cr.id);
      const isSel = st.selectedCard === cr.id;
      const isDragging = drag.active && drag.id === cr.id;

      g.globalAlpha = used ? 0.35 : 1;
      g.fillStyle = c.color;
      rr(cr.x, cr.y, cr.w, cr.h, 8);
      g.fill();
      g.strokeStyle = isSel ? '#1f555c' : '#8fa9ad';
      g.lineWidth = isSel ? 2.5 : 1;
      g.stroke();

      g.fillStyle = '#1f3436';
      g.font = 'bold 13px sans-serif';
      g.textAlign = 'left';
      const label = `${idx + 1}. ${c.label}`;
      g.fillText(isDragging ? '移動中…' : label, cr.x + 8, cr.y + cr.h / 2, cr.w - 14);
      g.globalAlpha = 1;
    });

    g.restore();
  }

  function drawOverlay() {
    if (drag.active && drag.id) {
      const c = cardById(drag.id);
      const gw = Math.min(200, layout.boardBox.w * 0.7);
      const gh = 40;
      g.save();
      g.fillStyle = c.color;
      rr(drag.x - gw / 2, drag.y - gh / 2, gw, gh, 8);
      g.fill();
      g.strokeStyle = '#1f555c';
      g.lineWidth = 2;
      g.stroke();
      g.fillStyle = '#1f3436';
      g.font = 'bold 13px sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(`${c.icon} ${c.label}`, drag.x, drag.y, gw - 12);
      g.restore();
    }

    anim.particles.forEach(p => {
      g.save();
      g.globalAlpha = Math.max(0, p.life / 0.7);
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(p.x, p.y, 4, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });

    if (anim.popTimer > 0 && anim.popText) {
      const sc = 1 + Math.sin((1 - anim.popTimer / 0.75) * Math.PI) * 0.25;
      g.save();
      g.translate(anim.popX, anim.popY - (0.75 - anim.popTimer) * 24);
      g.scale(sc, sc);
      g.globalAlpha = Math.min(1, anim.popTimer * 2);
      g.font = 'bold 16px sans-serif';
      g.textAlign = 'center';
      g.fillStyle = '#ffffff';
      g.strokeStyle = '#1f555c';
      g.lineWidth = 4;
      g.strokeText(anim.popText, 0, 0);
      g.fillStyle = '#e76f51';
      g.fillText(anim.popText, 0, 0);
      g.restore();
    }
  }

  function render() {
    g.clearRect(0, 0, layout.w, layout.h);
    drawKitchen(layout.robotBox);
    drawBoard();
    drawOverlay();
  }

  ctx.onTick((dtMs) => {
    const dt = Math.min(0.05, dtMs / 1000);
    anim.t += dt;
    if (anim.flashTimer > 0) anim.flashTimer = Math.max(0, anim.flashTimer - dt);
    if (anim.popTimer > 0) anim.popTimer = Math.max(0, anim.popTimer - dt);
    anim.particles.forEach(p => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 120 * dt;
      p.life -= dt;
    });
    anim.particles = anim.particles.filter(p => p.life > 0);

    if (st.phase === 'running') {
      anim.runTimer -= dt;
      if (anim.runTimer <= 0) {
        const check = evaluateSlots();
        const stopAt = check.ok ? st.slots.length - 1 : check.failAt - 1;
        if (anim.runIdx < stopAt) {
          anim.runIdx += 1;
          st.activeSlot = anim.runIdx;
          anim.runTimer = 0.72;
          onStepEnter(anim.runIdx, check);
        } else {
          finishRun(check);
        }
      }
    }
    render();
  });

  const on = (el, ev, fn) => el.addEventListener(ev, fn, { signal: ctx.signal });

  tabs.forEach(tab => {
    on(tab, 'click', () => initStep(Number(tab.dataset.step)));
  });

  on(muteBtn, 'click', () => {
    if (ctx.audio) ctx.audio.setEnabled(!ctx.audio.enabled);
    renderUI();
  });

  on(msgEl, 'click', (e) => {
    const btn = e.target.closest('[data-choice]');
    if (!btn) return;
    st.guessPicked = Number(btn.dataset.choice);
    st.phase = 'play';
    tone(st.guessPicked === STEP_META[st.step].ans ? 580 : 340, 0.1, 'triangle', 0.12);
    renderUI();
  });

  on(runBtn, 'click', () => startRun(false));
  on(demoBtn, 'click', () => demoArrange());
  on(retryBtn, 'click', () => retryStep());
  on(fruitBtn, 'click', () => {
    st.fruit = st.fruit === 'blueberry' ? 'cherry' : 'blueberry';
    tone(500, 0.08, 'sine', 0.1);
    renderUI();
  });
  on(prevBtn, 'click', () => { if (st.step > 1) initStep(st.step - 1); });
  on(nextBtn, 'click', () => { if (st.step < 3) initStep(st.step + 1); });

  function canvasPoint(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function hitRect(pt, r) {
    return pt.x >= r.x && pt.x <= r.x + r.w && pt.y >= r.y && pt.y <= r.y + r.h;
  }

  on(canvas, 'pointerdown', (e) => {
    if (st.phase === 'guess' || st.phase === 'running') return;
    const pt = canvasPoint(e);
    canvas.setPointerCapture(e.pointerId);

    const sIdx = layout.slotRects.findIndex(r => hitRect(pt, r));
    if (sIdx !== -1) {
      if (st.selectedCard) {
        placeCardInSlot(st.selectedCard, sIdx);
        return;
      }
      if (st.slots[sIdx]) {
        drag = { active: true, id: st.slots[sIdx], fromSlot: sIdx, x: pt.x, y: pt.y, startX: pt.x, startY: pt.y, moved: false };
      }
      return;
    }

    const cRect = layout.cardRects.find(r => hitRect(pt, r));
    if (cRect) {
      drag = { active: true, id: cRect.id, fromSlot: -1, x: pt.x, y: pt.y, startX: pt.x, startY: pt.y, moved: false };
    }
  });

  on(canvas, 'pointermove', (e) => {
    if (!drag.active) return;
    const pt = canvasPoint(e);
    if (Math.hypot(pt.x - drag.startX, pt.y - drag.startY) > 6) drag.moved = true;
    drag.x = pt.x;
    drag.y = pt.y;
  });

  on(canvas, 'pointerup', (e) => {
    if (!drag.active) return;
    const pt = canvasPoint(e);
    const sIdx = layout.slotRects.findIndex(r => hitRect(pt, r));
    if (!drag.moved) {
      if (drag.fromSlot !== -1) {
        st.slots[drag.fromSlot] = null;
        st.result = null;
        st.failAt = null;
        renderUI();
      } else {
        st.selectedCard = st.selectedCard === drag.id ? null : drag.id;
        tone(440, 0.06, 'sine', 0.09);
      }
    } else if (sIdx !== -1) {
      placeCardInSlot(drag.id, sIdx);
    } else if (drag.fromSlot !== -1) {
      st.slots[drag.fromSlot] = null;
      st.result = null;
      st.failAt = null;
      renderUI();
    }
    drag.active = false;
    drag.id = null;
  });

  on(lab, 'keydown', (e) => {
    if (st.phase === 'guess') return;
    if (e.key >= '1' && e.key <= '7') {
      const idx = Number(e.key) - 1;
      if (!st.selectedCard) {
        if (idx < st.trayOrder.length) {
          st.selectedCard = st.trayOrder[idx];
          tone(440, 0.06, 'sine', 0.09);
        }
      } else if (idx < st.slots.length) {
        placeCardInSlot(st.selectedCard, idx);
      }
    } else if (e.key === 'Enter' && document.activeElement === canvas) {
      e.preventDefault();
      startRun(false);
    } else if (e.key === 'r' || e.key === 'R') {
      retryStep();
    } else if (e.key === 'Escape') {
      st.selectedCard = null;
    }
  });

  const ro = new ResizeObserver(() => computeLayout());
  ro.observe(canvas.parentElement);

  function getState() {
    return {
      step: st.step,
      phase: st.phase,
      slots: st.slots.slice(),
      result: st.result,
      failAt: st.failAt,
      batches: st.batches,
      dough: st.dough,
      fruit: st.fruit
    };
  }

  (window.__labs ||= {})['L2_recipe'] = {
    setStep(n) { initStep(Math.max(1, Math.min(3, Number(n) || 1))); },
    setParam(key, val) {
      if (key === 'dough' && (val === 'ok' || val === 'dry')) st.dough = val;
      if (key === 'fruit' && (val === 'blueberry' || val === 'cherry')) st.fruit = val;
      if (key === 'batches') st.batches = Number(val) || 0;
      if (key === 'slots' && Array.isArray(val)) st.slots = val.slice(0, st.slots.length);
      if (key === 'guess') { st.guessPicked = Number(val); st.phase = 'play'; }
      renderUI();
    },
    run() {
      if (st.phase === 'guess') {
        st.guessPicked = STEP_META[st.step].ans;
        st.phase = 'play';
      }
      demoArrange();
    },
    state: getState
  };

  initStep(1);
  if (ctx.shot === 'poster') {
    st.guessPicked = 1;
    st.phase = 'play';
    st.slots = expectedOrder(1);
    st.batches = 2;
    st.result = 'ok';
    st.activeSlot = 5;
    renderUI();
    render();
  }

  return {
    reset() { initStep(1, false); },
    destroy() { ro.disconnect(); }
  };
}
