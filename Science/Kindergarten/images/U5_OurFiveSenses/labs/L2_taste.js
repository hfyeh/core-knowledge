export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--line:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--main:#1f555c;--main-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:var(--radius);padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:10px;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px}.lab-top .ck-ui-tabs{display:flex;flex:1 1 auto;min-width:0;gap:6px;flex-wrap:nowrap}.lab-top .ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;padding:6px 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lab-top .ck-ui-icon{flex:0 0 auto;width:48px;height:48px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;background:var(--card);border:1px solid var(--line);border-radius:var(--radius);overflow:hidden}.lab-canvas{display:block;width:100%;height:360px;touch-action:none;cursor:grab;outline:none}.lab-canvas:active{cursor:grabbing}.lab-canvas:focus-visible{outline:3px solid var(--main);outline-offset:-3px}.lab-bottom{display:flex;gap:10px;align-items:stretch}.lab-msg,.lab-ctrl{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:12px;display:flex;flex-direction:column;gap:10px}.lab-msg{flex:1.45 1 0;min-width:0}.lab-ctrl{flex:1 1 0;min-width:0}.lab-q{margin:0;font-size:24px;line-height:1.3;font-weight:700;color:var(--ink)}.lab-sub{margin:0;font-size:20px;line-height:1.35;color:var(--ink)}.lab-quote{margin:0;padding:8px 10px;background:var(--main-soft);border-left:4px solid var(--main);border-radius:8px;font-size:18px;line-height:1.35;color:var(--ink)}.lab-choices{display:flex;gap:8px;flex-wrap:wrap}.lab-choices .ck-ui-choice{flex:1 1 140px;min-height:56px;padding:8px 12px;display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}.lab-ops{display:flex;flex-direction:column;gap:8px}.lab-ops .ck-ui-op,.lab-ops .ck-ui-sec{width:100%;min-height:52px;padding:8px 12px;white-space:nowrap}.lab-ctrl .ck-ui-nav{margin-top:auto;display:flex;gap:8px;padding-top:4px}.lab-ctrl .ck-ui-nav .ck-ui-prev,.lab-ctrl .ck-ui-nav .ck-ui-next{flex:1 1 0;min-height:52px;padding:8px 10px;white-space:nowrap}.lab-hidden{display:none !important}@media (max-width:559px){.lab-bottom{flex-direction:column}.lab-msg,.lab-ctrl{flex:1 1 auto;width:100%}.lab-q{font-size:22px}.lab-sub{font-size:19px}}@media (max-width:520px){.lab{padding:8px;gap:8px}.lab-top .ck-ui-tab{font-size:12px;padding:6px 4px}.lab-choices .ck-ui-choice{flex:1 1 120px;min-height:52px;padding:6px 8px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 甜和鹹</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 酸和苦</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 先問大人</button></div><button type=\"button\" class=\"ck-ui-icon\" data-role=\"mute\" aria-label=\"靜音\" title=\"聲音開關\">🔊</button></div><div class=\"lab-stage\" data-role=\"stage\"><canvas class=\"lab-canvas\" data-role=\"canvas\" tabindex=\"0\" aria-label=\"嚐一嚐互動場景：把食物拖到正確的盤子\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-msg\" data-role=\"msg\"><p class=\"lab-q\" data-role=\"question\"></p><div class=\"lab-choices\" data-role=\"choices\"></div><p class=\"lab-sub lab-hidden\" data-role=\"result\"></p><p class=\"lab-quote lab-hidden\" data-role=\"quote\"></p></div><div class=\"lab-ctrl\" data-role=\"ctrl\"><div class=\"lab-ops\" data-role=\"ops\"><button type=\"button\" class=\"ck-ui-op\" data-role=\"demo\">✨ 示範</button><button type=\"button\" class=\"ck-ui-sec\" data-role=\"retry\">↺ 再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-role=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-role=\"next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const signal = ctx.signal;
  const reduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const canvas = root.querySelector('[data-role="canvas"]');
  const stage = root.querySelector('[data-role="stage"]');
  const c2d = canvas.getContext('2d');
  const qEl = root.querySelector('[data-role="question"]');
  const choicesEl = root.querySelector('[data-role="choices"]');
  const resultEl = root.querySelector('[data-role="result"]');
  const quoteEl = root.querySelector('[data-role="quote"]');
  const opsEl = root.querySelector('[data-role="ops"]');
  const demoBtn = root.querySelector('[data-role="demo"]');
  const retryBtn = root.querySelector('[data-role="retry"]');
  const prevBtn = root.querySelector('[data-role="prev"]');
  const nextBtn = root.querySelector('[data-role="next"]');
  const muteBtn = root.querySelector('[data-role="mute"]');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));

  const STEPS = {
    1: {
      title: '甜和鹹',
      question: '蜂蜜是什麼味道？',
      choices: [
        { id: 'sweet', label: '甜甜的', icon: 'honey' },
        { id: 'salty', label: '鹹鹹的', icon: 'salt' }
      ],
      correctGuess: 'sweet',
      plates: [
        { id: 'sweet', label: '甜', color: '#f6b3c2', rim: '#d96b88', bg: '#fff0f4', icon: 'heart' },
        { id: 'salty', label: '鹹', color: '#9cc7e8', rim: '#4a85b8', bg: '#eef6fc', icon: 'salt' }
      ],
      items: [
        { id: 'honey', label: '蜂蜜', target: 'sweet', icon: 'honey' },
        { id: 'maple', label: '楓糖漿', target: 'sweet', icon: 'maple' },
        { id: 'pretzel', label: '椒鹽脆餅', target: 'salty', icon: 'pretzel' },
        { id: 'chips', label: '洋芋片', target: 'salty', icon: 'chips' }
      ],
      doneHint: '蜂蜜、楓糖漿是甜的；脆餅、洋芋片是鹹的！',
      quote: '課本說：「蜂蜜是甜的。」',
      guessRight: '你猜對了！蜂蜜是甜的。',
      guessWrong: '再試試看，蜂蜜是甜的。'
    },
    2: {
      title: '酸和苦',
      question: '檸檬是什麼味道？',
      choices: [
        { id: 'sour', label: '酸酸的', icon: 'lemon' },
        { id: 'bitter', label: '苦苦的', icon: 'cocoa' }
      ],
      correctGuess: 'sour',
      plates: [
        { id: 'sour', label: '酸', color: '#f6e27a', rim: '#c7a624', bg: '#fffbe6', icon: 'lemon' },
        { id: 'bitter', label: '苦', color: '#b79784', rim: '#6f4e3c', bg: '#f5eee9', icon: 'cocoa' }
      ],
      items: [
        { id: 'lemon', label: '檸檬', target: 'sour', icon: 'lemon' },
        { id: 'lime', label: '萊姆', target: 'sour', icon: 'lime' },
        { id: 'grapefruit', label: '葡萄柚', target: 'bitter', icon: 'grapefruit' },
        { id: 'cocoa', label: '無糖可可粉', target: 'bitter', icon: 'cocoa' }
      ],
      doneHint: '檸檬、萊姆是酸的；葡萄柚、可可是苦的！',
      quote: '課本說：「檸檬和萊姆是酸的。」',
      guessRight: '你猜對了！檸檬是酸的。',
      guessWrong: '再試試看，檸檬是酸的。'
    },
    3: {
      title: '先問大人',
      question: '看到骷髏頭符號的瓶子，可以嚐嗎？',
      choices: [
        { id: 'dont', label: '不可以', icon: 'no' },
        { id: 'safe', label: '可以', icon: 'smile' }
      ],
      correctGuess: 'dont',
      plates: [
        { id: 'safe', label: '可以吃', color: '#9de0b5', rim: '#2e9158', bg: '#eefaf2', icon: 'smile' },
        { id: 'dont', label: '不要嚐', color: '#f5a5a0', rim: '#c94038', bg: '#fff0ef', icon: 'no' }
      ],
      items: [
        { id: 'apple', label: '大人給的蘋果', target: 'safe', icon: 'apple' },
        { id: 'soup', label: '媽媽做的湯', target: 'safe', icon: 'soup' },
        { id: 'poison', label: '骷髏瓶', target: 'dont', icon: 'poison' },
        { id: 'berry', label: '路邊莓果', target: 'dont', icon: 'berry' }
      ],
      doneHint: '不確定，就不要嚐！先問大人。',
      quote: '課本說：「如果不是照顧你的大人拿給你的東西，千萬不要嚐或吃。」',
      guessRight: '你猜對了！不能嚐！',
      guessWrong: '有危險符號，不可以嚐。'
    }
  };

  let step = 1;
  let phase = 'guess'; // 'guess' | 'play' | 'done'
  let guess = null;
  let placed = {}; // { itemId: plateId }
  let correct = false;

  let cssW = 600;
  let cssH = 380;
  let time = 0;
  let blinkT = 2.4;
  let mascotMood = 'idle'; // idle | sweet | salty | sour | bitter | safe | dont | wrong
  let mascotMoodT = 0;
  let mascotBounce = 0;
  let mascotShake = 0;

  let cardStates = {}; // itemId -> { x, y, homeX, homeY, tx, ty, shakeT, scale, placedPlate }
  let layout = { plates: [], cards: [], table: {}, mascot: {} };
  let dragging = null; // { id, ox, oy, x, y, vx, vy, lx, ly }
  let particles = [];
  let pops = []; // { text, x, y, t, dur, color }
  let demoAnim = null; // { id, sx, sy, ex, ey, t, dur, target }

  function playTone(kind) {
    const a = ctx.audio;
    if (!a || !a.enabled || !a.context) return;
    const ac = a.context;
    const now = ac.currentTime;
    const g = ac.createGain();
    g.connect(ac.destination);
    const o = ac.createOscillator();
    o.connect(g);
    if (kind === 'good') {
      o.type = 'triangle';
      o.frequency.setValueAtTime(523, now);
      o.frequency.exponentialRampToValueAtTime(784, now + 0.14);
      g.gain.setValueAtTime(0.001, now);
      g.gain.exponentialRampToValueAtTime(0.14, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      o.start(now); o.stop(now + 0.3);
    } else if (kind === 'win') {
      const notes = [523, 659, 784, 1047];
      notes.forEach((f, idx) => {
        const osc = ac.createOscillator();
        const gg = ac.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now + idx * 0.09);
        gg.gain.setValueAtTime(0.001, now + idx * 0.09);
        gg.gain.exponentialRampToValueAtTime(0.12, now + idx * 0.09 + 0.02);
        gg.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.32);
        osc.connect(gg); gg.connect(ac.destination);
        osc.start(now + idx * 0.09); osc.stop(now + idx * 0.09 + 0.34);
      });
    } else if (kind === 'bad') {
      o.type = 'sine';
      o.frequency.setValueAtTime(240, now);
      o.frequency.exponentialRampToValueAtTime(160, now + 0.18);
      g.gain.setValueAtTime(0.001, now);
      g.gain.exponentialRampToValueAtTime(0.12, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      o.start(now); o.stop(now + 0.24);
    } else if (kind === 'pick') {
      o.type = 'sine';
      o.frequency.setValueAtTime(420, now);
      o.frequency.exponentialRampToValueAtTime(520, now + 0.06);
      g.gain.setValueAtTime(0.001, now);
      g.gain.exponentialRampToValueAtTime(0.08, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      o.start(now); o.stop(now + 0.1);
    }
  }

  function spawnParticles(x, y, colors, count) {
    if (reduced) count = Math.min(count, 4);
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const spd = 60 + Math.random() * 110;
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        r: 4 + Math.random() * 4,
        t: 0,
        dur: 0.55 + Math.random() * 0.25,
        color: colors[i % colors.length]
      });
    }
  }

  function spawnPop(text, x, y, color) {
    pops.push({ text, x, y, t: 0, dur: 0.95, color: color || '#1f555c' });
  }

  function roundRectPath(c, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rr, y);
    c.arcTo(x + w, y, x + w, y + h, rr);
    c.arcTo(x + w, y + h, x, y + h, rr);
    c.arcTo(x, y + h, x, y, rr);
    c.arcTo(x, y, x + w, y, rr);
    c.closePath();
  }

  function computeLayout() {
    const s = STEPS[step];
    const compact = cssW < 520;
    const w = cssW;
    const h = cssH;

    // Top tray of 4 food cards
    const cardCount = s.items.length;
    const padX = compact ? 10 : 18;
    const gap = compact ? 8 : 12;
    const maxCardW = compact ? (w - padX * 2 - gap * 3) / 4 : Math.min(118, (w - padX * 2 - gap * 3) / 4);
    const cardW = Math.max(66, maxCardW);
    const cardH = compact ? 88 : 98;
    const totalCardsW = cardW * cardCount + gap * (cardCount - 1);
    const cardsStartX = (w - totalCardsW) / 2;
    const cardsY = compact ? 16 : 20;

    // Picnic table area
    const tableTop = cardsY + cardH + (compact ? 24 : 26);
    const tableW = compact ? w - 16 : w - 148;
    const tableX = compact ? 8 : 18;
    const tableH = Math.max(142, h - tableTop - (compact ? 86 : 24));

    // Plates inside table
    const pGap = compact ? 12 : 22;
    const pW = Math.min(compact ? 170 : 210, (tableW - pGap * 3) / 2);
    const pH = Math.min(compact ? 116 : 138, tableH - 26);
    const platesTotalW = pW * 2 + pGap;
    const pStartX = tableX + (tableW - platesTotalW) / 2;
    const pY = tableTop + (tableH - pH) / 2 + 4;

    const plates = s.plates.map((p, idx) => ({
      ...p,
      x: pStartX + idx * (pW + pGap),
      y: pY,
      w: pW,
      h: pH,
      cx: pStartX + idx * (pW + pGap) + pW / 2,
      cy: pY + pH / 2
    }));

    const cards = s.items.map((it, idx) => {
      const cx = cardsStartX + idx * (cardW + gap) + cardW / 2;
      const cy = cardsY + cardH / 2;
      return { ...it, x: cardsStartX + idx * (cardW + gap), y: cardsY, w: cardW, h: cardH, cx, cy };
    });

    const mascot = compact
      ? { cx: w * 0.5, cy: h - 42, r: 30, compact: true }
      : { cx: tableX + tableW + (w - (tableX + tableW)) / 2, cy: tableTop + tableH * 0.54, r: 44, compact: false };

    layout = { plates, cards, table: { x: tableX, y: tableTop, w: tableW, h: tableH }, mascot, compact };

    // Sync cardState home positions & placed positions
    cards.forEach((c) => {
      const st = cardStates[c.id];
      if (!st) {
        cardStates[c.id] = { x: c.cx, y: c.cy, homeX: c.cx, homeY: c.cy, tx: c.cx, ty: c.cy, shakeT: 0, scale: 1 };
      } else {
        st.homeX = c.cx;
        st.homeY = c.cy;
        if (placed[c.id]) {
          const pPos = getPlacedPos(c.id, placed[c.id]);
          st.tx = pPos.x; st.ty = pPos.y;
          st.x = pPos.x; st.y = pPos.y;
          st.scale = compact ? 0.62 : 0.68;
        } else if (!dragging || dragging.id !== c.id) {
          st.tx = c.cx; st.ty = c.cy;
          if (!demoAnim || demoAnim.id !== c.id) {
            st.x = c.cx; st.y = c.cy;
          }
          st.scale = 1;
        }
      }
    });
  }

  function getPlacedPos(itemId, plateId) {
    const plate = layout.plates.find((p) => p.id === plateId);
    if (!plate) return { x: cssW / 2, y: cssH / 2 };
    const s = STEPS[step];
    const siblings = s.items.filter((it) => it.target === plateId);
    const idx = siblings.findIndex((it) => it.id === itemId);
    const offset = siblings.length === 2 ? (idx === 0 ? -plate.w * 0.24 : plate.w * 0.24) : 0;
    return { x: plate.cx + offset, y: plate.cy + 14 };
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    const w = Math.max(280, Math.round(rect.width || 600));
    const compact = w < 520;
    const h = Math.max(240, Math.min(520, Math.round(compact ? 375 : w * 0.56)));
    cssW = w;
    cssH = h;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.style.height = h + 'px';
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    computeLayout();
  }

  function drawIcon(c, type, x, y, r) {
    c.save();
    c.translate(x, y);
    if (type === 'honey') {
      // Honey jar
      c.fillStyle = '#f5a623';
      roundRectPath(c, -r * 0.62, -r * 0.45, r * 1.24, r * 1.08, r * 0.35);
      c.fill();
      c.strokeStyle = '#b96d08'; c.lineWidth = 2; c.stroke();
      c.fillStyle = '#ffd56a';
      c.beginPath(); c.ellipse(-r * 0.22, -r * 0.05, r * 0.16, r * 0.32, -0.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff8dc';
      roundRectPath(c, -r * 0.48, -r * 0.72, r * 0.96, r * 0.3, r * 0.12);
      c.fill(); c.strokeStyle = '#b96d08'; c.stroke();
    } else if (type === 'maple') {
      // Maple syrup bottle
      c.fillStyle = '#b8501c';
      roundRectPath(c, -r * 0.5, -r * 0.32, r * 1.0, r * 0.95, r * 0.26);
      c.fill(); c.strokeStyle = '#752d0a'; c.lineWidth = 2; c.stroke();
      c.fillStyle = '#d47031';
      roundRectPath(c, -r * 0.24, -r * 0.74, r * 0.48, r * 0.46, r * 0.12);
      c.fill(); c.stroke();
      c.fillStyle = '#f8d26a';
      c.beginPath(); c.arc(0, r * 0.15, r * 0.24, 0, Math.PI * 2); c.fill();
    } else if (type === 'pretzel') {
      // Pretzel
      c.strokeStyle = '#a05a2c';
      c.lineWidth = r * 0.3;
      c.lineCap = 'round';
      c.beginPath(); c.arc(-r * 0.28, -r * 0.08, r * 0.32, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.arc(r * 0.28, -r * 0.08, r * 0.32, 0, Math.PI * 2); c.stroke();
      c.fillStyle = '#fff';
      for (const [sx, sy] of [[-0.4, -0.25], [0.35, -0.22], [0, 0.12], [-0.15, 0.28]]) {
        c.beginPath(); c.arc(sx * r, sy * r, 2.2, 0, Math.PI * 2); c.fill();
      }
    } else if (type === 'chips') {
      // Potato chips
      c.fillStyle = '#f6c85f'; c.strokeStyle = '#c48d1e'; c.lineWidth = 2;
      c.beginPath(); c.ellipse(-r * 0.22, r * 0.08, r * 0.52, r * 0.34, -0.3, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#ffd977';
      c.beginPath(); c.ellipse(r * 0.2, -r * 0.1, r * 0.52, r * 0.32, 0.25, 0, Math.PI * 2); c.fill(); c.stroke();
    } else if (type === 'salt') {
      c.fillStyle = '#e8f1f8'; c.strokeStyle = '#4a85b8'; c.lineWidth = 2;
      roundRectPath(c, -r * 0.42, -r * 0.35, r * 0.84, r * 0.92, r * 0.2);
      c.fill(); c.stroke();
      c.fillStyle = '#9bb6cc';
      roundRectPath(c, -r * 0.36, -r * 0.66, r * 0.72, r * 0.32, r * 0.12);
      c.fill(); c.stroke();
      c.fillStyle = '#fff';
      c.beginPath(); c.arc(-r * 0.1, r * 0.1, r * 0.08, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(r * 0.12, r * 0.24, r * 0.07, 0, Math.PI * 2); c.fill();
    } else if (type === 'lemon') {
      c.fillStyle = '#ffe44d'; c.strokeStyle = '#c9a612'; c.lineWidth = 2;
      c.beginPath(); c.ellipse(0, 0, r * 0.72, r * 0.52, -0.25, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#fff59d';
      c.beginPath(); c.ellipse(-r * 0.2, -r * 0.16, r * 0.22, r * 0.1, -0.25, 0, Math.PI * 2); c.fill();
    } else if (type === 'lime') {
      c.fillStyle = '#7ed957'; c.strokeStyle = '#3b8c23'; c.lineWidth = 2;
      c.beginPath(); c.arc(0, 0, r * 0.58, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#c5f5a6';
      c.beginPath(); c.arc(0, 0, r * 0.36, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#3b8c23'; c.lineWidth = 1.5;
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * r * 0.36, Math.sin(a) * r * 0.36); c.stroke();
      }
    } else if (type === 'grapefruit') {
      c.fillStyle = '#ff9aa2'; c.strokeStyle = '#c94f5d'; c.lineWidth = 2.5;
      c.beginPath(); c.arc(0, 0, r * 0.62, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#ff6f7d';
      c.beginPath(); c.arc(0, 0, r * 0.44, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#fff'; c.lineWidth = 2;
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.45); c.stroke();
      }
    } else if (type === 'cocoa') {
      c.fillStyle = '#7a4f38'; c.strokeStyle = '#4c2c1b'; c.lineWidth = 2;
      roundRectPath(c, -r * 0.55, -r * 0.42, r * 1.1, r * 0.98, r * 0.16);
      c.fill(); c.stroke();
      c.fillStyle = '#b98b70';
      c.beginPath(); c.ellipse(0, -r * 0.42, r * 0.52, r * 0.16, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    } else if (type === 'apple') {
      c.fillStyle = '#e84a4a'; c.strokeStyle = '#a32323'; c.lineWidth = 2;
      c.beginPath(); c.arc(-r * 0.2, r * 0.05, r * 0.42, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(r * 0.2, r * 0.05, r * 0.42, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(0, r * 0.08, r * 0.58, r * 0.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.strokeStyle = '#6b4226'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(0, -r * 0.35); c.lineTo(r * 0.08, -r * 0.68); c.stroke();
      c.fillStyle = '#53b85a';
      c.beginPath(); c.ellipse(r * 0.24, -r * 0.52, r * 0.22, r * 0.11, -0.4, 0, Math.PI * 2); c.fill();
    } else if (type === 'soup') {
      c.fillStyle = '#ffd194'; c.strokeStyle = '#c47b27'; c.lineWidth = 2;
      c.beginPath(); c.arc(0, r * 0.05, r * 0.58, 0, Math.PI); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#f5a65b';
      c.beginPath(); c.ellipse(0, r * 0.05, r * 0.58, r * 0.2, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.strokeStyle = '#b9c9cb'; c.lineWidth = 2;
      for (const sx of [-0.22, 0, 0.22]) {
        c.beginPath(); c.moveTo(sx * r, -r * 0.2); c.quadraticCurveTo(sx * r + 4, -r * 0.4, sx * r, -r * 0.62); c.stroke();
      }
    } else if (type === 'poison') {
      // Bottle with skull symbol, NO text
      c.fillStyle = '#6e4e85'; c.strokeStyle = '#3b244d'; c.lineWidth = 2;
      roundRectPath(c, -r * 0.48, -r * 0.3, r * 0.96, r * 0.92, r * 0.22);
      c.fill(); c.stroke();
      c.fillStyle = '#4f3563';
      roundRectPath(c, -r * 0.22, -r * 0.68, r * 0.44, r * 0.42, r * 0.1);
      c.fill(); c.stroke();
      // White skull
      c.fillStyle = '#fff';
      c.beginPath(); c.arc(0, r * 0.08, r * 0.28, 0, Math.PI * 2); c.fill();
      c.fillRect(-r * 0.14, r * 0.22, r * 0.28, r * 0.16);
      c.fillStyle = '#3b244d';
      c.beginPath(); c.arc(-r * 0.1, r * 0.06, r * 0.07, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(r * 0.1, r * 0.06, r * 0.07, 0, Math.PI * 2); c.fill();
    } else if (type === 'berry') {
      // Unknown wild red berries on twig
      c.strokeStyle = '#5a432b'; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(-r * 0.4, -r * 0.45); c.quadraticCurveTo(0, -r * 0.1, r * 0.35, r * 0.1); c.stroke();
      c.fillStyle = '#4f9c46';
      c.beginPath(); c.ellipse(-r * 0.22, -r * 0.36, r * 0.25, r * 0.12, -0.5, 0, Math.PI * 2); c.fill();
      for (const [bx, by] of [[-0.22, 0.12], [0.18, 0.04], [0, 0.32]]) {
        c.fillStyle = '#c92a49'; c.strokeStyle = '#7a1126'; c.lineWidth = 1.6;
        c.beginPath(); c.arc(bx * r, by * r, r * 0.24, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#ff8fa3';
        c.beginPath(); c.arc(bx * r - 3, by * r - 3, r * 0.07, 0, Math.PI * 2); c.fill();
      }
    } else if (type === 'heart') {
      c.fillStyle = '#e85d75';
      c.beginPath();
      c.moveTo(0, r * 0.45);
      c.bezierCurveTo(-r * 0.75, -r * 0.05, -r * 0.55, -r * 0.65, 0, -r * 0.2);
      c.bezierCurveTo(r * 0.55, -r * 0.65, r * 0.75, -r * 0.05, 0, r * 0.45);
      c.fill();
    } else if (type === 'smile') {
      c.fillStyle = '#53c67c'; c.strokeStyle = '#257d46'; c.lineWidth = 2;
      c.beginPath(); c.arc(0, 0, r * 0.58, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#1f3436';
      c.beginPath(); c.arc(-r * 0.2, -r * 0.12, r * 0.08, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(r * 0.2, -r * 0.12, r * 0.08, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#1f3436'; c.lineWidth = 2.4; c.lineCap = 'round';
      c.beginPath(); c.arc(0, r * 0.04, r * 0.26, 0.2, Math.PI - 0.2); c.stroke();
    } else if (type === 'no') {
      c.fillStyle = '#fff'; c.strokeStyle = '#d64541'; c.lineWidth = 4.5;
      c.beginPath(); c.arc(0, 0, r * 0.56, 0, Math.PI * 2); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(-r * 0.38, -r * 0.38); c.lineTo(r * 0.38, r * 0.38); c.stroke();
    }
    c.restore();
  }

  function drawBackground(c) {
    // Carnival outdoor sky gradient
    const sky = c.createLinearGradient(0, 0, 0, cssH);
    sky.addColorStop(0, '#dff3f7');
    sky.addColorStop(0.55, '#f6fbfc');
    sky.addColorStop(1, '#e3f1df');
    c.fillStyle = sky;
    c.fillRect(0, 0, cssW, cssH);

    // Drifting clouds
    c.fillStyle = 'rgba(255,255,255,0.82)';
    const cx1 = ((time * 8) % (cssW + 120)) - 60;
    const cx2 = ((time * 5 + cssW * 0.5) % (cssW + 120)) - 60;
    for (const [cx, cy, s] of [[cx1, 34, 1], [cx2, 56, 0.78]]) {
      c.beginPath();
      c.arc(cx, cy, 18 * s, 0, Math.PI * 2);
      c.arc(cx + 18 * s, cy - 6 * s, 22 * s, 0, Math.PI * 2);
      c.arc(cx + 38 * s, cy, 16 * s, 0, Math.PI * 2);
      c.fill();
    }

    // Subtle carnival pennant bunting at top
    const colors = ['#f2a28a', '#ffd56a', '#8fd1d9', '#a8e0b0'];
    const flagW = 24;
    const n = Math.ceil(cssW / flagW);
    c.strokeStyle = '#c0d6d8';
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(0, 8);
    for (let i = 0; i <= n; i++) c.lineTo(i * flagW, 12 + Math.sin(i * 0.9 + time * 1.1) * 1.5);
    c.stroke();
    for (let i = 0; i < n; i++) {
      c.fillStyle = colors[i % colors.length];
      c.globalAlpha = 0.55;
      c.beginPath();
      c.moveTo(i * flagW + 2, 10);
      c.lineTo((i + 1) * flagW - 2, 10);
      c.lineTo(i * flagW + flagW / 2, 22 + Math.sin(time * 2 + i) * 1.2);
      c.closePath();
      c.fill();
    }
    c.globalAlpha = 1;

    // Soft grass band at bottom
    c.fillStyle = '#cce7c4';
    c.fillRect(0, layout.table.y + layout.table.h * 0.45, cssW, cssH);
  }

  function drawTable(c) {
    const t = layout.table;
    // Shadow
    c.fillStyle = 'rgba(31,52,54,0.12)';
    roundRectPath(c, t.x + 4, t.y + 8, t.w, t.h, 20);
    c.fill();

    // Wooden picnic table surface
    const g = c.createLinearGradient(t.x, t.y, t.x, t.y + t.h);
    g.addColorStop(0, '#f3d4aa');
    g.addColorStop(1, '#e1b57f');
    c.fillStyle = g;
    roundRectPath(c, t.x, t.y, t.w, t.h, 18);
    c.fill();
    c.strokeStyle = '#b9864e';
    c.lineWidth = 3;
    c.stroke();

    // Wood plank lines
    c.strokeStyle = 'rgba(138, 92, 42, 0.16)';
    c.lineWidth = 2;
    for (let i = 1; i <= 3; i++) {
      const py = t.y + (t.h * i) / 4;
      c.beginPath(); c.moveTo(t.x + 12, py); c.lineTo(t.x + t.w - 12, py); c.stroke();
    }
  }

  function drawPlates(c) {
    layout.plates.forEach((p) => {
      const isHover = dragging && dragging.x >= p.x && dragging.x <= p.x + p.w && dragging.y >= p.y && dragging.y <= p.y + p.h;
      c.save();
      if (isHover) {
        c.translate(p.cx, p.cy);
        c.scale(1.04, 1.04);
        c.translate(-p.cx, -p.cy);
      }
      // Shadow
      c.fillStyle = 'rgba(31,52,54,0.14)';
      roundRectPath(c, p.x + 2, p.y + 6, p.w, p.h, 24);
      c.fill();

      // Plate body
      c.fillStyle = p.bg;
      roundRectPath(c, p.x, p.y, p.w, p.h, 22);
      c.fill();
      c.strokeStyle = p.rim;
      c.lineWidth = isHover ? 5 : 4;
      c.stroke();

      // Top capsule label
      const pillW = Math.max(58, p.label.length * 22 + 24);
      const pillH = 30;
      const px = p.cx - pillW / 2;
      const py = p.y - 12;
      c.fillStyle = p.rim;
      roundRectPath(c, px, py, pillW, pillH, 15);
      c.fill();
      c.fillStyle = '#fff';
      c.font = '700 18px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(p.label, p.cx, py + pillH / 2 + 1);

      // Subtle background icon inside plate when empty
      const hasAny = Object.values(placed).some((pid) => pid === p.id);
      if (!hasAny) {
        c.globalAlpha = 0.28;
        drawIcon(c, p.icon, p.cx, p.cy + 10, Math.min(p.w, p.h) * 0.28);
        c.globalAlpha = 1;
      }
      c.restore();
    });
  }

  function drawMascot(c) {
    const m = layout.mascot;
    const breath = reduced ? 0 : Math.sin(time * 2.4) * 2.5;
    const shakeX = reduced ? 0 : Math.sin(mascotShake * 38) * 8 * mascotShake;
    const bounceY = reduced ? 0 : -Math.abs(Math.sin(mascotBounce * Math.PI)) * 12;
    const r = m.r;
    c.save();
    c.translate(m.cx + shakeX, m.cy + breath + bounceY);

    // Shadow
    c.fillStyle = 'rgba(31,52,54,0.14)';
    c.beginPath(); c.ellipse(0, r * 0.98, r * 0.78, r * 0.16, 0, 0, Math.PI * 2); c.fill();

    // Cute pink tongue body
    const tg = c.createRadialGradient(-r * 0.25, -r * 0.3, r * 0.1, 0, 0, r * 1.15);
    tg.addColorStop(0, '#ffb8cc');
    tg.addColorStop(1, '#f26d91');
    c.fillStyle = tg;
    c.strokeStyle = '#c44569';
    c.lineWidth = 3;
    roundRectPath(c, -r * 0.85, -r * 0.92, r * 1.7, r * 1.78, r * 0.78);
    c.fill();
    c.stroke();

    // Center tongue groove
    c.strokeStyle = 'rgba(196,69,105,0.28)';
    c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(0, -r * 0.88); c.lineTo(0, -r * 0.42); c.stroke();

    // Taste bud dots
    c.fillStyle = 'rgba(255,255,255,0.55)';
    for (const [dx, dy] of [[-0.5, -0.45], [0.52, -0.4], [-0.56, 0.25], [0.56, 0.3], [0.32, 0.58], [-0.34, 0.56]]) {
      c.beginPath(); c.arc(dx * r, dy * r, r * 0.08, 0, Math.PI * 2); c.fill();
    }

    // Face based on mood
    const blink = blinkT <= 0.14 && mascotMood === 'idle';
    c.fillStyle = '#1f3436';
    c.strokeStyle = '#1f3436';
    c.lineWidth = 2.8;
    c.lineCap = 'round';

    if (mascotMood === 'sweet') {
      drawIcon(c, 'heart', -r * 0.3, -r * 0.12, r * 0.22);
      drawIcon(c, 'heart', r * 0.3, -r * 0.12, r * 0.22);
      c.beginPath(); c.arc(0, r * 0.16, r * 0.26, 0.15, Math.PI - 0.15); c.stroke();
    } else if (mascotMood === 'sour') {
      // Squinted eyes + puckered mouth
      c.beginPath(); c.moveTo(-r * 0.44, -r * 0.2); c.lineTo(-r * 0.18, -r * 0.08); c.lineTo(-r * 0.44, 0.02 * r); c.stroke();
      c.beginPath(); c.moveTo(r * 0.44, -r * 0.2); c.lineTo(r * 0.18, -r * 0.08); c.lineTo(r * 0.44, 0.02 * r); c.stroke();
      c.beginPath(); c.arc(0, r * 0.24, r * 0.1, 0, Math.PI * 2); c.stroke();
    } else if (mascotMood === 'bitter') {
      c.beginPath(); c.arc(-r * 0.3, -r * 0.12, r * 0.09, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(r * 0.3, -r * 0.12, r * 0.09, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(-r * 0.26, r * 0.2); c.quadraticCurveTo(0, r * 0.08, r * 0.26, r * 0.2); c.stroke();
      c.fillStyle = '#ff809f';
      c.beginPath(); c.ellipse(0, r * 0.34, r * 0.15, r * 0.22, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    } else if (mascotMood === 'wrong') {
      c.beginPath(); c.arc(-r * 0.3, -r * 0.12, r * 0.09, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(r * 0.3, -r * 0.12, r * 0.09, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(-r * 0.2, r * 0.26); c.quadraticCurveTo(0, r * 0.16, r * 0.2, r * 0.26); c.stroke();
    } else if (mascotMood === 'salty' || mascotMood === 'safe' || mascotMood === 'dont') {
      // Happy satisfied arcs
      c.beginPath(); c.arc(-r * 0.3, -r * 0.08, r * 0.12, Math.PI, 0); c.stroke();
      c.beginPath(); c.arc(r * 0.3, -r * 0.08, r * 0.12, Math.PI, 0); c.stroke();
      c.beginPath(); c.arc(0, r * 0.12, r * 0.24, 0.2, Math.PI - 0.2); c.stroke();
    } else {
      if (blink) {
        c.beginPath(); c.moveTo(-r * 0.4, -r * 0.12); c.lineTo(-r * 0.18, -r * 0.12); c.stroke();
        c.beginPath(); c.moveTo(r * 0.18, -r * 0.12); c.lineTo(r * 0.4, -r * 0.12); c.stroke();
      } else {
        c.beginPath(); c.arc(-r * 0.28, -r * 0.12, r * 0.1, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(r * 0.28, -r * 0.12, r * 0.1, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#fff';
        c.beginPath(); c.arc(-r * 0.31, -r * 0.16, r * 0.035, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(r * 0.25, -r * 0.16, r * 0.035, 0, Math.PI * 2); c.fill();
      }
      c.beginPath(); c.arc(0, r * 0.14, r * 0.18, 0.25, Math.PI - 0.25); c.stroke();
    }

    // Rosy cheeks
    c.fillStyle = 'rgba(255,92,138,0.45)';
    c.beginPath(); c.ellipse(-r * 0.5, r * 0.08, r * 0.13, r * 0.08, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(r * 0.5, r * 0.08, r * 0.13, r * 0.08, 0, 0, Math.PI * 2); c.fill();

    c.restore();
  }

  function drawCards(c) {
    const order = layout.cards.slice().sort((a, b) => {
      const ad = dragging && dragging.id === a.id ? 2 : placed[a.id] ? 1 : 0;
      const bd = dragging && dragging.id === b.id ? 2 : placed[b.id] ? 1 : 0;
      return ad - bd;
    });

    const locked = phase === 'guess';
    order.forEach((card) => {
      const st = cardStates[card.id];
      if (!st) return;
      const isDrag = dragging && dragging.id === card.id;
      const sx = reduced ? 0 : Math.sin(st.shakeT * 42) * 7 * st.shakeT;
      c.save();
      c.translate(st.x + sx, st.y);
      const sc = isDrag ? 1.08 : st.scale;
      c.scale(sc, sc);
      if (locked) c.globalAlpha = 0.72;

      const w = card.w;
      const h = card.h;
      // Card shadow
      c.fillStyle = isDrag ? 'rgba(31,52,54,0.22)' : 'rgba(31,52,54,0.12)';
      roundRectPath(c, -w / 2 + 2, -h / 2 + (isDrag ? 8 : 4), w, h, 16);
      c.fill();

      // Card body
      c.fillStyle = '#fff';
      roundRectPath(c, -w / 2, -h / 2, w, h, 16);
      c.fill();
      c.strokeStyle = placed[card.id] ? '#1f555c' : '#d7e6e8';
      c.lineWidth = placed[card.id] ? 3 : 2;
      c.stroke();

      // Icon
      drawIcon(c, card.icon, 0, -10, Math.min(w, h) * 0.28);

      // Label below icon (at least 13px on compact, 15px on desktop)
      c.fillStyle = '#1f3436';
      const fontSize = layout.compact ? 13 : 15;
      c.font = `700 ${fontSize}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      const lbl = card.label.length > 5 && layout.compact ? card.label.slice(0, 4) : card.label;
      c.fillText(lbl, 0, h * 0.3);

      // Check badge if placed
      if (placed[card.id]) {
        c.fillStyle = '#2e9158';
        c.beginPath(); c.arc(w / 2 - 12, -h / 2 + 12, 10, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#fff'; c.lineWidth = 2.5;
        c.beginPath();
        c.moveTo(w / 2 - 16, -h / 2 + 12);
        c.lineTo(w / 2 - 13, -h / 2 + 15);
        c.lineTo(w / 2 - 7, -h / 2 + 9);
        c.stroke();
      }
      c.restore();
    });
  }

  function drawParticlesAndPops(c) {
    particles.forEach((p) => {
      const a = 1 - p.t / p.dur;
      c.globalAlpha = Math.max(0, a);
      c.fillStyle = p.color;
      c.beginPath(); c.arc(p.x, p.y, p.r * a, 0, Math.PI * 2); c.fill();
    });
    c.globalAlpha = 1;

    pops.forEach((p) => {
      const pr = p.t / p.dur;
      const a = pr < 0.7 ? 1 : (1 - pr) / 0.3;
      const sc = 0.8 + Math.sin(Math.min(1, pr * 2.5) * Math.PI * 0.5) * 0.35;
      c.save();
      c.translate(p.x, p.y - pr * 26);
      c.scale(sc, sc);
      c.globalAlpha = Math.max(0, a);
      c.font = '800 22px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.strokeStyle = '#fff'; c.lineWidth = 5;
      c.strokeText(p.text, 0, 0);
      c.fillStyle = p.color;
      c.fillText(p.text, 0, 0);
      c.restore();
    });
  }

  function render() {
    c2d.clearRect(0, 0, cssW, cssH);
    drawBackground(c2d);
    drawTable(c2d);
    drawPlates(c2d);
    drawMascot(c2d);
    drawCards(c2d);
    drawParticlesAndPops(c2d);
  }

  function updateUI() {
    const s = STEPS[step];
    tabBtns.forEach((b) => {
      const n = Number(b.dataset.step);
      const act = n === step;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-selected', act ? 'true' : 'false');
    });

    qEl.textContent = s.question;

    // Render guess buttons
    choicesEl.innerHTML = '';
    s.choices.forEach((ch) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ck-ui-choice' + (guess === ch.id ? ' is-selected' : '');
      const emojiMap = { honey: '🍯', salt: '🧂', lemon: '🍋', cocoa: '🍫', no: '🚫', smile: '😊' };
      btn.textContent = `${emojiMap[ch.icon] || ''} ${ch.label}`.trim();
      btn.addEventListener('click', () => onGuess(ch.id), { signal });
      choicesEl.appendChild(btn);
    });

    // Hide ops before guessing
    if (phase === 'guess') {
      opsEl.classList.add('lab-hidden');
      resultEl.classList.add('lab-hidden');
      quoteEl.classList.add('lab-hidden');
    } else if (phase === 'play') {
      opsEl.classList.remove('lab-hidden');
      resultEl.classList.remove('lab-hidden');
      quoteEl.classList.add('lab-hidden');
      resultEl.textContent = guess === s.correctGuess ? s.guessRight : s.guessWrong;
    } else {
      opsEl.classList.remove('lab-hidden');
      resultEl.classList.remove('lab-hidden');
      quoteEl.classList.remove('lab-hidden');
      resultEl.textContent = s.doneHint;
      quoteEl.textContent = s.quote;
    }

    demoBtn.disabled = phase !== 'play';
    prevBtn.disabled = step === 1;
    nextBtn.disabled = step === 3;
    muteBtn.textContent = ctx.audio && ctx.audio.enabled ? '🔊' : '🔇';
  }

  function onGuess(id) {
    const s = STEPS[step];
    guess = id;
    correct = id === s.correctGuess;
    if (phase === 'guess') phase = 'play';
    playTone(correct ? 'good' : 'pick');
    updateUI();
  }

  function checkAllDone() {
    const s = STEPS[step];
    const rem = s.items.length - Object.keys(placed).length;
    if (rem === 0 && phase !== 'done') {
      phase = 'done';
      playTone('win');
      spawnParticles(layout.mascot.cx, layout.mascot.cy - 10, ['#ff8fab', '#ffd56a', '#7ed957', '#6ec5e9'], 18);
      spawnPop('太棒了！', layout.mascot.cx, layout.mascot.cy - 54, '#1f555c');
      updateUI();
    }
  }

  function placeItem(itemId, plateId) {
    const s = STEPS[step];
    const item = s.items.find((it) => it.id === itemId);
    const st = cardStates[itemId];
    if (!item || !st) return false;
    if (item.target === plateId) {
      placed[itemId] = plateId;
      const pPos = getPlacedPos(itemId, plateId);
      st.tx = pPos.x; st.ty = pPos.y;
      st.scale = layout.compact ? 0.62 : 0.68;
      mascotMood = plateId;
      mascotMoodT = 2.1;
      mascotBounce = 1;
      playTone('good');
      spawnParticles(pPos.x, pPos.y, ['#ff8fab', '#ffd56a', '#7ed957', '#8fd1d9'], 12);
      spawnPop('嗯～', layout.mascot.cx, layout.mascot.cy - layout.mascot.r - 12, '#c44569');
      checkAllDone();
      updateUI();
      return true;
    } else {
      st.tx = st.homeX; st.ty = st.homeY;
      st.scale = 1;
      st.shakeT = 0.45;
      mascotMood = 'wrong';
      mascotMoodT = 1.0;
      mascotShake = 0.45;
      playTone('bad');
      spawnPop('再試試！', st.homeX, st.homeY + 26, '#c44569');
      return false;
    }
  }

  function runDemo() {
    if (phase !== 'play') return;
    const s = STEPS[step];
    const nextItem = s.items.find((it) => !placed[it.id]);
    if (!nextItem) return;
    const st = cardStates[nextItem.id];
    const targetPos = getPlacedPos(nextItem.id, nextItem.target);
    demoAnim = {
      id: nextItem.id,
      sx: st.x, sy: st.y,
      ex: targetPos.x, ey: targetPos.y,
      t: 0, dur: 0.48,
      target: nextItem.target
    };
  }

  function setStep(n) {
    step = Math.max(1, Math.min(3, n));
    phase = 'guess';
    guess = null;
    placed = {};
    correct = false;
    dragging = null;
    demoAnim = null;
    cardStates = {};
    particles = [];
    pops = [];
    mascotMood = 'idle';
    mascotMoodT = 0;
    computeLayout();
    updateUI();
  }

  function retryStep() {
    phase = guess ? 'play' : 'guess';
    placed = {};
    dragging = null;
    demoAnim = null;
    cardStates = {};
    particles = [];
    pops = [];
    mascotMood = 'idle';
    computeLayout();
    updateUI();
  }

  function pointerPos(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function onPointerDown(e) {
    if (phase !== 'play' || demoAnim) return;
    const { x, y } = pointerPos(e);
    const s = STEPS[step];
    for (let i = s.items.length - 1; i >= 0; i--) {
      const card = layout.cards[i];
      if (!card || placed[card.id]) continue;
      const st = cardStates[card.id];
      if (Math.abs(x - st.x) <= card.w * 0.56 && Math.abs(y - st.y) <= card.h * 0.56) {
        dragging = { id: card.id, ox: st.x - x, oy: st.y - y, x, y };
        canvas.setPointerCapture(e.pointerId);
        playTone('pick');
        break;
      }
    }
  }

  function onPointerMove(e) {
    if (!dragging) return;
    const { x, y } = pointerPos(e);
    dragging.x = x + dragging.ox;
    dragging.y = y + dragging.oy;
    const st = cardStates[dragging.id];
    if (st) {
      st.x = dragging.x;
      st.y = dragging.y;
    }
  }

  function onPointerUp(e) {
    if (!dragging) return;
    const id = dragging.id;
    const st = cardStates[id];
    const hitPlate = layout.plates.find((p) => st.x >= p.x - 10 && st.x <= p.x + p.w + 10 && st.y >= p.y - 14 && st.y <= p.y + p.h + 10);
    dragging = null;
    if (canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
    if (hitPlate) {
      placeItem(id, hitPlate.id);
    } else if (st) {
      st.tx = st.homeX; st.ty = st.homeY;
      st.scale = 1;
    }
  }

  canvas.addEventListener('pointerdown', onPointerDown, { signal });
  canvas.addEventListener('pointermove', onPointerMove, { signal });
  canvas.addEventListener('pointerup', onPointerUp, { signal });
  canvas.addEventListener('pointercancel', onPointerUp, { signal });
  canvas.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && phase === 'play') {
      e.preventDefault();
      runDemo();
    }
  }, { signal });

  tabBtns.forEach((b) => {
    b.addEventListener('click', () => setStep(Number(b.dataset.step)), { signal });
  });
  prevBtn.addEventListener('click', () => setStep(step - 1), { signal });
  nextBtn.addEventListener('click', () => setStep(step + 1), { signal });
  demoBtn.addEventListener('click', runDemo, { signal });
  retryBtn.addEventListener('click', retryStep, { signal });
  muteBtn.addEventListener('click', () => {
    if (ctx.audio && typeof ctx.audio.setEnabled === 'function') {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      updateUI();
    }
  }, { signal });

  const ro = new ResizeObserver(resize);
  ro.observe(stage);
  signal.addEventListener('abort', () => ro.disconnect());

  ctx.onTick((dtMs) => {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    time += dt;
    blinkT -= dt;
    if (blinkT <= 0) blinkT = 2.6 + Math.random() * 2.2;
    if (mascotMoodT > 0) {
      mascotMoodT -= dt;
      if (mascotMoodT <= 0) mascotMood = 'idle';
    }
    if (mascotBounce > 0) mascotBounce = Math.max(0, mascotBounce - dt * 2.2);
    if (mascotShake > 0) mascotShake = Math.max(0, mascotShake - dt * 1.4);

    if (demoAnim) {
      demoAnim.t += dt;
      const u = Math.min(1, demoAnim.t / demoAnim.dur);
      const ease = 1 - Math.pow(1 - u, 3);
      const st = cardStates[demoAnim.id];
      if (st) {
        st.x = demoAnim.sx + (demoAnim.ex - demoAnim.sx) * ease;
        st.y = demoAnim.sy + (demoAnim.ey - demoAnim.sy) * ease - Math.sin(u * Math.PI) * 32;
      }
      if (u >= 1) {
        const done = demoAnim;
        demoAnim = null;
        placeItem(done.id, done.target);
      }
    }

    Object.keys(cardStates).forEach((id) => {
      const st = cardStates[id];
      if (st.shakeT > 0) st.shakeT = Math.max(0, st.shakeT - dt);
      if ((!dragging || dragging.id !== id) && (!demoAnim || demoAnim.id !== id)) {
        st.x += (st.tx - st.x) * Math.min(1, dt * 12);
        st.y += (st.ty - st.y) * Math.min(1, dt * 12);
      }
    });

    particles = particles.filter((p) => {
      p.t += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 220 * dt;
      return p.t < p.dur;
    });
    pops = pops.filter((p) => {
      p.t += dt;
      return p.t < p.dur;
    });

    render();
  });

  function state() {
    const s = STEPS[step];
    const remaining = s.items.length - Object.keys(placed).length;
    return {
      step,
      phase,
      guess,
      placed: { ...placed },
      correct,
      remaining
    };
  }

  function reset() {
    setStep(1);
  }

  function destroy() {
    ro.disconnect();
  }

  // Test hook
  (window.__labs ||= {})['L2_taste'] = {
    setStep,
    setParam(key, value) {
      if (key === 'guess') onGuess(value);
    },
    run: runDemo,
    state
  };

  resize();
  updateUI();

  if (ctx.shot === 'poster') {
    onGuess('sweet');
    placeItem('honey', 'sweet');
    placeItem('pretzel', 'salty');
    mascotMood = 'sweet';
    mascotMoodT = 10;
    spawnParticles(layout.mascot.cx, layout.mascot.cy - 20, ['#ff8fab', '#ffd56a', '#8fd1d9'], 12);
    spawnPop('嗯～', layout.mascot.cx, layout.mascot.cy - layout.mascot.r - 12, '#c44569');
  }

  return { reset, destroy };
}
