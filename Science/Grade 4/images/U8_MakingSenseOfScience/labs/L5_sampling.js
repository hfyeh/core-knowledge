export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--bd:#d7e6e8;--tx:#1f3436;--sub:#5e7376;--pri:#1f555c;--pri-lt:#e6f5f7;--acc:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--tx);background:var(--bg);border:1px solid var(--bd);border-radius:14px;padding:12px;max-width:800px;margin:0 auto;box-sizing:border-box;font-size:15px;line-height:1.5}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex-wrap:nowrap;gap:6px;overflow-x:auto;flex:1}.ck-ui-tab{min-height:44px;padding:6px 12px;white-space:nowrap;flex-shrink:0}.ck-ui-icon{min-width:44px;min-height:44px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center}.lab-stage{background:var(--card);border:1px solid var(--bd);border-radius:14px;overflow:hidden;margin-bottom:10px}.lab-cv{display:block;width:100%;touch-action:none;outline:none}.lab-cv:focus-visible{box-shadow:inset 0 0 0 3px var(--pri)}.lab-nline{border-top:1px solid var(--bd);background:#fbfdfd;padding:6px 12px 8px}.lab-nl-hd{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:var(--sub);margin-bottom:2px}.lab-nl-svg{display:block;width:100%;height:54px}.lab-grid{display:grid;grid-template-columns:1fr 220px;gap:10px;margin-bottom:10px}.lab-card{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:12px 14px}.lab-badge{display:inline-block;background:var(--pri-lt);color:var(--pri);font-weight:700;font-size:13px;padding:2px 9px;border-radius:99px;margin-bottom:6px}.lab-prompt{margin:0 0 10px;font-weight:700;font-size:16px}.lab-choices{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px}.ck-ui-choice{min-height:44px;padding:8px 14px;white-space:nowrap}.lab-calc{background:var(--pri-lt);border-radius:10px;padding:8px 12px;font-weight:700;color:var(--pri);margin:6px 0;font-size:15px}.lab-res{margin:6px 0 0;font-size:15px}.lab-quote{margin:8px 0 0;padding:6px 10px;border-left:3px solid var(--pri);background:var(--bg);color:var(--sub);font-size:14px;border-radius:0 8px 8px 0}.lab-ctrl{display:flex;flex-direction:column;gap:8px;justify-content:flex-start}.lab-ctrl-hint{margin:0;font-size:14px;color:var(--sub)}.lab-ops,.lab-secs{display:flex;flex-direction:column;gap:8px}.ck-ui-op,.ck-ui-sec{min-height:44px;width:100%;padding:8px 12px;white-space:nowrap}.ck-ui-nav{display:flex;justify-content:flex-end;gap:8px;width:100%}.ck-ui-prev,.ck-ui-next{min-height:44px;padding:8px 16px;white-space:nowrap}.is-hidden{display:none !important}@media (max-width:559px){.lab{padding:10px}.lab-grid{grid-template-columns:1fr}.lab-ops,.lab-secs{flex-direction:row;flex-wrap:wrap}.ck-ui-op,.ck-ui-sec{flex:1;min-width:120px}}@media (max-width:520px){.ck-ui-tab{font-size:12px;padding:6px 8px}.lab-choices{flex-wrap:nowrap}.ck-ui-choice{flex:1;padding:8px 6px;font-size:14px}}";
export const html = "<div class=\"lab\" data-lab=\"L5_sampling\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 數一條</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 多數幾條</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 揭曉答案</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換音效\" title=\"切換音效\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-cv\" tabindex=\"0\" aria-label=\"草原搜尋帶地圖，點選一條搜尋帶或按數字鍵 1 到 0 讓飛機清點大象\"></canvas><div class=\"lab-nline\"><div class=\"lab-nl-hd\"><span>估計數量數線（隻）</span><span data-nl-note>旗子會記錄每次估計</span></div><svg class=\"lab-nl-svg\" viewBox=\"0 0 600 54\" preserveAspectRatio=\"none\" aria-label=\"估計值數線\"></svg></div></div><div class=\"lab-grid\"><div class=\"lab-card\"><span class=\"lab-badge\" data-badge>先猜一猜</span><p class=\"lab-prompt\" data-prompt></p><div class=\"lab-choices\" data-choices></div><div class=\"lab-calc is-hidden\" data-calc></div><p class=\"lab-res is-hidden\" data-res></p><blockquote class=\"lab-quote is-hidden\" data-quote></blockquote></div><div class=\"lab-card lab-ctrl\"><p class=\"lab-ctrl-hint\" data-hint>先在左邊選一個猜測答案！</p><div class=\"lab-ops is-hidden\" data-ops><button type=\"button\" class=\"ck-ui-op\" data-demo>✈️ 示範</button><button type=\"button\" class=\"ck-ui-op is-hidden\" data-reveal>🔍 揭曉</button></div><div class=\"lab-secs is-hidden\" data-secs><button type=\"button\" class=\"ck-ui-sec\" data-retry>↻ 再試一次</button></div></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\">下一步 →</button></div></div>";
export function mount(root, ctx) {
  const COUNTS = [14, 16, 15, 13, 17, 15, 14, 16, 15, 15]; // sum = 150
  const TOTAL = 150;
  const STEPS = {
    1: {
      q: '只數一條帶子（全部的十分之一），可以估計全部嗎？',
      opts: ['👍 可以', '🤔 不行'],
      hint: '點地圖上任一條搜尋帶，或按「示範」！',
      quote: '課本說：只清點一小部分的個體數量，再乘以相應倍數，就能合理估計總數。'
    },
    2: {
      q: '多數幾條，估計會更準嗎？',
      opts: ['🎯 更準', '➖ 一樣'],
      hint: '點地圖上的搜尋帶，集滿 3 條看看！',
      quote: '課本說：抽樣清點的區域越多，對整個族群的估計通常越接近真實數量。'
    },
    3: {
      q: '草原上真正有幾隻大象？',
      opts: ['大約 100 隻', '大約 150 隻', '大約 300 隻'],
      hint: '按「揭曉」散開灰霧，數出全部大象！',
      quote: '課本說：計算精確數量不總是可行，可以用抽樣來估算。'
    }
  };

  const reduceMotion = false;
  const $ = s => root.querySelector(s);
  const cv = $('.lab-cv');
  const g = cv.getContext('2d');
  const nlSvg = $('.lab-nl-svg');
  const tabs = [...root.querySelectorAll('.ck-ui-tab')];
  const muteBtn = $('[data-mute]');
  const badgeEl = $('[data-badge]');
  const promptEl = $('[data-prompt]');
  const choicesEl = $('[data-choices]');
  const calcEl = $('[data-calc]');
  const resEl = $('[data-res]');
  const quoteEl = $('[data-quote]');
  const hintEl = $('[data-hint]');
  const opsEl = $('[data-ops]');
  const demoBtn = $('[data-demo]');
  const revealBtn = $('[data-reveal]');
  const secsEl = $('[data-secs]');
  const retryBtn = $('[data-retry]');
  const prevBtn = $('.ck-ui-prev');
  const nextBtn = $('.ck-ui-next');

  // Deterministic PRNG for layout
  let seed = 4219;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

  // Build 150 elephants in normalized coordinates (x in [0,1], y in [0.11, 0.91])
  const elephants = [];
  for (let s = 0; s < 10; s++) {
    const n = COUNTS[s];
    const cy1 = 0.28 + rnd() * 0.16;
    const cy2 = 0.64 + rnd() * 0.18;
    const pts = [];
    for (let i = 0; i < n; i++) {
      let x = 0, y = 0, ok = false;
      for (let t = 0; t < 40 && !ok; t++) {
        const useCluster = rnd() < 0.55;
        const baseY = useCluster ? (rnd() < 0.5 ? cy1 : cy2) + (rnd() - 0.5) * 0.22 : 0.13 + rnd() * 0.76;
        y = Math.max(0.13, Math.min(0.89, baseY));
        x = (s + 0.18 + rnd() * 0.64) / 10;
        ok = pts.every(p => Math.hypot((p.x - x) * 10, (p.y - y) * 6.2) > 0.62);
      }
      pts.push({ x, y });
      elephants.push({
        strip: s,
        x, y,
        dir: (rnd() - 0.5) * 0.9,
        scale: 0.92 + rnd() * 0.16,
        counted: false,
        pulse: 0
      });
    }
  }

  // Decorative trees & clouds
  const trees = Array.from({ length: 14 }, (_, i) => ({
    x: (i + 0.3 + rnd() * 0.4) / 14,
    y: rnd() < 0.5 ? 0.14 + rnd() * 0.22 : 0.68 + rnd() * 0.2,
    r: 0.015 + rnd() * 0.008,
    phase: rnd() * 6.28
  }));
  const clouds = [
    { x: 0.18, y: 0.22, w: 0.14 },
    { x: 0.62, y: 0.52, w: 0.17 },
    { x: 0.85, y: 0.26, w: 0.12 }
  ];

  // State
  let step = 1;
  let phase = 'guess'; // 'guess' | 'act' | 'flying' | 'done'
  let guesses = { 1: null, 2: null, 3: null };
  let flown = []; // 1-indexed strip numbers [1..10]
  let flags = []; // { val, step, label, red }
  let revealed = false;
  let revealAnim = 0; // 0..1
  let fly = null; // { strip: 0..9, y: 0..1, speed }
  let particles = [];
  let popups = [];
  let hoverStrip = -1;
  let tClock = 0;
  let cssW = 600, cssH = 375;

  // Audio
  function playTone(freq, dur = 0.07, type = 'sine', gainVal = 0.08) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    try {
      const ac = ctx.audio.context;
      if (ac.state === 'suspended') ac.resume();
      const o = ac.createOscillator();
      const gn = ac.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, ac.currentTime);
      gn.gain.setValueAtTime(gainVal, ac.currentTime);
      gn.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
      o.connect(gn);
      gn.connect(ac.destination);
      o.start();
      o.stop(ac.currentTime + dur);
    } catch (_) {}
  }

  function syncMuteIcon() {
    const on = !ctx.audio || ctx.audio.enabled;
    muteBtn.textContent = on ? '🔊' : '🔇';
  }
  syncMuteIcon();

  function getCounted() {
    return flown.reduce((sum, s) => sum + COUNTS[s - 1], 0);
  }
  function getEstimate() {
    if (revealed) return TOTAL;
    if (!flown.length) return 0;
    return Math.round(getCounted() * (10 / flown.length));
  }

  function addFlag(val, st, red = false) {
    flags.push({ val, step: st, red });
    renderNumberLine();
  }

  function renderNumberLine() {
    const min = 0, max = 300;
    const xOf = v => 24 + Math.max(0, Math.min(1, (v - min) / (max - min))) * 552;
    let html = `<line x1="24" y1="36" x2="576" y2="36" stroke="#9ab4b8" stroke-width="2.5" stroke-linecap="round"/>`;
    for (let v = 0; v <= 300; v += 50) {
      const x = xOf(v);
      const major = v % 100 === 0 || v === 150;
      html += `<line x1="${x}" y1="${major ? 30 : 33}" x2="${x}" y2="${major ? 42 : 39}" stroke="#5e7376" stroke-width="${major ? 2 : 1.2}"/>`;
      if (major) {
        html += `<text x="${x}" y="52" text-anchor="middle" font-size="11" fill="#5e7376" font-weight="600">${v}</text>`;
      }
    }
    // Sort flags to stagger overlapping labels
    const placed = [];
    flags.forEach((f, idx) => {
      const x = xOf(f.val);
      let tier = 0;
      while (placed.some(p => p.tier === tier && Math.abs(p.x - x) < 38)) tier++;
      placed.push({ x, tier });
      const topY = tier === 0 ? 8 : 2;
      const color = f.red ? '#d93829' : (f.step === 1 ? '#1f555c' : '#2b7a5b');
      const lbl = f.red ? `真值 ${f.val}` : `${f.val}`;
      html += `<g>
        <line x1="${x}" y1="${topY + 2}" x2="${x}" y2="36" stroke="${color}" stroke-width="2"/>
        <polygon points="${x},${topY + 2} ${x + 12},${topY + 7} ${x},${topY + 12}" fill="${color}"/>
        <rect x="${x - 18}" y="${topY - 1}" width="36" height="13" rx="4" fill="#ffffff" stroke="${color}" stroke-width="1"/>
        <text x="${x}" y="${topY + 9}" text-anchor="middle" font-size="10" font-weight="700" fill="${color}">${lbl}</text>
      </g>`;
    });
    nlSvg.innerHTML = html;
  }

  function updateUI() {
    tabs.forEach(t => t.classList.toggle('is-active', Number(t.dataset.step) === step));
    prevBtn.disabled = step === 1;
    nextBtn.disabled = step === 3;

    const info = STEPS[step];
    promptEl.textContent = info.q;

    // Render choice buttons
    choicesEl.innerHTML = '';
    info.opts.forEach((opt, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ck-ui-choice' + (guesses[step] === i ? ' is-selected' : '');
      b.textContent = opt;
      b.addEventListener('click', () => onChoose(i), { signal: ctx.signal });
      choicesEl.appendChild(b);
    });

    const hasGuess = guesses[step] !== null;
    if (!hasGuess) {
      badgeEl.textContent = '先猜一猜';
      hintEl.textContent = '先在左邊選一個猜測答案！';
      opsEl.classList.add('is-hidden');
      secsEl.classList.add('is-hidden');
      calcEl.classList.add('is-hidden');
      resEl.classList.add('is-hidden');
      quoteEl.classList.add('is-hidden');
      return;
    }

    opsEl.classList.remove('is-hidden');
    secsEl.classList.remove('is-hidden');
    demoBtn.disabled = phase === 'flying' || phase === 'done';
    revealBtn.classList.toggle('is-hidden', step !== 3);
    revealBtn.disabled = phase === 'flying' || revealed;

    const c = getCounted();
    const est = getEstimate();

    if (phase === 'act' || phase === 'flying') {
      badgeEl.textContent = '動手試試看';
      resEl.classList.add('is-hidden');
      quoteEl.classList.add('is-hidden');
      if (step === 1) {
        hintEl.textContent = phase === 'flying' ? '飛機正在清點搜尋帶…' : info.hint;
        calcEl.classList.add('is-hidden');
      } else if (step === 2) {
        const left = Math.max(0, 3 - flown.length);
        hintEl.textContent = phase === 'flying' ? '飛機正在清點搜尋帶…' : `還要再點 ${left} 條搜尋帶（目前 ${flown.length}/3 條）`;
        if (flown.length > 0) {
          calcEl.classList.remove('is-hidden');
          calcEl.textContent = flown.length === 1
            ? `已數 1 條共 ${c} 隻 → ${c} × 10 ＝ ${est} 隻`
            : `已數 ${flown.length} 條共 ${c} 隻 → ${c} ×（10 ÷ ${flown.length}）≈ ${est} 隻`;
        } else {
          calcEl.classList.add('is-hidden');
        }
      } else {
        hintEl.textContent = info.hint;
        if (flown.length > 0) {
          calcEl.classList.remove('is-hidden');
          calcEl.textContent = `目前抽樣 ${flown.length} 條估計約 ${est} 隻，按「揭曉」看全部！`;
        } else {
          calcEl.classList.add('is-hidden');
        }
      }
    } else if (phase === 'done') {
      badgeEl.textContent = '看結果';
      hintEl.textContent = '完成！可以按「再試一次」或到下一步。';
      calcEl.classList.remove('is-hidden');
      resEl.classList.remove('is-hidden');
      quoteEl.classList.remove('is-hidden');
      quoteEl.textContent = info.quote;

      if (step === 1) {
        const sNum = flown[0];
        const sc = COUNTS[sNum - 1];
        calcEl.textContent = `這條有 ${sc} 隻 → ${sc} × 10 ＝ ${sc * 10} 隻`;
        const right = guesses[1] === 0;
        resEl.textContent = `${right ? '猜對了！' : '其實可以喔！'}只數了十分之一，就能估計全部大約 ${sc * 10} 隻！`;
      } else if (step === 2) {
        calcEl.textContent = `3 條共 ${c} 隻 → ${c} ×（10 ÷ 3）≈ ${est} 隻`;
        const right = guesses[2] === 0;
        resEl.textContent = `${right ? '猜對了！' : '看看數線上的旗子！'}數的帶子越多，估計越接近真正的數量。`;
      } else {
        const shownCount = Math.round(revealAnim * TOTAL);
        calcEl.textContent = `全部清點完成：共 ${shownCount} 隻大象！`;
        const right = guesses[3] === 1;
        resEl.textContent = `${right ? '猜對了！' : '答案揭曉！'}真正有 150 隻。抽樣不一定完全準，但是又快又合理。`;
      }
    }
  }

  function onChoose(idx) {
    if (phase === 'flying') return;
    guesses[step] = idx;
    playTone(520, 0.06, 'triangle', 0.07);
    if (phase === 'guess') {
      if (step === 1 && flown.length >= 1) phase = 'done';
      else if (step === 2 && flown.length >= 3) phase = 'done';
      else if (step === 3 && revealed) phase = 'done';
      else phase = 'act';
    }
    updateUI();
  }

  function startStripFlight(sIdx) {
    if (guesses[step] === null || phase === 'flying' || phase === 'done') return;
    if (step === 3) return;
    if (flown.includes(sIdx + 1)) {
      popups.push({ x: (sIdx + 0.5) / 10, y: 0.45, text: '數過囉！', alpha: 1 });
      playTone(260, 0.08, 'sine', 0.06);
      return;
    }
    phase = 'flying';
    fly = { strip: sIdx, y: -0.05, speed: 0.58 };
    playTone(440, 0.12, 'sine', 0.07);
    updateUI();
  }

  function finishStripFlight(sIdx) {
    flown.push(sIdx + 1);
    elephants.forEach(e => { if (e.strip === sIdx) e.counted = true; });
    const est = getEstimate();
    addFlag(est, step, false);
    popups.push({ x: (sIdx + 0.5) / 10, y: 0.52, text: `${COUNTS[sIdx]} 隻！`, alpha: 1.2 });
    playTone(660, 0.14, 'triangle', 0.09);
    fly = null;

    if (step === 1 && flown.length >= 1) phase = 'done';
    else if (step === 2 && flown.length >= 3) phase = 'done';
    else phase = 'act';
    updateUI();
  }

  function triggerReveal() {
    if (guesses[3] === null || revealed || phase === 'flying') return;
    revealed = true;
    revealAnim = reduceMotion ? 1 : 0.05;
    phase = 'done';
    elephants.forEach(e => { e.counted = true; e.pulse = 1; });
    addFlag(TOTAL, 3, true);
    playTone(523, 0.1, 'triangle', 0.08);
    setTimeout(() => playTone(784, 0.18, 'triangle', 0.09), 90);
    updateUI();
  }

  function runDemo() {
    if (guesses[step] === null) onChoose(step === 3 ? 1 : 0);
    if (phase === 'flying' || phase === 'done') return;
    if (step === 3) {
      triggerReveal();
      return;
    }
    const preferred = [1, 4, 7, 2, 5, 8, 0, 3, 6, 9];
    const nextStrip = preferred.find(s => !flown.includes(s + 1));
    if (nextStrip !== undefined) startStripFlight(nextStrip);
  }

  function retryStep() {
    fly = null;
    particles = [];
    popups = [];
    if (step === 1) {
      flown = [];
      flags = [];
      revealed = false;
      revealAnim = 0;
      elephants.forEach(e => { e.counted = false; e.pulse = 0; });
    } else if (step === 2) {
      // Keep at most 1 strip from step 1 if present, else 0
      flown = flown.slice(0, 1);
      flags = flags.filter(f => f.step === 1);
      revealed = false;
      revealAnim = 0;
      elephants.forEach(e => { e.counted = flown.includes(e.strip + 1); e.pulse = 0; });
    } else {
      revealed = false;
      revealAnim = 0;
      flags = flags.filter(f => !f.red);
      elephants.forEach(e => { e.counted = flown.includes(e.strip + 1); e.pulse = 0; });
    }
    guesses[step] = null;
    phase = 'guess';
    renderNumberLine();
    updateUI();
  }

  function setStep(n) {
    step = Math.max(1, Math.min(3, n));
    fly = null;
    if (guesses[step] === null) {
      phase = 'guess';
    } else if ((step === 1 && flown.length >= 1) || (step === 2 && flown.length >= 3) || (step === 3 && revealed)) {
      phase = 'done';
    } else {
      phase = 'act';
    }
    updateUI();
  }

  function reset() {
    guesses = { 1: null, 2: null, 3: null };
    flown = [];
    flags = [];
    revealed = false;
    revealAnim = 0;
    fly = null;
    particles = [];
    popups = [];
    elephants.forEach(e => { e.counted = false; e.pulse = 0; });
    step = 1;
    phase = 'guess';
    renderNumberLine();
    updateUI();
  }

  // Drawing helpers
  function drawElephant(x, y, sc, dir, bright, pulse) {
    g.save();
    g.translate(x, y);
    g.rotate(dir);
    g.scale(sc, sc);
    // Shadow
    g.fillStyle = bright ? 'rgba(31,52,54,0.22)' : 'rgba(31,52,54,0.1)';
    g.beginPath();
    g.ellipse(2, 3, 9.5, 7, 0, 0, Math.PI * 2);
    g.fill();
    // Body
    const bodyGrad = g.createRadialGradient(-2, -2, 1, 0, 0, 10);
    bodyGrad.addColorStop(0, bright ? '#98a6ad' : '#859298');
    bodyGrad.addColorStop(1, bright ? '#68767d' : '#5e6a70');
    g.fillStyle = bodyGrad;
    g.beginPath();
    g.ellipse(0, 0, 8.8, 6.6, 0, 0, Math.PI * 2);
    g.fill();
    // Ears
    g.fillStyle = bright ? '#8b99a0' : '#78848a';
    g.beginPath();
    g.ellipse(4.5, -6.2, 3.2, 4.2, 0.3, 0, Math.PI * 2);
    g.ellipse(4.5, 6.2, 3.2, 4.2, -0.3, 0, Math.PI * 2);
    g.fill();
    // Head & trunk
    g.fillStyle = bright ? '#93a1a8' : '#808c92';
    g.beginPath();
    g.arc(6.8, 0, 4.5, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = bright ? '#7b8990' : '#6b777d';
    g.lineWidth = 2.6;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(10, 0);
    g.quadraticCurveTo(14, 0.8, 15, 3.2);
    g.stroke();
    // Eyes
    if (bright) {
      g.fillStyle = '#1f3436';
      g.beginPath();
      g.arc(8.5, -1.8, 0.9, 0, Math.PI * 2);
      g.arc(8.5, 1.8, 0.9, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();

    if (pulse > 0) {
      g.save();
      g.strokeStyle = `rgba(242, 162, 138, ${Math.min(1, pulse)})`;
      g.lineWidth = 2.4;
      g.beginPath();
      g.arc(x, y, 12 + (1 - Math.min(1, pulse)) * 8, 0, Math.PI * 2);
      g.stroke();
      g.restore();
    }
  }

  function drawPlane(x, y) {
    g.save();
    g.translate(x, y);
    // Speed lines
    if (!reduceMotion) {
      g.strokeStyle = 'rgba(255,255,255,0.65)';
      g.lineWidth = 1.6;
      [-14, 14].forEach(dx => {
        g.beginPath();
        g.moveTo(dx, -22);
        g.lineTo(dx, -38);
        g.stroke();
      });
    }
    // Ground shadow
    g.fillStyle = 'rgba(20,40,42,0.22)';
    g.beginPath();
    g.ellipse(10, 14, 18, 8, 0, 0, Math.PI * 2);
    g.fill();
    // Wings
    const wg = g.createLinearGradient(-24, 0, 24, 0);
    wg.addColorStop(0, '#f2a28a');
    wg.addColorStop(0.5, '#ffd4c7');
    wg.addColorStop(1, '#f2a28a');
    g.fillStyle = wg;
    g.beginPath();
    g.roundRect(-24, -4, 48, 9, 4);
    g.fill();
    g.strokeStyle = '#1f555c';
    g.lineWidth = 1.5;
    g.stroke();
    // Tail
    g.fillStyle = '#f2a28a';
    g.beginPath();
    g.roundRect(-9, -18, 18, 5, 2.5);
    g.fill();
    g.stroke();
    // Fuselage
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.ellipse(0, 0, 5.5, 19, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    // Cockpit
    g.fillStyle = '#58b4c2';
    g.beginPath();
    g.ellipse(0, 3, 3.2, 5.5, 0, 0, Math.PI * 2);
    g.fill();
    // Propeller blur
    const pw = 6 + Math.abs(Math.sin(tClock * 35)) * 7;
    g.strokeStyle = '#1f3436';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(-pw, 20);
    g.lineTo(pw, 20);
    g.stroke();
    g.restore();
  }

  function renderScene() {
    const w = cssW, h = cssH;
    g.clearRect(0, 0, w, h);

    // Savanna ground gradient
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#e3eebe');
    bg.addColorStop(0.55, '#d4e5a3');
    bg.addColorStop(1, '#c3d98b');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Winding river
    g.save();
    g.strokeStyle = '#8ccde0';
    g.lineWidth = Math.max(14, w * 0.032);
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(-10, h * 0.48);
    g.bezierCurveTo(w * 0.3, h * 0.38, w * 0.65, h * 0.62, w + 10, h * 0.46);
    g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.45)';
    g.lineWidth = 2;
    g.setLineDash([12, 16]);
    g.lineDashOffset = -tClock * 16;
    g.stroke();
    g.restore();

    // Trees
    trees.forEach(tr => {
      const sway = reduceMotion ? 0 : Math.sin(tClock * 1.8 + tr.phase) * 1.8;
      const tx = tr.x * w + sway, ty = tr.y * h, r = tr.r * w;
      g.fillStyle = 'rgba(31,52,54,0.14)';
      g.beginPath();
      g.arc(tx + 3, ty + 4, r, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#6da359';
      g.beginPath();
      g.arc(tx, ty, r, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#8bc274';
      g.beginPath();
      g.arc(tx - r * 0.25, ty - r * 0.25, r * 0.6, 0, Math.PI * 2);
      g.fill();
    });

    const sw = w / 10;
    const eScale = Math.max(0.62, Math.min(1.05, w / 640));

    // Elephants
    elephants.forEach(e => {
      const isLit = revealed || flown.includes(e.strip + 1) || (fly && fly.strip === e.strip && e.y <= fly.y);
      drawElephant(e.x * w, e.y * h, e.scale * eScale, e.dir, isLit, e.pulse);
    });

    // Fog overlay per strip
    for (let s = 0; s < 10; s++) {
      const isFlown = flown.includes(s + 1);
      const isFlying = fly && fly.strip === s;
      const isHover = hoverStrip === s && guesses[step] !== null && phase === 'act' && step !== 3 && !isFlown;
      let fogAlpha = 0.84;
      if (revealed) fogAlpha = Math.max(0, 0.84 * (1 - revealAnim));
      else if (isFlown) fogAlpha = 0;
      else if (isFlying) fogAlpha = 0.2;
      else if (isHover) fogAlpha = 0.6;

      if (fogAlpha > 0.01) {
        g.fillStyle = `rgba(226, 236, 238, ${fogAlpha})`;
        g.fillRect(s * sw, 0, sw, h);
      }
      if (isFlown || (revealed && revealAnim > 0.5)) {
        g.fillStyle = isFlown ? 'rgba(255, 252, 224, 0.16)' : 'rgba(255, 255, 255, 0.06)';
        g.fillRect(s * sw, 0, sw, h);
      }

      // Strip grid line
      if (s > 0) {
        g.strokeStyle = 'rgba(31, 85, 92, 0.22)';
        g.lineWidth = 1;
        g.setLineDash([4, 4]);
        g.beginPath();
        g.moveTo(s * sw, 0);
        g.lineTo(s * sw, h);
        g.stroke();
        g.setLineDash([]);
      }

      // Top strip number pill
      const cx = (s + 0.5) * sw;
      g.fillStyle = isFlown ? '#1f555c' : 'rgba(255,255,255,0.85)';
      g.beginPath();
      g.roundRect(cx - 11, 6, 22, 20, 6);
      g.fill();
      g.fillStyle = isFlown ? '#ffffff' : '#1f3436';
      g.font = '700 13px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(String(s + 1), cx, 16.5);

      // Bottom badge for flown strip count
      if (isFlown) {
        g.fillStyle = '#1f555c';
        g.beginPath();
        g.roundRect(cx - 16, h - 26, 32, 20, 8);
        g.fill();
        g.fillStyle = '#ffffff';
        g.font = '700 13px system-ui, sans-serif';
        g.fillText(`${COUNTS[s]}隻`, cx, h - 15.5);
      }
    }

    // Drifting soft cloud shadows
    clouds.forEach(c => {
      const cx = ((c.x + tClock * 0.008) % 1.2 - 0.1) * w;
      const cy = c.y * h;
      g.fillStyle = 'rgba(255,255,255,0.22)';
      g.beginPath();
      g.ellipse(cx, cy, c.w * w * 0.5, c.w * w * 0.22, 0, 0, Math.PI * 2);
      g.fill();
    });

    // Plane & scan beam
    if (fly) {
      const px = (fly.strip + 0.5) * sw;
      const py = fly.y * h;
      const beamGrad = g.createLinearGradient(px, py, px, py + 45);
      beamGrad.addColorStop(0, 'rgba(242, 162, 138, 0.35)');
      beamGrad.addColorStop(1, 'rgba(242, 162, 138, 0)');
      g.fillStyle = beamGrad;
      g.fillRect(fly.strip * sw + 2, py, sw - 4, 45);
      drawPlane(px, py);
    }

    // Particles
    particles.forEach(p => {
      g.fillStyle = `rgba(242, 162, 138, ${p.a})`;
      g.beginPath();
      g.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
      g.fill();
    });

    // Popups
    popups.forEach(pp => {
      g.save();
      g.font = '700 15px system-ui, sans-serif';
      g.textAlign = 'center';
      g.fillStyle = `rgba(31, 52, 54, ${Math.min(1, pp.alpha)})`;
      g.strokeStyle = `rgba(255, 255, 255, ${Math.min(1, pp.alpha)})`;
      g.lineWidth = 3;
      g.strokeText(pp.text, pp.x * w, pp.y * h);
      g.fillText(pp.text, pp.x * w, pp.y * h);
      g.restore();
    });

    // Top-right live counter pill
    const pillText = revealed
      ? `總數：${Math.round(revealAnim * TOTAL)} 隻`
      : `已數：${getCounted()} 隻（${flown.length}/10 條）`;
    g.font = '700 14px system-ui, sans-serif';
    const tw = g.measureText(pillText).width + 20;
    g.fillStyle = 'rgba(255,255,255,0.92)';
    g.beginPath();
    g.roundRect(w - tw - 10, 32, tw, 26, 9);
    g.fill();
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.5;
    g.stroke();
    g.fillStyle = '#1f555c';
    g.textAlign = 'right';
    g.textBaseline = 'middle';
    g.fillText(pillText, w - 20, 45.5);
  }

  // Tick loop
  ctx.onTick(dtMs => {
    const dt = Math.min(0.05, dtMs / 1000);
    tClock += dt;

    if (fly) {
      const prevY = fly.y;
      fly.y += fly.speed * dt;
      elephants.forEach(e => {
        if (e.strip === fly.strip && !e.counted && e.y > prevY && e.y <= fly.y) {
          e.counted = true;
          e.pulse = 1;
          const cntSoFar = elephants.filter(el => el.counted).length;
          playTone(460 + (cntSoFar % 12) * 35, 0.055, 'sine', 0.07);
          if (!reduceMotion) {
            for (let k = 0; k < 4; k++) {
              const ang = (k / 4) * Math.PI * 2;
              particles.push({ x: e.x, y: e.y, vx: Math.cos(ang) * 0.06, vy: Math.sin(ang) * 0.06, r: 3, a: 1 });
            }
          }
        }
      });
      if (fly.y >= 1.04) {
        finishStripFlight(fly.strip);
      }
    }

    if (revealed && revealAnim < 1) {
      revealAnim = Math.min(1, revealAnim + dt * 1.4);
      if (step === 3) {
        calcEl.textContent = `全部清點完成：共 ${Math.round(revealAnim * TOTAL)} 隻大象！`;
      }
    }

    elephants.forEach(e => { if (e.pulse > 0) e.pulse = Math.max(0, e.pulse - dt * 1.8); });
    particles.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.a -= dt * 2.2; });
    particles = particles.filter(p => p.a > 0);
    popups.forEach(pp => { pp.y -= 0.05 * dt; pp.alpha -= dt * 0.9; });
    popups = popups.filter(pp => pp.alpha > 0);

    renderScene();
  });

  // ResizeObserver
  const ro = new ResizeObserver(entries => {
    for (const ent of entries) {
      const w = Math.max(280, Math.floor(ent.contentRect.width));
      const h = Math.max(240, Math.min(520, Math.round(w * 0.625)));
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cssW = w;
      cssH = h;
      cv.style.height = h + 'px';
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderScene();
    }
  });
  ro.observe(cv);

  // Pointer & Keyboard events
  const getStripFromEvent = ev => {
    const rect = cv.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    return Math.max(0, Math.min(9, Math.floor((x / rect.width) * 10)));
  };

  cv.addEventListener('pointermove', ev => {
    hoverStrip = getStripFromEvent(ev);
  }, { signal: ctx.signal });

  cv.addEventListener('pointerleave', () => {
    hoverStrip = -1;
  }, { signal: ctx.signal });

  cv.addEventListener('pointerdown', ev => {
    cv.focus();
    const s = getStripFromEvent(ev);
    startStripFlight(s);
  }, { signal: ctx.signal });

  root.addEventListener('keydown', ev => {
    if (ev.key >= '1' && ev.key <= '9') {
      startStripFlight(Number(ev.key) - 1);
    } else if (ev.key === '0') {
      startStripFlight(9);
    } else if (ev.key === 'r' || ev.key === 'R') {
      retryStep();
    }
  }, { signal: ctx.signal });

  tabs.forEach(t => t.addEventListener('click', () => setStep(Number(t.dataset.step)), { signal: ctx.signal }));
  demoBtn.addEventListener('click', runDemo, { signal: ctx.signal });
  revealBtn.addEventListener('click', triggerReveal, { signal: ctx.signal });
  retryBtn.addEventListener('click', retryStep, { signal: ctx.signal });
  prevBtn.addEventListener('click', () => setStep(step - 1), { signal: ctx.signal });
  nextBtn.addEventListener('click', () => setStep(step + 1), { signal: ctx.signal });
  muteBtn.addEventListener('click', () => {
    if (ctx.audio) ctx.audio.setEnabled(!ctx.audio.enabled);
    syncMuteIcon();
  }, { signal: ctx.signal });

  // Poster shot mode
  if (ctx.shot === 'poster') {
    step = 2;
    guesses = { 1: 0, 2: 0, 3: null };
    flown = [2, 8];
    elephants.forEach(e => {
      if (flown.includes(e.strip + 1)) e.counted = true;
      if (e.strip === 4 && e.y < 0.56) { e.counted = true; e.pulse = 0.85; }
    });
    flags = [{ val: 160, step: 1, red: false }, { val: 160, step: 2, red: false }];
    fly = { strip: 4, y: 0.56, speed: 0 };
    phase = 'flying';
  }

  renderNumberLine();
  updateUI();
  renderScene();

  // Test hook
  (window.__labs ||= {})['L5_sampling'] = {
    setStep(n) { setStep(n); },
    setParam(k, v) {
      if (k === 'step') setStep(Number(v));
      else if (k === 'guess') onChoose(Number(v));
      else if (k === 'strip') startStripFlight(Number(v) - 1);
    },
    run() { runDemo(); },
    state() {
      return {
        step,
        phase,
        flown: [...flown],
        counted: getCounted(),
        estimate: getEstimate(),
        revealed,
        total: TOTAL
      };
    }
  };

  return {
    reset,
    destroy() {
      ro.disconnect();
      if (window.__labs) delete window.__labs['L5_sampling'];
    }
  };
}
