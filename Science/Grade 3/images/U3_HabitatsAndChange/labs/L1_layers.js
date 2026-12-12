export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex-wrap:wrap;gap:6px;flex:1;min-width:0}.lab .ck-ui-tab{min-height:44px;padding:6px 10px;white-space:nowrap}.lab .ck-ui-icon{min-width:44px;min-height:44px;flex-shrink:0}.lab-stage{position:relative;width:100%;border:1px solid var(--border);border-radius:14px;overflow:hidden;background:#eaf4f6;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-canvas:focus-visible{box-shadow:inset 0 0 0 3px var(--primary)}.lab-bottom{display:grid;grid-template-columns:1fr;gap:10px}@media (min-width:560px){.lab-bottom{grid-template-columns:1.25fr 1fr;align-items:stretch}}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;gap:10px}.lab-msg-title{font-size:16px;font-weight:700;line-height:1.45;margin:0;color:var(--text)}.lab-msg-body{font-size:15px;line-height:1.5;margin:4px 0 0;color:var(--text)}.lab-msg-quote{font-size:14px;line-height:1.5;margin:6px 0 0;padding:8px 10px;background:var(--primary-soft);border-radius:10px;color:var(--primary);font-weight:600}.lab-choices{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}.lab .ck-ui-choice{min-height:44px;flex:1 1 auto;white-space:nowrap}.lab-ctrl{display:flex;flex-direction:column;justify-content:space-between;gap:10px}.lab-ops-group{display:flex;flex-direction:column;gap:8px}.lab-creatures{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.lab .ck-ui-op{min-height:44px;width:100%;display:inline-flex;align-items:center;justify-content:center;gap:4px;white-space:nowrap}.lab-sec-row{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-sec{min-height:44px;flex:1 1 auto;white-space:nowrap}.lab .ck-ui-nav{display:flex;justify-content:space-between;gap:8px;margin-top:auto}.lab .ck-ui-prev,.lab .ck-ui-next{min-height:44px;flex:1 1 0;white-space:nowrap}@media (max-width:390px){.lab{padding:8px}.lab .ck-ui-tab{padding:4px 8px;font-size:14px}.lab-creatures{gap:5px}.lab .ck-ui-op{font-size:14px;padding:4px 6px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 堆出岩層</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 當化石偵探</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換音效\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"岩層與化石互動實驗場景\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-card\" data-msg-card></div><div class=\"lab-card lab-ctrl\" data-ctrl-card><div class=\"lab-ops-group\" data-ops-area></div><div class=\"lab-sec-row\" data-sec-area></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const msgCard = root.querySelector('[data-msg-card]');
  const opsArea = root.querySelector('[data-ops-area]');
  const secArea = root.querySelector('[data-sec-area]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  const muteBtn = root.querySelector('[data-mute]');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const LAYER_COLORS = [
    '#f2dfae',
    '#cbb79e',
    '#d99b82',
    '#a7be9f',
    '#ece3cf',
    '#c7b3c4',
    '#dfbe8c'
  ];

  const CREATURES_S1 = [
    { id: 'trilobite', name: '三葉蟲', icon: '🦐', body: '#6e8c7a', hard: '#8b8378' },
    { id: 'ammonite', name: '菊石', icon: '🐚', body: '#d47c6a', hard: '#9b9183' },
    { id: 'fish', name: '魚', icon: '🐟', body: '#5a9ec4', hard: '#a39c92' },
    { id: 'dino', name: '小恐龍', icon: '🦖', body: '#6aa36a', hard: '#968e82' }
  ];

  const CLIFF_LAYERS = [
    { color: '#c7b8a3', fossil: 'simple', label: '第 1 層（最底）' },
    { color: '#d9a48c', fossil: 'trilobite', label: '第 2 層' },
    { color: '#a5bba0', fossil: 'ammonite', label: '第 3 層' },
    { color: '#e9d8ab', fossil: 'dino', label: '第 4 層' },
    { color: '#b7c2cd', fossil: 'bird', label: '第 5 層' },
    { color: '#dfd6c5', fossil: null, label: '第 6 層（最頂）' }
  ];

  const DETECTIVE_CARDS = [
    { id: 'simple', name: '很簡單的生物', layerNum: 1 },
    { id: 'trilobite', name: '三葉蟲', layerNum: 2 },
    { id: 'ammonite', name: '菊石', layerNum: 3 },
    { id: 'dino', name: '恐龍骨頭', layerNum: 4 },
    { id: 'bird', name: '古代鳥', layerNum: 5 }
  ];

  const CORRECT_ORDER = ['simple', 'trilobite', 'ammonite', 'dino', 'bird'];
  const INITIAL_POOL = ['dino', 'simple', 'bird', 'ammonite', 'trilobite'];

  let step = 1;
  let phase = 'guess';
  let guessS1 = null;
  let guessS2 = null;

  let layers = [];
  let pendingCreature = null;
  let anim = null;
  let timeTicks = 0;

  let order = [null, null, null, null, null];
  let pool = [...INITIAL_POOL];
  let checked = false;
  let correct = false;
  let cardResults = [null, null, null, null, null];
  let selectedCardId = null;
  let kbdFocusIdx = 0;
  let dragState = null;
  let shakeTimer = 0;

  let particles = [];
  let floats = [];
  let hitboxes = { cards: [], slots: [] };
  let cssW = 600;
  let cssH = 380;

  function playTone(type) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain);
    gain.connect(ac.destination);

    if (type === 'drop') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.12);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === 'time') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(160, now + 0.35);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      osc.start(now);
      osc.stop(now + 0.4);
    } else if (type === 'ok') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(554, now + 0.1);
      osc.frequency.setValueAtTime(659, now + 0.2);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.start(now);
      osc.stop(now + 0.42);
    } else if (type === 'err') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(210, now);
      osc.frequency.linearRampToValueAtTime(175, now + 0.18);
      gain.gain.setValueAtTime(0.13, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.22);
    }
  }

  function spawnParticles(x, y, color, count) {
    if (reducedMotion) count = Math.min(2, count);
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const spd = 25 + Math.random() * 55;
      particles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 20,
        r: 2.5 + Math.random() * 2.5,
        color,
        life: 0.65,
        maxLife: 0.65
      });
    }
  }

  function spawnFloat(x, y, text) {
    if (reducedMotion) return;
    floats.push({ x, y, text, life: 0.9, maxLife: 0.9 });
  }

  function updateMuteUI() {
    const on = ctx.audio ? ctx.audio.enabled : true;
    muteBtn.textContent = on ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-label', on ? '關閉音效' : '開啟音效');
  }

  function initStep1(keepGuess) {
    if (!keepGuess) {
      guessS1 = null;
      phase = 'guess';
    } else {
      phase = 'play';
    }
    layers = [];
    pendingCreature = null;
    anim = null;
    particles = [];
    floats = [];
    renderUI();
    updateCanvasSize();
  }

  function initStep2(keepGuess) {
    if (!keepGuess) {
      guessS2 = null;
      phase = 'guess';
    } else {
      phase = 'play';
    }
    order = [null, null, null, null, null];
    pool = [...INITIAL_POOL];
    checked = false;
    correct = false;
    cardResults = [null, null, null, null, null];
    selectedCardId = null;
    kbdFocusIdx = 0;
    dragState = null;
    shakeTimer = 0;
    particles = [];
    floats = [];
    renderUI();
    updateCanvasSize();
  }

  function selectCreature(id) {
    if (step !== 1 || phase === 'guess' || anim) return;
    pendingCreature = id;
    playTone('drop');
    const bedY = getWaterBedY();
    spawnFloat(cssW * 0.54, bedY - 30, '噗通！');
    renderUI();
  }

  function advanceTime() {
    if (step !== 1 || phase === 'guess' || anim) return;
    const color = LAYER_COLORS[layers.length % LAYER_COLORS.length];
    anim = {
      t: 0,
      dur: reducedMotion ? 0.25 : 1.5,
      creature: pendingCreature,
      color
    };
    pendingCreature = null;
    playTone('time');
    spawnFloat(cssW * 0.56, getWaterBedY() - 42, '沙沙～');
    renderUI();
  }

  function finishTimeAnim() {
    if (!anim) return;
    layers.push({ color: anim.color, fossil: anim.creature });
    const bedY = getWaterBedY();
    spawnParticles(cssW * 0.56, bedY, anim.color, 10);
    anim = null;
    if (layers.length >= 4) {
      phase = 'result';
      playTone('ok');
    }
    renderUI();
  }

  function runDemoStep1() {
    if (phase === 'guess') guessS1 = 'bottom';
    layers = [
      { color: LAYER_COLORS[0], fossil: 'trilobite' },
      { color: LAYER_COLORS[1], fossil: 'ammonite' },
      { color: LAYER_COLORS[2], fossil: 'fish' }
    ];
    pendingCreature = 'dino';
    phase = 'play';
    anim = {
      t: 0,
      dur: reducedMotion ? 0.25 : 1.5,
      creature: 'dino',
      color: LAYER_COLORS[3]
    };
    pendingCreature = null;
    playTone('time');
    renderUI();
  }

  function placeCardInSlot(cardId, slotIdx) {
    if (!cardId || slotIdx < 0 || slotIdx > 4) return;
    const prevSlot = order.indexOf(cardId);
    const existingInTarget = order[slotIdx];

    if (prevSlot !== -1) {
      order[prevSlot] = existingInTarget || null;
    } else {
      const pIdx = pool.indexOf(cardId);
      if (pIdx !== -1) pool.splice(pIdx, 1);
      if (existingInTarget) pool.push(existingInTarget);
    }
    order[slotIdx] = cardId;
    checked = false;
    correct = false;
    cardResults = [null, null, null, null, null];
    selectedCardId = null;
    playTone('drop');
    renderUI();
  }

  function returnCardToPool(cardId) {
    const sIdx = order.indexOf(cardId);
    if (sIdx !== -1) {
      order[sIdx] = null;
      if (!pool.includes(cardId)) pool.push(cardId);
      checked = false;
      correct = false;
      cardResults = [null, null, null, null, null];
      playTone('drop');
      renderUI();
    }
  }

  function checkDetective() {
    if (step !== 2 || phase === 'guess') return;
    checked = true;
    let allRight = true;
    for (let i = 0; i < 5; i++) {
      if (order[i] === CORRECT_ORDER[i]) {
        cardResults[i] = true;
      } else {
        cardResults[i] = false;
        allRight = false;
      }
    }
    correct = allRight;
    if (allRight) {
      phase = 'result';
      playTone('ok');
      spawnParticles(cssW * 0.5, cssH * 0.55, '#4caf50', 14);
      spawnFloat(cssW * 0.5, cssH * 0.45, '全對了！');
    } else {
      shakeTimer = reducedMotion ? 0.1 : 0.45;
      playTone('err');
      spawnFloat(cssW * 0.5, cssH * 0.45, '再看看層數！');
    }
    renderUI();
  }

  function runDemoStep2() {
    if (phase === 'guess') guessS2 = 'simple';
    order = [...CORRECT_ORDER];
    pool = [];
    phase = 'play';
    checkDetective();
  }

  function renderUI() {
    tabBtns.forEach(btn => {
      const s = Number(btn.dataset.step);
      const active = s === step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    prevBtn.disabled = step === 1;
    nextBtn.disabled = step === 2;

    opsArea.innerHTML = '';
    secArea.innerHTML = '';

    if (step === 1) {
      if (phase === 'guess') {
        msgCard.innerHTML = `
          <div>
            <p class="lab-msg-title">先猜一猜：最先放進去的生物，最後會在哪裡？</p>
            <div class="lab-choices">
              <button type="button" class="ck-ui-choice ${guessS1 === 'top' ? 'is-selected' : ''}" data-guess="top">⬆️ 最上面</button>
              <button type="button" class="ck-ui-choice ${guessS1 === 'bottom' ? 'is-selected' : ''}" data-guess="bottom">⬇️ 最下面</button>
              <button type="button" class="ck-ui-choice ${guessS1 === 'mid' ? 'is-selected' : ''}" data-guess="mid">↔️ 中間</button>
            </div>
          </div>
        `;
      } else if (phase === 'play') {
        const countText = layers.length === 0
          ? '先選一隻生物放進水底，再按「時間前進」吧！'
          : `已經堆了 ${layers.length} 層岩層，繼續堆到第 4 層看看！`;
        msgCard.innerHTML = `
          <div>
            <p class="lab-msg-title">動手做：放進生物，讓時間前進</p>
            <p class="lab-msg-body">${countText}</p>
          </div>
        `;
      } else {
        const rightGuess = guessS1 === 'bottom';
        const lead = rightGuess ? '你猜對了！' : '差一點！';
        msgCard.innerHTML = `
          <div>
            <p class="lab-msg-title">${lead}最先被埋的在最下面！新的泥沙一直往上堆。</p>
            <p class="lab-msg-quote">課本說：「底部的岩層通常最古老，頂部的岩層通常最年輕。」</p>
          </div>
        `;
      }

      if (phase !== 'guess') {
        const grid = document.createElement('div');
        grid.className = 'lab-creatures';
        CREATURES_S1.forEach(c => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'ck-ui-op' + (pendingCreature === c.id ? ' is-on' : '');
          b.dataset.creature = c.id;
          b.disabled = Boolean(anim);
          b.textContent = `${c.icon} ${c.name}`;
          grid.appendChild(b);
        });
        opsArea.appendChild(grid);

        const timeBtn = document.createElement('button');
        timeBtn.type = 'button';
        timeBtn.className = 'ck-ui-op';
        timeBtn.dataset.action = 'time';
        timeBtn.disabled = Boolean(anim);
        timeBtn.textContent = '⏳ 時間前進';
        opsArea.appendChild(timeBtn);

        const demoBtn = document.createElement('button');
        demoBtn.type = 'button';
        demoBtn.className = 'ck-ui-op';
        demoBtn.dataset.action = 'demo1';
        demoBtn.disabled = Boolean(anim);
        demoBtn.textContent = '✨ 示範';
        opsArea.appendChild(demoBtn);

        const retryBtn = document.createElement('button');
        retryBtn.type = 'button';
        retryBtn.className = 'ck-ui-sec';
        retryBtn.dataset.action = 'retry1';
        retryBtn.textContent = '↻ 再試一次';
        secArea.appendChild(retryBtn);
      }
    } else {
      if (phase === 'guess') {
        msgCard.innerHTML = `
          <div>
            <p class="lab-msg-title">先猜一猜：岩壁裡有五種化石，哪一種最古老？</p>
            <div class="lab-choices">
              <button type="button" class="ck-ui-choice ${guessS2 === 'simple' ? 'is-selected' : ''}" data-guess="simple">🦠 很簡單的生物</button>
              <button type="button" class="ck-ui-choice ${guessS2 === 'dino' ? 'is-selected' : ''}" data-guess="dino">🦖 恐龍骨頭</button>
              <button type="button" class="ck-ui-choice ${guessS2 === 'bird' ? 'is-selected' : ''}" data-guess="bird">🦅 古代鳥</button>
            </div>
          </div>
        `;
      } else if (phase === 'play') {
        const hint = checked && !correct
          ? '有卡片排錯囉！看看牠在第幾層？'
          : '把化石卡片依「最古老 → 最年輕」放到格子裡（點卡片再點格子也可以）。';
        msgCard.innerHTML = `
          <div>
            <p class="lab-msg-title">當化石偵探：幫化石排順序</p>
            <p class="lab-msg-body">${hint}</p>
          </div>
        `;
      } else {
        const rightGuess = guessS2 === 'simple';
        const lead = rightGuess ? '你猜對了，也排對了！' : '排對了！';
        msgCard.innerHTML = `
          <div>
            <p class="lab-msg-title">${lead}越下面越古老！</p>
            <p class="lab-msg-quote">課本說：「當科學家知道某個岩層的年代時，就能推斷出該岩層中化石的年代。」</p>
          </div>
        `;
      }

      if (phase !== 'guess') {
        const checkBtn = document.createElement('button');
        checkBtn.type = 'button';
        checkBtn.className = 'ck-ui-op';
        checkBtn.dataset.action = 'check';
        checkBtn.textContent = '🔍 檢查';
        opsArea.appendChild(checkBtn);

        const demoBtn = document.createElement('button');
        demoBtn.type = 'button';
        demoBtn.className = 'ck-ui-op';
        demoBtn.dataset.action = 'demo2';
        demoBtn.textContent = '✨ 示範';
        opsArea.appendChild(demoBtn);

        const retryBtn = document.createElement('button');
        retryBtn.type = 'button';
        retryBtn.className = 'ck-ui-sec';
        retryBtn.dataset.action = 'retry2';
        retryBtn.textContent = '↻ 再試一次';
        secArea.appendChild(retryBtn);
      }
    }
  }

  function getWaterBedY() {
    const frameTop = cssH * 0.21;
    const frameH = cssH - frameTop - 12;
    const baseH = 14;
    const totalVisible = Math.max(5, layers.length + (anim ? 1 : 0));
    const layerH = Math.min(42, (frameH - baseH - 44) / totalVisible);
    return frameTop + frameH - baseH - layers.length * layerH;
  }

  function roundRectPath(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rr, y);
    g.arcTo(x + w, y, x + w, y + h, rr);
    g.arcTo(x + w, y + h, x, y + h, rr);
    g.arcTo(x, y + h, x, y, rr);
    g.arcTo(x, y, x + w, y, rr);
    g.closePath();
  }

  function drawCreatureOrFossil(id, cx, cy, scale, fossilMode, softAlpha) {
    g.save();
    g.translate(cx, cy);
    g.scale(scale, scale);

    if (id === 'simple') {
      const pts = [
        [-10, -4, 5], [2, -6, 4.5], [11, 1, 5], [-3, 6, 4.5], [7, 7, 4]
      ];
      pts.forEach(([px, py, pr]) => {
        g.beginPath();
        g.arc(px, py, pr, 0, Math.PI * 2);
        g.fillStyle = fossilMode ? 'rgba(95, 88, 78, 0.35)' : 'rgba(116, 168, 134, 0.85)';
        g.fill();
        g.lineWidth = 1.4;
        g.strokeStyle = fossilMode ? '#5e564c' : '#3e6e52';
        g.stroke();
        g.beginPath();
        g.arc(px - 1, py - 1, pr * 0.35, 0, Math.PI * 2);
        g.fillStyle = fossilMode ? '#5e564c' : '#2d523d';
        g.fill();
      });
    } else if (id === 'trilobite') {
      if (softAlpha > 0.02) {
        g.save();
        g.globalAlpha = softAlpha;
        g.strokeStyle = '#536e5e';
        g.lineWidth = 1.6;
        for (let i = -2; i <= 2; i++) {
          g.beginPath();
          g.moveTo(i * 4, 4);
          g.lineTo(i * 5 - 2, 11);
          g.moveTo(i * 4, -4);
          g.lineTo(i * 5 - 2, -11);
          g.stroke();
        }
        g.restore();
      }
      g.beginPath();
      g.ellipse(0, 0, 16, 10, 0, 0, Math.PI * 2);
      g.fillStyle = fossilMode ? '#8a8175' : '#6f8f7c';
      g.fill();
      g.lineWidth = 1.6;
      g.strokeStyle = fossilMode ? '#575047' : '#3d5447';
      g.stroke();
      g.beginPath();
      g.moveTo(-6, -9);
      g.lineTo(-6, 9);
      g.moveTo(-1, -10);
      g.lineTo(-1, 10);
      g.moveTo(4, -9);
      g.lineTo(4, 9);
      g.moveTo(-14, 0);
      g.lineTo(14, 0);
      g.stroke();
    } else if (id === 'ammonite') {
      if (softAlpha > 0.02) {
        g.save();
        g.globalAlpha = softAlpha;
        g.strokeStyle = '#d4796a';
        g.lineWidth = 2;
        for (let i = -2; i <= 2; i++) {
          g.beginPath();
          g.moveTo(8, i * 2.5);
          g.quadraticCurveTo(15, i * 3.5, 20, i * 2 + 2);
          g.stroke();
        }
        g.restore();
      }
      g.beginPath();
      g.arc(-2, 0, 12, 0, Math.PI * 2);
      g.fillStyle = fossilMode ? '#948b7e' : '#dfb48c';
      g.fill();
      g.lineWidth = 1.6;
      g.strokeStyle = fossilMode ? '#5c5449' : '#8a5d3b';
      g.stroke();
      g.beginPath();
      for (let a = 0; a < Math.PI * 3.5; a += 0.25) {
        const r = 1.2 + a * 0.95;
        const sx = -2 + Math.cos(a) * r;
        const sy = Math.sin(a) * r;
        if (a === 0) g.moveTo(sx, sy);
        else g.lineTo(sx, sy);
      }
      g.stroke();
    } else if (id === 'fish') {
      if (softAlpha > 0.02) {
        g.save();
        g.globalAlpha = softAlpha;
        g.beginPath();
        g.ellipse(-2, 0, 16, 9, 0, 0, Math.PI * 2);
        g.moveTo(12, 0);
        g.lineTo(20, -7);
        g.lineTo(20, 7);
        g.closePath();
        g.fillStyle = '#5ca4cc';
        g.fill();
        g.beginPath();
        g.arc(-10, -2, 2, 0, Math.PI * 2);
        g.fillStyle = '#1f3436';
        g.fill();
        g.restore();
      }
      g.strokeStyle = fossilMode ? '#5e564c' : 'rgba(255,255,255,0.65)';
      g.lineWidth = 1.7;
      g.beginPath();
      g.moveTo(-12, 0);
      g.lineTo(16, 0);
      g.moveTo(16, 0);
      g.lineTo(20, -5);
      g.moveTo(16, 0);
      g.lineTo(20, 5);
      for (let rx = -6; rx <= 8; rx += 3.5) {
        g.moveTo(rx, -5);
        g.lineTo(rx + 1, 5);
      }
      g.stroke();
      g.beginPath();
      g.arc(-12, 0, 4, 0, Math.PI * 2);
      g.stroke();
    } else if (id === 'dino') {
      if (softAlpha > 0.02) {
        g.save();
        g.globalAlpha = softAlpha;
        g.fillStyle = '#6da66d';
        g.beginPath();
        g.ellipse(0, 1, 12, 7, -0.1, 0, Math.PI * 2);
        g.fill();
        g.beginPath();
        g.ellipse(-12, -7, 6, 4, -0.3, 0, Math.PI * 2);
        g.fill();
        g.beginPath();
        g.moveTo(10, 0);
        g.lineTo(21, -4);
        g.lineTo(11, 5);
        g.closePath();
        g.fill();
        g.fillRect(-5, 6, 3, 6);
        g.fillRect(3, 6, 3, 6);
        g.restore();
      }
      g.strokeStyle = fossilMode ? '#595147' : 'rgba(255,255,255,0.65)';
      g.lineWidth = 1.7;
      g.beginPath();
      g.moveTo(-11, -6);
      g.quadraticCurveTo(-2, -1, 19, -3);
      for (let rx = -4; rx <= 5; rx += 3) {
        g.moveTo(rx, -1);
        g.lineTo(rx, 5);
      }
      g.moveTo(-3, 2);
      g.lineTo(-4, 11);
      g.moveTo(4, 2);
      g.lineTo(4, 11);
      g.stroke();
      g.beginPath();
      g.ellipse(-12, -7, 4.5, 3, -0.2, 0, Math.PI * 2);
      g.stroke();
    } else if (id === 'bird') {
      g.strokeStyle = '#5c544a';
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(-2, -2);
      g.lineTo(-14, -10);
      g.lineTo(-18, -3);
      g.moveTo(-2, -2);
      g.lineTo(12, -10);
      g.lineTo(16, -3);
      g.stroke();
      g.strokeStyle = 'rgba(92, 84, 74, 0.5)';
      g.lineWidth = 1.1;
      for (let i = 0; i < 4; i++) {
        g.beginPath();
        g.moveTo(-8 - i * 2.2, -6);
        g.lineTo(-10 - i * 2.2, 2);
        g.moveTo(6 + i * 2.2, -6);
        g.lineTo(8 + i * 2.2, 2);
        g.stroke();
      }
      g.strokeStyle = '#5c544a';
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(-2, -7);
      g.lineTo(-2, 11);
      g.moveTo(-2, 11);
      g.lineTo(-6, 14);
      g.moveTo(-2, 11);
      g.lineTo(2, 14);
      g.stroke();
      g.beginPath();
      g.arc(-2, -9, 3, 0, Math.PI * 2);
      g.stroke();
    }

    g.restore();
  }

  function drawHourglass(cx, cy, w, h, sandRatio, flowing) {
    g.save();
    g.translate(cx, cy);

    g.fillStyle = '#1f3436';
    g.font = '700 15px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.fillText('⏳ 時間', 0, -h / 2 - 12);

    const hw = w * 0.44;
    const hh = h * 0.44;
    g.fillStyle = 'rgba(255, 255, 255, 0.78)';
    g.strokeStyle = '#6f8c91';
    g.lineWidth = 2;

    g.beginPath();
    g.moveTo(-hw, -hh);
    g.lineTo(hw, -hh);
    g.quadraticCurveTo(hw * 0.9, -4, 3, 0);
    g.quadraticCurveTo(hw * 0.9, 4, hw, hh);
    g.lineTo(-hw, hh);
    g.quadraticCurveTo(-hw * 0.9, 4, -3, 0);
    g.quadraticCurveTo(-hw * 0.9, -4, -hw, -hh);
    g.closePath();
    g.fill();
    g.stroke();

    const topSandH = hh * 0.78 * sandRatio;
    if (topSandH > 1) {
      g.fillStyle = '#e2b96f';
      g.beginPath();
      const topW = hw * (0.2 + 0.72 * sandRatio);
      g.moveTo(-topW, -topSandH);
      g.lineTo(topW, -topSandH);
      g.lineTo(2, -1);
      g.lineTo(-2, -1);
      g.closePath();
      g.fill();
    }

    const botRatio = 1 - sandRatio;
    const botSandH = hh * 0.8 * botRatio;
    if (botSandH > 1) {
      g.fillStyle = '#d9a85b';
      g.beginPath();
      g.moveTo(-hw * 0.9, hh - 1);
      g.lineTo(hw * 0.9, hh - 1);
      g.quadraticCurveTo(hw * 0.4, hh - botSandH * 1.15, 0, hh - botSandH);
      g.quadraticCurveTo(-hw * 0.4, hh - botSandH * 1.15, -hw * 0.9, hh - 1);
      g.closePath();
      g.fill();
    }

    if (flowing) {
      g.strokeStyle = '#d9a85b';
      g.lineWidth = 2.2;
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(0, hh - botSandH);
      g.stroke();
    }

    g.fillStyle = '#8b6343';
    roundRectPath(-hw - 5, -hh - 7, (hw + 5) * 2, 7, 3.5);
    g.fill();
    roundRectPath(-hw - 5, hh, (hw + 5) * 2, 7, 3.5);
    g.fill();

    g.restore();
  }

  function drawStep1() {
    const compact = cssW < 460;
    const leftPanelW = compact ? 74 : 112;
    const profileX = leftPanelW + 10;
    const profileW = cssW - profileX - 14;
    const skyH = cssH * 0.21;

    const skyGrad = g.createLinearGradient(0, 0, 0, skyH + 30);
    skyGrad.addColorStop(0, '#ccebf7');
    skyGrad.addColorStop(1, '#eef8fb');
    g.fillStyle = skyGrad;
    g.fillRect(0, 0, cssW, cssH);

    const drift = reducedMotion ? 0 : Math.sin(timeTicks * 0.5) * 8;
    g.fillStyle = 'rgba(255,255,255,0.85)';
    [[cssW * 0.35 + drift, 26, 20], [cssW * 0.72 - drift, 22, 16]].forEach(([cx, cy, r]) => {
      g.beginPath();
      g.arc(cx, cy, r, 0, Math.PI * 2);
      g.arc(cx + r * 0.85, cy + 3, r * 0.75, 0, Math.PI * 2);
      g.arc(cx - r * 0.85, cy + 4, r * 0.7, 0, Math.PI * 2);
      g.fill();
    });

    g.fillStyle = 'rgba(255, 255, 255, 0.72)';
    roundRectPath(10, 12, leftPanelW - 10, cssH - 24, 12);
    g.fill();
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1;
    g.stroke();

    const sandRatio = anim ? Math.max(0.08, 1 - anim.t / anim.dur) : (layers.length === 0 ? 0.92 : 0.25);
    drawHourglass(10 + (leftPanelW - 10) / 2, cssH * 0.52, compact ? 42 : 56, compact ? 110 : 138, sandRatio, Boolean(anim));

    const frameTop = skyH;
    const frameH = cssH - frameTop - 12;

    const waterGrad = g.createLinearGradient(0, frameTop, 0, frameTop + frameH * 0.55);
    waterGrad.addColorStop(0, '#78c5dc');
    waterGrad.addColorStop(1, '#4b9bb5');
    g.fillStyle = waterGrad;
    roundRectPath(profileX, frameTop, profileW, frameH, 12);
    g.fill();

    g.fillStyle = '#9ac27b';
    g.beginPath();
    g.moveTo(profileX + profileW * 0.68, frameTop);
    g.lineTo(profileX + profileW, frameTop);
    g.lineTo(profileX + profileW, frameTop + 26);
    g.quadraticCurveTo(profileX + profileW * 0.8, frameTop + 24, profileX + profileW * 0.68, frameTop);
    g.closePath();
    g.fill();

    g.strokeStyle = 'rgba(255,255,255,0.45)';
    g.lineWidth = 1.5;
    const waveOff = reducedMotion ? 0 : Math.sin(timeTicks * 2.2) * 4;
    for (let i = 0; i < 3; i++) {
      const wy = frameTop + 16 + i * 18;
      g.beginPath();
      g.moveTo(profileX + 16 + waveOff, wy);
      g.quadraticCurveTo(profileX + profileW * 0.35, wy - 4, profileX + profileW * 0.58 - waveOff, wy);
      g.stroke();
    }

    g.fillStyle = '#164552';
    g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'left';
    g.fillText('🌊 湖水／淺海', profileX + 10, frameTop + 20);

    const baseH = 14;
    const bottomY = frameTop + frameH;
    g.fillStyle = '#7e766d';
    g.fillRect(profileX, bottomY - baseH, profileW, baseH);

    const totalVisible = Math.max(5, layers.length + (anim ? 1 : 0));
    const layerH = Math.min(42, (frameH - baseH - 44) / totalVisible);
    const fossilScale = compact ? 1.18 : 1.4;

    layers.forEach((lay, idx) => {
      const ly = bottomY - baseH - (idx + 1) * layerH;
      g.fillStyle = lay.color;
      g.fillRect(profileX, ly, profileW, layerH);
      g.strokeStyle = 'rgba(70, 58, 45, 0.25)';
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(profileX, ly);
      g.lineTo(profileX + profileW, ly);
      g.stroke();

      g.fillStyle = 'rgba(60, 50, 40, 0.16)';
      for (let gx = profileX + 14; gx < profileX + profileW - 14; gx += 28) {
        const gy = ly + layerH * 0.5 + ((idx * 7 + gx) % 5) - 2;
        g.fillRect(gx, gy, 2, 2);
      }

      if (lay.fossil) {
        drawCreatureOrFossil(lay.fossil, profileX + profileW * 0.45, ly + layerH * 0.52, fossilScale, true, 0);
      }

      if (layers.length >= 2 && (idx === 0 || idx === layers.length - 1)) {
        g.fillStyle = '#1f3436';
        g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
        g.textAlign = 'right';
        const tag = idx === 0 ? '最古老' : '比較年輕';
        g.fillText(tag, profileX + profileW - 8, ly + layerH * 0.68);
      }
    });

    const currentSurfaceY = bottomY - baseH - layers.length * layerH;

    if (pendingCreature && !anim) {
      const bob = reducedMotion ? 0 : Math.sin(timeTicks * 3) * 2;
      drawCreatureOrFossil(pendingCreature, profileX + profileW * 0.45, currentSurfaceY - 18 + bob, fossilScale * 1.05, false, 1);
    }

    if (anim) {
      const p = Math.min(1, anim.t / anim.dur);
      if (anim.creature) {
        const sinkY = currentSurfaceY - 18 * (1 - p) - (layerH * 0.48) * p;
        const softAlpha = Math.max(0, 1 - p * 1.45);
        drawCreatureOrFossil(anim.creature, profileX + profileW * 0.45, sinkY, fossilScale, p > 0.5, softAlpha);
      }
      const newLayerTop = currentSurfaceY - layerH * p;
      g.fillStyle = anim.color;
      g.globalAlpha = 0.35 + 0.65 * p;
      g.fillRect(profileX, newLayerTop, profileW, layerH * p);
      g.globalAlpha = 1;

      if (p < 0.85) {
        g.fillStyle = anim.color;
        for (let i = 0; i < 16; i++) {
          const sx = profileX + 16 + ((i * 37) % Math.max(40, profileW - 32));
          const sy = frameTop + 26 + ((p * 180 + i * 23) % Math.max(20, currentSurfaceY - frameTop - 26));
          g.beginPath();
          g.arc(sx, sy, 2.5, 0, Math.PI * 2);
          g.fill();
        }
      }
    }

    g.strokeStyle = '#9ab9c2';
    g.lineWidth = 2;
    roundRectPath(profileX, frameTop, profileW, frameH, 12);
    g.stroke();
  }

  function drawWrappedPool(areaX, areaY, areaW, cardH) {
    if (pool.length === 0) return;
    g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
    const gapX = 6;
    const gapY = 6;
    let curX = areaX;
    let curY = areaY;

    pool.forEach(cid => {
      if (dragState && dragState.id === cid) return;
      const meta = DETECTIVE_CARDS.find(d => d.id === cid);
      const label = meta ? meta.name : cid;
      const textW = g.measureText(label).width;
      const cardW = Math.min(areaW, Math.ceil(38 + textW + 12));

      if (curX > areaX && curX + cardW > areaX + areaW + 0.5) {
        curX = areaX;
        curY += cardH + gapY;
      }

      const isSel = selectedCardId === cid || (document.activeElement === canvas && DETECTIVE_CARDS[kbdFocusIdx]?.id === cid);

      g.fillStyle = isSel ? '#e6f5f7' : '#ffffff';
      roundRectPath(curX, curY, cardW, cardH, 9);
      g.fill();
      g.strokeStyle = isSel ? '#1f555c' : '#b7cfd2';
      g.lineWidth = isSel ? 2.5 : 1.5;
      g.stroke();

      drawCreatureOrFossil(cid, curX + 20, curY + cardH / 2, 0.72, true, 0);

      g.fillStyle = '#1f3436';
      g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'left';
      g.fillText(label, curX + 38, curY + cardH / 2 + 5);

      hitboxes.cards.push({ id: cid, fromSlot: -1, x: curX, y: curY, w: cardW, h: cardH });
      curX += cardW + gapX;
    });
  }

  function drawStep2() {
    const stacked = cssW <= 520;
    const pad = stacked ? 10 : 14;
    hitboxes = { cards: [], slots: [] };

    g.fillStyle = '#eef5f6';
    g.fillRect(0, 0, cssW, cssH);

    const shakeOffset = shakeTimer > 0 ? Math.sin(shakeTimer * 48) * 5 : 0;

    if (stacked) {
      // Top: full-width 6-layer rock cliff wall
      const cliffX = pad;
      const cliffW = cssW - pad * 2;
      const cliffTop = 10;
      const cliffH = 192;
      const layerH = cliffH / 6;

      g.fillStyle = 'rgba(31, 52, 54, 0.08)';
      roundRectPath(cliffX + 3, cliffTop + 3, cliffW, cliffH, 12);
      g.fill();

      for (let i = 0; i < 6; i++) {
        const lay = CLIFF_LAYERS[i];
        const ly = cliffTop + (5 - i) * layerH;
        g.fillStyle = lay.color;
        g.fillRect(cliffX, ly, cliffW, layerH);
        g.strokeStyle = 'rgba(65, 55, 45, 0.28)';
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(cliffX, ly);
        g.lineTo(cliffX + cliffW, ly);
        g.stroke();

        g.fillStyle = '#1f3436';
        g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
        g.textAlign = 'left';
        g.fillText(lay.label, cliffX + 10, ly + layerH * 0.66);

        if (lay.fossil) {
          drawCreatureOrFossil(lay.fossil, cliffX + cliffW * 0.72, ly + layerH * 0.52, 0.92, true, 0);
        }
      }

      g.strokeStyle = '#8fa3a6';
      g.lineWidth = 2;
      roundRectPath(cliffX, cliffTop, cliffW, cliffH, 12);
      g.stroke();

      // Middle: full-width 5 slots ("最古老" -> "最年輕")
      const slotsX = pad;
      const slotsW = cssW - pad * 2;
      g.fillStyle = '#1f555c';
      g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.fillText('⬆️ 最古老', slotsX + slotsW / 2, cliffTop + cliffH + 18);

      const slotAreaTop = cliffTop + cliffH + 24;
      const slotH = 34;
      const slotGap = 4;

      for (let s = 0; s < 5; s++) {
        const sy = slotAreaTop + s * (slotH + slotGap);
        const cardId = order[s];
        const res = cardResults[s];
        const sx = slotsX + (res === false ? shakeOffset : 0);

        hitboxes.slots.push({ slotIdx: s, x: slotsX, y: sy, w: slotsW, h: slotH });

        g.fillStyle = cardId ? '#ffffff' : 'rgba(255,255,255,0.68)';
        roundRectPath(sx, sy, slotsW, slotH, 10);
        g.fill();

        g.setLineDash(cardId ? [] : [5, 4]);
        g.strokeStyle = res === true ? '#2e9e5b' : (res === false ? '#d9534f' : '#8fb3b8');
        g.lineWidth = res !== null ? 2.2 : 1.5;
        g.stroke();
        g.setLineDash([]);

        if (cardId && (!dragState || dragState.id !== cardId)) {
          const isSel = selectedCardId === cardId || (document.activeElement === canvas && DETECTIVE_CARDS[kbdFocusIdx]?.id === cardId);
          drawCardContent(cardId, sx, sy, slotsW, slotH, isSel, res);
          hitboxes.cards.push({ id: cardId, fromSlot: s, x: sx, y: sy, w: slotsW, h: slotH });
        } else if (!cardId) {
          g.fillStyle = '#5e7376';
          g.font = '14px system-ui, "Noto Sans TC", sans-serif';
          g.textAlign = 'center';
          g.fillText(`第 ${s + 1} 格`, sx + slotsW / 2, sy + slotH / 2 + 5);
        }
      }

      const afterSlotsY = slotAreaTop + 5 * (slotH + slotGap);
      g.fillStyle = '#1f555c';
      g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.fillText('⬇️ 最年輕', slotsX + slotsW / 2, afterSlotsY + 13);

      // Bottom: flex-wrapped unplaced cards
      drawWrappedPool(pad, afterSlotsY + 22, cssW - pad * 2, 34);
    } else {
      // Wide screen: left cliff wall, right slots + flex-wrapped unplaced cards
      const gap = 14;
      const cliffW = Math.floor((cssW - pad * 2 - gap) * 0.45);
      const rightX = pad + cliffW + gap;
      const rightW = cssW - rightX - pad;

      const cliffTop = 12;
      const cliffH = cssH - 24;
      const layerH = cliffH / 6;

      g.fillStyle = 'rgba(31, 52, 54, 0.08)';
      roundRectPath(pad + 3, cliffTop + 3, cliffW, cliffH, 12);
      g.fill();

      for (let i = 0; i < 6; i++) {
        const lay = CLIFF_LAYERS[i];
        const ly = cliffTop + (5 - i) * layerH;
        g.fillStyle = lay.color;
        g.fillRect(pad, ly, cliffW, layerH);
        g.strokeStyle = 'rgba(65, 55, 45, 0.28)';
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(pad, ly);
        g.lineTo(pad + cliffW, ly);
        g.stroke();

        g.fillStyle = '#1f3436';
        g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
        g.textAlign = 'left';
        g.fillText(lay.label, pad + 10, ly + 20);

        if (lay.fossil) {
          drawCreatureOrFossil(lay.fossil, pad + cliffW * 0.72, ly + layerH * 0.56, 1.0, true, 0);
        }
      }

      g.strokeStyle = '#8fa3a6';
      g.lineWidth = 2;
      roundRectPath(pad, cliffTop, cliffW, cliffH, 12);
      g.stroke();

      g.fillStyle = '#1f555c';
      g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.fillText('⬆️ 最古老', rightX + rightW / 2, 24);

      const slotAreaTop = 32;
      const slotH = 35;
      const slotGap = 5;

      for (let s = 0; s < 5; s++) {
        const sy = slotAreaTop + s * (slotH + slotGap);
        const cardId = order[s];
        const res = cardResults[s];
        const sx = rightX + (res === false ? shakeOffset : 0);

        hitboxes.slots.push({ slotIdx: s, x: rightX, y: sy, w: rightW, h: slotH });

        g.fillStyle = cardId ? '#ffffff' : 'rgba(255,255,255,0.65)';
        roundRectPath(sx, sy, rightW, slotH, 10);
        g.fill();

        g.setLineDash(cardId ? [] : [5, 4]);
        g.strokeStyle = res === true ? '#2e9e5b' : (res === false ? '#d9534f' : '#8fb3b8');
        g.lineWidth = res !== null ? 2.2 : 1.5;
        g.stroke();
        g.setLineDash([]);

        if (cardId && (!dragState || dragState.id !== cardId)) {
          const isSel = selectedCardId === cardId || (document.activeElement === canvas && DETECTIVE_CARDS[kbdFocusIdx]?.id === cardId);
          drawCardContent(cardId, sx, sy, rightW, slotH, isSel, res);
          hitboxes.cards.push({ id: cardId, fromSlot: s, x: sx, y: sy, w: rightW, h: slotH });
        } else if (!cardId) {
          g.fillStyle = '#5e7376';
          g.font = '14px system-ui, "Noto Sans TC", sans-serif';
          g.textAlign = 'center';
          g.fillText(`第 ${s + 1} 格`, sx + rightW / 2, sy + slotH / 2 + 5);
        }
      }

      const afterSlotsY = slotAreaTop + 5 * (slotH + slotGap);
      g.fillStyle = '#1f555c';
      g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.fillText('⬇️ 最年輕', rightX + rightW / 2, afterSlotsY + 13);

      drawWrappedPool(rightX, afterSlotsY + 22, rightW, 34);
    }

    if (dragState) {
      const dw = Math.min(cssW - 24, 165);
      const dh = 36;
      const dx = dragState.x - dw / 2;
      const dy = dragState.y - dh / 2;
      g.save();
      g.shadowColor = 'rgba(0,0,0,0.2)';
      g.shadowBlur = 8;
      g.fillStyle = '#e6f5f7';
      roundRectPath(dx, dy, dw, dh, 10);
      g.fill();
      g.restore();
      g.strokeStyle = '#1f555c';
      g.lineWidth = 2;
      roundRectPath(dx, dy, dw, dh, 10);
      g.stroke();
      drawCardContent(dragState.id, dx, dy, dw, dh, true, null);
    }
  }

  function drawCardContent(cardId, x, y, w, h, selected, res) {
    if (selected) {
      g.fillStyle = '#e6f5f7';
      roundRectPath(x + 1, y + 1, w - 2, h - 2, 9);
      g.fill();
    }
    const meta = DETECTIVE_CARDS.find(d => d.id === cardId);
    const iconX = x + 22;
    const iconY = y + h / 2;
    drawCreatureOrFossil(cardId, iconX, iconY, 0.72, true, 0);

    g.fillStyle = '#1f3436';
    g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'left';
    g.fillText(meta ? meta.name : cardId, x + 42, y + h / 2 + 5);

    if (res === true) {
      g.fillStyle = '#2e9e5b';
      g.font = '700 16px system-ui, sans-serif';
      g.textAlign = 'right';
      g.fillText('✓', x + w - 10, y + h / 2 + 6);
    } else if (res === false) {
      g.fillStyle = '#d9534f';
      g.font = '700 15px system-ui, sans-serif';
      g.textAlign = 'right';
      g.fillText('？', x + w - 10, y + h / 2 + 5);
    }
  }

  function drawEffects() {
    particles.forEach(p => {
      g.save();
      g.globalAlpha = Math.max(0, p.life / p.maxLife);
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });

    floats.forEach(f => {
      g.save();
      const ratio = Math.max(0, f.life / f.maxLife);
      g.globalAlpha = ratio;
      const scale = 1 + (1 - ratio) * 0.25;
      g.translate(f.x, f.y - (1 - ratio) * 18);
      g.scale(scale, scale);
      g.font = '700 16px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.lineWidth = 3;
      g.strokeStyle = '#ffffff';
      g.strokeText(f.text, 0, 0);
      g.fillStyle = '#1f555c';
      g.fillText(f.text, 0, 0);
      g.restore();
    });
  }

  function renderFrame() {
    g.clearRect(0, 0, cssW, cssH);
    if (step === 1) drawStep1();
    else drawStep2();
    drawEffects();
  }

  function updateCanvasSize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    cssW = Math.max(296, Math.floor(rect.width));
    if (step === 2 && cssW <= 520) {
      cssH = 516;
    } else if (step === 2) {
      cssH = Math.max(385, Math.min(460, Math.round(cssW * 0.58)));
    } else {
      const aspectH = cssW < 560 ? Math.round(cssW * 0.78) : Math.round(cssW * 0.56);
      cssH = Math.max(260, Math.min(440, aspectH));
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.style.height = cssH + 'px';
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    renderFrame();
  }

  const ro = new ResizeObserver(updateCanvasSize);
  ro.observe(canvas.parentElement);

  function getCanvasPos(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  canvas.addEventListener('pointerdown', e => {
    if (step !== 2 || phase === 'guess') return;
    const pt = getCanvasPos(e);

    const hitCard = hitboxes.cards.find(c => pt.x >= c.x && pt.x <= c.x + c.w && pt.y >= c.y && pt.y <= c.y + c.h);
    if (hitCard) {
      canvas.setPointerCapture(e.pointerId);
      dragState = { id: hitCard.id, fromSlot: hitCard.fromSlot, x: pt.x, y: pt.y, startX: pt.x, startY: pt.y, moved: false };
      selectedCardId = hitCard.id;
      const idx = DETECTIVE_CARDS.findIndex(d => d.id === hitCard.id);
      if (idx !== -1) kbdFocusIdx = idx;
      renderFrame();
      return;
    }

    const hitSlot = hitboxes.slots.find(s => pt.x >= s.x && pt.x <= s.x + s.w && pt.y >= s.y && pt.y <= s.y + s.h);
    if (hitSlot && selectedCardId) {
      placeCardInSlot(selectedCardId, hitSlot.slotIdx);
      renderFrame();
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', e => {
    if (!dragState) return;
    const pt = getCanvasPos(e);
    if (Math.hypot(pt.x - dragState.startX, pt.y - dragState.startY) > 5) {
      dragState.moved = true;
    }
    dragState.x = pt.x;
    dragState.y = pt.y;
    renderFrame();
  }, { signal: ctx.signal });

  canvas.addEventListener('pointerup', e => {
    if (!dragState) return;
    const pt = getCanvasPos(e);
    const { id, fromSlot, moved } = dragState;
    dragState = null;

    if (moved) {
      const hitSlot = hitboxes.slots.find(s => pt.x >= s.x && pt.x <= s.x + s.w && pt.y >= s.y && pt.y <= s.y + s.h);
      if (hitSlot) {
        placeCardInSlot(id, hitSlot.slotIdx);
      } else if (fromSlot !== -1) {
        returnCardToPool(id);
      }
    }
    renderFrame();
  }, { signal: ctx.signal });

  root.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;

    if (btn.hasAttribute('data-mute')) {
      if (ctx.audio) ctx.audio.setEnabled(!ctx.audio.enabled);
      updateMuteUI();
      return;
    }

    if (btn.hasAttribute('data-step')) {
      const targetStep = Number(btn.dataset.step);
      if (targetStep !== step) {
        step = targetStep;
        if (step === 1) initStep1(false);
        else initStep2(false);
        renderFrame();
      }
      return;
    }

    if (btn.hasAttribute('data-prev')) {
      if (step > 1) {
        step = 1;
        initStep1(false);
        renderFrame();
      }
      return;
    }

    if (btn.hasAttribute('data-next')) {
      if (step < 2) {
        step = 2;
        initStep2(false);
        renderFrame();
      }
      return;
    }

    if (btn.hasAttribute('data-guess')) {
      const val = btn.dataset.guess;
      if (step === 1) {
        guessS1 = val;
        phase = 'play';
      } else {
        guessS2 = val;
        phase = 'play';
      }
      playTone('drop');
      renderUI();
      renderFrame();
      return;
    }

    if (btn.hasAttribute('data-creature')) {
      selectCreature(btn.dataset.creature);
      renderFrame();
      return;
    }

    const act = btn.dataset.action;
    if (act === 'time') advanceTime();
    else if (act === 'demo1') runDemoStep1();
    else if (act === 'retry1') initStep1(true);
    else if (act === 'check') checkDetective();
    else if (act === 'demo2') runDemoStep2();
    else if (act === 'retry2') initStep2(true);
    renderFrame();
  }, { signal: ctx.signal });

  root.addEventListener('keydown', e => {
    const key = e.key;

    if (key === 'r' || key === 'R') {
      e.preventDefault();
      if (step === 1) initStep1(phase !== 'guess');
      else initStep2(phase !== 'guess');
      renderFrame();
      return;
    }

    if (step === 1 && phase !== 'guess') {
      if (key >= '1' && key <= '4') {
        e.preventDefault();
        selectCreature(CREATURES_S1[Number(key) - 1].id);
        renderFrame();
        return;
      }
      if (key === ' ') {
        e.preventDefault();
        advanceTime();
        renderFrame();
        return;
      }
    }

    if (step === 2 && phase !== 'guess') {
      if (key === 'c' || key === 'C') {
        e.preventDefault();
        checkDetective();
        renderFrame();
        return;
      }
      if (document.activeElement === canvas) {
        if (key === 'Tab') {
          if (!e.shiftKey && kbdFocusIdx < 4) {
            e.preventDefault();
            kbdFocusIdx++;
            selectedCardId = DETECTIVE_CARDS[kbdFocusIdx].id;
            renderFrame();
          } else if (e.shiftKey && kbdFocusIdx > 0) {
            e.preventDefault();
            kbdFocusIdx--;
            selectedCardId = DETECTIVE_CARDS[kbdFocusIdx].id;
            renderFrame();
          }
          return;
        }
        const curCardId = selectedCardId || DETECTIVE_CARDS[kbdFocusIdx].id;
        if (key === 'ArrowUp' || key === 'ArrowDown') {
          e.preventDefault();
          const curSlot = order.indexOf(curCardId);
          if (curSlot === -1) {
            const firstEmpty = order.indexOf(null);
            placeCardInSlot(curCardId, firstEmpty !== -1 ? firstEmpty : 0);
          } else {
            const nextSlot = key === 'ArrowUp' ? Math.max(0, curSlot - 1) : Math.min(4, curSlot + 1);
            placeCardInSlot(curCardId, nextSlot);
          }
          selectedCardId = curCardId;
          renderFrame();
          return;
        }
        if (key === 'Enter') {
          e.preventDefault();
          const curSlot = order.indexOf(curCardId);
          if (curSlot === -1) {
            const firstEmpty = order.indexOf(null);
            placeCardInSlot(curCardId, firstEmpty !== -1 ? firstEmpty : 0);
          } else {
            selectedCardId = null;
          }
          renderFrame();
        }
      }
    }
  }, { signal: ctx.signal });

  ctx.onTick(dtMs => {
    const dt = dtMs / 1000;
    timeTicks += dt;

    if (anim) {
      anim.t += dt;
      if (anim.t >= anim.dur) {
        finishTimeAnim();
      }
    }

    if (shakeTimer > 0) {
      shakeTimer = Math.max(0, shakeTimer - dt);
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 90 * dt;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }

    for (let i = floats.length - 1; i >= 0; i--) {
      floats[i].life -= dt;
      if (floats[i].life <= 0) floats.splice(i, 1);
    }

    renderFrame();
  });

  updateMuteUI();
  initStep1(false);
  updateCanvasSize();

  if (ctx.shot === 'poster') {
    step = 1;
    guessS1 = 'bottom';
    phase = 'play';
    layers = [
      { color: LAYER_COLORS[0], fossil: 'trilobite' },
      { color: LAYER_COLORS[1], fossil: 'ammonite' },
      { color: LAYER_COLORS[2], fossil: 'fish' }
    ];
    anim = { t: 0.75, dur: 1.5, creature: 'dino', color: LAYER_COLORS[3] };
    renderUI();
    renderFrame();
  }

  function reset() {
    step = 1;
    initStep1(false);
    renderFrame();
  }

  function destroy() {
    ro.disconnect();
  }

  (window.__labs ||= {})['L1_layers'] = {
    setStep(n) {
      step = n === 2 ? 2 : 1;
      if (step === 1) initStep1(false);
      else initStep2(false);
      renderFrame();
    },
    setParam(key, value) {
      if (key === 'guess') {
        if (step === 1) { guessS1 = value; phase = 'play'; }
        else { guessS2 = value; phase = 'play'; }
      } else if (key === 'creature' && step === 1) {
        if (phase === 'guess') phase = 'play';
        selectCreature(value);
      } else if (key === 'order' && Array.isArray(value) && step === 2) {
        if (phase === 'guess') phase = 'play';
        order = value.slice(0, 5);
        pool = INITIAL_POOL.filter(id => !order.includes(id));
      }
      renderUI();
      renderFrame();
    },
    run() {
      if (step === 1) runDemoStep1();
      else runDemoStep2();
      renderFrame();
    },
    state() {
      return {
        step,
        phase,
        layers: layers.map(l => ({ color: l.color, fossil: l.fossil })),
        order: [...order],
        checked,
        correct
      };
    }
  };

  return { reset, destroy };
}
