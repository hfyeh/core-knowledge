export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-topbar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;align-items:center;gap:6px;flex:1;min-width:0}.ck-ui-tab{flex:1;min-width:0;min-height:44px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 8px}.ck-ui-icon{flex:0 0 44px;width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage-wrap{position:relative;width:100%;border-radius:var(--radius);overflow:hidden;border:1px solid var(--border);background:#dff2f7;margin-bottom:12px}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-panels{display:grid;grid-template-columns:1.15fr 0.85fr;gap:12px;margin-bottom:12px}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:14px;display:flex;flex-direction:column;gap:10px}.lab-card.is-hidden{display:none}.lab-badge{display:inline-block;align-self:flex-start;background:var(--primary-soft);color:var(--primary);font-size:13px;font-weight:700;padding:3px 10px;border-radius:999px}.lab-prompt{margin:0;font-size:16px;line-height:1.5;font-weight:700;color:var(--text)}.lab-subtext{margin:0;font-size:14px;line-height:1.55;color:var(--text)}.lab-quote{margin:0;padding:8px 10px;background:var(--primary-soft);border-left:3px solid var(--primary);border-radius:8px;font-size:13.5px;line-height:1.5;color:var(--primary)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab-choices .ck-ui-choice{flex:1 1 130px;min-height:44px;white-space:nowrap}.lab-ctrl-group{display:flex;flex-direction:column;gap:6px}.lab-ctrl-group.is-hidden{display:none}.lab-ctrl-label{font-size:13px;font-weight:700;color:var(--muted)}.lab-btn-row{display:flex;gap:6px;width:100%}.lab-btn-row>button{flex:1;min-width:0;min-height:44px;white-space:nowrap;padding:0 6px}.lab-actions{display:flex;gap:8px;margin-top:auto}.lab-actions>button{flex:1;min-height:44px;white-space:nowrap}.lab-log-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px 14px;margin-bottom:12px}.lab-log-card.is-hidden{display:none}.lab-log-title{font-size:13.5px;font-weight:700;color:var(--primary);margin:0 0 8px 0}.lab-table{width:100%;border-collapse:collapse;font-size:13.5px}.lab-table th,.lab-table td{text-align:left;padding:6px 8px;border-bottom:1px solid var(--border)}.lab-table th{color:var(--muted);font-weight:700;background:var(--bg)}.lab-table tr:last-child td{border-bottom:none}.ck-ui-nav{display:flex;justify-content:flex-end;align-items:center;gap:8px;width:100%}.ck-ui-nav>button{min-height:44px;white-space:nowrap}@media (max-width:559px){.lab-panels{grid-template-columns:1fr}}@media (max-width:520px){.lab{padding:8px}.ck-ui-tab{font-size:12px;padding:0 4px}.lab-btn-row>button{font-size:13px;padding:0 4px}}";
export const html = "<div class=\"lab\"><div class=\"lab-topbar\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 木頭和煤</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 不種樹</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 用太快</button></div><button type=\"button\" class=\"ck-ui-icon\" data-action=\"mute\" aria-label=\"聲音開關\" title=\"切換音效\">🔊</button></div><div class=\"lab-stage-wrap\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"森林與煤礦資源消耗模擬場景，按空白鍵開始，按 1、2、3 切換用量，按 R 重來\"></canvas></div><div class=\"lab-panels\"><div class=\"lab-card\" data-panel=\"message\"><span class=\"lab-badge\" data-el=\"phaseBadge\">先猜一猜</span><p class=\"lab-prompt\" data-el=\"promptText\"></p><div class=\"lab-choices\" data-el=\"guessChoices\"></div><p class=\"lab-subtext\" data-el=\"resultText\"></p><blockquote class=\"lab-quote\" data-el=\"quoteText\"></blockquote></div><div class=\"lab-card is-hidden\" data-panel=\"controls\"><div class=\"lab-ctrl-group\" data-group=\"fuel\"><span class=\"lab-ctrl-label\">選擇燃料來源</span><div class=\"lab-btn-row\"><button type=\"button\" class=\"ck-ui-choice is-selected\" data-fuel=\"wood\">🌲 燒木頭</button><button type=\"button\" class=\"ck-ui-choice\" data-fuel=\"coal\">🪨 燒煤</button></div></div><div class=\"lab-ctrl-group\" data-group=\"replant\"><span class=\"lab-ctrl-label\">森林管理</span><div class=\"lab-btn-row\"><button type=\"button\" class=\"ck-ui-op is-on\" data-action=\"replant\">🌱 每年種樹：開</button></div></div><div class=\"lab-ctrl-group\" data-group=\"rate\"><span class=\"lab-ctrl-label\">每年用量</span><div class=\"lab-btn-row\"><button type=\"button\" class=\"ck-ui-op\" data-rate=\"1\">省著用 (1)</button><button type=\"button\" class=\"ck-ui-op is-on\" data-rate=\"2\">普通 (2)</button><button type=\"button\" class=\"ck-ui-op\" data-rate=\"4\">用很多 (4)</button></div></div><div class=\"lab-actions\"><button type=\"button\" class=\"ck-ui-op\" data-action=\"start\">▶ 開始 30 年</button><button type=\"button\" class=\"ck-ui-sec\" data-action=\"retry\">↻ 再試一次</button></div></div></div><div class=\"lab-log-card is-hidden\" data-panel=\"logs\"><p class=\"lab-log-title\">📋 實驗比較紀錄（最多 6 筆）</p><table class=\"lab-table\"><thead><tr><th>燃料／種樹</th><th>每年用量</th><th>30 年後剩下</th></tr></thead><tbody data-el=\"logBody\"></tbody></table></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-action=\"prev\" disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-action=\"next\" disabled>下一步 →</button></div></div>";
export function mount(root, ctx) {
  const $ = (sel) => root.querySelector(sel);
  const $$ = (sel) => Array.from(root.querySelectorAll(sel));

  const canvas = $('.lab-canvas');
  const c2d = canvas.getContext('2d');
  const stageWrap = $('.lab-stage-wrap');
  const tabs = $$('.ck-ui-tab');
  const muteBtn = $('[data-action="mute"]');
  const ctrlPanel = $('[data-panel="controls"]');
  const phaseBadge = $('[data-el="phaseBadge"]');
  const promptText = $('[data-el="promptText"]');
  const guessChoices = $('[data-el="guessChoices"]');
  const resultText = $('[data-el="resultText"]');
  const quoteText = $('[data-el="quoteText"]');
  const fuelGroup = $('[data-group="fuel"]');
  const replantGroup = $('[data-group="replant"]');
  const rateGroup = $('[data-group="rate"]');
  const fuelBtns = $$('[data-fuel]');
  const rateBtns = $$('[data-rate]');
  const replantBtn = $('[data-action="replant"]');
  const startBtn = $('[data-action="start"]');
  const retryBtn = $('[data-action="retry"]');
  const logCard = $('[data-panel="logs"]');
  const logBody = $('[data-el="logBody"]');
  const prevBtn = $('[data-action="prev"]');
  const nextBtn = $('[data-action="next"]');

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const YEAR_DURATION = 10 / 30;

  const STEPS = {
    1: {
      question: '同樣普通的用量，30 年後哪一種還剩比較多？',
      choices: [
        { id: 'forest', label: '🌲 森林（有種樹）', correct: true },
        { id: 'coal', label: '🪨 煤礦', correct: false }
      ],
      result: '樹會長回來，煤不會；煤越燒越少。',
      quote: '課本說：「化石燃料需要歷經數千年甚至數百萬年才能形成……我們消耗它們的速度，遠遠快於它們形成的速度。」'
    },
    2: {
      question: '不種樹，森林會？',
      choices: [
        { id: 'same', label: '🌳 一樣多', correct: false },
        { id: 'gone', label: '🪓 被砍光', correct: true }
      ],
      result: '樹要一直種，砍的不比長的快，才是再生資源。',
      quote: '課本說：「樹木也可以持續不斷地栽種與採伐。」'
    },
    3: {
      question: '每年用很多木頭，就算有種樹，森林會？',
      choices: [
        { id: 'infinite', label: '🌲 還是用不完', correct: false },
        { id: 'depleted', label: '🪓 也會被砍光', correct: true }
      ],
      result: '再生資源也要看用得多快；煤不管怎麼省都會越來越少。',
      quote: '課本說：「一種資源究竟屬於再生還是非再生資源，取決於它的消耗速度與其重新形成並可供利用所需時間的比較。」'
    }
  };

  function makeInitialSlots() {
    const arr = [];
    for (let i = 0; i < 20; i++) {
      arr.push({
        type: 'tree',
        age: 3,
        scale: 1,
        swayOffset: (i * 1.37) % (Math.PI * 2),
        variant: i % 3
      });
    }
    return arr;
  }

  const st = {
    step: 1,
    phase: 'guess',
    fuel: 'wood',
    rate: 2,
    replant: true,
    year: 0,
    running: false,
    trees: 20,
    saplings: 0,
    coal: 60,
    ranOutYear: null,
    slots: makeInitialSlots(),
    guesses: { 1: null, 2: null, 3: null },
    step1Tried: { wood: false, coal: false },
    step2Tried: { on: false, off: false },
    step3Tried: false,
    logs: [],
    yearAcc: 0,
    idleTime: 0,
    particles: [],
    popups: [],
    shipments: [],
    bannerText: '',
    bannerGood: true
  };

  let cssW = 760;
  let cssH = 428;

  function playTone(type) {
    if (!ctx || !ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain);
    gain.connect(ac.destination);

    if (type === 'chop') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(65, now + 0.08);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.start(now);
      osc.stop(now + 0.09);
    } else if (type === 'plant') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(620, now + 0.08);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.start(now);
      osc.stop(now + 0.09);
    } else if (type === 'coal') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 0.07);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (type === 'doneGood') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.1);
      osc.frequency.setValueAtTime(783.99, now + 0.2);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.start(now);
      osc.stop(now + 0.46);
    } else if (type === 'doneOut') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.linearRampToValueAtTime(140, now + 0.35);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      osc.start(now);
      osc.stop(now + 0.4);
    }
  }

  function addParticles(x, y, color, count) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const spd = 25 + Math.random() * 45;
      st.particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 20,
        r: 2.5 + Math.random() * 2.5,
        color,
        life: 0.55
      });
    }
  }

  function addPopup(x, y, text, color) {
    if (reducedMotion) return;
    if (st.popups.length > 4) st.popups.shift();
    st.popups.push({ x, y, text, color, life: 0.75 });
  }

  function getLayout() {
    const narrow = cssW < 560;
    if (!narrow) {
      return {
        narrow: false,
        forest: { x: 12, y: 48, w: cssW * 0.36, h: cssH - 60 },
        village: { x: cssW * 0.36 + 18, y: 48, w: cssW * 0.24 - 12, h: cssH - 60 },
        coal: { x: cssW * 0.60 + 12, y: 48, w: cssW * 0.40 - 24, h: cssH - 60 }
      };
    } else {
      const topY = 46;
      const topH = Math.round((cssH - topY - 16) * 0.51);
      const botY = topY + topH + 8;
      const botH = cssH - botY - 8;
      const forestW = Math.round(cssW * 0.58) - 10;
      const villageX = 8 + forestW + 6;
      const villageW = cssW - villageX - 8;
      return {
        narrow: true,
        forest: { x: 8, y: topY, w: forestW, h: topH },
        village: { x: villageX, y: topY, w: villageW, h: topH },
        coal: { x: 8, y: botY, w: cssW - 16, h: botH }
      };
    }
  }

  function getSlotCenter(idx) {
    const L = getLayout().forest;
    const cols = 5;
    const rows = 4;
    const padX = 8;
    const padTop = 34;
    const padBot = 8;
    const cellW = (L.w - padX * 2) / cols;
    const cellH = (L.h - padTop - padBot) / rows;
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    return {
      x: L.x + padX + cellW * (col + 0.5),
      y: L.y + padTop + cellH * (row + 0.66),
      cellW,
      cellH
    };
  }

  function resetSimOnly() {
    st.year = 0;
    st.running = false;
    st.trees = 20;
    st.saplings = 0;
    st.coal = 60;
    st.ranOutYear = null;
    st.slots = makeInitialSlots();
    st.yearAcc = 0;
    st.particles = [];
    st.popups = [];
    st.shipments = [];
    st.bannerText = '';
  }

  function configureStepDefaults(stepNum) {
    st.step = stepNum;
    st.phase = st.guesses[stepNum] ? 'play' : 'guess';
    if (stepNum === 1) {
      st.fuel = 'wood';
      st.rate = 2;
      st.replant = true;
    } else if (stepNum === 2) {
      st.fuel = 'wood';
      st.rate = 2;
      st.replant = true;
    } else if (stepNum === 3) {
      st.fuel = 'wood';
      st.rate = 4;
      st.replant = true;
    }
    resetSimOnly();
  }

  function stepOneYear() {
    if (st.year >= 30 || st.ranOutYear !== null) return;
    st.year += 1;
    const L = getLayout();
    const vilCenter = { x: L.village.x + L.village.w * 0.5, y: L.village.y + L.village.h * 0.55 };

    if (st.fuel === 'wood') {
      for (let i = 0; i < st.slots.length; i++) {
        const s = st.slots[i];
        if (s.type === 'sapling') {
          s.age += 1;
          if (s.age >= 3) {
            s.type = 'tree';
            s.scale = 1;
            const pt = getSlotCenter(i);
            addParticles(pt.x, pt.y - 8, '#7ad663', 4);
          }
        }
      }

      const treeIndices = [];
      for (let i = 0; i < st.slots.length; i++) {
        if (st.slots[i].type === 'tree') treeIndices.push(i);
      }
      const toCut = Math.min(st.rate, treeIndices.length);
      for (let c = 0; c < toCut; c++) {
        const pickPos = Math.floor((c * treeIndices.length) / toCut);
        const slotIdx = treeIndices.splice(pickPos, 1)[0];
        st.slots[slotIdx].type = 'stump';
        st.slots[slotIdx].age = 0;
        const pt = getSlotCenter(slotIdx);
        addParticles(pt.x, pt.y - 6, '#b87d4b', 4);
        if (c === 0) addPopup(pt.x, pt.y - 18, '喀嚓！', '#8a4b1f');
        st.shipments.push({
          sx: pt.x, sy: pt.y - 6,
          ex: vilCenter.x, ey: vilCenter.y,
          t: 0, kind: 'wood'
        });
      }
      if (toCut > 0) playTone('chop');

      if (st.replant) {
        let planted = 0;
        for (let i = 0; i < st.slots.length && planted < 2; i++) {
          if (st.slots[i].type === 'stump') {
            st.slots[i].type = 'sapling';
            st.slots[i].age = 0;
            planted++;
            const pt = getSlotCenter(i);
            addParticles(pt.x, pt.y - 4, '#9be870', 3);
          }
        }
        if (planted > 0 && st.year % 2 === 1) playTone('plant');
      }

      let tCount = 0;
      let sCount = 0;
      for (const s of st.slots) {
        if (s.type === 'tree') tCount++;
        else if (s.type === 'sapling') sCount++;
      }
      st.trees = tCount;
      st.saplings = sCount;

      if (st.trees === 0) {
        st.ranOutYear = st.year;
        finishSimulation();
        return;
      }
    } else {
      const used = Math.min(st.rate, st.coal);
      st.coal = Math.max(0, st.coal - used);
      const coalCenter = { x: L.coal.x + L.coal.w * 0.35, y: L.coal.y + L.coal.h * 0.65 };
      if (used > 0) {
        addParticles(coalCenter.x, coalCenter.y, '#333b42', 4);
        if (st.year % 2 === 1) addPopup(coalCenter.x, coalCenter.y - 16, '喀啦！', '#2b333a');
        st.shipments.push({
          sx: coalCenter.x, sy: coalCenter.y,
          ex: vilCenter.x, ey: vilCenter.y,
          t: 0, kind: 'coal'
        });
        playTone('coal');
      }
      if (st.coal === 0) {
        st.ranOutYear = st.year;
        finishSimulation();
        return;
      }
    }

    if (st.year >= 30) {
      finishSimulation();
    }
  }

  function finishSimulation() {
    st.running = false;
    st.phase = 'result';

    if (st.step === 1) {
      if (st.fuel === 'wood') st.step1Tried.wood = true;
      if (st.fuel === 'coal') st.step1Tried.coal = true;
    } else if (st.step === 2) {
      if (st.replant) st.step2Tried.on = true;
      else st.step2Tried.off = true;
    } else if (st.step === 3) {
      st.step3Tried = true;
    }

    if (st.fuel === 'wood') {
      if (st.ranOutYear !== null) {
        st.bannerText = `🪓 森林砍光了！（第 ${st.ranOutYear} 年）`;
        st.bannerGood = false;
        playTone('doneOut');
      } else {
        st.bannerText = `🌲 森林還在！（剩 ${st.trees} 棵大樹）`;
        st.bannerGood = true;
        playTone('doneGood');
      }
    } else {
      if (st.ranOutYear !== null) {
        st.bannerText = `💨 煤用完了！（第 ${st.ranOutYear} 年）`;
        st.bannerGood = false;
        playTone('doneOut');
      } else {
        st.bannerText = `🪨 煤還有剩！（剩 ${st.coal} 噸）`;
        st.bannerGood = true;
        playTone('doneGood');
      }
    }

    const fuelStr = st.fuel === 'wood'
      ? `🌲 木頭（種樹：${st.replant ? '是' : '否'}）`
      : '🪨 煤（種樹：—）';
    const rateLabel = st.rate === 1 ? '省著用 (1)' : st.rate === 2 ? '普通 (2)' : '用很多 (4)';
    const remainStr = st.fuel === 'wood'
      ? (st.ranOutYear ? `森林 0 棵（第 ${st.ranOutYear} 年砍光）` : `森林 ${st.trees} 棵`)
      : (st.ranOutYear ? `煤 0 噸（第 ${st.ranOutYear} 年用完）` : `煤 ${st.coal} 噸`);

    st.logs.unshift({ fuelStr, rateLabel, remainStr });
    if (st.logs.length > 6) st.logs.pop();

    syncUI();
  }

  function startSimulation() {
    if (st.running) return;
    if (st.year >= 30 || st.ranOutYear !== null) {
      resetSimOnly();
    }
    st.phase = 'play';
    st.running = true;
    st.bannerText = '';
    syncUI();
  }

  function isStepComplete(stepNum) {
    if (stepNum === 1) return st.step1Tried.wood && st.step1Tried.coal;
    if (stepNum === 2) return st.step2Tried.on && st.step2Tried.off;
    return st.step3Tried;
  }

  function syncUI() {
    tabs.forEach((btn) => {
      const s = Number(btn.dataset.step);
      const active = s === st.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    const audioOn = ctx && ctx.audio ? ctx.audio.enabled : true;
    muteBtn.textContent = audioOn ? '🔊' : '🔇';

    const def = STEPS[st.step];
    const userGuess = st.guesses[st.step];

    guessChoices.innerHTML = '';
    def.choices.forEach((ch) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ck-ui-choice' + (userGuess === ch.id ? ' is-selected' : '');
      b.textContent = ch.label;
      b.disabled = st.running;
      b.addEventListener('click', () => {
        st.guesses[st.step] = ch.id;
        if (st.phase === 'guess') st.phase = 'play';
        syncUI();
      }, { signal: ctx.signal });
      guessChoices.appendChild(b);
    });

    if (st.phase === 'guess') {
      phaseBadge.textContent = '① 先猜一猜';
      promptText.textContent = def.question;
      resultText.textContent = '點選上面的選項猜猜看，再開始模擬 30 年！';
      quoteText.style.display = 'none';
      ctrlPanel.classList.add('is-hidden');
    } else {
      ctrlPanel.classList.remove('is-hidden');
      promptText.textContent = def.question;

      if (st.phase === 'play') {
        phaseBadge.textContent = st.running ? '模擬進行中…' : '② 動手試試看';
        quoteText.style.display = 'none';
        if (st.step === 1) {
          if (!st.step1Tried.wood && !st.step1Tried.coal) {
            resultText.textContent = '選一種燃料，按「開始 30 年」看看變化。';
          } else if (!st.step1Tried.coal) {
            resultText.textContent = '木頭試過了！再切換「燒煤」試一次。';
          } else if (!st.step1Tried.wood) {
            resultText.textContent = '煤礦試過了！再切換「燒木頭」試一次。';
          } else {
            resultText.textContent = '兩種都試過了！你可以再試一次或按下一步。';
          }
        } else if (st.step === 2) {
          if (!st.step2Tried.on && !st.step2Tried.off) {
            resultText.textContent = '試試看「每年種樹」開和關，森林有什麼不同。';
          } else if (!st.step2Tried.off) {
            resultText.textContent = '有種樹試過了！現在把「每年種樹」關掉試一次。';
          } else if (!st.step2Tried.on) {
            resultText.textContent = '不種樹試過了！現在把「每年種樹」打開試一次。';
          } else {
            resultText.textContent = '開、關都試過了！你可以再試一次或按下一步。';
          }
        } else {
          resultText.textContent = '自由搭配燃料和每年用量，按「開始 30 年」觀察！';
        }
      } else {
        phaseBadge.textContent = '③ 看結果';
        const picked = def.choices.find((c) => c.id === userGuess);
        const guessPrefix = picked ? (picked.correct ? '你猜對了！' : '差一點！') : '';

        if (st.step === 1 && !isStepComplete(1)) {
          const nextFuel = st.step1Tried.wood ? '「燒煤」' : '「燒木頭」';
          resultText.textContent = `${st.bannerText} 接著切換${nextFuel}，按「再試一次」並開始比較看看！`;
          quoteText.style.display = 'none';
        } else if (st.step === 2 && !isStepComplete(2)) {
          const nextToggle = st.step2Tried.on ? '關掉「每年種樹」' : '打開「每年種樹」';
          resultText.textContent = `${st.bannerText} 接著${nextToggle}，再試一次比較看看！`;
          quoteText.style.display = 'none';
        } else {
          resultText.textContent = `${guessPrefix}${def.result}`;
          quoteText.style.display = 'block';
          quoteText.textContent = def.quote;
        }
      }
    }

    fuelGroup.classList.toggle('is-hidden', st.step === 2);
    replantGroup.classList.toggle('is-hidden', st.step === 1 || st.fuel === 'coal');
    rateGroup.classList.toggle('is-hidden', st.step !== 3);

    fuelBtns.forEach((b) => {
      const f = b.dataset.fuel;
      b.classList.toggle('is-selected', st.fuel === f);
      b.disabled = st.running || st.step === 2;
    });

    replantBtn.classList.toggle('is-on', st.replant);
    replantBtn.textContent = st.replant ? '🌱 每年種樹：開' : '🚫 每年種樹：關';
    replantBtn.disabled = st.running || st.step === 1 || st.fuel === 'coal';

    rateBtns.forEach((b) => {
      const r = Number(b.dataset.rate);
      b.classList.toggle('is-on', st.rate === r);
      b.disabled = st.running || st.step !== 3;
    });

    startBtn.disabled = st.running || st.year >= 30 || st.ranOutYear !== null;
    startBtn.textContent = st.running ? '⏳ 模擬中…' : '▶ 開始 30 年';
    retryBtn.disabled = st.running || (st.year === 0 && st.ranOutYear === null);

    if (st.logs.length > 0) {
      logCard.classList.remove('is-hidden');
      logBody.innerHTML = st.logs.map((r) =>
        `<tr><td>${r.fuelStr}</td><td>${r.rateLabel}</td><td>${r.remainStr}</td></tr>`
      ).join('');
    } else {
      logCard.classList.add('is-hidden');
    }

    prevBtn.disabled = st.step <= 1 || st.running;
    nextBtn.disabled = st.step >= 3 || st.running || !isStepComplete(st.step);
  }

  function roundRect(x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    c2d.beginPath();
    c2d.moveTo(x + r, y);
    c2d.arcTo(x + w, y, x + w, y + h, r);
    c2d.arcTo(x + w, y + h, x, y + h, r);
    c2d.arcTo(x, y + h, x, y, r);
    c2d.arcTo(x, y, x + w, y, r);
    c2d.closePath();
  }

  function wrapLines(text, maxWidth) {
    const lines = [];
    let current = '';
    for (const ch of text) {
      const test = current + ch;
      if (c2d.measureText(test).width > maxWidth && current.length > 0) {
        lines.push(current);
        current = ch;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function drawCloud(x, y, s) {
    c2d.save();
    c2d.fillStyle = 'rgba(255,255,255,0.88)';
    c2d.beginPath();
    c2d.arc(x, y, 14 * s, 0, Math.PI * 2);
    c2d.arc(x + 14 * s, y - 4 * s, 17 * s, 0, Math.PI * 2);
    c2d.arc(x + 30 * s, y, 13 * s, 0, Math.PI * 2);
    c2d.fill();
    c2d.restore();
  }

  function drawTree(x, y, scale, sway, variant) {
    c2d.save();
    c2d.translate(x, y);
    c2d.scale(scale, scale);

    c2d.fillStyle = 'rgba(31,52,54,0.16)';
    c2d.beginPath();
    c2d.ellipse(0, 2, 12, 4, 0, 0, Math.PI * 2);
    c2d.fill();

    c2d.fillStyle = '#7a4b2a';
    roundRect(-3.5, -14, 7, 15, 2);
    c2d.fill();

    c2d.rotate(sway);
    const palettes = [
      ['#2d7a47', '#3ea35d', '#62c478'],
      ['#266b43', '#369156', '#56b86e'],
      ['#368246', '#48ad5b', '#74cf7c']
    ];
    const pal = palettes[variant % 3];

    c2d.fillStyle = pal[0];
    c2d.beginPath();
    c2d.arc(0, -19, 13, 0, Math.PI * 2);
    c2d.fill();

    c2d.fillStyle = pal[1];
    c2d.beginPath();
    c2d.arc(-4, -22, 10, 0, Math.PI * 2);
    c2d.arc(5, -21, 9.5, 0, Math.PI * 2);
    c2d.fill();

    c2d.fillStyle = pal[2];
    c2d.beginPath();
    c2d.arc(-3, -26, 6.5, 0, Math.PI * 2);
    c2d.fill();

    c2d.restore();
  }

  function drawSapling(x, y, age, sway) {
    const grow = 0.55 + age * 0.2;
    c2d.save();
    c2d.translate(x, y);
    c2d.scale(grow, grow);

    c2d.fillStyle = '#7d5a3c';
    c2d.beginPath();
    c2d.ellipse(0, 1, 7, 2.8, 0, 0, Math.PI * 2);
    c2d.fill();

    c2d.rotate(sway * 1.4);
    c2d.strokeStyle = '#4e9c42';
    c2d.lineWidth = 2.6;
    c2d.beginPath();
    c2d.moveTo(0, 0);
    c2d.lineTo(0, -13);
    c2d.stroke();

    c2d.fillStyle = '#78d957';
    c2d.beginPath();
    c2d.ellipse(-5, -10, 5.5, 3, -0.45, 0, Math.PI * 2);
    c2d.ellipse(5, -12, 5.5, 3, 0.45, 0, Math.PI * 2);
    c2d.fill();

    if (age >= 1) {
      c2d.fillStyle = '#52b846';
      c2d.beginPath();
      c2d.arc(0, -15, 5, 0, Math.PI * 2);
      c2d.fill();
    }
    c2d.restore();
  }

  function drawStump(x, y) {
    c2d.save();
    c2d.translate(x, y);
    c2d.fillStyle = '#8f5a34';
    roundRect(-5, -5, 10, 6, 1.5);
    c2d.fill();
    c2d.fillStyle = '#e5be8a';
    c2d.beginPath();
    c2d.ellipse(0, -5, 5, 2.2, 0, 0, Math.PI * 2);
    c2d.fill();
    c2d.restore();
  }

  function drawHouse(x, y, w, h, roofColor, wallColor, activeSmoke, phase) {
    c2d.save();
    c2d.translate(x, y);

    const chimW = Math.max(5, Math.round(w * 0.24));
    const chimH = Math.max(9, Math.round(h * 0.48));
    c2d.fillStyle = '#7a493e';
    roundRect(w * 0.18, -h - chimH * 0.65, chimW, chimH, 2);
    c2d.fill();

    if (activeSmoke && !reducedMotion) {
      for (let i = 0; i < 3; i++) {
        const t = (phase + i * 0.33) % 1;
        const sy = -h - chimH * 0.85 - t * 20;
        const sx = w * 0.22 + Math.sin(t * 6 + i) * 3.5;
        c2d.fillStyle = `rgba(255,255,255,${(1 - t) * 0.78})`;
        c2d.beginPath();
        c2d.arc(sx, sy, 3 + t * 4, 0, Math.PI * 2);
        c2d.fill();
      }
    }

    c2d.fillStyle = wallColor;
    roundRect(-w / 2, -h, w, h, 3);
    c2d.fill();

    const roofPeak = Math.max(10, Math.round(h * 0.52));
    c2d.fillStyle = roofColor;
    c2d.beginPath();
    c2d.moveTo(-w / 2 - 3, -h + 2);
    c2d.lineTo(0, -h - roofPeak);
    c2d.lineTo(w / 2 + 3, -h + 2);
    c2d.closePath();
    c2d.fill();

    const winW = Math.max(7, Math.round(w * 0.3));
    const winH = Math.max(6, Math.round(h * 0.32));
    c2d.fillStyle = activeSmoke ? '#ffd966' : '#89a7ad';
    roundRect(-winW / 2, -h + Math.round(h * 0.24), winW, winH, 2);
    c2d.fill();

    c2d.restore();
  }

  function drawHourglass(x, y, scale, t) {
    c2d.save();
    c2d.translate(x, y);
    c2d.scale(scale, scale);

    c2d.fillStyle = '#7a4b2a';
    roundRect(-14, -20, 28, 4, 2);
    c2d.fill();
    roundRect(-14, 16, 28, 4, 2);
    c2d.fill();

    c2d.fillStyle = 'rgba(255,255,255,0.65)';
    c2d.strokeStyle = '#5e7376';
    c2d.lineWidth = 1.5;
    c2d.beginPath();
    c2d.moveTo(-11, -16);
    c2d.lineTo(11, -16);
    c2d.lineTo(2, 0);
    c2d.lineTo(11, 16);
    c2d.lineTo(-11, 16);
    c2d.lineTo(-2, 0);
    c2d.closePath();
    c2d.fill();
    c2d.stroke();

    const trickle = reducedMotion ? 0 : Math.sin(t * 2) * 0.5;
    c2d.fillStyle = '#e09f3e';
    c2d.beginPath();
    c2d.moveTo(-9, -13 + trickle * 0.2);
    c2d.lineTo(9, -13 + trickle * 0.2);
    c2d.lineTo(1.5, -1);
    c2d.lineTo(-1.5, -1);
    c2d.closePath();
    c2d.fill();

    c2d.beginPath();
    c2d.arc(0, 14, 2.5, Math.PI, 0);
    c2d.fill();

    c2d.restore();
  }

  function render() {
    const L = getLayout();
    c2d.clearRect(0, 0, cssW, cssH);

    // Sky gradient
    const sky = c2d.createLinearGradient(0, 0, 0, cssH);
    sky.addColorStop(0, '#bfe8f5');
    sky.addColorStop(0.55, '#e8f7fa');
    sky.addColorStop(1, '#d8efe2');
    c2d.fillStyle = sky;
    c2d.fillRect(0, 0, cssW, cssH);

    // Sun & drifting clouds
    c2d.fillStyle = '#ffe58f';
    c2d.beginPath();
    c2d.arc(cssW * 0.48, 66, 20, 0, Math.PI * 2);
    c2d.fill();

    const cloudShift = reducedMotion ? 0 : (st.idleTime * 8) % (cssW + 100);
    drawCloud((cloudShift - 40) % (cssW + 60), 64, 0.8);
    drawCloud((cloudShift + cssW * 0.52) % (cssW + 60), 76, 0.68);

    // Distant hills
    c2d.fillStyle = '#b9e0c6';
    c2d.beginPath();
    c2d.moveTo(0, cssH * 0.42);
    c2d.quadraticCurveTo(cssW * 0.28, cssH * 0.26, cssW * 0.56, cssH * 0.4);
    c2d.quadraticCurveTo(cssW * 0.82, cssH * 0.28, cssW, cssH * 0.38);
    c2d.lineTo(cssW, cssH);
    c2d.lineTo(0, cssH);
    c2d.closePath();
    c2d.fill();

    // --- 1. FOREST ZONE ---
    const F = L.forest;
    c2d.save();
    roundRect(F.x, F.y, F.w, F.h, 12);
    const meadow = c2d.createLinearGradient(0, F.y, 0, F.y + F.h);
    meadow.addColorStop(0, '#9bd48e');
    meadow.addColorStop(1, '#76ba6c');
    c2d.fillStyle = meadow;
    c2d.fill();
    c2d.strokeStyle = st.fuel === 'wood' ? '#1f555c' : 'rgba(31,52,54,0.2)';
    c2d.lineWidth = st.fuel === 'wood' ? 2.5 : 1.2;
    c2d.stroke();

    c2d.fillStyle = 'rgba(255,255,255,0.94)';
    roundRect(F.x + 6, F.y + 6, F.w - 12, 24, 8);
    c2d.fill();
    c2d.fillStyle = '#1f3436';
    c2d.font = '700 13.5px system-ui, "Noto Sans TC", sans-serif';
    c2d.textAlign = 'center';
    c2d.textBaseline = 'middle';
    const saplingNote = st.saplings > 0 ? `（苗 ${st.saplings}）` : '';
    c2d.fillText(`🌲 樹木：${st.trees} 棵${saplingNote}`, F.x + F.w / 2, F.y + 18);

    for (let i = 0; i < st.slots.length; i++) {
      const s = st.slots[i];
      const pt = getSlotCenter(i);
      const sway = reducedMotion ? 0 : Math.sin(st.idleTime * 2.2 + s.swayOffset) * 0.06;
      const fitScale = Math.min(1, pt.cellW / 32, pt.cellH / 32);
      if (s.type === 'tree') {
        drawTree(pt.x, pt.y, fitScale, sway, s.variant);
      } else if (s.type === 'sapling') {
        drawSapling(pt.x, pt.y, s.age, sway);
      } else {
        drawStump(pt.x, pt.y);
      }
    }
    c2d.restore();

    // --- 2. VILLAGE ZONE ---
    const V = L.village;
    c2d.save();
    roundRect(V.x, V.y, V.w, V.h, 12);
    c2d.fillStyle = '#eef5e4';
    c2d.fill();
    c2d.strokeStyle = 'rgba(31,52,54,0.18)';
    c2d.lineWidth = 1.2;
    c2d.stroke();

    // Clip inside village card so houses never overflow
    roundRect(V.x, V.y, V.w, V.h, 12);
    c2d.clip();

    c2d.fillStyle = '#d8c7a3';
    roundRect(V.x + 6, V.y + V.h * 0.60, V.w - 12, V.h * 0.25, 8);
    c2d.fill();

    const activeSmoke = st.running || ctx.shot === 'poster';
    const smokePhase = st.idleTime * 0.9;
    const baseY = V.y + V.h * 0.65;
    const hw = Math.min(32, Math.max(22, V.w * 0.22));
    const hh = Math.min(26, Math.max(18, V.h * 0.14));
    drawHouse(V.x + V.w * 0.28, baseY - 4, hw, hh, '#e07a5f', '#fff8eb', activeSmoke, smokePhase);
    drawHouse(V.x + V.w * 0.72, baseY - 2, hw, hh, '#d96b43', '#fff3db', activeSmoke, smokePhase + 0.4);
    drawHouse(V.x + V.w * 0.50, baseY + Math.min(18, V.h * 0.09), hw * 1.05, hh * 1.02, '#c85a32', '#ffffff', activeSmoke, smokePhase + 0.7);

    c2d.fillStyle = '#1f3436';
    c2d.font = '700 13.5px system-ui, "Noto Sans TC", sans-serif';
    c2d.textAlign = 'center';
    c2d.textBaseline = 'middle';
    c2d.fillText('🏘️ 小村莊', V.x + V.w / 2, V.y + 18);

    c2d.fillStyle = '#475c5f';
    c2d.font = '600 13px system-ui, "Noto Sans TC", sans-serif';
    c2d.fillText(`每年需 ${st.rate} 份燃料`, V.x + V.w / 2, V.y + V.h - 14);
    c2d.restore();

    // --- 3. COAL MINE ZONE ---
    const C = L.coal;
    c2d.save();
    roundRect(C.x, C.y, C.w, C.h, 12);
    const earth = c2d.createLinearGradient(0, C.y, 0, C.y + C.h);
    earth.addColorStop(0, '#c99e67');
    earth.addColorStop(0.32, '#9e6d43');
    earth.addColorStop(0.33, '#6e4d34');
    earth.addColorStop(1, '#4a3525');
    c2d.fillStyle = earth;
    c2d.fill();
    c2d.strokeStyle = st.fuel === 'coal' ? '#1f555c' : 'rgba(31,52,54,0.2)';
    c2d.lineWidth = st.fuel === 'coal' ? 2.5 : 1.2;
    c2d.stroke();

    c2d.fillStyle = 'rgba(255,255,255,0.94)';
    roundRect(C.x + 8, C.y + 6, C.w - 16, 24, 8);
    c2d.fill();
    c2d.fillStyle = '#1f3436';
    c2d.font = '700 13.5px system-ui, "Noto Sans TC", sans-serif';
    c2d.textAlign = 'center';
    c2d.textBaseline = 'middle';
    c2d.fillText(`🪨 煤：${st.coal} 噸`, C.x + C.w / 2, C.y + 18);

    const seamBoxX = C.x + 10;
    const seamBoxY = C.y + 36;
    const innerW = C.w - 20;
    const seamBoxW = Math.round(innerW * 0.48);
    const seamBoxH = C.h - 44;

    c2d.fillStyle = '#332419';
    roundRect(seamBoxX, seamBoxY, seamBoxW, seamBoxH, 8);
    c2d.fill();

    const ratio = Math.max(0, Math.min(1, st.coal / 60));
    if (ratio > 0) {
      const coalH = seamBoxH * ratio;
      const coalY = seamBoxY + (seamBoxH - coalH);
      const coalGrad = c2d.createLinearGradient(seamBoxX, coalY, seamBoxX + seamBoxW, coalY + coalH);
      coalGrad.addColorStop(0, '#2c333a');
      coalGrad.addColorStop(0.5, '#171c21');
      coalGrad.addColorStop(1, '#0d1013');
      c2d.fillStyle = coalGrad;
      roundRect(seamBoxX + 2, coalY + 2, seamBoxW - 4, Math.max(4, coalH - 4), 6);
      c2d.fill();

      c2d.fillStyle = 'rgba(255,255,255,0.14)';
      c2d.beginPath();
      c2d.moveTo(seamBoxX + 10, coalY + 6);
      c2d.lineTo(seamBoxX + seamBoxW * 0.45, coalY + 6);
      c2d.lineTo(seamBoxX + seamBoxW * 0.35, coalY + 12);
      c2d.closePath();
      c2d.fill();
    }

    c2d.fillStyle = '#f4f8f8';
    c2d.font = '700 13.5px system-ui, "Noto Sans TC", sans-serif';
    c2d.textAlign = 'center';
    c2d.textBaseline = 'middle';
    c2d.fillText(st.coal > 0 ? '黑色煤層' : '煤層已挖空', seamBoxX + seamBoxW / 2, seamBoxY + seamBoxH / 2);

    // Hourglass card on right side of Coal Mine (auto-wrapped text strictly inside card)
    const hgAreaX = seamBoxX + seamBoxW + 8;
    const hgAreaW = C.x + C.w - hgAreaX - 10;
    c2d.save();
    roundRect(hgAreaX, seamBoxY, hgAreaW, seamBoxH, 8);
    c2d.fillStyle = 'rgba(255,255,255,0.94)';
    c2d.fill();
    c2d.clip();

    const hgScale = seamBoxH < 130 ? 0.75 : 0.9;
    const hgHalfH = 20 * hgScale;
    const hgCenterX = hgAreaX + hgAreaW / 2;
    const hgCenterY = seamBoxY + 10 + hgHalfH;
    drawHourglass(hgCenterX, hgCenterY, hgScale, st.idleTime);

    const textMaxW = Math.max(40, hgAreaW - 12);
    c2d.font = '700 13px system-ui, "Noto Sans TC", sans-serif';
    const mainLines = wrapLines('新煤形成：要幾百萬年', textMaxW);
    c2d.font = '600 13px system-ui, "Noto Sans TC", sans-serif';
    const subLines = wrapLines('每年：幾乎是 0', textMaxW);

    const lineH = 16;
    const totalTextH = (mainLines.length + subLines.length) * lineH;
    const availTop = hgCenterY + hgHalfH + 6;
    const availBottom = seamBoxY + seamBoxH - 4;
    let curY = availTop + Math.max(0, (availBottom - availTop - totalTextH) / 2) + lineH * 0.5;

    c2d.textAlign = 'center';
    c2d.textBaseline = 'middle';
    c2d.fillStyle = '#1f3436';
    c2d.font = '700 13px system-ui, "Noto Sans TC", sans-serif';
    for (const line of mainLines) {
      c2d.fillText(line, hgCenterX, curY);
      curY += lineH;
    }

    c2d.fillStyle = '#5e7376';
    c2d.font = '600 13px system-ui, "Noto Sans TC", sans-serif';
    for (const line of subLines) {
      if (curY <= availBottom) {
        c2d.fillText(line, hgCenterX, curY);
      }
      curY += lineH;
    }
    c2d.restore();
    c2d.restore();

    // --- TOP YEAR BADGE ---
    const yearW = 156;
    const yearX = (cssW - yearW) / 2;
    c2d.fillStyle = '#1f555c';
    roundRect(yearX, 9, yearW, 30, 999);
    c2d.fill();
    c2d.fillStyle = '#ffffff';
    c2d.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
    c2d.textAlign = 'center';
    c2d.textBaseline = 'middle';
    c2d.fillText(`📅 第 ${st.year} / 30 年`, cssW / 2, 24);

    // --- ANIMATED RESOURCE SHIPMENTS ---
    for (const sh of st.shipments) {
      const px = sh.sx + (sh.ex - sh.sx) * sh.t;
      const py = sh.sy + (sh.ey - sh.sy) * sh.t - Math.sin(sh.t * Math.PI) * 26;
      c2d.save();
      c2d.translate(px, py);
      if (sh.kind === 'wood') {
        c2d.fillStyle = '#9c5a2b';
        roundRect(-8, -4, 16, 8, 2);
        c2d.fill();
      } else {
        c2d.fillStyle = '#1f2429';
        c2d.beginPath();
        c2d.arc(0, 0, 6, 0, Math.PI * 2);
        c2d.fill();
      }
      c2d.restore();
    }

    // --- PARTICLES & POPUPS ---
    for (const p of st.particles) {
      c2d.fillStyle = p.color;
      c2d.globalAlpha = Math.max(0, p.life / 0.55);
      c2d.beginPath();
      c2d.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      c2d.fill();
    }
    c2d.globalAlpha = 1;

    for (const pop of st.popups) {
      c2d.fillStyle = pop.color;
      c2d.globalAlpha = Math.max(0, pop.life / 0.75);
      c2d.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
      c2d.textAlign = 'center';
      c2d.fillText(pop.text, pop.x, pop.y);
    }
    c2d.globalAlpha = 1;

    // --- END RESULT OVERLAY BANNER (positioned near bottom so top counters stay clear) ---
    if (st.bannerText) {
      const bw = Math.min(cssW - 24, 340);
      const bh = 44;
      const bx = (cssW - bw) / 2;
      const by = cssH - bh - 12;
      c2d.save();
      c2d.fillStyle = st.bannerGood ? 'rgba(31, 85, 92, 0.95)' : 'rgba(168, 52, 42, 0.95)';
      roundRect(bx, by, bw, bh, 14);
      c2d.fill();
      c2d.strokeStyle = '#ffffff';
      c2d.lineWidth = 2;
      c2d.stroke();
      c2d.fillStyle = '#ffffff';
      c2d.font = '700 16.5px system-ui, "Noto Sans TC", sans-serif';
      c2d.textAlign = 'center';
      c2d.textBaseline = 'middle';
      c2d.fillText(st.bannerText, cssW / 2, by + bh / 2);
      c2d.restore();
    }
  }

  function resizeCanvas() {
    const rect = stageWrap.getBoundingClientRect();
    cssW = Math.max(300, Math.round(rect.width || 760));
    if (cssW < 560) {
      cssH = Math.max(440, Math.min(520, Math.round(cssW * 1.25)));
    } else {
      cssH = Math.max(260, Math.min(460, Math.round(cssW * (9 / 16))));
    }
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.height = cssH + 'px';
    c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    render();
  }

  const ro = new ResizeObserver(resizeCanvas);
  ro.observe(stageWrap);

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (st.running) return;
      configureStepDefaults(Number(btn.dataset.step));
      syncUI();
      render();
    }, { signal: ctx.signal });
  });

  muteBtn.addEventListener('click', () => {
    if (ctx && ctx.audio) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      syncUI();
    }
  }, { signal: ctx.signal });

  fuelBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (st.running || st.step === 2) return;
      st.fuel = btn.dataset.fuel;
      if (st.phase === 'result') st.phase = 'play';
      resetSimOnly();
      syncUI();
      render();
    }, { signal: ctx.signal });
  });

  replantBtn.addEventListener('click', () => {
    if (st.running || st.step === 1 || st.fuel === 'coal') return;
    st.replant = !st.replant;
    if (st.phase === 'result') st.phase = 'play';
    resetSimOnly();
    syncUI();
    render();
  }, { signal: ctx.signal });

  rateBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (st.running || st.step !== 3) return;
      st.rate = Number(btn.dataset.rate);
      if (st.phase === 'result') st.phase = 'play';
      resetSimOnly();
      syncUI();
      render();
    }, { signal: ctx.signal });
  });

  startBtn.addEventListener('click', () => {
    startSimulation();
  }, { signal: ctx.signal });

  retryBtn.addEventListener('click', () => {
    if (st.running) return;
    if (st.phase === 'result') st.phase = 'play';
    resetSimOnly();
    syncUI();
    render();
  }, { signal: ctx.signal });

  prevBtn.addEventListener('click', () => {
    if (st.running || st.step <= 1) return;
    configureStepDefaults(st.step - 1);
    syncUI();
    render();
  }, { signal: ctx.signal });

  nextBtn.addEventListener('click', () => {
    if (st.running || st.step >= 3 || !isStepComplete(st.step)) return;
    configureStepDefaults(st.step + 1);
    syncUI();
    render();
  }, { signal: ctx.signal });

  root.addEventListener('keydown', (e) => {
    if (st.phase === 'guess') return;
    if (e.key === '1' || e.key === '2' || e.key === '3') {
      if (st.step === 3 && !st.running) {
        st.rate = e.key === '1' ? 1 : e.key === '2' ? 2 : 4;
        if (st.phase === 'result') st.phase = 'play';
        resetSimOnly();
        syncUI();
        render();
      }
    } else if (e.key === ' ') {
      e.preventDefault();
      if (!st.running && st.year < 30 && st.ranOutYear === null) {
        startSimulation();
      }
    } else if (e.key === 'r' || e.key === 'R') {
      if (!st.running) {
        if (st.phase === 'result') st.phase = 'play';
        resetSimOnly();
        syncUI();
        render();
      }
    }
  }, { signal: ctx.signal });

  ctx.onTick((dtMs) => {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    st.idleTime += dt;

    if (st.running) {
      st.yearAcc += dt;
      while (st.yearAcc >= YEAR_DURATION && st.running) {
        st.yearAcc -= YEAR_DURATION;
        stepOneYear();
      }
    }

    for (let i = st.shipments.length - 1; i >= 0; i--) {
      st.shipments[i].t += dt * 3.2;
      if (st.shipments[i].t >= 1) st.shipments.splice(i, 1);
    }

    for (let i = st.particles.length - 1; i >= 0; i--) {
      const p = st.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 80 * dt;
      p.life -= dt;
      if (p.life <= 0) st.particles.splice(i, 1);
    }

    for (let i = st.popups.length - 1; i >= 0; i--) {
      const pop = st.popups[i];
      pop.y -= 18 * dt;
      pop.life -= dt;
      if (pop.life <= 0) st.popups.splice(i, 1);
    }

    render();
  });

  if (ctx.shot === 'poster') {
    st.step = 1;
    st.guesses[1] = 'forest';
    st.phase = 'play';
    st.fuel = 'wood';
    st.rate = 2;
    st.replant = true;
    for (let y = 0; y < 12; y++) stepOneYear();
    st.running = false;
  } else {
    configureStepDefaults(1);
  }

  syncUI();
  resizeCanvas();

  function reset() {
    st.guesses = { 1: null, 2: null, 3: null };
    st.step1Tried = { wood: false, coal: false };
    st.step2Tried = { on: false, off: false };
    st.step3Tried = false;
    st.logs = [];
    configureStepDefaults(1);
    syncUI();
    render();
  }

  function destroy() {
    st.running = false;
    ro.disconnect();
  }

  (window.__labs ||= {})['L1_resourcerace'] = {
    setStep(n) {
      const s = Math.max(1, Math.min(3, Number(n) || 1));
      configureStepDefaults(s);
      syncUI();
      render();
    },
    setParam(key, value) {
      if (key === 'fuel' && (value === 'wood' || value === 'coal')) {
        st.fuel = value;
      } else if (key === 'rate' && (value === 1 || value === 2 || value === 4)) {
        st.rate = value;
      } else if (key === 'replant') {
        st.replant = Boolean(value);
      } else if (key === 'phase' && (value === 'guess' || value === 'play' || value === 'result')) {
        st.phase = value;
      } else if (key === 'guess') {
        st.guesses[st.step] = value;
        if (st.phase === 'guess') st.phase = 'play';
      }
      resetSimOnly();
      syncUI();
      render();
    },
    run() {
      if (st.phase === 'guess') {
        st.guesses[st.step] = STEPS[st.step].choices[0].id;
        st.phase = 'play';
      }
      resetSimOnly();
      startSimulation();
    },
    state() {
      return {
        step: st.step,
        phase: st.phase,
        fuel: st.fuel,
        rate: st.rate,
        replant: st.replant,
        year: st.year,
        running: st.running,
        trees: st.trees,
        saplings: st.saplings,
        coal: st.coal,
        ranOutYear: st.ranOutYear
      };
    }
  };

  return { reset, destroy };
}
