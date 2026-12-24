export const css = ".lab{--bg-card:#ffffff;--bg-soft:#f4f8f8;--border:#d7e6e8;--radius:14px;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg-soft);border:1px solid var(--border);border-radius:var(--radius);padding:10px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;overflow-x:hidden;display:flex;flex-direction:column;gap:10px}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-topbar{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}.lab .ck-ui-tabs{display:flex;flex-wrap:wrap;flex:1 1 auto;gap:6px;min-width:0}.lab .ck-ui-tab{min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:6px 10px;flex:1 1 auto;text-align:center}.lab .ck-ui-icon{min-height:44px;min-width:44px;width:44px;flex:0 0 44px;display:inline-flex;align-items:center;justify-content:center;padding:0}.lab-stage{width:100%;border-radius:var(--radius);overflow:hidden;border:1px solid var(--border);background:#eaf2f1;line-height:0}.lab-canvas{display:block;width:100%;touch-action:none;cursor:pointer}.lab-body{display:flex;flex-direction:column;gap:10px}.lab.is-wide .lab-body{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(210px,1fr);gap:12px;align-items:stretch}.lab-card{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:12px;display:flex;flex-direction:column;gap:8px;min-width:0}.lab-phase-tag{display:inline-flex;align-self:flex-start;align-items:center;gap:4px;padding:2px 10px;border-radius:999px;background:var(--primary-soft);color:var(--primary);font-size:13px;font-weight:700;line-height:1.5}.lab-phase-tag.is-result{background:#fdece6;color:#8f3e26}.lab-line1{margin:0;font-size:17px;font-weight:700;line-height:1.45;color:var(--text)}.lab-line2{margin:0;font-size:15px;line-height:1.45;color:var(--muted)}.lab-line2[hidden],.lab-choices[hidden],.lab-quote[hidden],.lab-ops[hidden],.lab-secs[hidden]{display:none}.lab-choices{display:flex;flex-direction:column;gap:6px}.lab .ck-ui-choice{min-height:44px;width:100%;display:flex;align-items:center;justify-content:flex-start;gap:8px;padding:8px 12px;text-align:left}.lab-quote{margin-top:2px;padding:8px 10px;border-radius:10px;background:var(--bg-soft);border-left:4px solid var(--accent);font-size:14px;line-height:1.45;color:var(--text)}.lab-ctrl{justify-content:space-between;gap:10px}.lab-ctrl-top{display:flex;flex-direction:column;gap:8px}.lab-ops,.lab-secs{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-op,.lab .ck-ui-sec{min-height:44px;width:100%;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:8px 12px}.lab .ck-ui-nav{display:flex;gap:8px;justify-content:flex-end;margin-top:auto;flex-wrap:nowrap}.lab .ck-ui-prev,.lab .ck-ui-next{min-height:44px;flex:1 1 0;display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:8px 10px;white-space:nowrap}@media (max-width:390px){.lab{padding:8px}.lab-card{padding:10px}.lab .ck-ui-tab{padding:6px 8px}}";
export const html = "<div class=\"lab\" data-lab=\"A1_avatar_menu\"><div class=\"lab-topbar\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" aria-selected=\"true\" data-step=\"1\">① 虛擬替身</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" aria-selected=\"false\" data-step=\"2\">② 捲動看更多</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" aria-selected=\"false\" data-step=\"3\">③ 分頁標籤</button></div><button type=\"button\" class=\"ck-ui-icon\" data-role=\"mute\" aria-label=\"切換聲音\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" data-role=\"canvas\" aria-label=\"電腦螢幕互動區\"></canvas></div><div class=\"lab-body\"><div class=\"lab-card lab-msg\" aria-live=\"polite\"><span class=\"lab-phase-tag\" data-role=\"phase-tag\">先猜一猜</span><p class=\"lab-line1\" data-role=\"line1\"></p><p class=\"lab-line2\" data-role=\"line2\"></p><div class=\"lab-choices\" data-role=\"choices\"></div><div class=\"lab-quote\" data-role=\"quote\" hidden></div></div><div class=\"lab-card lab-ctrl\"><div class=\"lab-ctrl-top\"><div class=\"lab-ops\" data-role=\"ops\" hidden><button type=\"button\" class=\"ck-ui-op\" data-role=\"demo\">✨ 示範</button></div><div class=\"lab-secs\" data-role=\"secs\" hidden><button type=\"button\" class=\"ck-ui-sec\" data-role=\"retry\">↺ 再試一次</button></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-role=\"prev\" disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-role=\"next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx = {}) {
  const signal = ctx.signal;
  const reducedMotion = Boolean(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const FONT = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';

  const labEl = root.querySelector('.lab');
  const canvas = root.querySelector('[data-role="canvas"]');
  const g = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-role="mute"]');
  const phaseTagEl = root.querySelector('[data-role="phase-tag"]');
  const line1El = root.querySelector('[data-role="line1"]');
  const line2El = root.querySelector('[data-role="line2"]');
  const choicesEl = root.querySelector('[data-role="choices"]');
  const quoteEl = root.querySelector('[data-role="quote"]');
  const opsEl = root.querySelector('[data-role="ops"]');
  const secsEl = root.querySelector('[data-role="secs"]');
  const demoBtn = root.querySelector('[data-role="demo"]');
  const retryBtn = root.querySelector('[data-role="retry"]');
  const prevBtn = root.querySelector('[data-role="prev"]');
  const nextBtn = root.querySelector('[data-role="next"]');

  // --- Data definitions ---
  const STEPS = {
    1: {
      question: '想幫虛擬替身換頭髮，要怎麼做？',
      choices: ['🖱️ 點選單裡的頭髮', '⌨️ 一直按 Enter 鍵', '🙈 閉上眼睛等'],
      correct: 0,
      resRight: '猜對了！點一點選單，虛擬替身完成了！',
      resWrong: '原來要點選單！虛擬替身完成了！',
      resFound: '游標對準圖片，再點擊。',
      quote: '課本說：漢娜從選項選單中打造出她的虛擬替身。'
    },
    2: {
      question: '怎樣才能看到後面的遊戲？',
      choices: ['➡️ 點旁邊的箭頭', '🖐️ 拍拍螢幕', '🔌 關掉電腦'],
      correct: 0,
      resRight: '猜對了！點箭頭，新的圖片滑進來了！',
      resWrong: '其實要點箭頭，新的圖片就滑進來了！',
      resFound: '這叫做捲動。',
      quote: '課本說：漢娜繼續向旁邊捲動，直到看完所有的圖片。'
    },
    3: {
      question: '想看數學遊戲，要點哪裡？',
      choices: ['🟦 點上面的「數學」分頁標籤', '⬇️ 往下捲到最底', '🔄 重新開機'],
      correct: 0,
      resRight: '猜對了！換分頁，就看到別的遊戲！',
      resWrong: '其實要換分頁，就能看到別的遊戲！',
      resFound: '點分頁標籤可以換一組內容。',
      quote: '課本說：最後，漢娜點擊了「建築」分頁標籤。'
    }
  };

  const CATS = [
    { key: 'skin', label: '膚色', icon: '🎨' },
    { key: 'hair', label: '頭髮', icon: '💇' },
    { key: 'outfit', label: '衣服', icon: '👕' },
    { key: 'shoes', label: '鞋子', icon: '👟' }
  ];

  const AVATAR_OPTS = {
    skin: [
      { id: 'light', label: '白皙', fill: '#fde1cc', shade: '#ecc0a1' },
      { id: 'warm', label: '暖米', fill: '#f3c69c', shade: '#d99e6e' },
      { id: 'tan', label: '小麥', fill: '#d89b67', shade: '#b57648' },
      { id: 'deep', label: '深棕', fill: '#9f6640', shade: '#7d4a29' }
    ],
    hair: [
      { id: 'twin', label: '雙馬尾', color: '#4d3122', accent: '#e8685c' },
      { id: 'bob', label: '短捲髮', color: '#6b4129', accent: '#f6c844' },
      { id: 'pony', label: '高馬尾', color: '#2f2d36', accent: '#4cb8a9' },
      { id: 'bun', label: '丸子頭', color: '#8a442e', accent: '#f3b744' }
    ],
    outfit: [
      { id: 'stripe', label: '條紋衣', color: '#ee7b46' },
      { id: 'dress', label: '連身裙', color: '#e67898' },
      { id: 'elephant', label: '大象裝', color: '#89a9c4' },
      { id: 'robot', label: '機器人', color: '#8cb2be' }
    ],
    shoes: [
      { id: 'red', label: '紅布鞋', color: '#e05850' },
      { id: 'blue', label: '藍球鞋', color: '#4280d4' },
      { id: 'boots', label: '黃雨靴', color: '#f2bc33' },
      { id: 'sandals', label: '粉涼鞋', color: '#ec82aa' }
    ]
  };

  const SCROLL_GAMES = [
    { id: 'farm', label: '農場', bg: '#e9f6e4' },
    { id: 'veggie', label: '蔬菜', bg: '#fff3df' },
    { id: 'alpha', label: '字母', bg: '#e7f2ff' },
    { id: 'blocks', label: '積木', bg: '#ffecec' },
    { id: 'star', label: '星星', bg: '#2c3d63', dark: true },
    { id: 'dino', label: '恐龍', bg: '#e6f5ec' },
    { id: 'rocket', label: '火箭', bg: '#e5eefb' },
    { id: 'puzzle', label: '拼圖', bg: '#f6ebfa' }
  ];

  const TABS = [
    {
      key: 'reading', label: '閱讀', color: '#e87964', soft: '#fff1ed',
      cards: [
        { id: 'book', label: '書', bg: '#ffe9e3' },
        { id: 'alpha', label: '字母', bg: '#fff3da' },
        { id: 'story', label: '故事', bg: '#f6e7f7' }
      ]
    },
    {
      key: 'math', label: '數學', color: '#4a90d6', soft: '#edf5fd',
      cards: [
        { id: 'num', label: '數字', bg: '#e3f0ff' },
        { id: 'count', label: '積木數一數', bg: '#e8f7f3' },
        { id: 'shape', label: '形狀', bg: '#fff2df' }
      ]
    },
    {
      key: 'science', label: '科學', color: '#4ba66a', soft: '#ecf8f0',
      cards: [
        { id: 'mag', label: '放大鏡', bg: '#e6f6ec' },
        { id: 'plant', label: '植物', bg: '#eef8de' },
        { id: 'star', label: '星星', bg: '#2c3d63', dark: true }
      ]
    },
    {
      key: 'build', label: '建築', color: '#e4a330', soft: '#fff7e4',
      cards: [
        { id: 'farm', label: '農場', bg: '#e9f6e4' },
        { id: 'house', label: '房子', bg: '#fff0dd' },
        { id: 'bridge', label: '橋', bg: '#e4f3fc' }
      ]
    }
  ];

  // --- Audio helper (uses ctx.audio when compatible, else Web Audio API) ---
  let muted = Boolean(ctx.audio && ctx.audio.muted);
  let audioCtx = null;

  function ensureAudioCtx() {
    if (muted) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { audioCtx = new AC(); } catch { return null; }
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function tone(freq1, freq2, dur, type = 'sine', gainPeak = 0.08, delay = 0) {
    const ac = ensureAudioCtx();
    if (!ac) return;
    const t0 = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq1, t0);
    if (freq2 !== freq1) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq2), t0 + dur);
    }
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(gainPeak, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function sfx(kind) {
    if (muted) return;
    if (ctx.audio && typeof ctx.audio[kind] === 'function') {
      try { ctx.audio[kind](); return; } catch {}
    }
    if (kind === 'click') tone(560, 240, 0.055, 'triangle', 0.08);
    else if (kind === 'pop') tone(340, 680, 0.09, 'sine', 0.09);
    else if (kind === 'scroll') tone(380, 450, 0.05, 'sine', 0.06);
    else if (kind === 'ding') {
      tone(880, 880, 0.24, 'sine', 0.08);
      tone(1320, 1320, 0.26, 'sine', 0.05, 0.02);
    } else if (kind === 'wrong') {
      tone(320, 260, 0.14, 'triangle', 0.06);
    } else if (kind === 'win') {
      tone(523.25, 523.25, 0.16, 'sine', 0.07, 0);
      tone(659.25, 659.25, 0.16, 'sine', 0.07, 0.09);
      tone(783.99, 783.99, 0.18, 'sine', 0.07, 0.18);
      tone(1046.5, 1046.5, 0.3, 'sine', 0.08, 0.27);
    }
  }

  // --- Lab state ---
  let step = 1;
  let phase = 'guess';
  let guessPicked = { 1: null, 2: null, 3: null };
  let avatar = { skin: null, hair: null, outfit: null, shoes: null };
  let chosen = new Set();
  let activeCat = 'skin';
  let kbOptIdx = 0;

  let page = 0;
  let scrollOffset = 0;
  let targetOffset = 0;
  let seenCards = new Set();
  let seenAll = false;

  let tab = 'reading';
  let tabsSeen = new Set();
  let farmOpened = false;
  let showFarm = false;

  // Layout & animation state
  let w = 640;
  let h = 400;
  let dpr = 1;
  let wide = true;
  let simTime = 0;
  let lastTickMs = performance.now();
  let destroyed = false;

  let avatarBounce = 0;
  let cardBounce = {};
  let cursor = { x: 320, y: 200, tx: 320, ty: 200, scale: 1, inside: false, auto: false };
  let ripples = [];
  let sparkles = [];
  let hitBoxes = [];
  let screenRect = { x: 0, y: 0, w: 300, h: 200 };
  let scrollGeom = { vpX: 0, vpY: 0, vpW: 200, vpH: 120, cardW: 80, cardH: 120, gap: 8, stride: 88, maxOffset: 300, pages: [0, 176, 352, 480] };

  // Pointer drag state (Step 2)
  let drag = { active: false, pointerId: null, startX: 0, startY: 0, startOffset: 0, moved: false };

  // Demo queue (purely driven by onTick)
  let demo = { active: false, actions: [], timer: 0 };

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  function rr(x, y, rw, rh, r) {
    const rad = Math.min(r, rw / 2, rh / 2);
    g.beginPath();
    g.moveTo(x + rad, y);
    g.arcTo(x + rw, y, x + rw, y + rh, rad);
    g.arcTo(x + rw, y + rh, x, y + rh, rad);
    g.arcTo(x, y + rh, x, y, rad);
    g.arcTo(x, y, x + rw, y, rad);
    g.closePath();
  }

  function spawnRipple(x, y) {
    ripples.push({ x, y, r: 4, a: 0.75 });
  }

  function spawnSparkles(x, y, count = 8, spread = 42) {
    if (reducedMotion && count > 4) count = 4;
    const cols = ['#ffd24c', '#ff8b78', '#5ccab8', '#73b3f5', '#ffffff'];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = (reducedMotion ? 16 : 38) + Math.random() * spread;
      sparkles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (reducedMotion ? 0 : 12),
        life: 0,
        maxLife: 0.55 + Math.random() * 0.35,
        size: 4 + Math.random() * 4,
        color: cols[i % cols.length]
      });
    }
  }

  function getScrollGeom(sr) {
    const headerH = wide ? 36 : 28;
    const dotAreaH = wide ? 36 : 28;
    const arrowW = Math.max(44, Math.min(54, Math.round(sr.w * 0.12)));
    const innerPad = 6;
    const vpX = sr.x + arrowW + innerPad;
    const vpW = Math.max(150, sr.w - (arrowW + innerPad) * 2);
    const vpY = sr.y + headerH + (wide ? 16 : 8);
    const vpH = Math.max(118, sr.h - headerH - dotAreaH - (wide ? 22 : 12));
    const gap = wide ? 12 : 8;
    const cardW = (vpW - gap * 2) / 2.45;
    const cardH = Math.min(vpH - 6, wide ? 198 : 148);
    const stride = cardW + gap;
    const totalW = SCROLL_GAMES.length * cardW + (SCROLL_GAMES.length - 1) * gap;
    const maxOffset = Math.max(0, totalW - vpW);
    const pages = [0, Math.min(maxOffset, 2 * stride), Math.min(maxOffset, 4 * stride), maxOffset];
    return { headerH, dotAreaH, arrowW, vpX, vpY, vpW, vpH, cardW, cardH, gap, stride, maxOffset, pages };
  }

  function updateLayout() {
    const rect = canvas.parentElement.getBoundingClientRect();
    w = clamp(Math.round(rect.width || 640), 280, 800);
    wide = w >= 560;
    const aspect = wide ? 1.6 : 1.1;
    h = clamp(Math.round(w / aspect), 240, 480);
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    labEl.classList.toggle('is-wide', wide);
    canvas.style.height = h + 'px';
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);

    // Compute monitor inner screen rect
    const monW = wide ? Math.min(w * (w >= 650 ? 0.72 : 0.76), 560) : w - 10;
    const monH = wide ? h - 56 : h - 38;
    const monX = (w - monW) / 2;
    const monY = wide ? 18 : 10;
    const bezel = wide ? 11 : 6;
    const chin = wide ? 18 : 11;
    screenRect = {
      monX, monY, monW, monH, bezel, chin,
      x: monX + bezel,
      y: monY + bezel,
      w: monW - bezel * 2,
      h: monH - bezel - chin
    };
    scrollGeom = getScrollGeom(screenRect);
    targetOffset = scrollGeom.pages[page] || 0;
    if (!drag.active && Math.abs(scrollOffset - targetOffset) > scrollGeom.maxOffset) {
      scrollOffset = targetOffset;
    }
    if (!cursor.inside && !cursor.auto) {
      cursor.x = cursor.tx = screenRect.x + screenRect.w * 0.56;
      cursor.y = cursor.ty = screenRect.y + screenRect.h * 0.52;
    }
    draw();
  }

  // --- UI sync ---
  function updateUI() {
    tabBtns.forEach((btn) => {
      const n = Number(btn.dataset.step);
      const act = n === step;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-selected', act ? 'true' : 'false');
    });
    muteBtn.textContent = muted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-label', muted ? '開啟聲音' : '靜音');

    prevBtn.disabled = step <= 1;
    nextBtn.disabled = step >= 3;

    const def = STEPS[step];
    const picked = guessPicked[step];
    const isCorrect = picked === def.correct;

    if (phase === 'guess') {
      phaseTagEl.textContent = '先猜一猜';
      phaseTagEl.classList.remove('is-result');
      line1El.textContent = def.question;
      line2El.hidden = true;
      quoteEl.hidden = true;
      opsEl.hidden = true;
      secsEl.hidden = true;

      choicesEl.hidden = false;
      choicesEl.innerHTML = '';
      def.choices.forEach((text, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (picked === i ? ' is-selected' : '');
        b.textContent = text;
        b.addEventListener('click', () => handleGuess(i), { signal });
        choicesEl.appendChild(b);
      });
    } else if (phase === 'play') {
      phaseTagEl.textContent = '動手試試看';
      phaseTagEl.classList.remove('is-result');
      if (step === 1) {
        line1El.textContent = '點上方類別，再點喜歡的圖片！';
        line2El.textContent = '四類都選好就完成囉。（已選 ' + chosen.size + ' / 4）';
      } else if (step === 2) {
        line1El.textContent = '點旁邊的大箭頭，或左右拖曳！';
        line2El.textContent = '看完 8 張遊戲圖片。（已看 ' + seenCards.size + ' / 8）';
      } else {
        if (showFarm && tabsSeen.size < 4) {
          line1El.textContent = '打開農場囉！點「← 返回分頁」，';
          line2El.textContent = '把四個分頁都看一看。（已看 ' + tabsSeen.size + ' / 4）';
        } else if (tabsSeen.size < 4) {
          line1El.textContent = '點上方四個彩色分頁標籤！';
          line2El.textContent = '（已看 ' + tabsSeen.size + ' / 4）';
        } else if (tab !== 'build') {
          line1El.textContent = '都看過囉！點「建築」分頁標籤，';
          line2El.textContent = '再打開裡面的「農場」圖片。';
        } else {
          line1El.textContent = '太棒了！點「農場」圖片，';
          line2El.textContent = '打開遊戲開場畫面。';
        }
      }
      line2El.hidden = false;
      quoteEl.hidden = true;
      opsEl.hidden = false;
      secsEl.hidden = false;
      demoBtn.disabled = demo.active;

      // Show picked choice reminder (disabled) so selection stays visible
      choicesEl.innerHTML = '';
      if (picked !== null) {
        choicesEl.hidden = false;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice is-selected';
        b.textContent = def.choices[picked];
        b.disabled = true;
        choicesEl.appendChild(b);
      } else {
        choicesEl.hidden = true;
      }
    } else {
      phaseTagEl.textContent = '看結果';
      phaseTagEl.classList.add('is-result');
      line1El.textContent = picked === null || isCorrect ? def.resRight : def.resWrong;
      line2El.textContent = def.resFound;
      line2El.hidden = false;
      quoteEl.textContent = def.quote;
      quoteEl.hidden = false;
      choicesEl.hidden = true;
      choicesEl.innerHTML = '';
      opsEl.hidden = true;
      secsEl.hidden = false;
    }
  }

  // --- Actions ---
  function stopDemo() {
    demo.active = false;
    demo.actions = [];
    demo.timer = 0;
    cursor.auto = false;
    demoBtn.disabled = false;
  }

  function handleGuess(idx) {
    guessPicked[step] = idx;
    if (idx === STEPS[step].correct) {
      sfx('ding');
      spawnSparkles(screenRect.x + screenRect.w / 2, screenRect.y + screenRect.h / 2, 10, 48);
    } else {
      sfx('wrong');
    }
    phase = 'play';
    if (step === 3) {
      tabsSeen.add(tab);
    }
    if (step === 2) {
      markVisibleCards();
    }
    updateUI();
    draw();
  }

  function setStep(n, skipReset = false) {
    stopDemo();
    step = clamp(Math.round(Number(n) || 1), 1, 3);
    drag.active = false;
    if (!skipReset) {
      phase = guessPicked[step] === null ? 'guess' : 'play';
      if (step === 1 && chosen.size === 4) phase = 'result';
      if (step === 2 && seenAll) phase = 'result';
      if (step === 3 && tabsSeen.size === 4 && farmOpened) phase = 'result';
    }
    if (step === 2) {
      scrollOffset = scrollGeom.pages[page] || 0;
      targetOffset = scrollOffset;
      if (phase !== 'guess') markVisibleCards();
    }
    if (step === 3 && phase !== 'guess') {
      tabsSeen.add(tab);
    }
    updateUI();
    draw();
  }

  function retryStep() {
    stopDemo();
    drag.active = false;
    if (step === 1) {
      avatar = { skin: null, hair: null, outfit: null, shoes: null };
      chosen = new Set();
      activeCat = 'skin';
      kbOptIdx = 0;
    } else if (step === 2) {
      page = 0;
      scrollOffset = 0;
      targetOffset = 0;
      seenCards = new Set();
      seenAll = false;
    } else {
      tab = 'reading';
      tabsSeen = new Set(['reading']);
      farmOpened = false;
      showFarm = false;
    }
    phase = 'play';
    if (step === 2) markVisibleCards();
    sfx('click');
    updateUI();
    draw();
  }

  function selectAvatarPart(catKey, optId, fxX, fxY) {
    avatar[catKey] = optId;
    chosen.add(catKey);
    avatarBounce = 1;
    sfx('pop');
    if (fxX != null) {
      spawnRipple(fxX, fxY);
      spawnSparkles(fxX, fxY, 6, 28);
    }
    // Sparkle on avatar too
    spawnSparkles(screenRect.x + screenRect.w * (wide ? 0.23 : 0.17), screenRect.y + screenRect.h * 0.56, 8, 36);
    if (chosen.size === 4 && phase !== 'result') {
      phase = 'result';
      stopDemo();
      sfx('win');
    }
    updateUI();
  }

  function markVisibleCards() {
    const sg = scrollGeom;
    for (let i = 0; i < SCROLL_GAMES.length; i++) {
      const cx = sg.vpX + i * sg.stride - scrollOffset;
      const visW = Math.max(0, Math.min(cx + sg.cardW, sg.vpX + sg.vpW) - Math.max(cx, sg.vpX));
      if (visW >= sg.cardW * 0.65) {
        seenCards.add(i);
      }
    }
    if (seenCards.size === SCROLL_GAMES.length) {
      seenAll = true;
    }
  }

  function scrollToPage(p) {
    const np = clamp(p, 0, scrollGeom.pages.length - 1);
    if (np === page && Math.abs(targetOffset - scrollGeom.pages[np]) < 1) {
      sfx('click');
      return;
    }
    page = np;
    targetOffset = scrollGeom.pages[page];
    sfx('scroll');
    updateUI();
  }

  function selectTab(tabKey, fxX, fxY) {
    tab = tabKey;
    showFarm = false;
    tabsSeen.add(tabKey);
    sfx('click');
    if (fxX != null) spawnRipple(fxX, fxY);
    if (tabsSeen.size === 4 && farmOpened && phase !== 'result') {
      tab = 'build';
      showFarm = true;
      phase = 'result';
      stopDemo();
      sfx('win');
      spawnSparkles(screenRect.x + screenRect.w / 2, screenRect.y + screenRect.h * 0.45, 14, 65);
    }
    updateUI();
  }

  function openFarm(fxX, fxY) {
    farmOpened = true;
    showFarm = true;
    tabsSeen.add('build');
    sfx('ding');
    if (fxX != null) spawnRipple(fxX, fxY);
    spawnSparkles(screenRect.x + screenRect.w / 2, screenRect.y + screenRect.h * 0.42, 16, 72);
    if (tabsSeen.size === 4 && phase !== 'result') {
      phase = 'result';
      stopDemo();
      sfx('win');
    }
    updateUI();
  }

  function findHitBox(id) {
    return hitBoxes.find((b) => b.id === id) || null;
  }

  function startDemo() {
    if (phase === 'guess') {
      guessPicked[step] = STEPS[step].correct;
      phase = 'play';
      if (step === 3) tabsSeen.add(tab);
      if (step === 2) markVisibleCards();
    }
    stopDemo();
    const queue = [];
    if (step === 1) {
      const picks = [
        ['skin', 'warm'],
        ['hair', 'bob'],
        ['outfit', 'elephant'],
        ['shoes', 'boots']
      ];
      picks.forEach(([c, oid]) => {
        queue.push({ kind: 'moveCat', cat: c, dur: 0.36 });
        queue.push({ kind: 'pickOpt', cat: c, optId: oid, dur: 0.42 });
      });
    } else if (step === 2) {
      if (seenAll) {
        page = 0; scrollOffset = 0; targetOffset = 0; seenCards = new Set(); seenAll = false;
        markVisibleCards();
      }
      for (let p = page + 1; p <= 3; p++) {
        queue.push({ kind: 'moveRight', dur: 0.35 });
        queue.push({ kind: 'goPage', page: p, dur: 0.55 });
      }
      if (queue.length === 0) {
        queue.push({ kind: 'goPage', page: 3, dur: 0.25 });
      }
    } else {
      const order = ['math', 'science', 'build'];
      order.forEach((tk) => {
        if (!tabsSeen.has(tk) || tk === 'build') {
          queue.push({ kind: 'moveTab', tab: tk, dur: 0.42 });
          queue.push({ kind: 'openTab', tab: tk, dur: 0.5 });
        }
      });
      queue.push({ kind: 'moveCard', card: 'farm', dur: 0.45 });
      queue.push({ kind: 'openFarm', dur: 0.2 });
    }
    demo = { active: true, actions: queue, timer: 0 };
    cursor.auto = true;
    updateUI();
  }

  function stepDemo(dt) {
    if (!demo.active || demo.actions.length === 0) return;
    const act = demo.actions[0];
    // Update cursor target each tick
    let hb = null;
    if (act.kind === 'moveCat') hb = findHitBox('cat:' + act.cat);
    else if (act.kind === 'pickOpt') hb = findHitBox('opt:' + act.optId);
    else if (act.kind === 'moveRight' || act.kind === 'goPage') hb = findHitBox('arrow:right');
    else if (act.kind === 'moveTab' || act.kind === 'openTab') hb = findHitBox('tab:' + act.tab);
    else if (act.kind === 'moveCard' || act.kind === 'openFarm') hb = findHitBox('card:farm');
    if (hb) {
      cursor.tx = hb.x + hb.w / 2;
      cursor.ty = hb.y + hb.h / 2;
    }

    demo.timer += dt;
    if (demo.timer >= act.dur) {
      demo.timer = 0;
      demo.actions.shift();
      cursor.scale = 0.78;
      if (act.kind === 'moveCat') {
        activeCat = act.cat;
        sfx('click');
        if (hb) spawnRipple(hb.x + hb.w / 2, hb.y + hb.h / 2);
      } else if (act.kind === 'pickOpt') {
        selectAvatarPart(act.cat, act.optId, hb ? hb.x + hb.w / 2 : cursor.x, hb ? hb.y + hb.h / 2 : cursor.y);
      } else if (act.kind === 'goPage') {
        scrollToPage(act.page);
        if (hb) spawnRipple(hb.x + hb.w / 2, hb.y + hb.h / 2);
      } else if (act.kind === 'openTab') {
        selectTab(act.tab, hb ? hb.x + hb.w / 2 : cursor.x, hb ? hb.y + hb.h / 2 : cursor.y);
      } else if (act.kind === 'openFarm') {
        openFarm(hb ? hb.x + hb.w / 2 : cursor.x, hb ? hb.y + hb.h / 2 : cursor.y);
      }
      if (demo.actions.length === 0) {
        stopDemo();
        updateUI();
      }
    }
  }

  // --- Drawing helpers ---
  function drawBackground() {
    // Warm cream-mint library wall
    const wall = g.createLinearGradient(0, 0, 0, h);
    wall.addColorStop(0, '#f8f2e4');
    wall.addColorStop(0.65, '#edf2ec');
    wall.addColorStop(1, '#dfe9e6');
    g.fillStyle = wall;
    g.fillRect(0, 0, w, h);

    if (wide) {
      // Sunlit window on upper-left wall
      const winX = 14, winY = 20, winW = Math.max(70, (w - screenRect.monW) / 2 - 22), winH = Math.round(h * 0.44);
      rr(winX, winY, winW, winH, 8);
      const sky = g.createLinearGradient(winX, winY, winX, winY + winH);
      sky.addColorStop(0, '#b5e3f8');
      sky.addColorStop(1, '#eef8fc');
      g.fillStyle = sky;
      g.fill();
      g.save();
      g.clip();
      // Drifting cloud
      const cx = winX + ((simTime * 11) % (winW + 60)) - 30;
      g.fillStyle = 'rgba(255,255,255,0.9)';
      g.beginPath();
      g.arc(cx, winY + winH * 0.34, 12, 0, Math.PI * 2);
      g.arc(cx + 12, winY + winH * 0.3, 14, 0, Math.PI * 2);
      g.arc(cx + 25, winY + winH * 0.36, 10, 0, Math.PI * 2);
      g.fill();
      // Swaying distant tree tops
      const sway = Math.sin(simTime * 1.4) * 2.2;
      g.fillStyle = '#97ca8d';
      g.beginPath();
      g.arc(winX + winW * 0.25 + sway, winY + winH - 2, 26, Math.PI, 0);
      g.arc(winX + winW * 0.78 - sway, winY + winH, 32, Math.PI, 0);
      g.fill();
      g.restore();
      g.strokeStyle = '#c49a6d';
      g.lineWidth = 4;
      rr(winX, winY, winW, winH, 8);
      g.stroke();
      g.beginPath();
      g.moveTo(winX + winW / 2, winY);
      g.lineTo(winX + winW / 2, winY + winH);
      g.moveTo(winX, winY + winH * 0.56);
      g.lineTo(winX + winW, winY + winH * 0.56);
      g.stroke();

      // Bookshelf on upper-right wall
      const shW = Math.max(66, (w - screenRect.monW) / 2 - 20);
      const shX = w - shW - 12;
      const shY = 22;
      const shH = Math.round(h * 0.48);
      rr(shX, shY, shW, shH, 6);
      g.fillStyle = '#a87c52';
      g.fill();
      g.fillStyle = '#8b633f';
      const rows = 2;
      const rowH = (shH - 18) / rows;
      const bookCols = ['#e67e6a', '#5da5c8', '#f2bd4e', '#75b57c', '#b788cb', '#ea9a60'];
      for (let r = 0; r < rows; r++) {
        const ry = shY + 6 + r * (rowH + 6);
        g.fillStyle = '#735032';
        g.fillRect(shX + 5, ry, shW - 10, rowH);
        let bx = shX + 8;
        let idx = r * 3;
        while (bx < shX + shW - 18) {
          const bw = 9 + ((idx * 5) % 6);
          const bh = rowH * (0.64 + ((idx * 7) % 28) / 100);
          g.fillStyle = bookCols[idx % bookCols.length];
          rr(bx, ry + rowH - bh, bw, bh, 2);
          g.fill();
          g.fillStyle = 'rgba(255,255,255,0.35)';
          g.fillRect(bx + 1, ry + rowH - bh + 6, bw - 2, 2);
          bx += bw + 3;
          idx++;
        }
      }
      // Little potted plant on top of bookshelf
      const px = shX + shW * 0.52;
      const py = shY;
      const leafSway = Math.sin(simTime * 1.8) * 1.8;
      g.fillStyle = '#d97f5c';
      rr(px - 11, py - 14, 22, 14, 3);
      g.fill();
      g.fillStyle = '#5ea86b';
      g.beginPath();
      g.ellipse(px - 6 + leafSway, py - 21, 7, 4, -0.5, 0, Math.PI * 2);
      g.ellipse(px + 6 + leafSway, py - 20, 7, 4, 0.5, 0, Math.PI * 2);
      g.fill();
    }

    // Wooden desk surface at bottom
    const deskY = screenRect.monY + screenRect.monH + (wide ? 6 : 8);
    const desk = g.createLinearGradient(0, deskY, 0, h);
    desk.addColorStop(0, '#dcba8e');
    desk.addColorStop(0.2, '#cfa472');
    desk.addColorStop(1, '#b68654');
    g.fillStyle = desk;
    g.fillRect(0, deskY, w, h - deskY);
    g.fillStyle = '#efd2aa';
    g.fillRect(0, deskY, w, 3);

    // Subtle desk wood grain
    g.strokeStyle = 'rgba(130,86,44,0.12)';
    g.lineWidth = 1.5;
    for (let i = 0; i < 4; i++) {
      const gy = deskY + 12 + i * 10;
      g.beginPath();
      g.moveTo(0, gy);
      g.bezierCurveTo(w * 0.3, gy + (i % 2 ? 3 : -2), w * 0.7, gy + (i % 2 ? -2 : 3), w, gy);
      g.stroke();
    }
  }

  function drawChibiPerson(cx, cy, s, isDad) {
    const bob = reducedMotion ? 0 : Math.sin(simTime * 2.1 + (isDad ? 1.4 : 0)) * 2 * s;
    const blinkCycle = (simTime + (isDad ? 1.7 : 0)) % 4.1;
    const isBlink = blinkCycle > 3.92;

    g.save();
    g.translate(cx, cy + bob);
    g.scale(s, s);

    if (!isDad) {
      // Hannah: back dark brown wavy shoulder hair
      g.fillStyle = '#4e3222';
      g.beginPath();
      g.ellipse(0, -16, 26, 24, 0, 0, Math.PI * 2);
      g.fill();
      g.beginPath();
      g.arc(-20, 4, 11, 0, Math.PI * 2);
      g.arc(20, 4, 11, 0, Math.PI * 2);
      g.fill();

      // Shoulders + orange striped T-shirt
      g.fillStyle = '#ee7b46';
      rr(-22, 12, 44, 34, 14);
      g.fill();
      g.fillStyle = '#fff0d3';
      g.fillRect(-20, 21, 40, 5);
      g.fillRect(-21, 31, 42, 5);

      // Head
      g.fillStyle = '#f5ca9f';
      g.beginPath();
      g.arc(0, -10, 21, 0, Math.PI * 2);
      g.fill();

      // Front hair bangs
      g.fillStyle = '#4e3222';
      g.beginPath();
      g.arc(0, -16, 21.5, Math.PI * 1.02, Math.PI * 1.98);
      g.lineTo(14, -10);
      g.quadraticCurveTo(6, -18, 0, -11);
      g.quadraticCurveTo(-8, -18, -16, -9);
      g.closePath();
      g.fill();

      // Yellow headband
      g.strokeStyle = '#f6c943';
      g.lineWidth = 5;
      g.lineCap = 'round';
      g.beginPath();
      g.arc(0, -13, 19.5, Math.PI * 1.15, Math.PI * 1.85);
      g.stroke();

      // Eyes + cheeks + smile
      drawFaceFeatures(0, -8, isBlink, false);
    } else {
      // Dad: light blue shirt shoulders
      g.fillStyle = '#8cc2e4';
      rr(-25, 13, 50, 38, 15);
      g.fill();
      g.fillStyle = '#eaf6fc';
      g.beginPath();
      g.moveTo(-8, 13); g.lineTo(0, 23); g.lineTo(8, 13);
      g.closePath();
      g.fill();

      // Head
      g.fillStyle = '#ecc098';
      g.beginPath();
      g.arc(0, -10, 21.5, 0, Math.PI * 2);
      g.fill();

      // Short black hair
      g.fillStyle = '#2d2d34';
      g.beginPath();
      g.arc(0, -15, 22, Math.PI * 0.96, Math.PI * 2.04);
      g.quadraticCurveTo(14, -22, 6, -17);
      g.quadraticCurveTo(0, -23, -8, -16);
      g.quadraticCurveTo(-16, -21, -21, -13);
      g.fill();

      // Short beard chin
      g.fillStyle = 'rgba(45,45,52,0.72)';
      g.beginPath();
      g.arc(0, -4, 17, 0.25, Math.PI - 0.25);
      g.arc(0, -1, 14, Math.PI - 0.4, 0.4, true);
      g.closePath();
      g.fill();

      // Eyes + round glasses
      drawFaceFeatures(0, -9, isBlink, true);
      g.strokeStyle = '#364449';
      g.lineWidth = 2;
      g.beginPath();
      g.arc(-7.5, -9, 6.2, 0, Math.PI * 2);
      g.stroke();
      g.beginPath();
      g.arc(7.5, -9, 6.2, 0, Math.PI * 2);
      g.stroke();
      g.beginPath();
      g.moveTo(-1.3, -9); g.lineTo(1.3, -9);
      g.stroke();
    }
    g.restore();
  }

  function drawFaceFeatures(x, y, isBlink, isDad) {
    if (isBlink) {
      g.strokeStyle = '#2c221d';
      g.lineWidth = 2;
      g.beginPath();
      g.arc(x - 7.5, y, 3, 0.2, Math.PI - 0.2);
      g.stroke();
      g.beginPath();
      g.arc(x + 7.5, y, 3, 0.2, Math.PI - 0.2);
      g.stroke();
    } else {
      g.fillStyle = '#2b201c';
      g.beginPath();
      g.arc(x - 7.5, y, 2.7, 0, Math.PI * 2);
      g.arc(x + 7.5, y, 2.7, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(x - 8.3, y - 0.9, 1, 0, Math.PI * 2);
      g.arc(x + 6.7, y - 0.9, 1, 0, Math.PI * 2);
      g.fill();
    }
    if (!isDad) {
      g.fillStyle = 'rgba(242,140,130,0.45)';
      g.beginPath();
      g.ellipse(x - 12, y + 5, 4, 2.4, 0, 0, Math.PI * 2);
      g.ellipse(x + 12, y + 5, 4, 2.4, 0, 0, Math.PI * 2);
      g.fill();
    }
    g.strokeStyle = '#7a4534';
    g.lineWidth = 1.8;
    g.lineCap = 'round';
    g.beginPath();
    g.arc(x, y + 4.5, 4.2, 0.15 * Math.PI, 0.85 * Math.PI);
    g.stroke();
  }

  function drawMonitorFrame() {
    const sr = screenRect;
    const midX = sr.monX + sr.monW / 2;
    const standTop = sr.monY + sr.monH - 4;
    const standBot = standTop + (wide ? 28 : 16);

    // Desk shadow
    g.fillStyle = 'rgba(60,40,20,0.22)';
    g.beginPath();
    g.ellipse(midX, standBot + 4, wide ? 68 : 48, 8, 0, 0, Math.PI * 2);
    g.fill();

    // Stand neck
    const neckGrad = g.createLinearGradient(midX - 24, standTop, midX + 24, standTop);
    neckGrad.addColorStop(0, '#c8d6d7');
    neckGrad.addColorStop(0.5, '#eaf1f1');
    neckGrad.addColorStop(1, '#bccbcd');
    g.fillStyle = neckGrad;
    rr(midX - (wide ? 24 : 18), standTop, wide ? 48 : 36, standBot - standTop, 4);
    g.fill();

    // Stand oval base
    g.fillStyle = '#dde7e7';
    g.strokeStyle = '#bccbcd';
    g.lineWidth = 1.5;
    g.beginPath();
    g.ellipse(midX, standBot, wide ? 56 : 40, wide ? 9 : 6, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    // Outer monitor shell
    g.save();
    g.shadowColor = 'rgba(30,52,54,0.16)';
    g.shadowBlur = 14;
    g.shadowOffsetY = 6;
    const bezelGrad = g.createLinearGradient(sr.monX, sr.monY, sr.monX, sr.monY + sr.monH);
    bezelGrad.addColorStop(0, '#f4f8f8');
    bezelGrad.addColorStop(1, '#dce7e8');
    g.fillStyle = bezelGrad;
    rr(sr.monX, sr.monY, sr.monW, sr.monH, wide ? 16 : 12);
    g.fill();
    g.restore();

    g.strokeStyle = '#bed0d2';
    g.lineWidth = 2;
    rr(sr.monX, sr.monY, sr.monW, sr.monH, wide ? 16 : 12);
    g.stroke();

    // Power LED & tiny camera dot
    g.fillStyle = '#48b878';
    g.beginPath();
    g.arc(sr.monX + sr.monW - 18, sr.monY + sr.monH - sr.chin / 2, 3, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#6c8588';
    g.beginPath();
    g.arc(midX, sr.monY + sr.bezel / 2, 2.2, 0, Math.PI * 2);
    g.fill();

    // Inner screen background
    rr(sr.x, sr.y, sr.w, sr.h, 8);
    g.fillStyle = '#f8fbfb';
    g.fill();
    g.strokeStyle = '#c8dadb';
    g.lineWidth = 1.5;
    g.stroke();
  }

  function drawScreenHeader(title, rightText) {
    const sr = screenRect;
    const hh = wide ? 36 : 28;
    g.save();
    rr(sr.x, sr.y, sr.w, hh, 8);
    g.fillStyle = '#e6f5f7';
    g.fill();
    g.fillRect(sr.x, sr.y + hh - 8, sr.w, 8);
    g.strokeStyle = '#cde3e6';
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(sr.x, sr.y + hh);
    g.lineTo(sr.x + sr.w, sr.y + hh);
    g.stroke();

    // 3 pastel window dots (wide only to avoid crowding title on 320px)
    if (wide) {
      const dots = ['#f28c7d', '#f5c74c', '#5dc28b'];
      dots.forEach((c, i) => {
        g.fillStyle = c;
        g.beginPath();
        g.arc(sr.x + 16 + i * 14, sr.y + hh / 2, 4.5, 0, Math.PI * 2);
        g.fill();
      });
    }

    g.fillStyle = '#1f555c';
    g.font = `700 ${wide ? 16 : 15}px ${FONT}`;
    g.textBaseline = 'middle';
    g.textAlign = wide ? 'center' : 'left';
    g.fillText(title, wide ? sr.x + sr.w / 2 : sr.x + 10, sr.y + hh / 2 + 1);

    if (rightText) {
      g.textAlign = 'right';
      g.fillStyle = '#2d6870';
      g.font = `700 15px ${FONT}`;
      g.fillText(rightText, sr.x + sr.w - 10, sr.y + hh / 2 + 1);
    }
    g.restore();
    return hh;
  }

  // --- Full Avatar Drawing (Step 1) ---
  function drawAvatar(cx, cy, scale) {
    const skinObj = AVATAR_OPTS.skin.find((o) => o.id === avatar.skin);
    const hairObj = AVATAR_OPTS.hair.find((o) => o.id === avatar.hair);
    const outObj = AVATAR_OPTS.outfit.find((o) => o.id === avatar.outfit);
    const shoeObj = AVATAR_OPTS.shoes.find((o) => o.id === avatar.shoes);

    const bounce = reducedMotion ? 0 : Math.sin(avatarBounce * Math.PI) * 0.1;
    const breath = reducedMotion ? 0 : Math.sin(simTime * 2.2) * 1.6;
    const isBlink = (simTime % 3.8) > 3.63;

    const skinCol = skinObj ? skinObj.fill : '#cdd7d8';
    const skinShade = skinObj ? skinObj.shade : '#bac5c7';

    g.save();
    g.translate(cx, cy + breath);
    g.scale(scale * (1 + bounce * 0.6), scale * (1 - bounce * 0.35));

    // Soft ground shadow
    g.fillStyle = 'rgba(31,85,92,0.12)';
    g.beginPath();
    g.ellipse(0, 62, 30, 8, 0, 0, Math.PI * 2);
    g.fill();

    // Back hair layer
    if (hairObj) {
      g.fillStyle = hairObj.color;
      if (hairObj.id === 'twin') {
        g.beginPath();
        g.ellipse(-34, -22, 13, 21, 0.25, 0, Math.PI * 2);
        g.ellipse(34, -22, 13, 21, -0.25, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = hairObj.accent;
        g.beginPath();
        g.arc(-25, -34, 5.5, 0, Math.PI * 2);
        g.arc(25, -34, 5.5, 0, Math.PI * 2);
        g.fill();
      } else if (hairObj.id === 'bob') {
        g.beginPath();
        g.ellipse(0, -24, 34, 30, 0, 0, Math.PI * 2);
        g.fill();
        g.beginPath();
        g.arc(-27, -2, 13, 0, Math.PI * 2);
        g.arc(27, -2, 13, 0, Math.PI * 2);
        g.fill();
      } else if (hairObj.id === 'pony') {
        g.beginPath();
        g.ellipse(26, -34, 14, 22, 0.45, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = hairObj.accent;
        g.beginPath();
        g.ellipse(16, -46, 8, 6, -0.3, 0, Math.PI * 2);
        g.fill();
      } else if (hairObj.id === 'bun') {
        g.fillStyle = hairObj.color;
        g.beginPath();
        g.arc(0, -56, 15, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = hairObj.accent;
        g.beginPath();
        g.arc(10, -58, 5, 0, Math.PI * 2);
        g.fill();
      }
    }

    // Elephant tail behind body
    if (outObj && outObj.id === 'elephant') {
      g.strokeStyle = '#6f8fa9';
      g.lineWidth = 4;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(18, 30);
      g.quadraticCurveTo(36, 26, 34, 38);
      g.stroke();
    }

    // Legs
    g.fillStyle = skinCol;
    rr(-16, 34, 11, 20, 4);
    g.fill();
    rr(5, 34, 11, 20, 4);
    g.fill();

    // Arms
    g.fillStyle = skinCol;
    g.beginPath();
    g.ellipse(-28, 22, 7, 15, 0.35, 0, Math.PI * 2);
    g.ellipse(28, 22, 7, 15, -0.35, 0, Math.PI * 2);
    g.fill();

    // Shoes
    drawAvatarShoes(shoeObj);

    // Outfit body
    drawAvatarOutfit(outObj);

    // Neck
    g.fillStyle = skinShade;
    g.fillRect(-6, -2, 12, 10);

    // Head
    const headGrad = g.createRadialGradient(-8, -32, 6, 0, -24, 30);
    headGrad.addColorStop(0, skinCol);
    headGrad.addColorStop(1, skinShade);
    g.fillStyle = headGrad;
    g.beginPath();
    g.arc(0, -24, 27, 0, Math.PI * 2);
    g.fill();

    // Ears (unless covered by elephant hood)
    if (!outObj || outObj.id !== 'elephant') {
      g.fillStyle = skinCol;
      g.beginPath();
      g.arc(-26, -22, 5.5, 0, Math.PI * 2);
      g.arc(26, -22, 5.5, 0, Math.PI * 2);
      g.fill();
    }

    // Front hair bangs
    if (hairObj) {
      g.fillStyle = hairObj.color;
      g.beginPath();
      g.arc(0, -28, 27.5, Math.PI * 0.99, Math.PI * 2.01);
      g.lineTo(22, -23);
      g.quadraticCurveTo(10, -32, 0, -22);
      g.quadraticCurveTo(-11, -33, -23, -22);
      g.closePath();
      g.fill();
      if (hairObj.id === 'bob') {
        g.strokeStyle = hairObj.accent;
        g.lineWidth = 5.5;
        g.lineCap = 'round';
        g.beginPath();
        g.arc(0, -26, 25, Math.PI * 1.15, Math.PI * 1.85);
        g.stroke();
      }
    } else {
      // Soft silhouette outline hint
      g.strokeStyle = '#a7b7ba';
      g.setLineDash([4, 4]);
      g.lineWidth = 2;
      g.beginPath();
      g.arc(0, -28, 26, Math.PI * 1.05, Math.PI * 1.95);
      g.stroke();
      g.setLineDash([]);
    }

    // Headgear for Elephant outfit & Robot outfit
    if (outObj && outObj.id === 'elephant') {
      // Floppy big elephant ears
      g.fillStyle = '#7e9fbb';
      g.beginPath();
      g.ellipse(-33, -38, 17, 14, -0.35, 0, Math.PI * 2);
      g.ellipse(33, -38, 17, 14, 0.35, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#f2bcc7';
      g.beginPath();
      g.ellipse(-33, -37, 10, 8, -0.35, 0, Math.PI * 2);
      g.ellipse(33, -37, 10, 8, 0.35, 0, Math.PI * 2);
      g.fill();
      // Elephant hat dome
      g.fillStyle = '#89a9c4';
      g.beginPath();
      g.arc(0, -34, 27, Math.PI * 0.98, Math.PI * 2.02);
      g.quadraticCurveTo(18, -39, 0, -40);
      g.quadraticCurveTo(-18, -39, -27, -34);
      g.closePath();
      g.fill();
      // Cute curling little trunk on forehead
      g.fillStyle = '#9bbad4';
      g.beginPath();
      g.moveTo(-6, -45);
      g.quadraticCurveTo(-1, -63, 12, -55);
      g.quadraticCurveTo(17, -49, 10, -46);
      g.quadraticCurveTo(6, -47, 5, -42);
      g.closePath();
      g.fill();
      // Hat eyes
      g.fillStyle = '#2e4152';
      g.beginPath();
      g.arc(-11, -45, 2.2, 0, Math.PI * 2);
      g.arc(11, -45, 2.2, 0, Math.PI * 2);
      g.fill();
    } else if (outObj && outObj.id === 'robot') {
      // Robot antenna band
      g.strokeStyle = '#5f8794';
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(0, -50); g.lineTo(0, -64);
      g.stroke();
      g.fillStyle = '#f2806d';
      g.beginPath();
      g.arc(0, -66, 6, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#fff5d4';
      g.beginPath();
      g.arc(-2, -68, 2, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#8cb2be';
      rr(-14, -54, 28, 7, 3);
      g.fill();
    }

    // Face
    if (skinObj) {
      drawFaceFeatures(0, -21, isBlink, false);
    } else {
      g.fillStyle = '#8a9b9e';
      g.beginPath();
      g.arc(-8, -21, 2.6, 0, Math.PI * 2);
      g.arc(8, -21, 2.6, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#8a9b9e';
      g.lineWidth = 1.8;
      g.beginPath();
      g.arc(0, -15, 4, 0.2, Math.PI - 0.2);
      g.stroke();
    }

    g.restore();
  }

  function drawAvatarOutfit(outObj) {
    if (!outObj) {
      g.fillStyle = '#c5d1d3';
      rr(-22, 4, 44, 34, 10);
      g.fill();
      return;
    }
    if (outObj.id === 'stripe') {
      g.fillStyle = '#ee7b46';
      rr(-22, 4, 44, 24, 9);
      g.fill();
      g.fillStyle = '#fff0d3';
      g.fillRect(-21, 11, 42, 4.5);
      g.fillRect(-21, 19.5, 42, 4.5);
      g.fillStyle = '#3d7d84';
      rr(-20, 26, 40, 14, 5);
      g.fill();
    } else if (outObj.id === 'dress') {
      g.fillStyle = '#ffffff';
      rr(-21, 4, 42, 16, 8);
      g.fill();
      g.fillStyle = '#e67898';
      g.beginPath();
      g.moveTo(-18, 9); g.lineTo(18, 9); g.lineTo(26, 40); g.lineTo(-26, 40);
      g.closePath();
      g.fill();
      g.fillStyle = '#f8cf5c';
      g.beginPath();
      g.arc(-10, 15, 3, 0, Math.PI * 2);
      g.arc(10, 15, 3, 0, Math.PI * 2);
      g.fill();
    } else if (outObj.id === 'elephant') {
      // Cozy blue-gray elephant onesie
      g.fillStyle = '#89a9c4';
      rr(-24, 4, 48, 36, 14);
      g.fill();
      g.fillStyle = '#d3e2ee';
      g.beginPath();
      g.ellipse(0, 24, 13, 12, 0, 0, Math.PI * 2);
      g.fill();
      // Sleeves
      g.fillStyle = '#7e9fbb';
      g.beginPath();
      g.ellipse(-27, 16, 8, 12, 0.35, 0, Math.PI * 2);
      g.ellipse(27, 16, 8, 12, -0.35, 0, Math.PI * 2);
      g.fill();
    } else if (outObj.id === 'robot') {
      // Boxy silver-teal robot suit
      g.fillStyle = '#8cb2be';
      rr(-25, 4, 50, 34, 7);
      g.fill();
      g.strokeStyle = '#5f8794';
      g.lineWidth = 2;
      g.stroke();
      g.fillStyle = '#dff1f5';
      rr(-16, 11, 32, 18, 4);
      g.fill();
      g.fillStyle = '#f5c74c';
      g.beginPath(); g.arc(-8, 20, 3.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#e8685c';
      g.beginPath(); g.arc(0, 20, 3.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#4fb87d';
      g.beginPath(); g.arc(8, 20, 3.5, 0, Math.PI * 2); g.fill();
      // Shoulder cuffs
      g.fillStyle = '#6f96a3';
      rr(-32, 7, 9, 14, 4); g.fill();
      rr(23, 7, 9, 14, 4); g.fill();
    }
  }

  function drawAvatarShoes(shoeObj) {
    if (!shoeObj) {
      g.fillStyle = '#b4c2c4';
      rr(-20, 50, 17, 11, 5); g.fill();
      rr(3, 50, 17, 11, 5); g.fill();
      return;
    }
    if (shoeObj.id === 'boots') {
      g.fillStyle = '#f2bc33';
      rr(-18, 41, 13, 20, 4); g.fill();
      rr(-21, 52, 18, 10, 5); g.fill();
      rr(5, 41, 13, 20, 4); g.fill();
      rr(3, 52, 18, 10, 5); g.fill();
      g.fillStyle = '#fff3be';
      g.fillRect(-15, 44, 3, 10);
      g.fillRect(8, 44, 3, 10);
    } else if (shoeObj.id === 'sandals') {
      g.fillStyle = '#ec82aa';
      rr(-20, 53, 17, 8, 4); g.fill();
      rr(3, 53, 17, 8, 4); g.fill();
      g.fillStyle = '#fff0f6';
      g.fillRect(-17, 52, 11, 3);
      g.fillRect(6, 52, 11, 3);
    } else {
      g.fillStyle = shoeObj.color;
      rr(-21, 50, 18, 12, 6); g.fill();
      rr(3, 50, 18, 12, 6); g.fill();
      g.fillStyle = '#ffffff';
      rr(-21, 57, 18, 4, 2); g.fill();
      rr(3, 57, 18, 4, 2); g.fill();
    }
  }

  function drawOptionThumb(catKey, opt, cx, cy, s) {
    g.save();
    g.translate(cx, cy);
    g.scale(s, s);
    if (catKey === 'skin') {
      g.fillStyle = opt.fill;
      g.strokeStyle = opt.shade;
      g.lineWidth = 2;
      g.beginPath();
      g.arc(0, 0, 16, 0, Math.PI * 2);
      g.fill();
      g.stroke();
      g.fillStyle = 'rgba(255,255,255,0.45)';
      g.beginPath();
      g.ellipse(-5, -6, 5, 3, -0.4, 0, Math.PI * 2);
      g.fill();
    } else if (catKey === 'hair') {
      g.fillStyle = opt.color;
      if (opt.id === 'twin') {
        g.beginPath();
        g.ellipse(-15, 2, 6, 10, 0.2, 0, Math.PI * 2);
        g.ellipse(15, 2, 6, 10, -0.2, 0, Math.PI * 2);
        g.fill();
        g.beginPath();
        g.arc(0, 0, 12, Math.PI, 0);
        g.fill();
        g.fillStyle = opt.accent;
        g.beginPath(); g.arc(-11, -5, 3.5, 0, Math.PI * 2); g.arc(11, -5, 3.5, 0, Math.PI * 2); g.fill();
      } else if (opt.id === 'bob') {
        g.beginPath(); g.arc(0, 1, 14, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#f5d2b3';
        g.beginPath(); g.arc(0, 4, 9, 0, Math.PI); g.fill();
        g.strokeStyle = opt.accent; g.lineWidth = 4;
        g.beginPath(); g.arc(0, -1, 13, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
      } else if (opt.id === 'pony') {
        g.beginPath(); g.ellipse(12, -2, 7, 11, 0.4, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.arc(-2, 2, 11, Math.PI, 0); g.fill();
        g.fillStyle = opt.accent;
        g.beginPath(); g.arc(6, -6, 4.2, 0, Math.PI * 2); g.fill();
      } else {
        g.beginPath(); g.arc(0, -10, 8, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.arc(0, 4, 12, Math.PI, 0); g.fill();
        g.fillStyle = opt.accent;
        g.beginPath(); g.arc(6, -12, 3, 0, Math.PI * 2); g.fill();
      }
    } else if (catKey === 'outfit') {
      if (opt.id === 'stripe') {
        g.fillStyle = '#ee7b46'; rr(-13, -11, 26, 20, 5); g.fill();
        g.fillStyle = '#fff0d3'; g.fillRect(-13, -5, 26, 3.5); g.fillRect(-13, 2, 26, 3.5);
        g.fillStyle = '#3d7d84'; rr(-11, 8, 22, 8, 3); g.fill();
      } else if (opt.id === 'dress') {
        g.fillStyle = '#e67898';
        g.beginPath(); g.moveTo(-10, -11); g.lineTo(10, -11); g.lineTo(16, 13); g.lineTo(-16, 13); g.closePath(); g.fill();
        g.fillStyle = '#f8cf5c'; g.beginPath(); g.arc(-5, -5, 2.2, 0, Math.PI * 2); g.arc(5, -5, 2.2, 0, Math.PI * 2); g.fill();
      } else if (opt.id === 'elephant') {
        g.fillStyle = '#7e9fbb';
        g.beginPath(); g.ellipse(-14, -4, 8, 7, -0.3, 0, Math.PI * 2); g.ellipse(14, -4, 8, 7, 0.3, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#f2bcc7';
        g.beginPath(); g.ellipse(-14, -4, 4.5, 4, -0.3, 0, Math.PI * 2); g.ellipse(14, -4, 4.5, 4, 0.3, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#89a9c4';
        g.beginPath(); g.arc(0, 0, 12, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#a3c1db';
        g.beginPath(); g.moveTo(-3, 2); g.quadraticCurveTo(0, 14, 9, 10); g.lineTo(6, 5); g.closePath(); g.fill();
        g.fillStyle = '#2e4152'; g.beginPath(); g.arc(-4.5, -2, 1.8, 0, Math.PI * 2); g.arc(4.5, -2, 1.8, 0, Math.PI * 2); g.fill();
      } else {
        g.fillStyle = '#8cb2be'; rr(-13, -7, 26, 20, 4); g.fill();
        g.strokeStyle = '#5f8794'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -7); g.lineTo(0, -14); g.stroke();
        g.fillStyle = '#f2806d'; g.beginPath(); g.arc(0, -15, 3.5, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#dff1f5'; rr(-9, -2, 18, 10, 2); g.fill();
        g.fillStyle = '#f5c74c'; g.beginPath(); g.arc(-4, 3, 2, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#4fb87d'; g.beginPath(); g.arc(4, 3, 2, 0, Math.PI * 2); g.fill();
      }
    } else if (catKey === 'shoes') {
      if (opt.id === 'boots') {
        g.fillStyle = '#f2bc33';
        rr(-9, -11, 11, 18, 3); g.fill();
        rr(-12, 2, 22, 9, 4); g.fill();
        g.fillStyle = '#fff3be'; g.fillRect(-6, -8, 2.5, 9);
      } else {
        g.fillStyle = opt.color;
        rr(-15, -4, 29, 13, 6); g.fill();
        g.fillStyle = '#ffffff';
        rr(-15, 5, 29, 4, 2); g.fill();
        if (opt.id === 'sandals') {
          g.fillStyle = '#fff0f6'; g.fillRect(-10, -5, 16, 4);
        }
      }
    }
    g.restore();
  }

  // --- Shared Game Icons (Steps 2 & 3) ---
  function drawGameIcon(id, cx, cy, s) {
    g.save();
    g.translate(cx, cy);
    g.scale(s, s);
    if (id === 'farm') {
      g.fillStyle = '#7ec46c';
      g.beginPath(); g.ellipse(0, 18, 26, 9, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#f5c74c';
      g.beginPath(); g.arc(17, -15, 7, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#d95348';
      rr(-17, -4, 34, 22, 3); g.fill();
      g.fillStyle = '#a8362e';
      g.beginPath(); g.moveTo(-22, -3); g.lineTo(0, -18); g.lineTo(22, -3); g.closePath(); g.fill();
      g.fillStyle = '#fff6ea';
      rr(-7, 4, 14, 14, 2); g.fill();
      g.strokeStyle = '#d95348'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(-7, 4); g.lineTo(7, 18); g.moveTo(7, 4); g.lineTo(-7, 18); g.stroke();
    } else if (id === 'veggie') {
      // Carrot + tomato
      g.fillStyle = '#53a85d';
      g.beginPath(); g.ellipse(-10, -15, 5, 9, -0.4, 0, Math.PI * 2); g.ellipse(-3, -15, 5, 9, 0.25, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#f08232';
      g.beginPath(); g.moveTo(-16, -7); g.lineTo(2, -7); g.lineTo(-7, 20); g.closePath(); g.fill();
      g.fillStyle = '#e65548';
      g.beginPath(); g.arc(12, 9, 11, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#489b52';
      g.beginPath(); g.ellipse(12, -2, 6, 3, 0, 0, Math.PI * 2); g.fill();
    } else if (id === 'alpha') {
      g.fillStyle = '#e96f5d'; rr(-20, -10, 19, 19, 4); g.fill();
      g.fillStyle = '#4e96d8'; rr(1, -14, 19, 19, 4); g.fill();
      g.fillStyle = '#f2bd45'; rr(-10, 4, 20, 19, 4); g.fill();
      g.fillStyle = '#ffffff'; g.font = `700 13px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('A', -10.5, 0); g.fillText('B', 10.5, -4); g.fillText('C', 0, 14);
    } else if (id === 'blocks') {
      g.fillStyle = '#e96658'; rr(-20, 2, 20, 17, 3); g.fill();
      g.fillStyle = '#f2be3e'; rr(1, 2, 20, 17, 3); g.fill();
      g.fillStyle = '#4a98dc'; rr(-10, -15, 20, 18, 3); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(-17, 5, 14, 3); g.fillRect(-7, -12, 14, 3);
    } else if (id === 'star') {
      drawStarShape(0, -1, 5, 21, 10, '#ffd44c');
      drawStarShape(17, -16, 5, 6, 2.8, '#fff4b8');
      drawStarShape(-18, 12, 5, 5, 2.2, '#ffe896');
    } else if (id === 'dino') {
      g.fillStyle = '#5bb575';
      g.beginPath(); g.ellipse(-2, 7, 16, 12, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.moveTo(-16, 6); g.lineTo(-26, 12); g.lineTo(-14, 15); g.closePath(); g.fill();
      g.beginPath(); g.arc(10, -8, 12, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#8ad49c';
      g.beginPath(); g.arc(1, 10, 8, 0, Math.PI); g.fill();
      g.fillStyle = '#f2a246';
      g.beginPath(); g.moveTo(-2, -16); g.lineTo(3, -22); g.lineTo(7, -16); g.fill();
      g.beginPath(); g.moveTo(-11, -3); g.lineTo(-10, -11); g.lineTo(-4, -5); g.fill();
      g.fillStyle = '#25332b'; g.beginPath(); g.arc(14, -10, 2.2, 0, Math.PI * 2); g.fill();
      g.fillRect(-10, 15, 6, 7); g.fillRect(3, 15, 6, 7);
    } else if (id === 'rocket') {
      g.fillStyle = '#f59238';
      g.beginPath(); g.moveTo(-8, 12); g.lineTo(0, 26); g.lineTo(8, 12); g.closePath(); g.fill();
      g.fillStyle = '#e8685c';
      g.beginPath(); g.moveTo(-12, 2); g.lineTo(-20, 14); g.lineTo(-8, 12); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(12, 2); g.lineTo(20, 14); g.lineTo(8, 12); g.closePath(); g.fill();
      g.fillStyle = '#f6f8fa';
      g.beginPath(); g.moveTo(0, -24); g.quadraticCurveTo(15, -6, 10, 13); g.lineTo(-10, 13); g.quadraticCurveTo(-15, -6, 0, -24); g.fill();
      g.fillStyle = '#e8685c';
      g.beginPath(); g.moveTo(0, -24); g.quadraticCurveTo(7, -14, 7, -11); g.lineTo(-7, -11); g.quadraticCurveTo(-7, -14, 0, -24); g.fill();
      g.fillStyle = '#5eb6e6';
      g.beginPath(); g.arc(0, -2, 6, 0, Math.PI * 2); g.fill();
    } else if (id === 'puzzle') {
      g.fillStyle = '#4fb8a9'; rr(-19, -12, 20, 24, 5); g.fill();
      g.beginPath(); g.arc(2, 0, 6.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ec7d6b'; rr(2, -12, 18, 24, 5); g.fill();
      g.fillStyle = '#f6ebfa'; g.beginPath(); g.arc(2, 0, 6.5, Math.PI * 0.5, Math.PI * 1.5); g.fill();
    } else if (id === 'book') {
      g.fillStyle = '#e87964'; rr(-22, -14, 44, 29, 4); g.fill();
      g.fillStyle = '#fff9f0'; rr(-18, -11, 17, 23, 2); g.fill(); rr(1, -11, 17, 23, 2); g.fill();
      g.strokeStyle = '#d3c4b2'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(-14, -4); g.lineTo(-5, -4); g.moveTo(-14, 2); g.lineTo(-5, 2);
      g.moveTo(5, -4); g.lineTo(14, -4); g.moveTo(5, 2); g.lineTo(14, 2); g.stroke();
    } else if (id === 'story') {
      g.fillStyle = '#a87bc4'; rr(-15, -6, 30, 24, 3); g.fill();
      g.fillStyle = '#7e55a0';
      g.beginPath(); g.moveTo(-19, -6); g.lineTo(0, -22); g.lineTo(19, -6); g.closePath(); g.fill();
      g.fillStyle = '#f6d25c'; rr(-5, 6, 10, 12, 5); g.fill();
      g.fillStyle = '#ffffff'; g.beginPath(); g.arc(16, -15, 7, 0, Math.PI * 2); g.fill();
    } else if (id === 'num') {
      g.fillStyle = '#4a90d6'; rr(-21, -13, 18, 26, 4); g.fill();
      g.fillStyle = '#5eb89b'; rr(-3, -17, 18, 26, 4); g.fill();
      g.fillStyle = '#f0a63b'; rr(5, -2, 18, 22, 4); g.fill();
      g.fillStyle = '#fff'; g.font = `700 14px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('1', -12, 0); g.fillText('2', 6, -4); g.fillText('3', 14, 9);
    } else if (id === 'count') {
      g.fillStyle = '#4a90d6'; rr(-20, 6, 12, 12, 2); g.fill();
      g.fillStyle = '#f2be3e'; rr(-6, 6, 12, 12, 2); g.fill(); rr(-6, -7, 12, 12, 2); g.fill();
      g.fillStyle = '#e8685c'; rr(8, 6, 12, 12, 2); g.fill(); rr(8, -7, 12, 12, 2); g.fill(); rr(8, -20, 12, 12, 2); g.fill();
    } else if (id === 'shape') {
      g.fillStyle = '#e8685c'; g.beginPath(); g.arc(-11, 8, 10, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#f2be3e'; g.beginPath(); g.moveTo(0, -19); g.lineTo(13, 1); g.lineTo(-13, 1); g.closePath(); g.fill();
      g.fillStyle = '#4a90d6'; rr(3, 1, 17, 17, 3); g.fill();
    } else if (id === 'mag') {
      g.strokeStyle = '#7e5c40'; g.lineWidth = 6; g.lineCap = 'round';
      g.beginPath(); g.moveTo(6, 7); g.lineTo(19, 20); g.stroke();
      g.fillStyle = '#d3f0fa'; g.strokeStyle = '#3d8f75'; g.lineWidth = 4;
      g.beginPath(); g.arc(-3, -3, 15, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = '#5bb575';
      g.beginPath(); g.ellipse(-3, -2, 8, 5, -0.5, 0, Math.PI * 2); g.fill();
    } else if (id === 'plant') {
      g.fillStyle = '#d67b54'; rr(-12, 4, 24, 16, 4); g.fill();
      g.fillStyle = '#b9613d'; rr(-14, 1, 28, 6, 3); g.fill();
      g.strokeStyle = '#4ca465'; g.lineWidth = 4;
      g.beginPath(); g.moveTo(0, 1); g.lineTo(0, -14); g.stroke();
      g.fillStyle = '#60b86e';
      g.beginPath(); g.ellipse(-10, -12, 10, 6, -0.5, 0, Math.PI * 2); g.ellipse(10, -12, 10, 6, 0.5, 0, Math.PI * 2); g.fill();
    } else if (id === 'house') {
      g.fillStyle = '#ffd9b3'; rr(-16, -2, 32, 22, 3); g.fill();
      g.fillStyle = '#e67855';
      g.beginPath(); g.moveTo(-22, -1); g.lineTo(0, -20); g.lineTo(22, -1); g.closePath(); g.fill();
      g.fillStyle = '#8b5e3c'; rr(-5, 7, 10, 13, 3); g.fill();
      g.fillStyle = '#8cd0f2'; rr(7, 3, 7, 7, 2); g.fill();
    } else if (id === 'bridge') {
      g.fillStyle = '#63b8e8'; rr(-23, 8, 46, 11, 4); g.fill();
      g.fillStyle = '#d4b48c';
      g.beginPath(); g.moveTo(-23, 12); g.lineTo(-23, -1); g.quadraticCurveTo(0, -14, 23, -1); g.lineTo(23, 12);
      g.lineTo(13, 12); g.arc(0, 12, 13, 0, Math.PI, true); g.closePath(); g.fill();
      g.strokeStyle = '#8a6b48'; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(-23, -1); g.quadraticCurveTo(0, -14, 23, -1); g.stroke();
    }
    g.restore();
  }

  function drawStarShape(cx, cy, spikes, outerR, innerR, fill) {
    let rot = -Math.PI / 2;
    const stepA = Math.PI / spikes;
    g.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const x = cx + Math.cos(rot) * r;
      const y = cy + Math.sin(rot) * r;
      if (i === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
      rot += stepA;
    }
    g.closePath();
    g.fillStyle = fill;
    g.fill();
  }

  // --- Step 1 Screen ---
  function drawStep1() {
    const sr = screenRect;
    const hh = drawScreenHeader('虛擬替身', wide ? '已選 ' + chosen.size + ' / 4' : chosen.size + '/4');
    const pad = wide ? 12 : 6;
    const bodyY = sr.y + hh + pad;
    const bodyH = sr.h - hh - pad * 2;
    const avW = wide ? Math.round(sr.w * 0.36) : Math.max(88, Math.round(sr.w * 0.32));
    const avX = sr.x + pad;
    const menuX = avX + avW + pad;
    const menuW = sr.x + sr.w - pad - menuX;

    // Avatar pedestal card
    rr(avX, bodyY, avW, bodyH, 10);
    const avBg = g.createLinearGradient(avX, bodyY, avX, bodyY + bodyH);
    avBg.addColorStop(0, '#eef7f8');
    avBg.addColorStop(1, '#dceef0');
    g.fillStyle = avBg;
    g.fill();
    g.strokeStyle = '#c2dcdf';
    g.lineWidth = 1.5;
    g.stroke();

    const avScale = Math.min(avW / 92, bodyH / 138);
    drawAvatar(avX + avW / 2, bodyY + bodyH * 0.54, avScale);

    // 4 category buttons row
    const catGap = wide ? 6 : 3;
    const catH = 44;
    const catW = (menuW - catGap * 3) / 4;
    CATS.forEach((c, idx) => {
      const cx = menuX + idx * (catW + catGap);
      const isAct = activeCat === c.key;
      const isDone = chosen.has(c.key);
      rr(cx, bodyY, catW, catH, 8);
      g.fillStyle = isAct ? '#1f555c' : (isDone ? '#e3f4ec' : '#eef4f5');
      g.fill();
      g.strokeStyle = isAct ? '#163f45' : (isDone ? '#58a87e' : '#cbdadc');
      g.lineWidth = isAct ? 2 : 1.2;
      g.stroke();

      g.fillStyle = isAct ? '#ffffff' : '#1f3436';
      g.font = `700 15px ${FONT}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      if (wide && catW >= 66) {
        g.fillText(c.icon + c.label, cx + catW / 2, bodyY + catH / 2 + 1);
      } else {
        g.fillText(c.label, cx + catW / 2, bodyY + catH / 2 + 1);
      }

      if (isDone) {
        g.fillStyle = '#3da36c';
        g.beginPath();
        g.arc(cx + catW - 7, bodyY + 7, 5.5, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#ffffff';
        g.font = `700 9px ${FONT}`;
        g.fillText('✓', cx + catW - 7, bodyY + 7.5);
      }
      hitBoxes.push({ id: 'cat:' + c.key, type: 'cat', key: c.key, x: cx, y: bodyY, w: catW, h: catH });
    });

    // 2x2 option tiles
    const gridGap = wide ? 10 : 6;
    const gridY = bodyY + catH + (wide ? 10 : 7);
    const gridH = bodyY + bodyH - gridY;
    const tileW = (menuW - gridGap) / 2;
    const tileH = Math.max(44, (gridH - gridGap) / 2);
    const opts = AVATAR_OPTS[activeCat];

    opts.forEach((opt, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const tx = menuX + col * (tileW + gridGap);
      const ty = gridY + row * (tileH + gridGap);
      const selected = avatar[activeCat] === opt.id;

      rr(tx, ty, tileW, tileH, 10);
      g.fillStyle = selected ? '#e6f5f7' : '#ffffff';
      g.fill();
      g.strokeStyle = selected ? '#1f555c' : '#d2e2e4';
      g.lineWidth = selected ? 3 : 1.5;
      g.stroke();

      const thumbScale = Math.min(tileW / 86, tileH / 64) * (wide ? 1.15 : 0.96);
      drawOptionThumb(activeCat, opt, tx + tileW / 2, ty + tileH * 0.4, thumbScale);

      g.fillStyle = selected ? '#16454b' : '#1f3436';
      g.font = `700 ${wide ? 16 : 15}px ${FONT}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(opt.label, tx + tileW / 2, ty + tileH - (wide ? 16 : 13));

      hitBoxes.push({ id: 'opt:' + opt.id, type: 'opt', cat: activeCat, optId: opt.id, x: tx, y: ty, w: tileW, h: tileH });
    });

    // Guess-phase subtle overlay lock tint
    if (phase === 'guess') {
      drawGuessLockBadge(sr.x + sr.w / 2, sr.y + sr.h - 24);
    }
  }

  // --- Step 2 Screen ---
  function drawStep2() {
    const sr = screenRect;
    const sg = scrollGeom;
    drawScreenHeader('遊戲選單', wide ? '已看 ' + seenCards.size + ' / 8' : seenCards.size + '/8');

    // Left / Right big arrow buttons
    const arrowH = Math.min(sg.cardH, wide ? 140 : 112);
    const arrowY = sg.vpY + (sg.vpH - arrowH) / 2;
    const leftX = sr.x + 3;
    const rightX = sr.x + sr.w - sg.arrowW - 3;
    const canLeft = page > 0 || scrollOffset > 4;
    const canRight = page < sg.pages.length - 1 || scrollOffset < sg.maxOffset - 4;

    drawArrowBtn(leftX, arrowY, sg.arrowW - 2, arrowH, 'left', canLeft);
    drawArrowBtn(rightX, arrowY, sg.arrowW - 2, arrowH, 'right', canRight);
    hitBoxes.push({ id: 'arrow:left', type: 'arrow', dir: -1, x: leftX, y: arrowY, w: sg.arrowW - 2, h: arrowH });
    hitBoxes.push({ id: 'arrow:right', type: 'arrow', dir: 1, x: rightX, y: arrowY, w: sg.arrowW - 2, h: arrowH });

    // Clipped game strip viewport
    g.save();
    rr(sg.vpX, sg.vpY, sg.vpW, sg.vpH, 8);
    g.fillStyle = '#eff5f6';
    g.fill();
    g.clip();

    const cardY = sg.vpY + (sg.vpH - sg.cardH) / 2;
    SCROLL_GAMES.forEach((item, i) => {
      const cx = sg.vpX + i * sg.stride - scrollOffset;
      if (cx + sg.cardW < sg.vpX - 4 || cx > sg.vpX + sg.vpW + 4) return;
      const seen = seenCards.has(i);

      g.save();
      g.shadowColor = 'rgba(31,52,54,0.1)';
      g.shadowBlur = 8;
      g.shadowOffsetY = 3;
      rr(cx, cardY, sg.cardW, sg.cardH, 12);
      g.fillStyle = item.bg;
      g.fill();
      g.restore();

      rr(cx, cardY, sg.cardW, sg.cardH, 12);
      g.strokeStyle = seen ? '#48a472' : '#cadadd';
      g.lineWidth = seen ? 2.5 : 1.5;
      g.stroke();

      const iconScale = Math.min(sg.cardW / 64, sg.cardH / 98);
      drawGameIcon(item.id, cx + sg.cardW / 2, cardY + sg.cardH * 0.42, iconScale);

      g.fillStyle = item.dark ? '#ffffff' : '#1f3436';
      g.font = `700 ${wide ? 17 : 15}px ${FONT}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(item.label, cx + sg.cardW / 2, cardY + sg.cardH - (wide ? 24 : 18));

      if (seen) {
        g.fillStyle = '#3da36c';
        g.beginPath();
        g.arc(cx + sg.cardW - 11, cardY + 11, 7, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#fff';
        g.font = `700 10px ${FONT}`;
        g.fillText('✓', cx + sg.cardW - 11, cardY + 11.5);
      }
    });
    g.restore();

    // Viewport soft right edge cue shadow when more cards exist
    if (canRight) {
      const fade = g.createLinearGradient(sg.vpX + sg.vpW - 18, 0, sg.vpX + sg.vpW, 0);
      fade.addColorStop(0, 'rgba(248,251,251,0)');
      fade.addColorStop(1, 'rgba(200,220,224,0.45)');
      g.fillStyle = fade;
      g.fillRect(sg.vpX + sg.vpW - 18, sg.vpY, 18, sg.vpH);
    }

    // Bottom page dots (4 dots)
    const dotY = sr.y + sr.h - sg.dotAreaH / 2 - 2;
    const dotSpacing = wide ? 26 : 24;
    const startDX = sr.x + sr.w / 2 - ((sg.pages.length - 1) * dotSpacing) / 2;
    for (let i = 0; i < sg.pages.length; i++) {
      const dx = startDX + i * dotSpacing;
      const act = i === page;
      rr(dx - (act ? 10 : 5), dotY - 5, act ? 20 : 10, 10, 5);
      g.fillStyle = act ? '#1f555c' : '#bfd2d4';
      g.fill();
      hitBoxes.push({ id: 'dot:' + i, type: 'dot', page: i, x: dx - 12, y: dotY - 12, w: 24, h: 24 });
    }

    if (phase === 'guess') {
      drawGuessLockBadge(sr.x + sr.w / 2, sr.y + sr.h - 22);
    }
  }

  function drawArrowBtn(x, y, bw, bh, dir, enabled) {
    rr(x, y, bw, bh, 12);
    g.fillStyle = enabled ? '#1f555c' : '#dce6e7';
    g.fill();
    g.strokeStyle = enabled ? '#153e44' : '#c6d5d6';
    g.lineWidth = 1.5;
    g.stroke();

    // Subtle pulse cue on right arrow while playing
    if (enabled && dir === 'right' && phase === 'play' && !reducedMotion && seenCards.size < 8) {
      const pulse = 0.25 + Math.sin(simTime * 5) * 0.2;
      g.strokeStyle = `rgba(242,162,138,${pulse})`;
      g.lineWidth = 3;
      rr(x - 2, y - 2, bw + 4, bh + 4, 14);
      g.stroke();
    }

    const cx = x + bw / 2;
    const cy = y + bh / 2;
    g.strokeStyle = enabled ? '#ffffff' : '#8ea2a5';
    g.lineWidth = 4;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.beginPath();
    if (dir === 'left') {
      g.moveTo(cx + 6, cy - 12);
      g.lineTo(cx - 6, cy);
      g.lineTo(cx + 6, cy + 12);
    } else {
      g.moveTo(cx - 6, cy - 12);
      g.lineTo(cx + 6, cy);
      g.lineTo(cx - 6, cy + 12);
    }
    g.stroke();
  }

  // --- Step 3 Screen ---
  function drawStep3() {
    const sr = screenRect;
    if (showFarm) {
      drawFarmIntro();
      return;
    }

    const hh = drawScreenHeader('遊戲分類', wide ? '已看 ' + tabsSeen.size + ' / 4' : tabsSeen.size + '/4');
    const pad = wide ? 12 : 4;
    const tabY = sr.y + hh + (wide ? 10 : 6);
    const tabH = 44;
    const tabGap = wide ? 6 : 2;
    const totalTabW = sr.w - pad * 2;
    const tabW = (totalTabW - tabGap * 3) / 4;
    const activeTabObj = TABS.find((t) => t.key === tab) || TABS[0];

    // Panel behind content
    const panelY = tabY + tabH - 2;
    const panelH = sr.y + sr.h - pad - panelY;
    rr(sr.x + pad, panelY, totalTabW, panelH, 10);
    g.fillStyle = activeTabObj.soft;
    g.fill();
    g.strokeStyle = activeTabObj.color;
    g.lineWidth = 2.5;
    g.stroke();

    // Draw inactive tabs first, then active tab protruding in front
    const drawOneTab = (t, i, isAct) => {
      const tx = sr.x + pad + i * (tabW + tabGap);
      const lift = isAct ? 4 : 0;
      const seen = tabsSeen.has(t.key);

      g.save();
      g.beginPath();
      const r = 10;
      g.moveTo(tx, tabY + tabH + (isAct ? 2 : 0));
      g.lineTo(tx, tabY - lift + r);
      g.arcTo(tx, tabY - lift, tx + r, tabY - lift, r);
      g.lineTo(tx + tabW - r, tabY - lift);
      g.arcTo(tx + tabW, tabY - lift, tx + tabW, tabY - lift + r, r);
      g.lineTo(tx + tabW, tabY + tabH + (isAct ? 2 : 0));
      g.closePath();

      g.fillStyle = isAct ? t.color : t.soft;
      g.fill();
      g.strokeStyle = t.color;
      g.lineWidth = isAct ? 2.5 : 1.5;
      g.stroke();

      // Hide bottom seam under active tab
      if (isAct) {
        g.fillStyle = t.color;
        g.fillRect(tx + 1.5, tabY + tabH - 3, tabW - 3, 6);
      }

      // Highlight '建築' gently when all 4 tabs seen and farm not opened yet
      if (phase === 'play' && tabsSeen.size === 4 && !farmOpened && t.key === 'build' && !isAct && !reducedMotion) {
        const p = 0.4 + Math.sin(simTime * 6) * 0.35;
        g.strokeStyle = `rgba(255,214,64,${p})`;
        g.lineWidth = 3.5;
        rr(tx - 2, tabY - lift - 2, tabW + 4, tabH + lift + 2, 11);
        g.stroke();
      }

      g.fillStyle = isAct ? '#ffffff' : '#1f3436';
      g.font = `700 ${wide ? 17 : 15}px ${FONT}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(t.label, tx + tabW / 2, tabY - lift + tabH / 2 + 1);

      if (seen) {
        g.fillStyle = isAct ? '#ffffff' : '#3da36c';
        g.beginPath();
        g.arc(tx + tabW - 9, tabY - lift + 9, 5.5, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = isAct ? t.color : '#ffffff';
        g.font = `700 9px ${FONT}`;
        g.fillText('✓', tx + tabW - 9, tabY - lift + 9.5);
      }
      g.restore();

      hitBoxes.push({ id: 'tab:' + t.key, type: 'tab', key: t.key, x: tx, y: tabY - lift, w: tabW, h: tabH + lift });
    };

    TABS.forEach((t, i) => { if (t.key !== tab) drawOneTab(t, i, false); });
    const actIdx = TABS.findIndex((t) => t.key === tab);
    drawOneTab(activeTabObj, actIdx, true);

    // 3 game cards inside panel
    const cPad = wide ? 16 : 8;
    const cGap = wide ? 14 : 8;
    const cw = (totalTabW - cPad * 2 - cGap * 2) / 3;
    const ch = Math.min(panelH - cPad * 2, wide ? 186 : 138);
    const cy = panelY + (panelH - ch) / 2;

    activeTabObj.cards.forEach((card, i) => {
      const cx = sr.x + pad + cPad + i * (cw + cGap);
      const bAmt = cardBounce[card.id] || 0;
      const sc = 1 + (reducedMotion ? 0 : Math.sin(bAmt * Math.PI) * 0.08);
      const highlightFarm = phase === 'play' && tabsSeen.size === 4 && !farmOpened && card.id === 'farm';

      g.save();
      g.translate(cx + cw / 2, cy + ch / 2);
      g.scale(sc, sc);
      g.translate(-(cx + cw / 2), -(cy + ch / 2));

      g.shadowColor = 'rgba(31,52,54,0.12)';
      g.shadowBlur = 8;
      g.shadowOffsetY = 3;
      rr(cx, cy, cw, ch, 12);
      g.fillStyle = card.bg;
      g.fill();
      g.shadowColor = 'transparent';

      g.strokeStyle = highlightFarm ? '#e4981e' : activeTabObj.color;
      g.lineWidth = highlightFarm ? 3.5 : 1.8;
      g.stroke();

      if (highlightFarm && !reducedMotion) {
        const pulse = 0.45 + Math.sin(simTime * 6) * 0.35;
        g.strokeStyle = `rgba(255,208,60,${pulse})`;
        g.lineWidth = 4;
        rr(cx - 3, cy - 3, cw + 6, ch + 6, 14);
        g.stroke();
      }

      const iconS = Math.min(cw / 62, ch / 92);
      drawGameIcon(card.id, cx + cw / 2, cy + ch * 0.38, iconS);

      g.fillStyle = card.dark ? '#ffffff' : '#1f3436';
      g.font = `700 ${wide ? 17 : 15}px ${FONT}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      if (card.label.length > 4) {
        g.fillText(card.label.slice(0, 2), cx + cw / 2, cy + ch - 31);
        g.fillText(card.label.slice(2), cx + cw / 2, cy + ch - 13);
      } else {
        g.fillText(card.label, cx + cw / 2, cy + ch - (wide ? 22 : 18));
      }
      g.restore();

      hitBoxes.push({ id: 'card:' + card.id, type: 'card', cardId: card.id, x: cx, y: cy, w: cw, h: ch });
    });

    if (phase === 'guess') {
      drawGuessLockBadge(sr.x + sr.w / 2, sr.y + sr.h - 22);
    }
  }

  function drawFarmIntro() {
    const sr = screenRect;
    g.save();
    rr(sr.x, sr.y, sr.w, sr.h, 8);
    g.clip();

    // Cheerful sky
    const sky = g.createLinearGradient(sr.x, sr.y, sr.x, sr.y + sr.h);
    sky.addColorStop(0, '#8ad2f5');
    sky.addColorStop(0.65, '#daf3fc');
    sky.addColorStop(1, '#eaf9e4');
    g.fillStyle = sky;
    g.fillRect(sr.x, sr.y, sr.w, sr.h);

    // Smiling rotating sun
    const sx = sr.x + sr.w * 0.83;
    const sy = sr.y + sr.h * 0.22;
    g.save();
    g.translate(sx, sy);
    if (!reducedMotion) g.rotate(simTime * 0.25);
    g.fillStyle = '#ffd54d';
    for (let i = 0; i < 8; i++) {
      g.rotate(Math.PI / 4);
      rr(-4, -34, 8, 12, 4);
      g.fill();
    }
    g.restore();
    g.fillStyle = '#ffcf38';
    g.beginPath(); g.arc(sx, sy, wide ? 22 : 18, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#6c4b14';
    g.beginPath(); g.arc(sx - 6, sy - 2, 2.2, 0, Math.PI * 2); g.arc(sx + 6, sy - 2, 2.2, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#6c4b14'; g.lineWidth = 2;
    g.beginPath(); g.arc(sx, sy + 2, 6, 0.2, Math.PI - 0.2); g.stroke();

    // Drifting cloud
    const clX = sr.x + ((simTime * 16) % (sr.w + 90)) - 45;
    const clY = sr.y + sr.h * 0.2;
    g.fillStyle = 'rgba(255,255,255,0.92)';
    g.beginPath();
    g.arc(clX, clY, 15, 0, Math.PI * 2);
    g.arc(clX + 16, clY - 5, 19, 0, Math.PI * 2);
    g.arc(clX + 34, clY + 1, 14, 0, Math.PI * 2);
    g.fill();

    // Rolling hills
    g.fillStyle = '#8ccf6a';
    g.beginPath();
    g.ellipse(sr.x + sr.w * 0.28, sr.y + sr.h * 0.92, sr.w * 0.56, sr.h * 0.36, 0, Math.PI, 0);
    g.fill();
    g.fillStyle = '#6fb857';
    g.beginPath();
    g.ellipse(sr.x + sr.w * 0.72, sr.y + sr.h * 0.96, sr.w * 0.58, sr.h * 0.34, 0, Math.PI, 0);
    g.fill();

    // White picket fence
    g.fillStyle = '#fff9f0';
    for (let fx = sr.x + 14; fx < sr.x + sr.w - 10; fx += 24) {
      rr(fx, sr.y + sr.h * 0.62, 7, 26, 2); g.fill();
    }
    g.fillRect(sr.x + 8, sr.y + sr.h * 0.67, sr.w - 16, 4);

    // Big red barn
    const bx = sr.x + sr.w * 0.5;
    const by = sr.y + sr.h * 0.56;
    const bs = wide ? 1.9 : 1.4;
    g.save();
    g.translate(bx, by);
    g.scale(bs, bs);
    g.fillStyle = '#d95348';
    rr(-32, -8, 64, 42, 4); g.fill();
    g.fillStyle = '#a8342b';
    g.beginPath(); g.moveTo(-40, -6); g.lineTo(-22, -26); g.lineTo(0, -34); g.lineTo(22, -26); g.lineTo(40, -6); g.closePath(); g.fill();
    g.strokeStyle = '#fff5ea'; g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(-40, -6); g.lineTo(-22, -26); g.lineTo(0, -34); g.lineTo(22, -26); g.lineTo(40, -6); g.stroke();
    g.fillStyle = '#fff6ea';
    rr(-14, 6, 28, 28, 2); g.fill();
    g.strokeStyle = '#d95348'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(-14, 6); g.lineTo(14, 34); g.moveTo(14, 6); g.lineTo(-14, 34); g.stroke();
    g.fillStyle = '#fff6ea';
    rr(-8, -21, 16, 12, 2); g.fill();
    g.restore();

    // Waving sunflower on left
    const flx = sr.x + sr.w * 0.16;
    const fly = sr.y + sr.h * 0.72;
    const sway = Math.sin(simTime * 2.6) * 3;
    g.strokeStyle = '#3f8c45'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(flx, fly + 20); g.quadraticCurveTo(flx, fly, flx + sway, fly - 10); g.stroke();
    drawStarShape(flx + sway, fly - 12, 10, 12, 7, '#ffd242');
    g.fillStyle = '#704921'; g.beginPath(); g.arc(flx + sway, fly - 12, 5, 0, Math.PI * 2); g.fill();

    // Title banner
    const titleW = wide ? 220 : 168;
    const titleH = wide ? 44 : 36;
    const tx = sr.x + (sr.w - titleW) / 2;
    const ty = sr.y + (wide ? 18 : 12);
    rr(tx, ty, titleW, titleH, 16);
    g.fillStyle = 'rgba(255,255,255,0.92)';
    g.fill();
    g.strokeStyle = '#e5a432';
    g.lineWidth = 2.5;
    g.stroke();
    g.fillStyle = '#1f555c';
    g.font = `700 ${wide ? 24 : 20}px ${FONT}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('打造農場', sr.x + sr.w / 2, ty + titleH / 2 + 1);

    // Back button inside screen
    const btnW = wide ? 154 : 136;
    const btnH = 44;
    const btnX = sr.x + (sr.w - btnW) / 2;
    const btnY = sr.y + sr.h - btnH - (wide ? 16 : 10);
    rr(btnX, btnY, btnW, btnH, 22);
    g.fillStyle = '#1f555c';
    g.fill();
    g.strokeStyle = '#ffffff';
    g.lineWidth = 2.5;
    g.stroke();
    g.fillStyle = '#ffffff';
    g.font = `700 ${wide ? 16 : 15}px ${FONT}`;
    g.fillText('← 返回分頁', btnX + btnW / 2, btnY + btnH / 2 + 1);
    hitBoxes.push({ id: 'farm:back', type: 'farmBack', x: btnX, y: btnY, w: btnW, h: btnH });

    g.restore();
  }

  function drawGuessLockBadge(cx, cy) {
    const bw = wide ? 210 : 178;
    const bh = 30;
    rr(cx - bw / 2, cy - bh / 2, bw, bh, 15);
    g.fillStyle = 'rgba(31,85,92,0.88)';
    g.fill();
    g.fillStyle = '#ffffff';
    g.font = `700 15px ${FONT}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('先猜一猜再動手喔！', cx, cy + 1);
  }

  function drawEffects() {
    // Ripples
    for (const r of ripples) {
      g.strokeStyle = `rgba(31,85,92,${r.a})`;
      g.lineWidth = 2.5;
      g.beginPath();
      g.arc(r.x, r.y, r.r, 0, Math.PI * 2);
      g.stroke();
    }
    // Sparkles
    for (const s of sparkles) {
      const p = s.life / s.maxLife;
      const a = 1 - p;
      g.save();
      g.globalAlpha = clamp(a, 0, 1);
      drawStarShape(s.x, s.y, 4, s.size * (1 - p * 0.35), s.size * 0.42, s.color);
      g.restore();
    }
  }

  function drawCursor() {
    g.save();
    g.translate(cursor.x, cursor.y);
    g.scale(cursor.scale, cursor.scale);
    g.shadowColor = 'rgba(20,38,40,0.28)';
    g.shadowBlur = 5;
    g.shadowOffsetY = 2;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(0, 22);
    g.lineTo(6, 17);
    g.lineTo(10, 25);
    g.lineTo(13, 23.5);
    g.lineTo(9, 15.5);
    g.lineTo(16, 15);
    g.closePath();
    g.fillStyle = '#1f555c';
    g.fill();
    g.strokeStyle = '#ffffff';
    g.lineWidth = 2.2;
    g.stroke();
    g.restore();
  }

  function draw() {
    if (destroyed) return;
    g.save();
    g.scale(dpr, dpr);
    hitBoxes = [];

    drawBackground();
    drawMonitorFrame();

    // Draw characters flanking desk on wide layout
    if (wide) {
      const sideSpace = (w - screenRect.monW) / 2;
      const charScale = clamp(sideSpace / 68, 0.72, 1.05);
      drawChibiPerson(sideSpace * 0.5, h - 42 * charScale, charScale, false);
      if (step === 3 || sideSpace >= 82) {
        drawChibiPerson(w - sideSpace * 0.5, h - 44 * charScale, charScale * 0.96, true);
      }
    }

    if (step === 1) drawStep1();
    else if (step === 2) drawStep2();
    else drawStep3();

    drawEffects();
    drawCursor();
    g.restore();
  }

  // --- Tick loop (strictly via ctx.onTick) ---
  function onTick(arg) {
    if (destroyed) return;
    let dt = 0.016;
    if (typeof arg === 'number' && Number.isFinite(arg) && arg >= 0) {
      if (arg > 10000) {
        dt = (arg - lastTickMs) / 1000;
        lastTickMs = arg;
      } else if (arg > 1.5) {
        dt = arg / 1000;
      } else {
        dt = arg;
      }
    } else {
      const now = performance.now();
      dt = (now - lastTickMs) / 1000;
      lastTickMs = now;
    }
    dt = clamp(dt, 0, 0.08);
    simTime += dt;

    // Bounce decay
    if (avatarBounce > 0) avatarBounce = Math.max(0, avatarBounce - dt * 3.4);
    Object.keys(cardBounce).forEach((k) => {
      cardBounce[k] = Math.max(0, cardBounce[k] - dt * 3.8);
      if (cardBounce[k] <= 0) delete cardBounce[k];
    });

    // Smooth cursor glide & click rebound
    const lerpRate = clamp(dt * 12, 0, 1);
    cursor.x = lerp(cursor.x, cursor.tx, lerpRate);
    cursor.y = lerp(cursor.y, cursor.ty, lerpRate);
    cursor.scale = lerp(cursor.scale, 1, clamp(dt * 14, 0, 1));

    // Smooth scroll carousel (Step 2)
    if (step === 2 && !drag.active) {
      const prevOff = scrollOffset;
      scrollOffset = lerp(scrollOffset, targetOffset, clamp(dt * 9.5, 0, 1));
      if (Math.abs(scrollOffset - targetOffset) < 0.5) scrollOffset = targetOffset;
      if (phase !== 'guess' && (Math.abs(scrollOffset - prevOff) > 0.1 || seenCards.size < 8)) {
        const beforeCount = seenCards.size;
        markVisibleCards();
        if (seenCards.size !== beforeCount) updateUI();
        if (seenAll && phase === 'play' && Math.abs(scrollOffset - targetOffset) < 6) {
          phase = 'result';
          stopDemo();
          sfx('win');
          spawnSparkles(screenRect.x + screenRect.w / 2, screenRect.y + screenRect.h * 0.45, 14, 60);
          updateUI();
        }
      }
    }

    // Update effects
    ripples = ripples.filter((r) => {
      r.r += dt * 78;
      r.a -= dt * 2.2;
      return r.a > 0.02;
    });
    sparkles = sparkles.filter((s) => {
      s.life += dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 45 * dt;
      return s.life < s.maxLife;
    });

    stepDemo(dt);
    draw();
  }

  // --- Pointer Events ---
  function getCanvasPos(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function hitTest(x, y) {
    for (let i = hitBoxes.length - 1; i >= 0; i--) {
      const b = hitBoxes[i];
      if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return b;
    }
    return null;
  }

  canvas.addEventListener('pointermove', (e) => {
    const p = getCanvasPos(e);
    cursor.inside = true;
    cursor.auto = false;
    cursor.tx = cursor.x = p.x;
    cursor.ty = cursor.y = p.y;

    if (drag.active && step === 2 && phase !== 'guess') {
      const dx = p.x - drag.startX;
      if (Math.abs(dx) > 6) drag.moved = true;
      if (drag.moved) {
        const raw = drag.startOffset - dx;
        scrollOffset = clamp(raw, -24, scrollGeom.maxOffset + 24);
        targetOffset = clamp(raw, 0, scrollGeom.maxOffset);
        markVisibleCards();
        // Keep dot synced to nearest page
        let best = 0, bestD = Infinity;
        scrollGeom.pages.forEach((po, idx) => {
          const d = Math.abs(targetOffset - po);
          if (d < bestD) { bestD = d; best = idx; }
        });
        page = best;
        updateUI();
      }
    }
  }, { signal });

  canvas.addEventListener('pointerleave', () => {
    cursor.inside = false;
  }, { signal });

  canvas.addEventListener('pointerdown', (e) => {
    const p = getCanvasPos(e);
    cursor.inside = true;
    cursor.auto = false;
    cursor.x = cursor.tx = p.x;
    cursor.y = cursor.ty = p.y;
    cursor.scale = 0.8;

    if (phase === 'guess') {
      sfx('wrong');
      spawnRipple(p.x, p.y);
      return;
    }

    stopDemo();

    // Start drag candidate inside Step 2 viewport
    const sg = scrollGeom;
    if (step === 2 && p.x >= sg.vpX && p.x <= sg.vpX + sg.vpW && p.y >= sg.vpY && p.y <= sg.vpY + sg.vpH) {
      drag = { active: true, pointerId: e.pointerId, startX: p.x, startY: p.y, startOffset: scrollOffset, moved: false };
      try { canvas.setPointerCapture(e.pointerId); } catch {}
      return;
    }

    const hit = hitTest(p.x, p.y);
    if (!hit) {
      sfx('click');
      spawnRipple(p.x, p.y);
      return;
    }

    if (step === 1) {
      if (hit.type === 'cat') {
        activeCat = hit.key;
        kbOptIdx = 0;
        sfx('click');
        spawnRipple(p.x, p.y);
        updateUI();
      } else if (hit.type === 'opt') {
        selectAvatarPart(hit.cat, hit.optId, p.x, p.y);
      }
    } else if (step === 2) {
      if (hit.type === 'arrow') {
        scrollToPage(page + hit.dir);
        spawnRipple(p.x, p.y);
      } else if (hit.type === 'dot') {
        scrollToPage(hit.page);
        spawnRipple(p.x, p.y);
      }
    } else if (step === 3) {
      if (hit.type === 'farmBack') {
        showFarm = false;
        sfx('click');
        spawnRipple(p.x, p.y);
        updateUI();
      } else if (hit.type === 'tab') {
        selectTab(hit.key, p.x, p.y);
      } else if (hit.type === 'card') {
        cardBounce[hit.cardId] = 1;
        if (hit.cardId === 'farm') {
          openFarm(p.x, p.y);
        } else {
          sfx('pop');
          spawnRipple(p.x, p.y);
          spawnSparkles(p.x, p.y, 6, 26);
        }
      }
    }
    draw();
  }, { signal });

  function finishDrag(e) {
    if (!drag.active) return;
    if (drag.pointerId !== null && canvas.releasePointerCapture) {
      try { canvas.releasePointerCapture(drag.pointerId); } catch {}
    }
    const dx = e ? getCanvasPos(e).x - drag.startX : 0;
    const wasMoved = drag.moved;
    drag.active = false;
    drag.pointerId = null;
    if (wasMoved) {
      if (Math.abs(dx) > scrollGeom.cardW * 0.25) {
        const curNearest = scrollGeom.pages.reduce((bi, po, idx) =>
          Math.abs(drag.startOffset - po) < Math.abs(drag.startOffset - scrollGeom.pages[bi]) ? idx : bi, 0);
        scrollToPage(curNearest + (dx < 0 ? 1 : -1));
      } else {
        targetOffset = scrollGeom.pages[page];
        sfx('scroll');
      }
    }
  }
  canvas.addEventListener('pointerup', finishDrag, { signal });
  canvas.addEventListener('pointercancel', finishDrag, { signal });

  // --- DOM Button Listeners ---
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx('click');
      setStep(Number(btn.dataset.step));
    }, { signal });
  });
  muteBtn.addEventListener('click', () => {
    muted = !muted;
    if (ctx.audio) {
      if (typeof ctx.audio.setMuted === 'function') { try { ctx.audio.setMuted(muted); } catch {} }
      else if (typeof ctx.audio.toggle === 'function') { try { ctx.audio.toggle(); } catch {} }
      else if ('muted' in ctx.audio) { try { ctx.audio.muted = muted; } catch {} }
    }
    if (!muted) sfx('click');
    updateUI();
  }, { signal });
  demoBtn.addEventListener('click', () => {
    sfx('click');
    startDemo();
  }, { signal });
  retryBtn.addEventListener('click', retryStep, { signal });
  prevBtn.addEventListener('click', () => {
    if (step > 1) { sfx('click'); setStep(step - 1); }
  }, { signal });
  nextBtn.addEventListener('click', () => {
    if (step < 3) { sfx('click'); setStep(step + 1); }
  }, { signal });

  // --- Keyboard support ---
  window.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === ' ' || e.code === 'Space') {
      if (tag === 'BUTTON') return;
      if (phase !== 'guess') {
        e.preventDefault();
        startDemo();
      }
    } else if (e.key === 'ArrowLeft') {
      if (phase === 'guess') return;
      e.preventDefault();
      if (step === 2) scrollToPage(page - 1);
      else if (step === 3 && !showFarm) {
        const idx = TABS.findIndex((t) => t.key === tab);
        selectTab(TABS[(idx + TABS.length - 1) % TABS.length].key);
      } else if (step === 1) {
        const idx = CATS.findIndex((c) => c.key === activeCat);
        activeCat = CATS[(idx + CATS.length - 1) % CATS.length].key;
        sfx('click');
        updateUI();
      }
    } else if (e.key === 'ArrowRight') {
      if (phase === 'guess') return;
      e.preventDefault();
      if (step === 2) scrollToPage(page + 1);
      else if (step === 3 && !showFarm) {
        const idx = TABS.findIndex((t) => t.key === tab);
        selectTab(TABS[(idx + 1) % TABS.length].key);
      } else if (step === 1) {
        const idx = CATS.findIndex((c) => c.key === activeCat);
        activeCat = CATS[(idx + 1) % CATS.length].key;
        sfx('click');
        updateUI();
      }
    } else if (e.key >= '1' && e.key <= '4') {
      if (phase === 'guess') return;
      const idx = Number(e.key) - 1;
      if (step === 1) {
        activeCat = CATS[idx].key;
        kbOptIdx = 0;
        sfx('click');
        updateUI();
      } else if (step === 3) {
        selectTab(TABS[idx].key);
      }
    } else if (e.key === 'Enter' && tag !== 'BUTTON') {
      if (phase === 'guess') return;
      e.preventDefault();
      if (step === 1) {
        const opt = AVATAR_OPTS[activeCat][kbOptIdx % 4];
        kbOptIdx = (kbOptIdx + 1) % 4;
        selectAvatarPart(activeCat, opt.id);
      } else if (step === 2) {
        scrollToPage(page < 3 ? page + 1 : 0);
      } else if (step === 3) {
        if (showFarm) { showFarm = false; sfx('click'); updateUI(); }
        else if (tab === 'build') openFarm();
        else selectTab('build');
      }
    }
  }, { signal });

  // --- Lifecycle & Resize ---
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateLayout) : null;
  if (ro && canvas.parentElement) ro.observe(canvas.parentElement);

  let stopTick = null;
  if (typeof ctx.onTick === 'function') {
    stopTick = ctx.onTick(onTick);
  }

  function reset() {
    stopDemo();
    step = 1;
    phase = 'guess';
    guessPicked = { 1: null, 2: null, 3: null };
    avatar = { skin: null, hair: null, outfit: null, shoes: null };
    chosen = new Set();
    activeCat = 'skin';
    kbOptIdx = 0;
    page = 0;
    scrollOffset = 0;
    targetOffset = 0;
    seenCards = new Set();
    seenAll = false;
    tab = 'reading';
    tabsSeen = new Set();
    farmOpened = false;
    showFarm = false;
    ripples = [];
    sparkles = [];
    drag.active = false;
    updateUI();
    draw();
  }

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    stopDemo();
    if (ro) ro.disconnect();
    if (typeof stopTick === 'function') {
      try { stopTick(); } catch {}
    }
    if (audioCtx) {
      try { audioCtx.close(); } catch {}
      audioCtx = null;
    }
    if (window.__labs && window.__labs.A1_avatar_menu === api) {
      delete window.__labs.A1_avatar_menu;
    }
  }

  if (signal) {
    signal.addEventListener('abort', destroy, { once: true });
  }

  // --- Public test hook ---
  const api = {
    setStep(n) {
      setStep(n);
    },
    setParam(key, value) {
      if (key === 'phase' && (value === 'guess' || value === 'play' || value === 'result')) {
        phase = value;
        if (step === 3 && phase !== 'guess') tabsSeen.add(tab);
        if (step === 2 && phase !== 'guess') markVisibleCards();
      } else if (key === 'skin' || key === 'hair' || key === 'outfit' || key === 'shoes') {
        avatar[key] = value;
        if (value) chosen.add(key); else chosen.delete(key);
        if (chosen.size === 4 && step === 1) phase = 'result';
      } else if (key === 'cat' || key === 'category') {
        if (CATS.some((c) => c.key === value)) activeCat = value;
      } else if (key === 'page') {
        page = clamp(Math.round(Number(value) || 0), 0, 3);
        scrollOffset = targetOffset = scrollGeom.pages[page] || 0;
        if (phase !== 'guess') markVisibleCards();
      } else if (key === 'tab' && TABS.some((t) => t.key === value)) {
        tab = value;
        tabsSeen.add(value);
        showFarm = false;
      } else if (key === 'farmOpened') {
        farmOpened = Boolean(value);
        showFarm = farmOpened && step === 3;
      } else if (key === 'muted') {
        muted = Boolean(value);
      } else if (key === 'chosen' && Array.isArray(value)) {
        chosen = new Set(value);
      } else if (key === 'tabsSeen' && Array.isArray(value)) {
        tabsSeen = new Set(value);
      }
      updateUI();
      draw();
    },
    run() {
      startDemo();
    },
    state() {
      return {
        step,
        phase,
        avatar: { ...avatar },
        chosen: Array.from(chosen),
        page,
        seenAll,
        tab,
        tabsSeen: Array.from(tabsSeen),
        farmOpened
      };
    }
  };
  (window.__labs ||= {}).A1_avatar_menu = api;

  // --- Poster shot mode ---
  if (ctx.shot === 'poster') {
    step = 1;
    phase = 'result';
    guessPicked[1] = 0;
    avatar = { skin: 'warm', hair: 'bob', outfit: 'elephant', shoes: 'boots' };
    chosen = new Set(['skin', 'hair', 'outfit', 'shoes']);
    activeCat = 'outfit';
    simTime = 1.2;
    updateLayout();
    updateUI();
    spawnSparkles(screenRect.x + screenRect.w * 0.24, screenRect.y + screenRect.h * 0.42, 8, 42);
    sparkles.forEach((s) => { s.life = 0.22; s.x += s.vx * 0.22; s.y += s.vy * 0.22; });
    draw();
  } else {
    updateLayout();
    updateUI();
  }

  return { reset, destroy };
}
