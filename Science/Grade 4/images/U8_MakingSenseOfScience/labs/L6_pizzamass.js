export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--line:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--pri:#1f555c;--pri-soft:#e6f5f7;--acc:#f2a28a;--r:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:var(--r);padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex:1;gap:6px;min-width:0}.lab .ck-ui-tab{flex:1;min-height:44px;padding:6px 4px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center}.lab .ck-ui-icon{min-width:44px;min-height:44px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;border-radius:var(--r);overflow:hidden;border:1px solid var(--line);background:#fdf6ec;margin-bottom:10px}.lab-stage canvas{display:block;width:100%;touch-action:none;outline:none}.lab-stage canvas:focus-visible{box-shadow:inset 0 0 0 3px var(--pri)}.lab-panels{display:grid;grid-template-columns:1.25fr 1fr;gap:10px;margin-bottom:10px}.lab-card{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:12px;display:flex;flex-direction:column;gap:10px}.lab-q{margin:0;font-size:16px;font-weight:700;line-height:1.45;color:var(--ink)}.lab-msg{margin:0;font-size:15px;line-height:1.5;color:var(--ink)}.lab-quote{margin:0;padding:8px 10px;background:var(--pri-soft);border-left:3px solid var(--pri);border-radius:6px;font-size:14px;line-height:1.45;color:var(--ink)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-choice{flex:1 1 auto;min-height:44px;padding:8px 12px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center}.lab-ops{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-op,.lab .ck-ui-sec{min-height:44px;padding:8px 12px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;flex:1 1 auto}.lab .ck-ui-nav{display:flex;justify-content:flex-end;align-items:center;gap:10px;width:100%}.lab .ck-ui-prev,.lab .ck-ui-next{min-height:44px;padding:8px 16px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center}.lab [hidden]{display:none !important}@media (max-width:559px){.lab{padding:8px}.lab-panels{grid-template-columns:minmax(0,1fr)}}@media (max-width:520px){.lab .ck-ui-tab{font-size:12px;padding:4px 2px}.lab .ck-ui-choice{padding:6px 6px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\">① 做麵團</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\">② 組比薩</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\">③ 烤比薩</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"lab-stage\"><canvas tabindex=\"0\" aria-label=\"做比薩廚房實驗區，可用滑鼠拖曳或按空白鍵操作\"></canvas></div><div class=\"lab-panels\"><div class=\"lab-card\" data-msg-card><p class=\"lab-q\" data-q></p><div class=\"lab-choices\" data-choices></div><p class=\"lab-msg\" data-msg hidden></p><p class=\"lab-quote\" data-quote hidden></p></div><div class=\"lab-card\" data-ctrl-card hidden><div class=\"lab-ops\" data-ops></div><div class=\"lab-ops\" data-secs><button type=\"button\" class=\"ck-ui-sec\" data-retry>再試一次</button></div></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div>";
export function mount(root, ctx) {
  const cv = root.querySelector('canvas');
  const g = cv.getContext('2d');
  const tabs = [...root.querySelectorAll('.ck-ui-tab')];
  const muteBtn = root.querySelector('[data-mute]');
  const qEl = root.querySelector('[data-q]');
  const choicesEl = root.querySelector('[data-choices]');
  const msgEl = root.querySelector('[data-msg]');
  const quoteEl = root.querySelector('[data-quote]');
  const ctrlCard = root.querySelector('[data-ctrl-card]');
  const opsEl = root.querySelector('[data-ops]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const reduceMotion = false;
  const sig = { signal: ctx.signal };

  const STEPS = {
    1: {
      q: '四樣食材加起來 285 公克，揉成麵團後會變成幾公克？',
      choices: ['比 285 少', '剛好 285', '比 285 多'],
      ans: 1,
      actHint: '把四樣食材拖到電子秤上，再按「揉成麵團」。',
      resOk: '你猜對了！揉成麵團後剛好 285 公克。',
      resNo: '其實剛好 285 公克喔！樣子變了，質量一樣是 285 公克！',
      quote: '課本說：「加入麵團中的所有食材總質量為 285 公克。當你在電子秤上秤製作完成的麵團時，電子秤顯示剛好是 285 公克。」'
    },
    2: {
      q: '麵團、醬汁、起司做成比薩，總共幾公克？',
      choices: ['955', '少於 955'],
      ans: 0,
      actHint: '依序把麵團、醬汁、起司放上電子秤組合生比薩。',
      resOk: '你猜對了！生比薩總共 955 公克。到目前為止，質量一直守恆。',
      resNo: '其實是 955 公克！到目前為止，質量一直守恆。',
      quote: '課本說：「這三樣東西的總質量是 955 公克……你測量做好的生比薩重量：剛好 955 公克。」'
    },
    3: {
      q: '烤好以後，比薩會變幾公克？',
      choices: ['還是 955', '變輕了', '變重了'],
      ans: 1,
      actHint: '把生比薩拖進烤箱，再按「烘烤」。',
      resOk: '你猜對了！變輕了（900 公克），55 公克是跑到空氣中的水蒸氣。',
      resNo: '其實變輕了！55 公克是跑到空氣中的水蒸氣。物質沒有消失，只是變成不同的形態。',
      quote: '課本說：「如果你能收集離開比薩的水蒸氣並放在電子秤上秤重，它們加起來剛好就是 55 公克。」'
    }
  };

  const S1_ITEMS = [
    { id: 'flour', name: '麵粉', g: 160, color: '#fffdf7' },
    { id: 'water', name: '水', g: 100, color: '#7cc6e8' },
    { id: 'oil', name: '橄欖油', g: 20, color: '#d8c34c' },
    { id: 'yeast', name: '鹽和酵母', g: 5, color: '#e6d3b3' }
  ];

  const S2_ITEMS = [
    { id: 'dough2', name: '麵團', g: 285, color: '#f2d399' },
    { id: 'sauce', name: '醬汁', g: 400, color: '#d9483b' },
    { id: 'cheese', name: '起司', g: 270, color: '#fff3c4' }
  ];

  let st = {
    step: 1,
    phase: 'guess',
    guessIdx: null,
    scale: 0,
    dispScale: 0,
    dispSteam: 0,
    log: [],
    placed: [],
    dough: false,
    raw: null,
    baked: null,
    steam: null,
    pizzaInOven: false,
    baking: false,
    bakeT: 0,
    steamCover: 0,
    kneadT: 0,
    t: 0,
    pops: [],
    particles: [],
    demoQueue: [],
    demoTimer: 0
  };

  let W = 600, H = 340, narrow = false;
  let drag = null;
  let hitZones = [];

  function beep(freq = 520, dur = 0.09, type = 'sine', gain = 0.08) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    try {
      const ac = ctx.audio.context;
      if (ac.state === 'suspended') ac.resume();
      const o = ac.createOscillator();
      const gn = ac.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, ac.currentTime);
      o.frequency.exponentialRampToValueAtTime(freq * 1.25, ac.currentTime + dur);
      gn.gain.setValueAtTime(gain, ac.currentTime);
      gn.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
      o.connect(gn);
      gn.connect(ac.destination);
      o.start();
      o.stop(ac.currentTime + dur);
    } catch (_) {}
  }

  function addLog(item, grams) {
    st.log.push({ item, grams });
  }

  function popText(x, y, text) {
    if (reduceMotion) return;
    st.pops.push({ x, y, text, life: 1 });
  }

  function spawnSpark(x, y, col = '#ffd166', n = 10) {
    if (reduceMotion) return;
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n + Math.random() * 0.4;
      const sp = 35 + Math.random() * 55;
      st.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 20, life: 1, col, r: 3 + Math.random() * 2.5 });
    }
  }

  function getLayout() {
    narrow = W < 560;
    if (narrow) {
      return {
        scale: { x: W * 0.27, y: H * 0.34, w: W * 0.44, h: 66 },
        miniScale: { x: W * 0.27, y: H * 0.61, w: W * 0.36, h: 46 },
        board: { x: W * 0.54, y: 12, w: W * 0.43, h: H * 0.44 },
        bench: { x: 10, y: H * 0.56, w: W * 0.54, h: H * 0.4 },
        oven: { x: W * 0.66, y: H * 0.52, w: W * 0.31, h: H * 0.43 }
      };
    }
    return {
      scale: { x: W * 0.44, y: H * 0.67, w: W * 0.26, h: 74 },
      miniScale: { x: W * 0.65, y: H * 0.72, w: W * 0.14, h: 52 },
      board: { x: W * 0.43, y: 14, w: W * 0.27, h: H * 0.43 },
      bench: { x: 14, y: H * 0.2, w: W * 0.38, h: H * 0.72 },
      oven: { x: W * 0.73, y: H * 0.2, w: W * 0.25, h: H * 0.72 }
    };
  }

  function placeItem(id) {
    if (st.phase !== 'act') return false;
    const L = getLayout();
    if (st.step === 1) {
      const it = S1_ITEMS.find(x => x.id === id);
      if (!it || st.placed.includes(id)) return false;
      st.placed.push(id);
      st.scale += it.g;
      addLog(it.name, it.g);
      beep(420 + st.placed.length * 60, 0.1, 'triangle');
      popText(L.scale.x, L.scale.y - 45, `+${it.g} g！`);
      spawnSpark(L.scale.x, L.scale.y - 25);
      renderUI();
      return true;
    }
    if (st.step === 2) {
      const nextIdx = st.placed.length;
      const it = S2_ITEMS[nextIdx];
      if (!it || (id && it.id !== id)) return false;
      st.placed.push(it.id);
      st.scale += it.g;
      addLog(it.name, it.g);
      beep(460 + nextIdx * 80, 0.11, 'triangle');
      popText(L.scale.x, L.scale.y - 45, `+${it.g} g！`);
      spawnSpark(L.scale.x, L.scale.y - 25);
      if (st.placed.length === 3) {
        st.raw = 955;
        addLog('生比薩總重', 955);
        st.phase = 'result';
        beep(660, 0.18, 'sine', 0.1);
      }
      renderUI();
      return true;
    }
    if (st.step === 3) {
      if (id === 'rawpizza' && !st.pizzaInOven && st.baked === null) {
        st.pizzaInOven = true;
        st.scale = 0;
        beep(380, 0.1, 'sine');
        popText(L.oven.x + L.oven.w * 0.5, L.oven.y + 30, '放進烤箱！');
        renderUI();
        return true;
      }
    }
    return false;
  }

  function kneadDough() {
    if (st.step !== 1 || st.phase !== 'act' || st.placed.length < 4 || st.dough) return;
    const L = getLayout();
    st.dough = true;
    st.kneadT = 1;
    st.scale = 285;
    addLog('揉好麵團', 285);
    st.phase = 'result';
    beep(580, 0.18, 'sine', 0.1);
    popText(L.scale.x, L.scale.y - 50, '揉好了！285 g');
    spawnSpark(L.scale.x, L.scale.y - 30, '#f2a28a', 14);
    renderUI();
  }

  function startBake(instant = false) {
    if (st.step !== 3 || st.phase !== 'act' || st.baked !== null || st.baking) return;
    st.pizzaInOven = true;
    st.scale = 0;
    if (instant || reduceMotion) {
      finishBake();
      return;
    }
    st.baking = true;
    st.bakeT = 0;
    beep(300, 0.25, 'sawtooth', 0.04);
    renderUI();
  }

  function finishBake() {
    const L = getLayout();
    st.baking = false;
    st.pizzaInOven = false;
    st.baked = 900;
    st.steam = 55;
    st.scale = 900;
    st.steamCover = 1;
    addLog('烤好比薩', 900);
    addLog('收集水蒸氣', 55);
    st.phase = 'result';
    beep(880, 0.22, 'sine', 0.1);
    popText(L.scale.x, L.scale.y - 48, '叮！900 g');
    spawnSpark(L.scale.x, L.scale.y - 30, '#ffd166', 14);
    renderUI();
  }

  function nextAction() {
    if (st.phase === 'guess') {
      selectChoice(STEPS[st.step].ans);
      return;
    }
    if (st.phase !== 'act') return;
    if (st.step === 1) {
      const rem = S1_ITEMS.find(x => !st.placed.includes(x.id));
      if (rem) placeItem(rem.id);
      else if (!st.dough) kneadDough();
    } else if (st.step === 2) {
      const nextIt = S2_ITEMS[st.placed.length];
      if (nextIt) placeItem(nextIt.id);
    } else if (st.step === 3) {
      if (!st.pizzaInOven && st.baked === null) placeItem('rawpizza');
      else if (!st.baking && st.baked === null) startBake(false);
    }
  }

  function runDemo() {
    if (st.phase === 'guess') selectChoice(STEPS[st.step].ans);
    if (st.phase !== 'act') return;
    st.demoQueue = [];
    if (st.step === 1) {
      S1_ITEMS.forEach(it => { if (!st.placed.includes(it.id)) st.demoQueue.push(() => placeItem(it.id)); });
      if (!st.dough) st.demoQueue.push(() => kneadDough());
    } else if (st.step === 2) {
      S2_ITEMS.forEach((it, idx) => { if (idx >= st.placed.length) st.demoQueue.push(() => placeItem(it.id)); });
    } else if (st.step === 3) {
      if (!st.pizzaInOven && st.baked === null) st.demoQueue.push(() => placeItem('rawpizza'));
      if (st.baked === null) st.demoQueue.push(() => startBake(false));
    }
    st.demoTimer = 0.05;
  }

  function initStep(n, keepLog = true) {
    st.step = n;
    st.phase = 'guess';
    st.guessIdx = null;
    st.placed = [];
    st.dough = false;
    st.raw = n === 3 ? 955 : null;
    st.baked = null;
    st.steam = null;
    st.pizzaInOven = false;
    st.baking = false;
    st.bakeT = 0;
    st.steamCover = 0;
    st.kneadT = 0;
    st.demoQueue = [];
    st.scale = n === 3 ? 955 : 0;
    st.dispScale = st.scale;
    st.dispSteam = 0;
    if (!keepLog) st.log = [];
    renderUI();
  }

  function selectChoice(idx) {
    if (st.phase !== 'guess') return;
    st.guessIdx = idx;
    st.phase = 'act';
    beep(520, 0.08);
    renderUI();
  }

  function renderUI() {
    const info = STEPS[st.step];
    tabs.forEach(t => {
      const active = Number(t.dataset.step) === st.step;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    qEl.textContent = info.q;
    choicesEl.innerHTML = '';
    info.choices.forEach((label, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ck-ui-choice' + (st.guessIdx === idx ? ' is-selected' : '');
      b.textContent = label;
      b.disabled = st.phase !== 'guess';
      b.addEventListener('click', () => selectChoice(idx), sig);
      choicesEl.appendChild(b);
    });

    if (st.phase === 'guess') {
      msgEl.hidden = true;
      quoteEl.hidden = true;
      ctrlCard.hidden = true;
    } else if (st.phase === 'act') {
      msgEl.hidden = false;
      msgEl.textContent = info.actHint;
      quoteEl.hidden = true;
      ctrlCard.hidden = false;
    } else {
      msgEl.hidden = false;
      msgEl.textContent = st.guessIdx === info.ans ? info.resOk : info.resNo;
      quoteEl.hidden = false;
      quoteEl.textContent = info.quote;
      ctrlCard.hidden = false;
    }

    opsEl.innerHTML = '';
    if (st.phase !== 'guess') {
      if (st.step === 1) {
        S1_ITEMS.forEach(it => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'ck-ui-op';
          b.textContent = `放${it.name}`;
          b.disabled = st.phase !== 'act' || st.placed.includes(it.id);
          b.addEventListener('click', () => placeItem(it.id), sig);
          opsEl.appendChild(b);
        });
        const kb = document.createElement('button');
        kb.type = 'button';
        kb.className = 'ck-ui-op';
        kb.textContent = '揉成麵團';
        kb.disabled = st.phase !== 'act' || st.placed.length < 4 || st.dough;
        kb.addEventListener('click', kneadDough, sig);
        opsEl.appendChild(kb);
      } else if (st.step === 2) {
        S2_ITEMS.forEach((it, idx) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'ck-ui-op';
          b.textContent = `放${it.name}`;
          b.disabled = st.phase !== 'act' || st.placed.length !== idx;
          b.addEventListener('click', () => placeItem(it.id), sig);
          opsEl.appendChild(b);
        });
      } else if (st.step === 3) {
        const bb = document.createElement('button');
        bb.type = 'button';
        bb.className = 'ck-ui-op';
        bb.textContent = '烘烤';
        bb.disabled = st.phase !== 'act' || st.baking || st.baked !== null;
        bb.addEventListener('click', () => startBake(false), sig);
        opsEl.appendChild(bb);
      }

      const demoB = document.createElement('button');
      demoB.type = 'button';
      demoB.className = 'ck-ui-op';
      demoB.textContent = '示範';
      demoB.disabled = st.phase !== 'act' || st.baking || st.demoQueue.length > 0;
      demoB.addEventListener('click', runDemo, sig);
      opsEl.appendChild(demoB);
    }

    prevBtn.disabled = st.step === 1;
    nextBtn.disabled = st.step === 3;
  }

  function rrect(x, y, w, h, r) {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
  }

  function drawKitchen() {
    const wallGrad = g.createLinearGradient(0, 0, 0, H);
    wallGrad.addColorStop(0, '#fdf6ec');
    wallGrad.addColorStop(1, '#f7e7ce');
    g.fillStyle = wallGrad;
    g.fillRect(0, 0, W, H);

    g.strokeStyle = 'rgba(210,180,145,0.28)';
    g.lineWidth = 1;
    for (let x = 0; x < W; x += 36) {
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H * 0.72); g.stroke();
    }
    for (let y = 0; y < H * 0.72; y += 28) {
      g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke();
    }

    if (!narrow) {
      rrect(18, 14, 96, 76, 8);
      g.fillStyle = '#dff3fa';
      g.fill();
      g.strokeStyle = '#c89b6e';
      g.lineWidth = 4;
      g.stroke();
      g.beginPath();
      g.moveTo(66, 14); g.lineTo(66, 90);
      g.moveTo(18, 52); g.lineTo(114, 52);
      g.stroke();
      const sway = Math.sin(st.t * 1.4) * 3;
      g.fillStyle = '#6ab06e';
      g.beginPath();
      g.ellipse(42 + sway, 80, 9, 5, -0.3, 0, Math.PI * 2);
      g.ellipse(54 - sway, 81, 8, 4.5, 0.3, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#c97a4b';
      g.fillRect(38, 82, 20, 10);
    }

    const counterY = narrow ? H * 0.48 : H * 0.72;
    const wood = g.createLinearGradient(0, counterY, 0, H);
    wood.addColorStop(0, '#d89f6c');
    wood.addColorStop(0.15, '#c68853');
    wood.addColorStop(1, '#a36838');
    g.fillStyle = wood;
    g.fillRect(0, counterY, W, H - counterY);
    g.fillStyle = '#e7b585';
    g.fillRect(0, counterY, W, 5);
  }

  function drawScale(box, val, label, isMini = false) {
    const { x, y, w, h } = box;
    const cx = x;
    g.save();
    g.fillStyle = 'rgba(0,0,0,0.12)';
    g.beginPath();
    g.ellipse(cx, y + h * 0.48, w * 0.46, 8, 0, 0, Math.PI * 2);
    g.fill();

    const bodyGrad = g.createLinearGradient(cx - w * 0.45, y - h * 0.3, cx + w * 0.45, y + h * 0.4);
    bodyGrad.addColorStop(0, '#ffffff');
    bodyGrad.addColorStop(1, '#dcecee');
    rrect(cx - w * 0.45, y - h * 0.25, w * 0.9, h * 0.68, 12);
    g.fillStyle = bodyGrad;
    g.fill();
    g.strokeStyle = '#8cb3b8';
    g.lineWidth = 2;
    g.stroke();

    const panY = y - h * 0.34;
    const panGrad = g.createLinearGradient(cx - w * 0.48, panY, cx + w * 0.48, panY);
    panGrad.addColorStop(0, '#b5c4c7');
    panGrad.addColorStop(0.5, '#eef5f6');
    panGrad.addColorStop(1, '#9fb0b3');
    rrect(cx - w * 0.48, panY, w * 0.96, 10, 5);
    g.fillStyle = panGrad;
    g.fill();

    const scrW = w * 0.72, scrH = isMini ? 24 : 32;
    rrect(cx - scrW * 0.5, y - h * 0.1, scrW, scrH, 6);
    g.fillStyle = '#182c2e';
    g.fill();

    g.fillStyle = '#7ef9c6';
    g.font = `700 ${isMini ? 16 : 22}px system-ui, sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(`${Math.round(val)} g`, cx, y - h * 0.1 + scrH * 0.52);

    if (label) {
      g.fillStyle = '#1f3436';
      g.font = '700 13px system-ui, sans-serif';
      g.fillText(label, cx, y + h * 0.56);
    }
    g.restore();
  }

  function drawBlackboard(box) {
    const { x, y, w, h } = box;
    g.save();
    rrect(x, y, w, h, 10);
    g.fillStyle = '#8b5a32';
    g.fill();
    rrect(x + 6, y + 6, w - 12, h - 12, 6);
    g.fillStyle = '#223b37';
    g.fill();

    g.fillStyle = '#ffe999';
    g.font = '700 14px system-ui, sans-serif';
    g.textAlign = 'left';
    g.textBaseline = 'top';
    g.fillText('質量紀錄', x + 14, y + 12);

    g.strokeStyle = 'rgba(255,255,255,0.28)';
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(x + 14, y + 31);
    g.lineTo(x + w - 14, y + 31);
    g.stroke();

    const showSum = st.step === 3 && st.baked === 900 && st.steam === 55;
    const maxLines = narrow ? (showSum ? 3 : 4) : (showSum ? 5 : 6);
    const lines = st.log.slice(-maxLines);
    g.font = '600 13px system-ui, sans-serif';
    lines.forEach((entry, i) => {
      const ly = y + 36 + i * 19;
      g.fillStyle = '#f4f8f7';
      g.textAlign = 'left';
      g.fillText(entry.item, x + 14, ly);
      g.textAlign = 'right';
      g.fillText(`${entry.grams}g`, x + w - 14, ly);
    });

    if (showSum) {
      const sy = y + h - 32;
      rrect(x + 11, sy - 3, w - 22, 23, 5);
      g.fillStyle = 'rgba(255, 224, 102, 0.2)';
      g.fill();
      g.fillStyle = '#ffe066';
      g.font = '700 14px system-ui, sans-serif';
      g.textAlign = 'center';
      g.fillText('900 ＋ 55 ＝ 955', x + w * 0.5, sy + 2);
    }
    g.restore();
  }

  function drawOven(box) {
    const { x, y, w, h } = box;
    g.save();
    const glow = st.baking ? 0.5 + 0.5 * Math.sin(st.t * 14) : 0;
    rrect(x, y, w, h, 12);
    g.fillStyle = '#e8dfd5';
    g.fill();
    g.strokeStyle = '#9e8e7e';
    g.lineWidth = 2;
    g.stroke();

    rrect(x + 8, y + 8, w - 16, 22, 6);
    g.fillStyle = '#3a3532';
    g.fill();
    g.fillStyle = st.baking ? '#ff8c42' : '#95d5b2';
    g.beginPath();
    g.arc(x + 20, y + 19, 4.5, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#fff';
    g.font = '700 13px system-ui, sans-serif';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText('烤箱', x + 30, y + 19);

    const winY = y + 36, winH = h - 46;
    rrect(x + 10, winY, w - 20, winH, 8);
    g.fillStyle = st.baking ? `rgba(255, 130, 40, ${0.45 + glow * 0.35})` : '#2b3033';
    g.fill();
    g.strokeStyle = '#6c757d';
    g.lineWidth = 2;
    g.stroke();

    if (st.pizzaInOven) {
      drawPizzaArt(x + w * 0.5, winY + winH * 0.65, Math.min(w * 0.34, 42), true, true, st.baking ? st.bakeT : 0);
    }

    if (st.baking) {
      for (let i = 0; i < 4; i++) {
        const sx = x + w * 0.3 + i * (w * 0.13);
        const sy = y - 6 - ((st.t * 36 + i * 14) % 34);
        g.fillStyle = 'rgba(255,255,255,0.82)';
        g.beginPath();
        g.arc(sx, sy, 6 + (i % 2) * 2, 0, Math.PI * 2);
        g.fill();
      }
    }
    g.restore();
  }

  function drawPizzaArt(cx, cy, r, hasSauce, hasCheese, bakeAmt = 0) {
    g.save();
    const crustCol = bakeAmt > 0.5 ? '#d98a3c' : '#f2d399';
    g.fillStyle = crustCol;
    g.beginPath();
    g.ellipse(cx, cy, r, r * 0.55, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#c99b56';
    g.lineWidth = 2;
    g.stroke();

    if (hasSauce) {
      g.fillStyle = '#d9483b';
      g.beginPath();
      g.ellipse(cx, cy, r * 0.8, r * 0.42, 0, 0, Math.PI * 2);
      g.fill();
    }
    if (hasCheese) {
      g.fillStyle = bakeAmt > 0.5 ? '#ffe680' : '#fff8dc';
      g.beginPath();
      g.ellipse(cx, cy, r * 0.72, r * 0.36, 0, 0, Math.PI * 2);
      g.fill();
      if (bakeAmt > 0.5) {
        g.fillStyle = '#d48c2a';
        [[-0.3, -0.1], [0.25, 0.08], [0, -0.15]].forEach(([ox, oy]) => {
          g.beginPath();
          g.arc(cx + ox * r, cy + oy * r, 3, 0, Math.PI * 2);
          g.fill();
        });
      }
    }
    g.restore();
  }

  function drawIcon(id, cx, cy, small = false) {
    g.save();
    const s = small ? 0.72 : 1;
    g.translate(cx, cy);
    g.scale(s, s);
    if (id === 'flour') {
      g.fillStyle = '#5c8d94';
      g.beginPath(); g.arc(0, 4, 20, 0, Math.PI); g.fill();
      g.fillStyle = '#fffdf7';
      g.beginPath(); g.ellipse(0, 3, 18, 10, 0, Math.PI, Math.PI * 2); g.fill();
    } else if (id === 'water') {
      rrect(-12, -16, 24, 30, 5);
      g.fillStyle = 'rgba(180,230,250,0.6)'; g.fill();
      g.strokeStyle = '#6ab7d6'; g.lineWidth = 2; g.stroke();
      rrect(-10, -4, 20, 16, 3);
      g.fillStyle = '#4ea8de'; g.fill();
    } else if (id === 'oil') {
      rrect(-10, -10, 20, 24, 6);
      g.fillStyle = '#d8c34c'; g.fill();
      g.fillStyle = '#8d5b34'; g.fillRect(-4, -18, 8, 8);
    } else if (id === 'yeast') {
      g.fillStyle = '#c49363';
      g.beginPath(); g.ellipse(0, 6, 18, 8, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#f5ebd6';
      g.beginPath(); g.arc(-4, 3, 6, 0, Math.PI * 2); g.arc(5, 3, 5, 0, Math.PI * 2); g.fill();
    } else if (id === 'dough2') {
      g.fillStyle = '#f2d399';
      g.beginPath(); g.ellipse(0, 2, 22, 14, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#cfa663'; g.lineWidth = 2; g.stroke();
    } else if (id === 'sauce') {
      g.fillStyle = '#f4f8f8';
      g.beginPath(); g.arc(0, 4, 18, 0, Math.PI); g.fill();
      g.fillStyle = '#d9483b';
      g.beginPath(); g.ellipse(0, 4, 16, 6, 0, 0, Math.PI * 2); g.fill();
    } else if (id === 'cheese') {
      g.fillStyle = '#fff3c4';
      g.beginPath(); g.moveTo(-18, 10); g.lineTo(0, -14); g.lineTo(18, 10); g.closePath(); g.fill();
      g.strokeStyle = '#e0c058'; g.lineWidth = 2; g.stroke();
    } else if (id === 'rawpizza') {
      drawPizzaArt(0, 2, 28, true, true, 0);
    }
    g.restore();
  }

  function renderScene() {
    g.clearRect(0, 0, W, H);
    const L = getLayout();
    drawKitchen();
    drawBlackboard(L.board);
    drawOven(L.oven);
    drawScale(L.scale, st.dispScale, '電子秤');

    const panX = L.scale.x;
    const panY = L.scale.y - L.scale.h * 0.34 - 8;

    // Draw items already on the main scale
    if (st.step === 1) {
      if (st.dough) {
        const pulse = st.kneadT > 0 ? 1 + Math.sin(st.kneadT * Math.PI) * 0.15 : 1;
        g.save();
        g.translate(panX, panY - 12);
        g.scale(pulse, pulse);
        g.fillStyle = '#f2d399';
        g.beginPath(); g.ellipse(0, 0, 32, 20, 0, 0, Math.PI * 2); g.fill();
        g.strokeStyle = '#cfa663'; g.lineWidth = 2; g.stroke();
        g.restore();
      } else {
        st.placed.forEach((id, i) => {
          drawIcon(id, panX - 30 + i * 20, panY - 10, true);
        });
      }
    } else if (st.step === 2 && st.placed.length > 0) {
      drawPizzaArt(panX, panY - 8, 36, st.placed.includes('sauce'), st.placed.includes('cheese'), 0);
    } else if (st.step === 3) {
      if (!st.pizzaInOven && st.baked === null && !(drag && drag.id === 'rawpizza')) {
        drawPizzaArt(panX, panY - 8, 36, true, true, 0);
      } else if (st.baked === 900) {
        drawPizzaArt(panX, panY - 8, 36, true, true, 1);
      }
    }

    // Step 3 steam cover + mini scale
    if (st.step === 3 && st.baked === 900) {
      drawScale(L.miniScale, st.dispSteam, '水蒸氣秤', true);
      const mx = L.miniScale.x, my = L.miniScale.y - L.miniScale.h * 0.34 - 16;
      g.save();
      g.fillStyle = 'rgba(220, 245, 255, 0.45)';
      g.strokeStyle = '#8ecae6';
      g.lineWidth = 2;
      g.beginPath();
      g.arc(mx, my + 8, 22, Math.PI, 0);
      g.lineTo(mx + 22, my + 16);
      g.lineTo(mx - 22, my + 16);
      g.closePath();
      g.fill();
      g.stroke();
      g.fillStyle = 'rgba(255,255,255,0.9)';
      g.beginPath();
      g.arc(mx - 6, my + 2, 5, 0, Math.PI * 2);
      g.arc(mx + 5, my, 6, 0, Math.PI * 2);
      g.fill();
      g.restore();

      // Callout banner for missing 55g
      const bx = narrow ? W * 0.26 : W * 0.21;
      const by = narrow ? 34 : 38;
      rrect(bx - 88, by - 16, 176, 32, 8);
      g.fillStyle = '#fff3cd';
      g.fill();
      g.strokeStyle = '#f2a28a';
      g.lineWidth = 2;
      g.stroke();
      g.fillStyle = '#1f3436';
      g.font = '700 13px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('少了 55 公克，跑去哪裡了？', bx, by);
    }

    // Draggable items on bench (or raw pizza on scale in Step 3)
    hitZones = [];
    if (st.step === 1) {
      S1_ITEMS.forEach((it, idx) => {
        if (st.placed.includes(it.id)) return;
        const col = idx % 2, row = Math.floor(idx / 2);
        const ix = L.bench.x + L.bench.w * (0.28 + col * 0.44);
        const iy = L.bench.y + L.bench.h * (0.28 + row * 0.44);
        const isDrag = drag && drag.id === it.id;
        const dx = isDrag ? drag.x : ix;
        const dy = isDrag ? drag.y : iy;
        drawIcon(it.id, dx, dy - 6, false);
        g.fillStyle = '#1f3436';
        g.font = '700 13px system-ui, sans-serif';
        g.textAlign = 'center';
        g.fillText(`${it.name} ${it.g}g`, dx, dy + 22);
        if (st.phase === 'act') hitZones.push({ id: it.id, x: ix, y: iy, r: 34, target: 'scale' });
      });
    } else if (st.step === 2) {
      S2_ITEMS.forEach((it, idx) => {
        if (st.placed.includes(it.id)) return;
        const ix = L.bench.x + L.bench.w * (0.22 + idx * 0.28);
        const iy = L.bench.y + L.bench.h * 0.52;
        const isDrag = drag && drag.id === it.id;
        const dx = isDrag ? drag.x : ix;
        const dy = isDrag ? drag.y : iy;
        drawIcon(it.id, dx, dy - 6, false);
        g.fillStyle = '#1f3436';
        g.font = '700 13px system-ui, sans-serif';
        g.textAlign = 'center';
        g.fillText(`${it.name} ${it.g}g`, dx, dy + 22);
        if (st.phase === 'act' && st.placed.length === idx) {
          hitZones.push({ id: it.id, x: ix, y: iy, r: 34, target: 'scale' });
        }
      });
    } else if (st.step === 3 && st.phase === 'act' && !st.pizzaInOven && st.baked === null) {
      if (drag && drag.id === 'rawpizza') {
        drawIcon('rawpizza', drag.x, drag.y, false);
      }
      hitZones.push({ id: 'rawpizza', x: panX, y: panY - 8, r: 42, target: 'oven' });
    }

    // Particles & onomatopoeia
    st.particles.forEach(p => {
      g.fillStyle = p.col;
      g.globalAlpha = Math.max(0, p.life);
      g.beginPath(); g.arc(p.x, p.y, p.r, 0, Math.PI * 2); g.fill();
    });
    g.globalAlpha = 1;

    st.pops.forEach(p => {
      g.save();
      g.globalAlpha = Math.max(0, p.life);
      g.fillStyle = '#1f555c';
      g.font = '800 16px system-ui, sans-serif';
      g.textAlign = 'center';
      g.fillText(p.text, p.x, p.y - (1 - p.life) * 22);
      g.restore();
    });
  }

  function resize() {
    const rect = cv.parentElement.getBoundingClientRect();
    W = Math.max(300, Math.round(rect.width || 600));
    H = W < 560 ? 350 : Math.min(520, Math.max(240, Math.round(W * 0.54)));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = W * dpr;
    cv.height = H * dpr;
    cv.style.height = H + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    renderScene();
  }

  const ro = new ResizeObserver(resize);
  ro.observe(cv.parentElement);

  function getPos(e) {
    const r = cv.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  cv.addEventListener('pointerdown', e => {
    if (st.phase !== 'act') return;
    const p = getPos(e);
    for (const z of hitZones) {
      if (Math.hypot(p.x - z.x, p.y - z.y) <= z.r) {
        drag = { id: z.id, x: p.x, y: p.y, target: z.target, pid: e.pointerId };
        cv.setPointerCapture(e.pointerId);
        break;
      }
    }
  }, sig);

  cv.addEventListener('pointermove', e => {
    if (!drag || drag.pid !== e.pointerId) return;
    const p = getPos(e);
    drag.x = p.x;
    drag.y = p.y;
  }, sig);

  cv.addEventListener('pointerup', e => {
    if (!drag || drag.pid !== e.pointerId) return;
    const L = getLayout();
    if (drag.target === 'scale') {
      if (Math.hypot(drag.x - L.scale.x, drag.y - L.scale.y) < L.scale.w * 0.7) {
        placeItem(drag.id);
      }
    } else if (drag.target === 'oven') {
      const ocx = L.oven.x + L.oven.w * 0.5, ocy = L.oven.y + L.oven.h * 0.5;
      if (Math.hypot(drag.x - ocx, drag.y - ocy) < L.oven.w * 0.7) {
        placeItem(drag.id);
      }
    }
    drag = null;
  }, sig);

  cv.addEventListener('keydown', e => {
    if (e.code === 'Space') {
      e.preventDefault();
      nextAction();
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      initStep(st.step, true);
    }
  }, sig);

  tabs.forEach(t => {
    t.addEventListener('click', () => initStep(Number(t.dataset.step), true), sig);
  });

  prevBtn.addEventListener('click', () => { if (st.step > 1) initStep(st.step - 1, true); }, sig);
  nextBtn.addEventListener('click', () => { if (st.step < 3) initStep(st.step + 1, true); }, sig);
  retryBtn.addEventListener('click', () => initStep(st.step, true), sig);

  muteBtn.addEventListener('click', () => {
    if (!ctx.audio) return;
    const next = !ctx.audio.enabled;
    ctx.audio.setEnabled(next);
    muteBtn.textContent = next ? '🔊' : '🔇';
  }, sig);

  ctx.onTick(dtMs => {
    const dt = Math.min(0.05, dtMs / 1000);
    st.t += dt;
    st.dispScale += (st.scale - st.dispScale) * Math.min(1, dt * 14);
    st.dispSteam += ((st.steam || 0) - st.dispSteam) * Math.min(1, dt * 14);

    if (st.kneadT > 0) st.kneadT = Math.max(0, st.kneadT - dt * 2.5);
    if (st.baking) {
      st.bakeT += dt * 0.85;
      if (st.bakeT >= 1) finishBake();
    }
    if (st.demoQueue.length > 0) {
      st.demoTimer -= dt;
      if (st.demoTimer <= 0) {
        const fn = st.demoQueue.shift();
        if (fn) fn();
        st.demoTimer = 0.38;
      }
    }
    st.pops.forEach(p => { p.life -= dt * 1.1; });
    st.pops = st.pops.filter(p => p.life > 0);
    st.particles.forEach(p => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 90 * dt;
      p.life -= dt * 1.5;
    });
    st.particles = st.particles.filter(p => p.life > 0);
    renderScene();
  });

  function reset() {
    initStep(1, false);
    renderScene();
  }

  function destroy() {
    ro.disconnect();
  }

  // Initial state or poster shot
  if (ctx.shot === 'poster') {
    st.step = 3;
    st.guessIdx = 1;
    st.phase = 'result';
    st.raw = 955;
    st.baked = 900;
    st.steam = 55;
    st.scale = 900;
    st.dispScale = 900;
    st.dispSteam = 55;
    st.log = [
      { item: '揉好麵團', grams: 285 },
      { item: '生比薩總重', grams: 955 },
      { item: '烤好比薩', grams: 900 },
      { item: '收集水蒸氣', grams: 55 }
    ];
    renderUI();
  } else {
    reset();
  }
  resize();

  (window.__labs ||= {})['L6_pizzamass'] = {
    setStep(n) {
      const s = Math.max(1, Math.min(3, Number(n) || 1));
      initStep(s, true);
    },
    setParam(k, v) {
      if (k === 'step') this.setStep(v);
    },
    run() {
      runDemo();
    },
    state() {
      return {
        step: st.step,
        phase: st.phase,
        scale: st.scale,
        log: st.log.map(x => ({ item: x.item, grams: x.grams })),
        dough: st.dough,
        raw: st.raw,
        baked: st.baked,
        steam: st.steam
      };
    }
  };

  return { reset, destroy };
}
