export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--pink:#e65c9c;--green:#6aa84f;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab-top .ck-ui-tabs{display:flex;flex:1;min-width:0;gap:6px}.lab-top .ck-ui-tab{flex:1;min-width:0;min-height:44px;padding:6px 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lab-top .ck-ui-icon{flex:0 0 44px;width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;padding:0}.lab-stage{background:var(--card);border:1px solid var(--border);border-radius:14px;overflow:hidden;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-bottom{display:flex;gap:10px;align-items:stretch}.lab-msg-card{flex:1.35;background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;justify-content:space-between;gap:10px}.lab-ctrl-card{flex:1;background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;justify-content:space-between;gap:10px}.lab-prompt{font-size:16px;font-weight:700;line-height:1.45;margin:0;color:var(--text)}.lab-sub{font-size:15px;line-height:1.5;margin:0;color:var(--text)}.lab-quote{font-size:14px;line-height:1.5;margin:0;padding:8px 10px;background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:8px;color:var(--primary)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab-choices .ck-ui-choice{flex:1 1 130px;min-height:44px;padding:8px 12px;white-space:nowrap}.lab-ops,.lab-secs{display:flex;flex-wrap:wrap;gap:8px}.lab-ops .ck-ui-op,.lab-secs .ck-ui-sec{flex:1 1 auto;min-height:44px;padding:8px 12px;white-space:nowrap}.lab-ctrl-card .ck-ui-nav{display:flex;gap:8px;margin-top:auto;justify-content:flex-end}.lab-ctrl-card .ck-ui-prev,.lab-ctrl-card .ck-ui-next{flex:1;min-height:44px;padding:8px 10px;white-space:nowrap}@media (max-width:559px){.lab-bottom{flex-direction:column}}@media (max-width:520px){.lab{padding:8px}.lab-top .ck-ui-tabs{gap:4px}.lab-top .ck-ui-tab{font-size:12px;padding:4px}.lab-ops,.lab-secs{flex-wrap:nowrap}.lab-ops .ck-ui-op,.lab-secs .ck-ui-sec{padding:8px 8px;font-size:14px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 抽 10 隻</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 抽 100 隻</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 揭曉</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"草地紡織娘採集與點點圖實驗畫面\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-msg-card\" data-msg></div><div class=\"lab-ctrl-card\"><div class=\"lab-ops\" data-ops></div><div class=\"lab-secs\" data-secs></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const stage = root.querySelector('.lab-stage');
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const msgEl = root.querySelector('[data-msg]');
  const opsEl = root.querySelector('[data-ops]');
  const secsEl = root.querySelector('[data-secs]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  const muteBtn = root.querySelector('[data-mute]');
  const tabBtns = [...root.querySelectorAll('.ck-ui-tab')];

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PINK = '#e65c9c';
  const GREEN = '#6aa84f';
  const COLS = 20;
  const ROWS = 10;
  const TOTAL_BUGS = COLS * ROWS; // 200 bugs, 4 pink = 2%

  const STEPS = {
    1: {
      guessQ: '你覺得每次只抓 10 隻紡織娘，粉紅色的百分比會一樣嗎？',
      choices: [
        { id: 'same', label: '🎯 每次都一樣' },
        { id: 'jump', label: '🎲 每次跳來跳去' }
      ],
      correctChoice: 'jump',
      actPrompt: '按「採集 10 隻」多試幾次（至少 5 次），看看結果怎麼跳！',
      quote: '課本說：「你在這一平方公尺內採集了十隻紡織娘……田野中 10% 的紡織娘是粉紅色的。」'
    },
    2: {
      guessQ: '請 9 位朋友一起抓 100 隻，粉紅色百分比還會跳來跳去嗎？',
      choices: [
        { id: 'jump', label: '🎲 還是跳很大' },
        { id: 'close', label: '📍 每次都差不多' }
      ],
      correctChoice: 'close',
      actPrompt: '按「採集 100 隻」多試幾次（至少 5 次），觀察實心點點落在哪裡！',
      quote: '課本說：「你請九位朋友一起幫忙……組成一個包含 100 隻的更大資料集……只有 2% 的紡織娘是粉紅色的。因為資料集更大了，這個答案也更加可靠。」'
    },
    3: {
      guessQ: '猜猜看，整片田野裡真正的粉紅色紡織娘大約佔多少？',
      choices: [
        { id: '2', label: '🌸 大約 2%' },
        { id: '10', label: '🌺 大約 10%' },
        { id: '20', label: '🌷 大約 20%' }
      ],
      correctChoice: '2',
      actPrompt: '按「看看整片田野」，揭曉整片草地真正的粉紅比例！',
      quote: '結論：我們不可能數完每一隻紡織娘，但大一點的樣本能讓我們更接近真正的答案。'
    }
  };

  let state = {
    step: 1,
    phase: 'guess', // 'guess' | 'act' | 'result'
    guesses: { 1: null, 2: null, 3: null },
    samples: [], // { n, pink, pct, bugs: boolean[] }
    revealed: false
  };

  let bugs = [];
  let activeFrames = []; // { bx, by, bw, bh, alpha, scale }
  let flyingBugs = []; // { sx, sy, ex, ey, pink, t, dur }
  let particles = []; // { x, y, vx, vy, color, life }
  let popups = []; // { x, y, text, life }
  let clock = 0;
  let cssW = 600;
  let cssH = 400;

  function buildField() {
    const pinkSet = new Set();
    while (pinkSet.size < 4) {
      pinkSet.add(Math.floor(Math.random() * TOTAL_BUGS));
    }
    bugs = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const idx = r * COLS + c;
        bugs.push({
          idx,
          c,
          r,
          jx: (Math.random() - 0.5) * 0.48,
          jy: (Math.random() - 0.5) * 0.48,
          pink: pinkSet.has(idx),
          phase: Math.random() * Math.PI * 2,
          dir: Math.random() < 0.5 ? 1 : -1
        });
      }
    }
  }

  function playTone(freq, type, dur, vol = 0.08, delay = 0) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    const now = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function sfxSample(n, pink) {
    if (n === 10) {
      playTone(440 + pink * 65, 'triangle', 0.14, 0.08, 0);
      playTone(620 + pink * 65, 'sine', 0.18, 0.06, 0.06);
    } else {
      for (let i = 0; i < 4; i++) {
        playTone(360 + i * 70, 'triangle', 0.12, 0.05, i * 0.035);
      }
    }
  }

  function sfxReveal() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      playTone(f, 'sine', 0.28, 0.07, i * 0.07);
    });
  }

  function getLayout() {
    const narrow = cssW < 560;
    const pad = 10;
    if (narrow) {
      const fieldBox = { x: pad, y: pad, w: cssW - pad * 2, h: 186 };
      const listBox = { x: pad, y: fieldBox.y + fieldBox.h + 8, w: cssW - pad * 2, h: 152 };
      const dotBox = { x: pad, y: listBox.y + listBox.h + 8, w: cssW - pad * 2, h: 132 };
      return { narrow, fieldBox, listBox, dotBox };
    } else {
      const leftW = Math.floor((cssW - pad * 3) * 0.61);
      const rightW = cssW - pad * 3 - leftW;
      const fieldBox = { x: pad, y: pad, w: leftW, h: 214 };
      const listBox = { x: pad, y: fieldBox.y + fieldBox.h + 10, w: leftW, h: cssH - fieldBox.h - pad * 2 - 10 };
      const dotBox = { x: fieldBox.x + leftW + pad, y: pad, w: rightW, h: cssH - pad * 2 };
      return { narrow, fieldBox, listBox, dotBox };
    }
  }

  function getBugPos(b, fb) {
    const grassTop = fb.y + 34;
    const grassH = fb.h - 42;
    const cellW = (fb.w - 20) / COLS;
    const cellH = grassH / ROWS;
    const wobble = reducedMotion ? 0 : Math.sin(clock * 2.2 + b.phase) * 1.4;
    return {
      x: fb.x + 10 + (b.c + 0.5 + b.jx) * cellW + wobble,
      y: grassTop + (b.r + 0.5 + b.jy) * cellH
    };
  }

  function takeSample(n) {
    if (state.phase === 'guess') return;
    // Shuffle pink assignments slightly per field or sample blocks of 10 (each block = 2 cols x 5 rows = 10 bugs)
    // Total 20 blocks (10 col-pairs x 2 row-halves). Pick 1 block for n=10, 10 distinct blocks for n=100.
    const allBlocks = [];
    for (let br = 0; br < 2; br++) {
      for (let bc = 0; bc < 10; bc++) {
        allBlocks.push({ bc, br });
      }
    }
    // Shuffle blocks
    for (let i = allBlocks.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [allBlocks[i], allBlocks[j]] = [allBlocks[j], allBlocks[i]];
    }
    const chosenBlocks = allBlocks.slice(0, n === 10 ? 1 : 10);
    const chosenBugs = [];
    activeFrames = [];

    for (const blk of chosenBlocks) {
      activeFrames.push({
        bc: blk.bc,
        br: blk.br,
        t: 0
      });
      for (let r = blk.br * 5; r < blk.br * 5 + 5; r++) {
        for (let c = blk.bc * 2; c < blk.bc * 2 + 2; c++) {
          chosenBugs.push(bugs[r * COLS + c]);
        }
      }
    }

    const pinkCount = chosenBugs.filter(b => b.pink).length;
    const pct = Math.round((pinkCount / n) * 100);
    const iconList = chosenBugs.slice(0, 10).map(b => b.pink);
    if (n === 100) {
      // Ensure icon preview reflects pink count visually when > 0
      const shownPink = Math.min(10, Math.max(pinkCount > 0 ? 1 : 0, Math.round(pinkCount / 10)));
      for (let i = 0; i < 10; i++) iconList[i] = i < shownPink;
    }

    state.samples.push({ n, pink: pinkCount, pct, icons: iconList });

    const { fieldBox, listBox } = getLayout();
    const targetY = listBox.y + 38;
    const flySubset = n === 10 ? chosenBugs : chosenBugs.filter((_, i) => i % 5 === 0);
    flySubset.forEach((b, idx) => {
      const p = getBugPos(b, fieldBox);
      flyingBugs.push({
        sx: p.x,
        sy: p.y,
        ex: listBox.x + 24 + (idx % 10) * 14,
        ey: targetY,
        pink: b.pink,
        t: 0,
        dur: 0.36 + (idx % 5) * 0.03
      });
    });

    const f0 = chosenBlocks[0];
    const fx = fieldBox.x + 10 + (f0.bc * 2 + 1) * ((fieldBox.w - 20) / COLS);
    const fy = fieldBox.y + 34 + (f0.br * 5 + 2.5) * ((fieldBox.h - 42) / ROWS);
    popups.push({
      x: fx,
      y: Math.max(fieldBox.y + 26, fy - 12),
      text: n === 10 ? '唰！抓 10 隻' : '唰！10 人合抓 100 隻',
      life: 1
    });

    if (!reducedMotion) {
      for (let i = 0; i < 14; i++) {
        const ang = (Math.PI * 2 * i) / 14;
        const spd = 28 + Math.random() * 45;
        particles.push({
          x: fx,
          y: fy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          color: i % 3 === 0 ? PINK : '#a8e070',
          life: 1
        });
      }
    }

    sfxSample(n, pinkCount);
    updatePhase();
    renderUI();
  }

  function clearSamples() {
    state.samples = [];
    state.revealed = false;
    activeFrames = [];
    flyingBugs = [];
    buildField();
    updatePhase();
    renderUI();
  }

  function revealField() {
    if (state.phase === 'guess') return;
    state.revealed = true;
    sfxReveal();
    const { fieldBox } = getLayout();
    popups.push({
      x: fieldBox.x + fieldBox.w * 0.5,
      y: fieldBox.y + fieldBox.h * 0.5,
      text: '整片田野約 2% 是粉紅色！',
      life: 1.4
    });
    updatePhase();
    renderUI();
  }

  function updatePhase() {
    const s = state.step;
    if (!state.guesses[s]) {
      state.phase = 'guess';
      return;
    }
    if (s === 1) {
      const c10 = state.samples.filter(x => x.n === 10).length;
      state.phase = c10 >= 5 ? 'result' : 'act';
    } else if (s === 2) {
      const c100 = state.samples.filter(x => x.n === 100).length;
      state.phase = c100 >= 5 ? 'result' : 'act';
    } else {
      state.phase = state.revealed ? 'result' : 'act';
    }
  }

  function renderUI() {
    tabBtns.forEach(btn => {
      const st = Number(btn.dataset.step);
      btn.classList.toggle('is-active', st === state.step);
    });

    if (ctx.audio) {
      muteBtn.textContent = ctx.audio.enabled ? '🔊' : '🔇';
    }

    const cfg = STEPS[state.step];
    const gChoice = state.guesses[state.step];
    let msgHtml = '';

    if (state.phase === 'guess') {
      msgHtml += `<p class="lab-prompt">${cfg.guessQ}</p>`;
      msgHtml += `<div class="lab-choices">`;
      for (const ch of cfg.choices) {
        const sel = gChoice === ch.id ? ' is-selected' : '';
        msgHtml += `<button type="button" class="ck-ui-choice${sel}" data-choice="${ch.id}">${ch.label}</button>`;
      }
      msgHtml += `</div>`;
    } else if (state.phase === 'act') {
      const right = gChoice === cfg.correctChoice;
      const prefix = right ? '你猜對方向囉！' : '來實際測測看！';
      let countHint = '';
      if (state.step === 1) {
        const c10 = state.samples.filter(x => x.n === 10).length;
        countHint = `（已採集 ${c10} / 5 次）`;
      } else if (state.step === 2) {
        const c100 = state.samples.filter(x => x.n === 100).length;
        countHint = `（已採集 ${c100} / 5 次）`;
      }
      msgHtml += `<p class="lab-prompt">${prefix}${cfg.actPrompt}${countHint}</p>`;
      msgHtml += `<p class="lab-quote">${cfg.quote}</p>`;
    } else {
      const right = gChoice === cfg.correctChoice;
      const head = right ? '你猜對了！' : '看看實驗結果：';
      if (state.step === 1) {
        msgHtml += `<p class="lab-prompt">${head}每次答案都不一樣：有時 0%，有時 10%，甚至 20%！只抽 10 隻，答案不太可靠。</p>`;
        msgHtml += `<p class="lab-quote">${cfg.quote}</p>`;
      } else if (state.step === 2) {
        msgHtml += `<p class="lab-prompt">${head}抽 100 隻時，答案每次都很接近 2%，點點擠在一起。樣本越大，答案越可靠！</p>`;
        msgHtml += `<p class="lab-quote">${cfg.quote}</p>`;
      } else {
        msgHtml += `<p class="lab-prompt">${head}整片田野約 2% 是粉紅色！</p>`;
        msgHtml += `<p class="lab-quote">我們不可能數完每一隻紡織娘，但大一點的樣本能讓我們更接近真正的答案。</p>`;
      }
    }
    msgEl.innerHTML = msgHtml;

    msgEl.querySelectorAll('[data-choice]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.guesses[state.step] = btn.dataset.choice;
        playTone(580, 'sine', 0.1, 0.06);
        updatePhase();
        renderUI();
      }, { signal: ctx.signal });
    });

    // Control card: before guess, hide operation buttons
    opsEl.innerHTML = '';
    secsEl.innerHTML = '';
    if (state.phase !== 'guess') {
      if (state.step === 1) {
        opsEl.innerHTML = `<button type="button" class="ck-ui-op" data-op="10">採集 10 隻</button>`;
        secsEl.innerHTML = `<button type="button" class="ck-ui-sec" data-clear>清除</button>`;
      } else if (state.step === 2) {
        opsEl.innerHTML = `<button type="button" class="ck-ui-op" data-op="100">採集 100 隻</button>`;
        secsEl.innerHTML = `<button type="button" class="ck-ui-sec" data-clear>清除</button>`;
      } else {
        opsEl.innerHTML = `<button type="button" class="ck-ui-op" data-reveal>看看整片田野</button>`;
        secsEl.innerHTML = `<button type="button" class="ck-ui-sec" data-reset>再試一次</button>`;
      }
    }

    const opBtn = opsEl.querySelector('[data-op]');
    if (opBtn) {
      opBtn.addEventListener('click', () => takeSample(Number(opBtn.dataset.op)), { signal: ctx.signal });
    }
    const revBtn = opsEl.querySelector('[data-reveal]');
    if (revBtn) {
      revBtn.addEventListener('click', revealField, { signal: ctx.signal });
    }
    const clrBtn = secsEl.querySelector('[data-clear]');
    if (clrBtn) {
      clrBtn.addEventListener('click', clearSamples, { signal: ctx.signal });
    }
    const rstBtn = secsEl.querySelector('[data-reset]');
    if (rstBtn) {
      rstBtn.addEventListener('click', reset, { signal: ctx.signal });
    }

    prevBtn.disabled = state.step === 1;
    nextBtn.disabled = state.step === 3;
  }

  function drawKatydid(x, y, pink, scale = 1, highlight = false) {
    g.save();
    g.translate(x, y);
    g.scale(scale, scale);

    if (highlight) {
      g.beginPath();
      g.arc(0, 0, 11, 0, Math.PI * 2);
      g.fillStyle = 'rgba(230, 92, 156, 0.28)';
      g.fill();
      g.lineWidth = 2;
      g.strokeStyle = PINK;
      g.stroke();
    }

    // Shadow
    g.beginPath();
    g.ellipse(0, 4, 6.5, 2.2, 0, 0, Math.PI * 2);
    g.fillStyle = 'rgba(31, 52, 54, 0.16)';
    g.fill();

    // Antennae
    g.strokeStyle = pink ? '#b83b75' : '#3d6e29';
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(4, -2);
    g.quadraticCurveTo(9, -7, 12, -5);
    g.moveTo(4, -1);
    g.quadraticCurveTo(9, -4, 12, -2);
    g.stroke();

    // Hind leg
    g.beginPath();
    g.moveTo(-1, 1);
    g.lineTo(-5, -4);
    g.lineTo(-8, 3);
    g.stroke();

    // Wing / body
    const bodyGrad = g.createLinearGradient(-7, -4, 6, 4);
    if (pink) {
      bodyGrad.addColorStop(0, '#ff8ec2');
      bodyGrad.addColorStop(1, PINK);
    } else {
      bodyGrad.addColorStop(0, '#96d178');
      bodyGrad.addColorStop(1, GREEN);
    }
    g.fillStyle = bodyGrad;
    g.beginPath();
    g.ellipse(-0.5, 0, 6.5, 3.6, -0.15, 0, Math.PI * 2);
    g.fill();

    // Head + eye
    g.beginPath();
    g.arc(5, -0.5, 2.5, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#1f3436';
    g.beginPath();
    g.arc(5.8, -1.1, 0.9, 0, Math.PI * 2);
    g.fill();

    g.restore();
  }

  function roundRect(x, y, w, h, r) {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
  }

  function drawField(fb) {
    g.save();
    roundRect(fb.x, fb.y, fb.w, fb.h, 12);
    g.clip();

    // Sky gradient
    const sky = g.createLinearGradient(0, fb.y, 0, fb.y + 42);
    sky.addColorStop(0, '#d9f1f7');
    sky.addColorStop(1, '#eef8e8');
    g.fillStyle = sky;
    g.fillRect(fb.x, fb.y, fb.w, 42);

    // Distant hills
    g.fillStyle = '#cbe7b8';
    g.beginPath();
    g.moveTo(fb.x, fb.y + 38);
    g.quadraticCurveTo(fb.x + fb.w * 0.28, fb.y + 16, fb.x + fb.w * 0.56, fb.y + 35);
    g.quadraticCurveTo(fb.x + fb.w * 0.82, fb.y + 20, fb.x + fb.w, fb.y + 36);
    g.lineTo(fb.x + fb.w, fb.y + 45);
    g.lineTo(fb.x, fb.y + 45);
    g.fill();

    // Meadow gradient
    const meadow = g.createLinearGradient(0, fb.y + 30, 0, fb.y + fb.h);
    meadow.addColorStop(0, '#dff2cf');
    meadow.addColorStop(1, '#c3e3aa');
    g.fillStyle = meadow;
    g.fillRect(fb.x, fb.y + 30, fb.w, fb.h - 30);

    // Subtle grass tufts breathing
    g.strokeStyle = 'rgba(86, 145, 58, 0.35)';
    g.lineWidth = 1.4;
    const sway = reducedMotion ? 0 : Math.sin(clock * 1.8) * 2;
    for (let i = 0; i < 24; i++) {
      const gx = fb.x + 14 + ((i * 73) % Math.max(20, fb.w - 28));
      const gy = fb.y + 44 + ((i * 41) % Math.max(20, fb.h - 54));
      g.beginPath();
      g.moveTo(gx, gy);
      g.lineTo(gx - 2 + sway, gy - 6);
      g.moveTo(gx + 3, gy);
      g.lineTo(gx + 5 + sway, gy - 5);
      g.stroke();
    }

    // Draw katydids
    const bugScale = fb.w < 380 ? 0.82 : 0.95;
    for (const b of bugs) {
      const p = getBugPos(b, fb);
      drawKatydid(p.x, p.y, b.pink, bugScale, state.revealed && b.pink);
    }

    // Active 1m^2 sampling frames
    const grassTop = fb.y + 34;
    const grassH = fb.h - 42;
    const cellW = (fb.w - 20) / COLS;
    const cellH = grassH / ROWS;
    for (const fr of activeFrames) {
      const fx = fb.x + 10 + fr.bc * 2 * cellW;
      const fy = grassTop + fr.br * 5 * cellH;
      const fw = cellW * 2;
      const fh = cellH * 5;
      g.strokeStyle = '#1f555c';
      g.lineWidth = 2.2;
      g.fillStyle = 'rgba(255, 255, 255, 0.22)';
      roundRect(fx, fy, fw, fh, 6);
      g.fill();
      g.stroke();
    }

    if (activeFrames.length > 0) {
      const f0 = activeFrames[0];
      const lx = Math.min(fb.x + fb.w - 94, Math.max(fb.x + 8, fb.x + 10 + f0.bc * 2 * cellW));
      const ly = Math.max(fb.y + 22, grassTop + f0.br * 5 * cellH - 6);
      g.fillStyle = '#1f555c';
      roundRect(lx, ly - 15, 88, 20, 6);
      g.fill();
      g.fillStyle = '#ffffff';
      g.font = 'bold 13px system-ui, sans-serif';
      g.textAlign = 'center';
      g.fillText(activeFrames.length === 1 ? '一平方公尺' : '10 個一平方公尺', lx + 44, ly);
    }

    // Header badge
    g.fillStyle = 'rgba(255,255,255,0.88)';
    roundRect(fb.x + 8, fb.y + 6, state.revealed ? 215 : 138, 24, 8);
    g.fill();
    g.fillStyle = '#1f3436';
    g.font = 'bold 14px system-ui, sans-serif';
    g.textAlign = 'left';
    g.fillText(state.revealed ? '草地（整片田野約 2% 粉紅）' : '草地（長翅紡織娘）', fb.x + 16, fb.y + 23);

    g.restore();
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.5;
    roundRect(fb.x, fb.y, fb.w, fb.h, 12);
    g.stroke();
  }

  function drawResultRows(lb) {
    g.save();
    g.fillStyle = '#f8fbfb';
    roundRect(lb.x, lb.y, lb.w, lb.h, 12);
    g.fill();
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.5;
    g.stroke();

    g.fillStyle = '#1f3436';
    g.font = 'bold 14px system-ui, sans-serif';
    g.textAlign = 'left';
    g.fillText('採集紀錄（最近 5 次）', lb.x + 12, lb.y + 22);

    const recent = state.samples.slice(-5).reverse();
    if (recent.length === 0) {
      g.fillStyle = '#5e7376';
      g.font = '14px system-ui, sans-serif';
      g.fillText('按下採集按鈕，紡織娘會排在這裡比較！', lb.x + 12, lb.y + 52);
      g.restore();
      return;
    }

    const rowH = Math.min(25, (lb.h - 32) / 5);
    recent.forEach((s, idx) => {
      const ry = lb.y + 32 + idx * rowH;
      if (idx === 0) {
        g.fillStyle = '#e6f5f7';
        roundRect(lb.x + 8, ry - 2, lb.w - 16, rowH - 2, 6);
        g.fill();
      }
      const iconStep = lb.w < 360 ? 11 : 14;
      const startX = lb.x + 16;
      s.icons.forEach((isPink, k) => {
        drawKatydid(startX + k * iconStep, ry + rowH * 0.42, isPink, 0.65, false);
      });

      const labelX = startX + 10 * iconStep + 6;
      g.fillStyle = s.n === 100 ? '#1f555c' : '#1f3436';
      g.font = 'bold 13px system-ui, sans-serif';
      g.textAlign = 'left';
      g.fillText(`粉紅 ${s.pink} 隻／${s.n} 隻＝${s.pct}%`, labelX, ry + rowH * 0.56);
    });

    g.restore();
  }

  function drawDotPlot(db) {
    g.save();
    g.fillStyle = '#ffffff';
    roundRect(db.x, db.y, db.w, db.h, 12);
    g.fill();
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.5;
    g.stroke();

    g.fillStyle = '#1f3436';
    g.font = 'bold 14px system-ui, sans-serif';
    g.textAlign = 'left';
    g.fillText('點點圖（粉紅百分比）', db.x + 12, db.y + 22);

    // Legend
    const legY = db.y + 40;
    g.strokeStyle = '#1f555c';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(db.x + 18, legY, 5, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = '#1f3436';
    g.font = '13px system-ui, sans-serif';
    g.fillText('10 隻', db.x + 28, legY + 4);

    g.fillStyle = PINK;
    g.beginPath();
    g.arc(db.x + 82, legY, 5.5, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#1f3436';
    g.fillText('100 隻', db.x + 92, legY + 4);

    const padL = 20;
    const padR = 20;
    const axisX0 = db.x + padL;
    const axisX1 = db.x + db.w - padR;
    const axisW = axisX1 - axisX0;
    const axisY = db.y + db.h - 28;

    const toX = pct => {
      const clamped = Math.max(0, Math.min(20, pct));
      return axisX0 + (clamped / 20) * axisW;
    };

    // Revealed 2% dashed line
    if (state.revealed) {
      const x2 = toX(2);
      g.save();
      g.setLineDash([5, 4]);
      g.strokeStyle = PINK;
      g.lineWidth = 2.2;
      g.beginPath();
      g.moveTo(x2, legY + 14);
      g.lineTo(x2, axisY);
      g.stroke();
      g.restore();

      g.fillStyle = PINK;
      g.font = 'bold 13px system-ui, sans-serif';
      g.textAlign = 'left';
      g.fillText('真正約 2%', x2 + 4, legY + 24);
    }

    // Horizontal axis 0% ~ 20%
    g.strokeStyle = '#5e7376';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(axisX0, axisY);
    g.lineTo(axisX1, axisY);
    g.stroke();

    [0, 5, 10, 15, 20].forEach(tick => {
      const tx = toX(tick);
      g.beginPath();
      g.moveTo(tx, axisY - 4);
      g.lineTo(tx, axisY + 5);
      g.stroke();
      g.fillStyle = '#1f3436';
      g.font = '13px system-ui, sans-serif';
      g.textAlign = 'center';
      g.fillText(`${tick}%`, tx, axisY + 20);
    });

    // Stack dots by bin (0..20)
    const stacks = {};
    const maxDots = Math.max(4, Math.floor((axisY - legY - 22) / 13));
    state.samples.forEach(s => {
      const key = Math.min(20, s.pct);
      const count = stacks[key] || 0;
      stacks[key] = count + 1;
      const dx = toX(key);
      const dy = axisY - 10 - Math.min(count, maxDots) * 13;
      if (s.n === 10) {
        g.strokeStyle = '#1f555c';
        g.lineWidth = 2.2;
        g.fillStyle = '#ffffff';
        g.beginPath();
        g.arc(dx, dy, 5.2, 0, Math.PI * 2);
        g.fill();
        g.stroke();
      } else {
        g.fillStyle = PINK;
        g.beginPath();
        g.arc(dx, dy, 5.5, 0, Math.PI * 2);
        g.fill();
      }
    });

    g.restore();
  }

  function renderCanvas() {
    g.clearRect(0, 0, cssW, cssH);
    const { fieldBox, listBox, dotBox } = getLayout();
    drawField(fieldBox);
    drawResultRows(listBox);
    drawDotPlot(dotBox);

    // Flying katydids
    for (const fb of flyingBugs) {
      const u = Math.min(1, fb.t / fb.dur);
      const ease = 1 - Math.pow(1 - u, 3);
      const x = fb.sx + (fb.ex - fb.sx) * ease;
      const y = fb.sy + (fb.ey - fb.sy) * ease - Math.sin(u * Math.PI) * 26;
      drawKatydid(x, y, fb.pink, 0.85, false);
    }

    // Particles
    for (const p of particles) {
      g.globalAlpha = Math.max(0, p.life);
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;

    // Onomatopoeia popups
    for (const pop of popups) {
      g.save();
      g.globalAlpha = Math.min(1, pop.life);
      g.font = 'bold 15px system-ui, sans-serif';
      const tw = g.measureText(pop.text).width + 18;
      g.fillStyle = '#1f555c';
      roundRect(pop.x - tw / 2, pop.y - 16, tw, 26, 13);
      g.fill();
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.fillText(pop.text, pop.x, pop.y + 2);
      g.restore();
    }
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    cssW = Math.max(300, Math.round(rect.width));
    cssH = cssW < 560 ? 496 : Math.min(440, Math.max(360, Math.round(cssW * 0.56)));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.height = cssH + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    renderCanvas();
  }

  const ro = new ResizeObserver(resize);
  ro.observe(stage);

  ctx.onTick(dtMs => {
    const dt = dtMs / 1000;
    clock += dt;
    for (let i = flyingBugs.length - 1; i >= 0; i--) {
      flyingBugs[i].t += dt;
      if (flyingBugs[i].t >= flyingBugs[i].dur) flyingBugs.splice(i, 1);
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt * 2.2;
      if (p.life <= 0) particles.splice(i, 1);
    }
    for (let i = popups.length - 1; i >= 0; i--) {
      popups[i].y -= 14 * dt;
      popups[i].life -= dt * 1.1;
      if (popups[i].life <= 0) popups.splice(i, 1);
    }
    renderCanvas();
  });

  function setStep(n) {
    const target = Math.max(1, Math.min(3, Number(n) || 1));
    state.step = target;
    updatePhase();
    renderUI();
  }

  function reset() {
    state = {
      step: 1,
      phase: 'guess',
      guesses: { 1: null, 2: null, 3: null },
      samples: [],
      revealed: false
    };
    activeFrames = [];
    flyingBugs = [];
    particles = [];
    popups = [];
    buildField();
    renderUI();
    renderCanvas();
  }

  function destroy() {
    ro.disconnect();
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => setStep(Number(btn.dataset.step)), { signal: ctx.signal });
  });
  prevBtn.addEventListener('click', () => setStep(state.step - 1), { signal: ctx.signal });
  nextBtn.addEventListener('click', () => setStep(state.step + 1), { signal: ctx.signal });
  muteBtn.addEventListener('click', () => {
    if (ctx.audio) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      renderUI();
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointerdown', e => {
    if (state.phase === 'guess') return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const { fieldBox } = getLayout();
    if (px >= fieldBox.x && px <= fieldBox.x + fieldBox.w && py >= fieldBox.y && py <= fieldBox.y + fieldBox.h) {
      if (state.step === 1) takeSample(10);
      else if (state.step === 2) takeSample(100);
      else revealField();
    }
  }, { signal: ctx.signal });

  window.addEventListener('keydown', e => {
    if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
    const k = e.key.toLowerCase();
    if (k === '1') {
      if (state.phase !== 'guess') takeSample(10);
    } else if (k === '2') {
      if (state.phase !== 'guess') takeSample(100);
    } else if (k === 'c') {
      clearSamples();
    } else if (k === 'r') {
      reset();
    }
  }, { signal: ctx.signal });

  buildField();

  if (ctx.shot === 'poster') {
    state.step = 3;
    state.guesses = { 1: 'jump', 2: 'close', 3: '2' };
    [0, 10, 0, 20, 10].forEach(pct => {
      const pink = pct / 10;
      state.samples.push({
        n: 10,
        pink,
        pct,
        icons: Array.from({ length: 10 }, (_, i) => i < pink)
      });
    });
    [2, 1, 2, 3, 2].forEach(pct => {
      state.samples.push({
        n: 100,
        pink: pct,
        pct,
        icons: Array.from({ length: 10 }, (_, i) => i === 0)
      });
    });
    for (let i = 0; i < 10; i++) {
      activeFrames.push({ bc: i, br: i % 2, t: 1 });
    }
    state.revealed = true;
    state.phase = 'result';
  }

  renderUI();
  resize();

  (window.__labs ||= {})['L1_sample'] = {
    setStep,
    setParam(key, value) {
      if (key === 'revealed') state.revealed = Boolean(value);
      else if (key === 'guess') state.guesses[state.step] = value;
      updatePhase();
      renderUI();
      renderCanvas();
    },
    run() {
      if (state.phase === 'guess') {
        state.guesses[state.step] = STEPS[state.step].correctChoice;
        updatePhase();
      }
      if (state.step === 1) takeSample(10);
      else if (state.step === 2) takeSample(100);
      else revealField();
    },
    state() {
      return {
        step: state.step,
        phase: state.phase,
        samples: state.samples.map(s => ({ n: s.n, pink: s.pink, pct: s.pct })),
        revealed: state.revealed
      };
    }
  };

  return { reset, destroy };
}
