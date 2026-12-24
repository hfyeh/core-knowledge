export const css = ".lab{--lab-bg:#ffffff;--lab-soft:#f4f8f8;--lab-border:#d7e6e8;--lab-ink:#1f3436;--lab-muted:#5e7376;--lab-brand:#1f555c;--lab-brand-soft:#e6f5f7;--lab-accent:#f2a28a;--lab-radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--lab-ink);background:var(--lab-soft);border:1px solid var(--lab-border);border-radius:var(--lab-radius);padding:12px;width:100%;max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:10px;overflow-x:hidden}.lab,.lab *{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px}.lab .ck-ui-tabs{display:flex;flex-wrap:nowrap;gap:6px;flex:1;min-width:0}.lab .ck-ui-tab{min-height:44px;flex:1 1 0;min-width:0;white-space:nowrap;padding-inline:6px;display:inline-flex;align-items:center;justify-content:center}.lab .ck-ui-icon{min-width:44px;min-height:44px;flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;border-radius:var(--lab-radius);border:1px solid var(--lab-border);background:var(--lab-bg);overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}.lab-canvas{display:block;width:100%;touch-action:none}.lab-kb-layer{position:absolute;inset:0;pointer-events:none}.lab-kb-item{position:absolute;border-radius:12px;outline:none;pointer-events:none}.lab-panel{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:10px;align-items:stretch}.lab-card{background:var(--lab-bg);border:1px solid var(--lab-border);border-radius:var(--lab-radius);padding:12px 14px;display:flex;flex-direction:column;gap:10px;min-width:0}.lab-msg-title{margin:0;font-size:18px;line-height:1.4;font-weight:700;color:var(--lab-ink)}.lab-msg-sub{margin:0;font-size:16px;line-height:1.45;color:var(--lab-muted)}.lab-msg-sub.is-warn{color:#a9442a;font-weight:600}.lab-msg-quote{margin:0;padding:8px 10px;font-size:15px;line-height:1.45;color:var(--lab-brand);background:var(--lab-brand-soft);border-left:4px solid var(--lab-brand);border-radius:8px}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-choice{min-height:46px;flex:1 1 120px;display:inline-flex;align-items:center;justify-content:center;gap:6px}.lab-ctrl{justify-content:space-between}.lab-ctrl-top{display:flex;flex-direction:column;gap:8px}.lab-ops,.lab-secs{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-op,.lab .ck-ui-sec{min-height:44px;width:100%;display:inline-flex;align-items:center;justify-content:center}.lab .ck-ui-nav{display:flex;gap:8px;margin-top:auto}.lab .ck-ui-prev,.lab .ck-ui-next{min-height:44px;flex:1 1 0;display:inline-flex;align-items:center;justify-content:center}.lab [hidden]{display:none !important}@media (max-width:559px){.lab{padding:8px;gap:8px}.lab-panel{grid-template-columns:minmax(0,1fr)}.lab-card{padding:10px 12px}.lab .ck-ui-choice{flex:1 1 100%}.lab-msg-title{font-size:17px}.lab-msg-sub{font-size:15px}}";
export const html = "<div class=\"lab\" data-lab-id=\"A1_animal_parts\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" data-step=\"1\" aria-selected=\"true\">① 移動</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"2\" aria-selected=\"false\">② 吃東西</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"3\" aria-selected=\"false\">③ 呼吸</button></div><button type=\"button\" class=\"ck-ui-icon\" data-act=\"mute\" aria-label=\"切換聲音\" aria-pressed=\"false\">🔊</button></div><div class=\"lab-stage\" data-role=\"stage\"><canvas class=\"lab-canvas\" data-role=\"canvas\" aria-label=\"動物身體部位互動場景\"></canvas><div class=\"lab-kb-layer\" data-role=\"kb-layer\"></div></div><div class=\"lab-panel\"><div class=\"lab-card lab-msg\" data-role=\"msg\" aria-live=\"polite\"><p class=\"lab-msg-title\" data-role=\"title\"></p><div class=\"lab-choices\" data-role=\"choices\"></div><p class=\"lab-msg-sub\" data-role=\"sub\" hidden></p><p class=\"lab-msg-quote\" data-role=\"quote\" hidden></p></div><div class=\"lab-card lab-ctrl\"><div class=\"lab-ctrl-top\"><div class=\"lab-ops\" data-role=\"ops\" hidden><button type=\"button\" class=\"ck-ui-op\" data-act=\"demo\">示範</button></div><div class=\"lab-secs\" data-role=\"secs\" hidden><button type=\"button\" class=\"ck-ui-sec\" data-act=\"retry\">再試一次</button></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-act=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-act=\"next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const lab = root.classList?.contains('lab') ? root : (root.querySelector('.lab') || root);
  const stage = lab.querySelector('[data-role="stage"]');
  const canvas = lab.querySelector('[data-role="canvas"]');
  const kbLayer = lab.querySelector('[data-role="kb-layer"]');
  const titleEl = lab.querySelector('[data-role="title"]');
  const choicesEl = lab.querySelector('[data-role="choices"]');
  const subEl = lab.querySelector('[data-role="sub"]');
  const quoteEl = lab.querySelector('[data-role="quote"]');
  const opsEl = lab.querySelector('[data-role="ops"]');
  const secsEl = lab.querySelector('[data-role="secs"]');
  const demoBtn = lab.querySelector('[data-act="demo"]');
  const retryBtn = lab.querySelector('[data-act="retry"]');
  const prevBtn = lab.querySelector('[data-act="prev"]');
  const nextBtn = lab.querySelector('[data-act="next"]');
  const muteBtn = lab.querySelector('[data-act="mute"]');
  const tabBtns = Array.from(lab.querySelectorAll('.ck-ui-tab'));
  const g = canvas.getContext('2d');
  const signal = ctx?.signal;
  const isPoster = ctx?.shot === 'poster';
  const FONT = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';

  // Reduced motion check
  const rmMq = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  let reducedMotion = Boolean(rmMq?.matches);
  if (rmMq?.addEventListener) {
    rmMq.addEventListener('change', (e) => { reducedMotion = e.matches; }, { signal });
  }

  // Step configuration
  const STEP_META = {
    1: {
      guessQ: '貓頭鷹要靠哪個部位飛？',
      answer: 'wing',
      choices: [
        { id: 'wing', text: '🪶 翅膀' },
        { id: 'fin', text: '🐟 鰭' },
        { id: 'legs', text: '🦵 長長的腿' },
      ],
      playHint: '把部位卡拖到動物身上！',
      rightTitle: '猜對了！是翅膀喔！',
      wrongTitle: '差一點！是翅膀喔！',
      finding: '翅膀幫鳥飛，鰭幫魚游，長腿幫獵豹跑。',
      quote: '課本說：動物擁有幫助牠們移動的部位。',
      cards: [
        { id: 'fin', label: '鰭', target: 'fish' },
        { id: 'legs', label: '長長的腿', target: 'cheetah' },
        { id: 'wing', label: '翅膀', target: 'owl' },
      ],
      animals: ['owl', 'fish', 'cheetah'],
      names: { owl: '貓頭鷹', fish: '魚', cheetah: '獵豹' },
    },
    2: {
      guessQ: '青蛙用什麼抓蒼蠅？',
      answer: 'tongue',
      choices: [
        { id: 'beak', text: '🐦 鳥喙' },
        { id: 'tongue', text: '👅 長長的舌頭' },
        { id: 'teeth', text: '🦷 鋒利的牙齒' },
      ],
      playHint: '把部位卡拖到動物身上！',
      rightTitle: '猜對了！是長長的舌頭喔！',
      wrongTitle: '差一點！是長長的舌頭喔！',
      finding: '每種動物的嘴巴，都適合吃牠的食物。',
      quote: '課本說：動物擁有幫助牠們獲取與吃下食物的部位。',
      cards: [
        { id: 'tongue', label: '長長的舌頭', target: 'frog' },
        { id: 'teeth', label: '鋒利的牙齒', target: 'fox' },
        { id: 'beak', label: '鳥喙', target: 'bird' },
      ],
      animals: ['bird', 'frog', 'fox'],
      names: { bird: '小鳥', frog: '青蛙', fox: '狐狸' },
    },
    3: {
      guessQ: '蠑螈可以在哪裡呼吸？',
      answer: 'both',
      choices: [
        { id: 'water', text: '🌊 只在水裡' },
        { id: 'land', text: '🏝️ 只在陸地上' },
        { id: 'both', text: '🌊🏝️ 兩邊都可以' },
      ],
      playHint: '把蠑螈拖到水裡和陸地！',
      rightTitle: '猜對了！蠑螈兩邊都可以喔！',
      wrongTitle: '差一點！蠑螈兩邊都可以喔！',
      finding: '鯊魚用鰓在水裡呼吸，蠑螈在水裡和陸地上都能呼吸。',
      quote: '課本說：動物必須獲得氧氣才能活下去。',
      animals: ['salamander', 'shark'],
      names: { salamander: '蠑螈', shark: '鯊魚' },
    },
  };

  function makeStepState() {
    return {
      phase: 'guess',
      guess: null,
      placed: {},
      wrongTries: 0,
      salamanderIn: null,
      triedWater: false,
      triedLand: false,
      hint: '',
      hintWarn: false,
    };
  }

  let curStep = 1;
  let steps = { 1: makeStepState(), 2: makeStepState(), 3: makeStepState() };
  let muted = Boolean(ctx?.audio?.muted);
  let destroyed = false;

  // Layout & animation state
  let W = 600;
  let H = 400;
  let dpr = 1;
  let trayH = 112;
  let sceneH = 288;
  let simTime = 0;
  let lastRawT = null;

  // Interactive / transient state
  let drag = null;          // { id, x, y, startX, startY, active, pointerId, offsetX, offsetY }
  let selectedId = null;    // tap-to-select card or salamander/shark
  let hoverTarget = null;
  let cardFly = null;       // { id, fromX, fromY, toX, toY, t, dur, mode, targetId }
  let sparkles = [];        // { x, y, vx, vy, r, life, maxLife, color }
  let bubbles = [];         // { x, y, r, vy, life, maxLife, side }
  let dusts = [];           // { x, y, r, vx, vy, life, maxLife }
  let shakes = {};          // { [animalId]: remainingSec }
  let anims = {};           // { owl, fish, cheetah, bird, frog, fox } -> { active, t, dur, loops }
  let berryEaten = false;
  let meatBitten = false;
  let flyCaught = false;
  let flyRespawn = 0;
  let salPos = { x: 0.5, y: 0.42 }; // normalized in scene
  let sharkBounce = 0;
  let salBurst = 0;
  let kb = { focusId: null, holding: false, targetIdx: 0 };

  // Poster snapshot state
  if (isPoster) {
    steps[1].phase = 'play';
    steps[1].guess = 'wing';
    steps[1].placed = { owl: 'wing' };
    anims.owl = { active: true, t: 0.72, dur: 2.3 };
    simTime = 1.4;
  }

  // Audio synthesis
  let audioCtx = null;
  function getAudio() {
    if (muted || isPoster) return null;
    if (ctx?.audio?.ctx) return ctx.audio.ctx;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        try { audioCtx = new AC(); } catch { return null; }
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      try { audioCtx.resume(); } catch {}
    }
    return audioCtx;
  }

  function tone(ac, type, f1, f2, dur, vol, delay = 0) {
    const t0 = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f1, t0);
    if (f2 !== f1) osc.frequency.exponentialRampToValueAtTime(Math.max(40, f2), t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function noiseBurst(ac, freq, dur, vol, delay = 0) {
    const t0 = ac.currentTime + delay;
    const n = Math.max(1, Math.floor(ac.sampleRate * dur));
    const buf = ac.createBuffer(1, n, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < n; i++) data[i] = Math.random() * 2 - 1;
    const src = ac.createBufferSource();
    src.buffer = buf;
    const flt = ac.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(freq, t0);
    flt.Q.setValueAtTime(1.5, t0);
    const gain = ac.createGain();
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(flt);
    flt.connect(gain);
    gain.connect(ac.destination);
    src.start(t0);
    src.stop(t0 + dur + 0.02);
  }

  function sfx(name) {
    const ac = getAudio();
    if (!ac) return;
    try {
      if (name === 'tick') tone(ac, 'sine', 520, 620, 0.05, 0.06);
      else if (name === 'pop') tone(ac, 'sine', 330, 760, 0.12, 0.12);
      else if (name === 'wrong') {
        tone(ac, 'triangle', 270, 210, 0.12, 0.1);
        tone(ac, 'triangle', 220, 175, 0.16, 0.09, 0.11);
      } else if (name === 'chime') {
        tone(ac, 'sine', 523, 523, 0.18, 0.1, 0);
        tone(ac, 'sine', 659, 659, 0.18, 0.1, 0.1);
        tone(ac, 'sine', 784, 784, 0.3, 0.11, 0.2);
      } else if (name === 'wing') {
        noiseBurst(ac, 650, 0.14, 0.08, 0);
        noiseBurst(ac, 780, 0.14, 0.08, 0.16);
        noiseBurst(ac, 680, 0.14, 0.07, 0.32);
      } else if (name === 'splash') {
        noiseBurst(ac, 1100, 0.18, 0.08, 0);
        tone(ac, 'sine', 420, 720, 0.09, 0.07, 0.04);
        tone(ac, 'sine', 510, 860, 0.09, 0.06, 0.12);
      } else if (name === 'run') {
        for (let i = 0; i < 4; i++) noiseBurst(ac, 260 + i * 25, 0.07, 0.09, i * 0.11);
      } else if (name === 'peck') {
        tone(ac, 'triangle', 680, 260, 0.05, 0.1, 0);
        tone(ac, 'triangle', 620, 240, 0.05, 0.1, 0.11);
      } else if (name === 'slurp') {
        tone(ac, 'sine', 260, 960, 0.12, 0.09, 0);
        tone(ac, 'sine', 960, 380, 0.11, 0.08, 0.11);
      } else if (name === 'chomp') {
        noiseBurst(ac, 480, 0.09, 0.1, 0);
        tone(ac, 'triangle', 200, 120, 0.08, 0.09, 0);
        noiseBurst(ac, 520, 0.09, 0.09, 0.16);
      } else if (name === 'breath') {
        noiseBurst(ac, 500, 0.25, 0.05, 0);
        noiseBurst(ac, 420, 0.25, 0.04, 0.28);
      }
    } catch {}
  }

  // Geometry helpers
  function rrect(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rr, y);
    g.arcTo(x + w, y, x + w, y + h, rr);
    g.arcTo(x + w, y + h, x, y + h, rr);
    g.arcTo(x, y + h, x, y, rr);
    g.arcTo(x, y, x + w, y, rr);
    g.closePath();
  }

  function pill(text, cx, cy, bg = 'rgba(255,255,255,0.95)', fg = '#1f3436', stroke = '#d7e6e8') {
    g.save();
    g.font = `700 15px ${FONT}`;
    const tw = g.measureText(text).width;
    const pw = Math.min(W - 12, tw + 20);
    const ph = 28;
    const x = Math.max(6, Math.min(W - pw - 6, cx - pw / 2));
    const y = Math.max(6, Math.min(sceneH - ph - 4, cy - ph / 2));
    g.shadowColor = 'rgba(31,52,54,0.14)';
    g.shadowBlur = 6;
    g.shadowOffsetY = 2;
    rrect(x, y, pw, ph, 14);
    g.fillStyle = bg;
    g.fill();
    g.shadowColor = 'transparent';
    g.lineWidth = 1.5;
    g.strokeStyle = stroke;
    g.stroke();
    g.fillStyle = fg;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, x + pw / 2, y + ph / 2 + 0.5);
    g.restore();
    return { x, y, w: pw, h: ph };
  }

  function sceneScale() {
    return Math.min(W / 540, sceneH / 285);
  }

  function getCardRects(step = curStep) {
    if (step === 3) {
      const padX = W < 400 ? 10 : 20;
      const gap = 12;
      const cw = (W - padX * 2 - gap) / 2;
      const ch = trayH - 18;
      const cy = sceneH + 9;
      return [
        { id: 'water', label: '🌊 水裡', x: padX, y: cy, w: cw, h: ch, cx: padX + cw / 2, cy: cy + ch / 2 },
        { id: 'land', label: '🏝️ 陸地', x: padX + cw + gap, y: cy, w: cw, h: ch, cx: padX + cw + gap + cw / 2, cy: cy + ch / 2 },
      ];
    }
    const cards = STEP_META[step].cards;
    const padX = W < 360 ? 6 : (W < 500 ? 10 : 24);
    const gap = W < 360 ? 6 : (W < 500 ? 8 : 16);
    const cw = (W - padX * 2 - gap * 2) / 3;
    const ch = trayH - 16;
    const cy = sceneH + 8;
    return cards.map((c, i) => ({
      ...c,
      x: padX + i * (cw + gap),
      y: cy,
      w: cw,
      h: ch,
      cx: padX + i * (cw + gap) + cw / 2,
      cy: cy + ch / 2,
    }));
  }

  function getAnimalAnchor(id) {
    if (id === 'owl') return { x: W * 0.175, y: sceneH * 0.42, r: Math.max(46, Math.min(72, W * 0.145)) };
    if (id === 'fish') return { x: W * 0.50, y: sceneH * 0.72, r: Math.max(46, Math.min(72, W * 0.145)) };
    if (id === 'cheetah') return { x: W * 0.815, y: sceneH * 0.64, r: Math.max(48, Math.min(76, W * 0.155)) };
    if (id === 'bird') return { x: W * 0.19, y: sceneH * 0.56, r: Math.max(46, Math.min(72, W * 0.145)) };
    if (id === 'frog') return { x: W * 0.50, y: sceneH * 0.66, r: Math.max(46, Math.min(72, W * 0.145)) };
    if (id === 'fox') return { x: W * 0.81, y: sceneH * 0.60, r: Math.max(48, Math.min(76, W * 0.155)) };
    if (id === 'shark') return { x: W * 0.25, y: sceneH * 0.69, r: Math.max(52, Math.min(82, W * 0.165)) };
    if (id === 'salamander') return { x: W * salPos.x, y: sceneH * salPos.y, r: Math.max(44, Math.min(70, W * 0.14)) };
    return { x: W * 0.5, y: sceneH * 0.5, r: 50 };
  }

  function getStep3TargetSalPos(zone) {
    if (zone === 'water') return { x: 0.26, y: 0.41 };
    if (zone === 'land') return { x: 0.76, y: 0.57 };
    return { x: 0.50, y: 0.42 };
  }

  // Particle helpers
  function spawnSparkles(x, y, count = 12) {
    if (reducedMotion) return;
    const cols = ['#ffd166', '#ffffff', '#7ae2ea', '#f7a28a'];
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.35;
      const spd = 40 + Math.random() * 65;
      sparkles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 20,
        r: 4 + Math.random() * 4,
        life: 0,
        maxLife: 0.55 + Math.random() * 0.35,
        color: cols[i % cols.length],
      });
    }
  }

  function spawnBubble(x, y, side = 'water') {
    bubbles.push({
      x: x + (Math.random() - 0.5) * 14,
      y: y + (Math.random() - 0.5) * 6,
      r: 2.5 + Math.random() * 4.5,
      vy: 26 + Math.random() * 20,
      life: 0,
      maxLife: 1.1 + Math.random() * 0.7,
      side,
    });
  }

  function spawnDust(x, y, count = 4) {
    for (let i = 0; i < count; i++) {
      dusts.push({
        x: x + (Math.random() - 0.5) * 12,
        y: y + (Math.random() - 0.5) * 6,
        r: 5 + Math.random() * 7,
        vx: -28 - Math.random() * 25,
        vy: -10 - Math.random() * 14,
        life: 0,
        maxLife: 0.45 + Math.random() * 0.25,
      });
    }
  }

  // UI Sync
  function updateUI() {
    const st = steps[curStep];
    const meta = STEP_META[curStep];

    tabBtns.forEach((btn) => {
      const n = Number(btn.dataset.step);
      const active = n === curStep;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    prevBtn.disabled = curStep === 1;
    nextBtn.disabled = curStep === 3;
    muteBtn.textContent = muted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');

    choicesEl.innerHTML = '';
    subEl.classList.remove('is-warn');

    if (st.phase === 'guess') {
      titleEl.textContent = meta.guessQ;
      choicesEl.hidden = false;
      meta.choices.forEach((ch) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (st.guess === ch.id ? ' is-selected' : '');
        b.textContent = ch.text;
        b.addEventListener('click', () => handleGuess(ch.id), { signal });
        choicesEl.appendChild(b);
      });
      subEl.hidden = true;
      quoteEl.hidden = true;
      opsEl.hidden = true;
      secsEl.hidden = true;
    } else if (st.phase === 'play') {
      titleEl.textContent = st.hint || meta.playHint;
      if (st.hintWarn) {
        titleEl.textContent = st.hint;
      }
      choicesEl.hidden = true;
      if (st.hintWarn) {
        subEl.textContent = meta.playHint;
        subEl.classList.add('is-warn');
        subEl.hidden = false;
      } else if (curStep === 3) {
        const parts = [];
        parts.push(st.triedWater ? '✓ 水裡試過了' : '○ 還沒試水裡');
        parts.push(st.triedLand ? '✓ 陸地試過了' : '○ 還沒試陸地');
        subEl.textContent = parts.join(' ');
        subEl.hidden = false;
      } else {
        const left = 3 - Object.keys(st.placed).length;
        subEl.textContent = left > 0 ? `還有 ${left} 張卡片喔！` : '';
        subEl.hidden = left === 0;
      }
      quoteEl.hidden = true;
      opsEl.hidden = false;
      secsEl.hidden = false;
    } else {
      const correct = st.guess === meta.answer;
      titleEl.textContent = correct ? meta.rightTitle : meta.wrongTitle;
      choicesEl.hidden = true;
      subEl.textContent = meta.finding;
      subEl.hidden = false;
      quoteEl.textContent = meta.quote;
      quoteEl.hidden = false;
      opsEl.hidden = true;
      secsEl.hidden = false;
    }

    syncKbLayer();
  }

  function syncKbLayer() {
    kbLayer.innerHTML = '';
    const st = steps[curStep];
    if (st.phase !== 'play') {
      kb.focusId = null;
      kb.holding = false;
      return;
    }
    const items = [];
    if (curStep === 3) {
      const sA = getAnimalAnchor('salamander');
      const kA = getAnimalAnchor('shark');
      items.push({ id: 'salamander', label: '蠑螈（按 Enter 拿起，方向鍵選水裡或陸地）', x: sA.x - 42, y: sA.y - 26, w: 84, h: 52 });
      items.push({ id: 'shark', label: '鯊魚（只能在水裡呼吸）', x: kA.x - 54, y: kA.y - 28, w: 108, h: 56 });
    } else {
      getCardRects().forEach((c) => {
        if (!st.placed[c.target]) {
          items.push({ id: c.id, label: `${c.label}卡片（按 Enter 拿起，方向鍵選動物）`, x: c.x, y: c.y, w: c.w, h: c.h });
        }
      });
    }
    items.forEach((it) => {
      const el = document.createElement('div');
      el.className = 'lab-kb-item';
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.setAttribute('aria-label', it.label);
      el.dataset.id = it.id;
      el.style.left = `${Math.max(0, it.x)}px`;
      el.style.top = `${Math.max(0, it.y)}px`;
      el.style.width = `${Math.max(44, it.w)}px`;
      el.style.height = `${Math.max(44, it.h)}px`;
      el.addEventListener('focus', () => {
        kb.focusId = it.id;
      }, { signal });
      el.addEventListener('blur', () => {
        if (kb.focusId === it.id && !kb.holding) kb.focusId = null;
      }, { signal });
      el.addEventListener('keydown', (e) => handleKbItemKey(e, it.id), { signal });
      kbLayer.appendChild(el);
    });
  }

  function handleKbItemKey(e, id) {
    const st = steps[curStep];
    if (st.phase !== 'play') return;
    const targets = curStep === 3 ? ['water', 'land'] : STEP_META[curStep].animals;

    if (e.key === 'Enter') {
      e.preventDefault();
      if (!kb.holding || kb.focusId !== id) {
        kb.focusId = id;
        kb.holding = true;
        selectedId = id;
        kb.targetIdx = curStep === 3 ? (st.triedWater ? 1 : 0) : 0;
        sfx('tick');
        st.hint = curStep === 3 ? '按方向鍵選水裡或陸地，Enter 放下！' : '按方向鍵選動物，Enter 放下！';
        st.hintWarn = false;
        titleEl.textContent = st.hint;
      } else {
        const tgt = targets[kb.targetIdx];
        kb.holding = false;
        selectedId = null;
        attemptDrop(id, tgt);
      }
      return;
    }
    if (kb.holding && kb.focusId === id) {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        kb.targetIdx = (kb.targetIdx - 1 + targets.length) % targets.length;
        sfx('tick');
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        kb.targetIdx = (kb.targetIdx + 1) % targets.length;
        sfx('tick');
      } else if (e.key === 'Escape') {
        e.preventDefault();
        kb.holding = false;
        selectedId = null;
      }
    }
  }

  function handleGuess(choiceId) {
    const st = steps[curStep];
    st.guess = choiceId;
    st.phase = 'play';
    st.hint = '';
    st.hintWarn = false;
    selectedId = null;
    kb.holding = false;
    sfx('pop');
    updateUI();
  }

  function triggerAnimalAction(animalId) {
    if (animalId === 'owl') {
      anims.owl = { active: true, t: 0, dur: 2.3 };
      sfx('wing');
    } else if (animalId === 'fish') {
      anims.fish = { active: true, t: 0, dur: 2.2 };
      sfx('splash');
    } else if (animalId === 'cheetah') {
      anims.cheetah = { active: true, t: 0, dur: 2.2 };
      sfx('run');
    } else if (animalId === 'bird') {
      anims.bird = { active: true, t: 0, dur: 1.9 };
      berryEaten = true;
      sfx('peck');
    } else if (animalId === 'frog') {
      anims.frog = { active: true, t: 0, dur: 1.6 };
      flyCaught = true;
      flyRespawn = 2.4;
      sfx('slurp');
    } else if (animalId === 'fox') {
      anims.fox = { active: true, t: 0, dur: 1.9 };
      meatBitten = true;
      sfx('chomp');
    }
  }

  function attemptDrop(id, targetId) {
    const st = steps[curStep];
    if (st.phase !== 'play') return;

    if (curStep === 3) {
      if (id === 'shark') {
        if (targetId === 'land') {
          st.wrongTries += 1;
          st.hint = '鯊魚只能在水裡呼吸！';
          st.hintWarn = true;
          sharkBounce = 0.55;
          shakes.shark = 0.45;
          sfx('wrong');
          updateUI();
        } else {
          sfx('splash');
          st.hint = '鯊魚用鰓在水裡呼吸！';
          st.hintWarn = false;
          updateUI();
        }
        return;
      }
      if (id === 'salamander') {
        if (targetId === 'water') {
          st.salamanderIn = 'water';
          st.triedWater = true;
          salPos = getStep3TargetSalPos('water');
          st.hint = '蠑螈在水中取得氧氣！';
          st.hintWarn = false;
          sfx('splash');
          salBurst = 0.6;
          for (let i = 0; i < 6; i++) spawnBubble(W * salPos.x + 14, sceneH * salPos.y - 10, 'water');
          spawnSparkles(W * salPos.x, sceneH * salPos.y, 10);
        } else if (targetId === 'land') {
          st.salamanderIn = 'land';
          st.triedLand = true;
          salPos = getStep3TargetSalPos('land');
          st.hint = '蠑螈在陸地上呼吸空氣！';
          st.hintWarn = false;
          sfx('breath');
          salBurst = 0.6;
          spawnSparkles(W * salPos.x, sceneH * salPos.y, 10);
        }
        if (st.triedWater && st.triedLand) {
          st.phase = 'result';
          sfx('chime');
        }
        updateUI();
        return;
      }
      return;
    }

    // Steps 1 & 2
    const cardMeta = STEP_META[curStep].cards.find((c) => c.id === id);
    if (!cardMeta) return;
    if (st.placed[targetId]) return;

    if (cardMeta.target === targetId) {
      st.placed[targetId] = id;
      st.hint = '';
      st.hintWarn = false;
      const a = getAnimalAnchor(targetId);
      sfx('pop');
      spawnSparkles(a.x, a.y - 6, 14);
      triggerAnimalAction(targetId);
      const doneCount = Object.keys(st.placed).length;
      if (doneCount === 3) {
        st.phase = 'result';
        sfx('chime');
      }
      updateUI();
    } else {
      st.wrongTries += 1;
      st.hint = '再想想，牠要做什麼？';
      st.hintWarn = true;
      shakes[targetId] = 0.45;
      const cRect = getCardRects().find((r) => r.id === id);
      const a = getAnimalAnchor(targetId);
      if (cRect) {
        cardFly = { id, fromX: a.x, fromY: a.y, toX: cRect.cx, toY: cRect.cy, t: 0, dur: 0.36, mode: 'back', targetId };
      }
      sfx('wrong');
      updateUI();
    }
  }

  function playDemo(instant = false) {
    const st = steps[curStep];
    if (st.phase === 'guess') {
      if (instant) {
        st.guess = STEP_META[curStep].answer;
        st.phase = 'play';
        updateUI();
      } else {
        return;
      }
    }
    if (st.phase !== 'play') return;

    if (curStep === 3) {
      const nextZone = !st.triedWater ? 'water' : (!st.triedLand ? 'land' : null);
      if (!nextZone) return;
      if (instant) {
        attemptDrop('salamander', nextZone);
      } else {
        const dst = getStep3TargetSalPos(nextZone);
        cardFly = {
          id: 'salamander',
          fromX: W * salPos.x, fromY: sceneH * salPos.y,
          toX: W * dst.x, toY: sceneH * dst.y,
          t: 0, dur: 0.55, mode: 'demo', targetId: nextZone,
        };
      }
      return;
    }

    const nextCard = STEP_META[curStep].cards.find((c) => !st.placed[c.target]);
    if (!nextCard) return;
    if (instant) {
      attemptDrop(nextCard.id, nextCard.target);
    } else {
      const cRect = getCardRects().find((r) => r.id === nextCard.id);
      const dst = getAnimalAnchor(nextCard.target);
      cardFly = {
        id: nextCard.id,
        fromX: cRect.cx, fromY: cRect.cy,
        toX: dst.x, toY: dst.y,
        t: 0, dur: 0.58, mode: 'demo', targetId: nextCard.target,
      };
    }
  }

  function retryStep() {
    const keepGuess = steps[curStep].guess;
    steps[curStep] = makeStepState();
    steps[curStep].guess = keepGuess;
    steps[curStep].phase = 'play';
    clearTransient();
    if (curStep === 2) {
      berryEaten = false;
      meatBitten = false;
      flyCaught = false;
      flyRespawn = 0;
    }
    if (curStep === 3) {
      salPos = getStep3TargetSalPos(null);
    }
    sfx('tick');
    updateUI();
  }

  function setStep(n) {
    const target = Math.max(1, Math.min(3, Math.round(Number(n) || 1)));
    curStep = target;
    clearTransient();
    if (curStep === 3 && !steps[3].salamanderIn) {
      salPos = getStep3TargetSalPos(null);
    } else if (curStep === 3 && steps[3].salamanderIn) {
      salPos = getStep3TargetSalPos(steps[3].salamanderIn);
    }
    updateUI();
    render();
  }

  function clearTransient() {
    drag = null;
    selectedId = null;
    hoverTarget = null;
    cardFly = null;
    sparkles = [];
    bubbles = [];
    dusts = [];
    shakes = {};
    kb = { focusId: null, holding: false, targetIdx: 0 };
    sharkBounce = 0;
    salBurst = 0;
  }

  function resetAll() {
    steps = { 1: makeStepState(), 2: makeStepState(), 3: makeStepState() };
    curStep = 1;
    anims = {};
    berryEaten = false;
    meatBitten = false;
    flyCaught = false;
    flyRespawn = 0;
    salPos = getStep3TargetSalPos(null);
    clearTransient();
    updateUI();
    render();
  }

  // Sizing
  function measure() {
    const cw = Math.floor(stage.clientWidth) || 600;
    W = Math.max(280, Math.min(800, cw));
    const ratio = W < 560 ? 1 : 1.5;
    H = Math.max(240, Math.min(480, Math.round(W / ratio)));
    trayH = W < 360 ? 96 : (W < 560 ? 106 : 114);
    sceneH = H - trayH;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    syncKbLayer();
    render();
  }

  // Pointer handling
  function canvasPos(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function hitAnimal(x, y, list) {
    let best = null;
    let bestD = Infinity;
    for (const id of list) {
      const a = getAnimalAnchor(id);
      const d = Math.hypot(x - a.x, y - a.y);
      if (d <= a.r * 1.15 && d < bestD) {
        best = id;
        bestD = d;
      }
    }
    return best;
  }

  canvas.addEventListener('pointerdown', (e) => {
    const st = steps[curStep];
    if (st.phase !== 'play' || cardFly) return;
    const p = canvasPos(e);

    if (curStep === 3) {
      const salA = getAnimalAnchor('salamander');
      const shkA = getAnimalAnchor('shark');
      if (Math.hypot(p.x - salA.x, p.y - salA.y) <= salA.r * 1.05) {
        drag = { id: 'salamander', startX: p.x, startY: p.y, x: p.x, y: p.y, offsetX: salA.x - p.x, offsetY: salA.y - p.y, active: false, pointerId: e.pointerId };
        canvas.setPointerCapture?.(e.pointerId);
        return;
      }
      if (Math.hypot(p.x - shkA.x, p.y - shkA.y) <= shkA.r * 1.05) {
        drag = { id: 'shark', startX: p.x, startY: p.y, x: p.x, y: p.y, offsetX: shkA.x - p.x, offsetY: shkA.y - p.y, active: false, pointerId: e.pointerId };
        canvas.setPointerCapture?.(e.pointerId);
        return;
      }
      // Check bottom zone pills or direct zone tap
      const zoneCard = getCardRects(3).find((c) => p.x >= c.x && p.x <= c.x + c.w && p.y >= c.y && p.y <= c.y + c.h);
      if (zoneCard) {
        const who = selectedId === 'shark' ? 'shark' : 'salamander';
        selectedId = null;
        attemptDrop(who, zoneCard.id);
        return;
      }
      if (selectedId && p.y < sceneH) {
        const tgt = p.x < W * 0.5 ? 'water' : 'land';
        const who = selectedId;
        selectedId = null;
        attemptDrop(who, tgt);
      }
      return;
    }

    // Steps 1 & 2: card hit?
    const card = getCardRects().find((c) => !st.placed[c.target] && p.x >= c.x && p.x <= c.x + c.w && p.y >= c.y && p.y <= c.y + c.h);
    if (card) {
      drag = { id: card.id, startX: p.x, startY: p.y, x: p.x, y: p.y, offsetX: 0, offsetY: 0, active: false, pointerId: e.pointerId };
      canvas.setPointerCapture?.(e.pointerId);
      return;
    }

    // Animal hit when a card is selected via tap
    if (selectedId) {
      const aId = hitAnimal(p.x, p.y, STEP_META[curStep].animals);
      if (aId) {
        const cardId = selectedId;
        selectedId = null;
        attemptDrop(cardId, aId);
      } else {
        selectedId = null;
      }
    }
  }, { signal });

  canvas.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const p = canvasPos(e);
    drag.x = p.x;
    drag.y = p.y;
    if (!drag.active && Math.hypot(p.x - drag.startX, p.y - drag.startY) > 6) {
      drag.active = true;
      selectedId = null;
      kb.holding = false;
    }
    if (drag.active) {
      if (curStep === 3) {
        hoverTarget = p.y < sceneH ? (p.x < W * 0.5 ? 'water' : 'land') : null;
      } else {
        hoverTarget = hitAnimal(p.x, p.y, STEP_META[curStep].animals);
      }
    }
  }, { signal });

  function finishPointer(e) {
    if (!drag) return;
    const d = drag;
    drag = null;
    hoverTarget = null;
    try { canvas.releasePointerCapture?.(e.pointerId); } catch {}

    const st = steps[curStep];
    if (d.active) {
      if (curStep === 3) {
        if (d.y < sceneH + 14) {
          const tgt = d.x < W * 0.5 ? 'water' : 'land';
          attemptDrop(d.id, tgt);
        }
      } else {
        const aId = hitAnimal(d.x, d.y, STEP_META[curStep].animals);
        if (aId) {
          attemptDrop(d.id, aId);
        } else {
          const cRect = getCardRects().find((r) => r.id === d.id);
          if (cRect) {
            cardFly = { id: d.id, fromX: d.x, fromY: d.y, toX: cRect.cx, toY: cRect.cy, t: 0, dur: 0.28, mode: 'back', targetId: null };
          }
        }
      }
    } else {
      selectedId = selectedId === d.id ? null : d.id;
      sfx('tick');
      if (selectedId) {
        st.hint = curStep === 3 ? '再點水裡或陸地放下去！' : '再點一隻動物放上去！';
        st.hintWarn = false;
        titleEl.textContent = st.hint;
      } else {
        st.hint = '';
        titleEl.textContent = STEP_META[curStep].playHint;
      }
    }
  }

  canvas.addEventListener('pointerup', finishPointer, { signal });
  canvas.addEventListener('pointercancel', finishPointer, { signal });

  // Buttons & keyboard
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx('tick');
      setStep(Number(btn.dataset.step));
    }, { signal });
  });
  prevBtn.addEventListener('click', () => {
    if (curStep > 1) { sfx('tick'); setStep(curStep - 1); }
  }, { signal });
  nextBtn.addEventListener('click', () => {
    if (curStep < 3) { sfx('tick'); setStep(curStep + 1); }
  }, { signal });
  demoBtn.addEventListener('click', () => playDemo(false), { signal });
  retryBtn.addEventListener('click', retryStep, { signal });
  muteBtn.addEventListener('click', () => {
    muted = !muted;
    ctx?.audio?.setMuted?.(muted);
    updateUI();
  }, { signal });

  lab.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && steps[curStep].phase === 'play') {
      const tag = e.target?.tagName;
      if (tag !== 'BUTTON') {
        e.preventDefault();
        playDemo(false);
      }
    }
  }, { signal });

  // Update simulation
  function update(dt) {
    if (isPoster) return;
    simTime += dt;

    // Shakes
    for (const k of Object.keys(shakes)) {
      shakes[k] -= dt;
      if (shakes[k] <= 0) delete shakes[k];
    }
    if (sharkBounce > 0) sharkBounce = Math.max(0, sharkBounce - dt);
    if (salBurst > 0) salBurst = Math.max(0, salBurst - dt);

    // Animal animations
    for (const k of Object.keys(anims)) {
      const a = anims[k];
      if (a.active) {
        a.t += dt;
        if (k === 'cheetah' && Math.floor((a.t - dt) * 14) !== Math.floor(a.t * 14) && a.t < a.dur * 0.85) {
          const ch = getAnimalAnchor('cheetah');
          const p = a.t / a.dur;
          const off = Math.sin(p * Math.PI * 2) * (W * 0.11);
          spawnDust(ch.x - off + 18 * sceneScale(), ch.y + 34 * sceneScale(), 2);
        }
        if (a.t >= a.dur) {
          a.active = false;
          a.t = 0;
        }
      }
    }

    // Step 2 fly respawn
    if (curStep === 2 && flyCaught) {
      flyRespawn -= dt;
      if (flyRespawn <= 0) flyCaught = false;
    }

    // Step 3 ambient bubbles
    if (curStep === 3) {
      if (Math.random() < dt * 2.2) {
        const sh = getAnimalAnchor('shark');
        spawnBubble(sh.x + 4 * sceneScale(), sh.y - 4 * sceneScale(), 'shark');
      }
      if (steps[3].salamanderIn === 'water' && Math.random() < dt * 3.8) {
        const sl = getAnimalAnchor('salamander');
        spawnBubble(sl.x + 22 * sceneScale(), sl.y - 6 * sceneScale(), 'water');
      }
    }

    // Card fly animation (wrong snap-back or demo glide)
    if (cardFly) {
      cardFly.t += dt;
      if (cardFly.t >= cardFly.dur) {
        const done = cardFly;
        cardFly = null;
        if (done.mode === 'demo') {
          attemptDrop(done.id, done.targetId);
        }
      }
    }

    // Particles
    sparkles = sparkles.filter((p) => {
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 90 * dt;
      return p.life < p.maxLife;
    });
    bubbles = bubbles.filter((b) => {
      b.life += dt;
      b.y -= b.vy * dt;
      b.x += Math.sin(simTime * 5 + b.r) * 8 * dt;
      return b.life < b.maxLife;
    });
    dusts = dusts.filter((d) => {
      d.life += dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.r += 10 * dt;
      return d.life < d.maxLife;
    });
  }

  // Drawing helpers: Backgrounds
  function drawCloud(x, y, s) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    g.fillStyle = 'rgba(255,255,255,0.88)';
    g.beginPath();
    g.arc(-18, 4, 14, 0, Math.PI * 2);
    g.arc(0, -4, 19, 0, Math.PI * 2);
    g.arc(20, 4, 14, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawSun(x, y, r) {
    g.save();
    const grad = g.createRadialGradient(x, y, r * 0.2, x, y, r * 2.2);
    grad.addColorStop(0, 'rgba(255,244,180,0.95)');
    grad.addColorStop(0.5, 'rgba(255,220,120,0.35)');
    grad.addColorStop(1, 'rgba(255,220,120,0)');
    g.fillStyle = grad;
    g.beginPath();
    g.arc(x, y, r * 2.2, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#ffde73';
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawSaguaro(x, y, s) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    // Soft ground shadow
    g.fillStyle = 'rgba(130,72,38,0.2)';
    g.beginPath();
    g.ellipse(0, 82, 26, 7, 0, 0, Math.PI * 2);
    g.fill();
    const grad = g.createLinearGradient(-16, 0, 16, 0);
    grad.addColorStop(0, '#4d8a55');
    grad.addColorStop(0.55, '#68ab64');
    grad.addColorStop(1, '#3f7347');
    g.fillStyle = grad;
    g.strokeStyle = '#335d3a';
    g.lineWidth = 1.6;
    // Trunk
    rrect(-13, -36, 26, 120, 13);
    g.fill();
    g.stroke();
    // Left arm
    g.beginPath();
    g.moveTo(-12, 26);
    g.quadraticCurveTo(-36, 28, -36, 4);
    g.lineTo(-36, -12);
    g.arc(-28, -12, 8, Math.PI, 0, false);
    g.lineTo(-20, 2);
    g.quadraticCurveTo(-20, 12, -12, 12);
    g.closePath();
    g.fill();
    g.stroke();
    // Right arm
    g.beginPath();
    g.moveTo(12, 10);
    g.quadraticCurveTo(34, 12, 34, -8);
    g.lineTo(34, -22);
    g.arc(26, -22, 8, 0, Math.PI, true);
    g.lineTo(18, -8);
    g.quadraticCurveTo(18, -2, 12, -2);
    g.closePath();
    g.fill();
    g.stroke();
    // Ribs
    g.strokeStyle = 'rgba(255,255,255,0.25)';
    g.lineWidth = 1.2;
    for (const rx of [-5, 0, 5]) {
      g.beginPath();
      g.moveTo(rx, -26);
      g.lineTo(rx, 76);
      g.stroke();
    }
    g.restore();
  }

  function drawStep1Bg() {
    // Sonoran desert sky
    const sky = g.createLinearGradient(0, 0, 0, sceneH * 0.62);
    sky.addColorStop(0, '#7cc6e8');
    sky.addColorStop(0.6, '#c5e8f7');
    sky.addColorStop(1, '#fbe8d3');
    g.fillStyle = sky;
    g.fillRect(0, 0, W, sceneH);
    drawSun(W * 0.84, sceneH * 0.16, Math.max(14, sceneH * 0.06));
    const c1 = ((simTime * 8) % (W + 120)) - 60;
    const c2 = ((simTime * 5 + W * 0.5) % (W + 140)) - 70;
    drawCloud(c1, sceneH * 0.17, sceneScale() * 0.8);
    drawCloud(c2, sceneH * 0.24, sceneScale() * 0.65);

    // Distant mesas
    g.fillStyle = '#e0ac8e';
    g.beginPath();
    g.moveTo(0, sceneH * 0.56);
    g.lineTo(W * 0.09, sceneH * 0.44);
    g.lineTo(W * 0.24, sceneH * 0.44);
    g.lineTo(W * 0.34, sceneH * 0.55);
    g.lineTo(W * 0.60, sceneH * 0.55);
    g.lineTo(W * 0.69, sceneH * 0.40);
    g.lineTo(W * 0.86, sceneH * 0.40);
    g.lineTo(W * 0.96, sceneH * 0.54);
    g.lineTo(W, sceneH * 0.54);
    g.lineTo(W, sceneH);
    g.lineTo(0, sceneH);
    g.closePath();
    g.fill();

    // Red-ochre desert ground
    const grd = g.createLinearGradient(0, sceneH * 0.52, 0, sceneH);
    grd.addColorStop(0, '#eab98a');
    grd.addColorStop(1, '#d39061');
    g.fillStyle = grd;
    g.beginPath();
    g.moveTo(0, sceneH * 0.54);
    g.quadraticCurveTo(W * 0.25, sceneH * 0.50, W * 0.5, sceneH * 0.54);
    g.quadraticCurveTo(W * 0.78, sceneH * 0.50, W, sceneH * 0.55);
    g.lineTo(W, sceneH);
    g.lineTo(0, sceneH);
    g.closePath();
    g.fill();

    // Center winding river stream
    g.save();
    const riverGrad = g.createLinearGradient(W * 0.34, sceneH * 0.54, W * 0.66, sceneH);
    riverGrad.addColorStop(0, '#72c9db');
    riverGrad.addColorStop(0.5, '#3aa3bd');
    riverGrad.addColorStop(1, '#267996');
    g.fillStyle = '#c8a378';
    g.beginPath();
    g.ellipse(W * 0.50, sceneH * 0.76, W * 0.22, sceneH * 0.21, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = riverGrad;
    g.beginPath();
    g.moveTo(W * 0.43, sceneH * 0.52);
    g.bezierCurveTo(W * 0.25, sceneH * 0.66, W * 0.26, sceneH * 0.90, W * 0.38, sceneH);
    g.lineTo(W * 0.66, sceneH);
    g.bezierCurveTo(W * 0.73, sceneH * 0.85, W * 0.70, sceneH * 0.62, W * 0.53, sceneH * 0.52);
    g.closePath();
    g.fill();
    // Ripples
    g.strokeStyle = 'rgba(255,255,255,0.48)';
    g.lineWidth = 2;
    g.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const rx = W * (0.40 + i * 0.06) + Math.sin(simTime * 2 + i) * 6;
      const ry = sceneH * (0.61 + (i % 3) * 0.11);
      g.beginPath();
      g.moveTo(rx - 10, ry);
      g.quadraticCurveTo(rx, ry - 3, rx + 10, ry);
      g.stroke();
    }
    // Small pebbles
    g.fillStyle = '#b98f6f';
    [[0.33, 0.82, 6], [0.66, 0.78, 7], [0.35, 0.63, 4], [0.65, 0.64, 5]].forEach(([px, py, r]) => {
      g.beginPath();
      g.ellipse(W * px, sceneH * py, r, r * 0.6, 0, 0, Math.PI * 2);
      g.fill();
    });
    g.restore();

    // Saguaro cactus on left (owl perches right on its top!)
    const owlA = getAnimalAnchor('owl');
    drawSaguaro(owlA.x, owlA.y + 62 * sceneScale(), sceneScale() * 0.95);
    // Tiny desert shrub on far right
    g.fillStyle = '#6d9158';
    g.beginPath();
    g.arc(W * 0.94, sceneH * 0.54, 11 * sceneScale(), Math.PI, 0);
    g.arc(W * 0.96, sceneH * 0.54, 8 * sceneScale(), Math.PI, 0);
    g.fill();
  }

  function drawStep2Bg() {
    const sky = g.createLinearGradient(0, 0, 0, sceneH * 0.6);
    sky.addColorStop(0, '#8dd0ea');
    sky.addColorStop(1, '#f4f0e1');
    g.fillStyle = sky;
    g.fillRect(0, 0, W, sceneH);
    const c1 = ((simTime * 6 + 30) % (W + 120)) - 60;
    drawCloud(c1, sceneH * 0.16, sceneScale() * 0.75);

    // Distant warm hills
    g.fillStyle = '#c8d6a8';
    g.beginPath();
    g.moveTo(0, sceneH * 0.54);
    g.quadraticCurveTo(W * 0.25, sceneH * 0.42, W * 0.55, sceneH * 0.50);
    g.quadraticCurveTo(W * 0.80, sceneH * 0.40, W, sceneH * 0.52);
    g.lineTo(W, sceneH);
    g.lineTo(0, sceneH);
    g.closePath();
    g.fill();

    // Soft backyard sandy-grass ground
    const grd = g.createLinearGradient(0, sceneH * 0.52, 0, sceneH);
    grd.addColorStop(0, '#b9cf8b');
    grd.addColorStop(0.45, '#d5bc8f');
    grd.addColorStop(1, '#cba270');
    g.fillStyle = grd;
    g.fillRect(0, sceneH * 0.54, W, sceneH * 0.46);

    // Berry bush (left, next to bird)
    const bx = W * 0.095;
    const by = sceneH * 0.64;
    const s = sceneScale();
    g.save();
    g.translate(bx, by);
    g.scale(s, s);
    g.fillStyle = 'rgba(80,60,30,0.16)';
    g.beginPath();
    g.ellipse(0, 28, 34, 8, 0, 0, Math.PI * 2);
    g.fill();
    const sway = Math.sin(simTime * 1.6) * 2;
    g.fillStyle = '#4e8a4c';
    g.beginPath();
    g.arc(-18 + sway * 0.4, 8, 20, 0, Math.PI * 2);
    g.arc(14 + sway * 0.5, 10, 19, 0, Math.PI * 2);
    g.arc(-2 + sway, -8, 24, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#62a358';
    g.beginPath();
    g.arc(-8 + sway, -12, 16, 0, Math.PI * 2);
    g.arc(12 + sway * 0.5, 2, 12, 0, Math.PI * 2);
    g.fill();
    // Berries
    const berryPts = [[-16, -2], [2, -16], [16, -2], [-2, 6], [12, 14]];
    berryPts.forEach(([px, py], i) => {
      if (berryEaten && i === 2) return;
      g.fillStyle = i % 2 === 0 ? '#d93d4a' : '#b83254';
      g.beginPath();
      g.arc(px + sway * 0.5, py, 5.2, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(255,255,255,0.65)';
      g.beginPath();
      g.arc(px + sway * 0.5 - 1.5, py - 1.5, 1.5, 0, Math.PI * 2);
      g.fill();
    });
    g.restore();

    // Mossy stone pad for frog
    const fr = getAnimalAnchor('frog');
    g.save();
    g.fillStyle = '#8fa089';
    g.beginPath();
    g.ellipse(fr.x, fr.y + 32 * s, 48 * s, 14 * s, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#a8ba9f';
    g.beginPath();
    g.ellipse(fr.x - 4 * s, fr.y + 29 * s, 38 * s, 9 * s, 0, 0, Math.PI * 2);
    g.fill();
    // Little pond edge behind frog
    g.fillStyle = 'rgba(92,188,207,0.45)';
    g.beginPath();
    g.ellipse(fr.x, fr.y + 42 * s, 60 * s, 11 * s, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();

    // Flat stone + piece of meat (right, next to fox)
    const fx = getAnimalAnchor('fox');
    const mx = fx.x - 48 * s;
    const my = fx.y + 42 * s;
    g.save();
    g.translate(mx, my);
    g.scale(s, s);
    g.fillStyle = '#a89a8a';
    g.beginPath();
    g.ellipse(0, 6, 30, 9, 0, 0, Math.PI * 2);
    g.fill();
    // Meat chunk
    g.fillStyle = '#c85046';
    g.strokeStyle = '#8c312b';
    g.lineWidth = 1.6;
    g.beginPath();
    g.ellipse(0, -1, 18, 10, -0.1, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    // White bone center + fat marbling
    g.fillStyle = '#f5e9dc';
    g.beginPath();
    g.ellipse(-5, -1, 4.5, 3, 0, 0, Math.PI * 2);
    g.fill();
    if (meatBitten) {
      g.fillStyle = '#a89a8a';
      g.beginPath();
      g.arc(14, -4, 7, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();

    // Little grass blades
    g.strokeStyle = '#5e8f48';
    g.lineWidth = 2;
    [[0.31, 0.72], [0.65, 0.78], [0.92, 0.74]].forEach(([gx, gy]) => {
      const sw = Math.sin(simTime * 2 + gx * 10) * 3;
      g.beginPath();
      g.moveTo(W * gx, sceneH * gy);
      g.quadraticCurveTo(W * gx - 4 + sw, sceneH * gy - 10, W * gx - 6 + sw, sceneH * gy - 16);
      g.moveTo(W * gx, sceneH * gy);
      g.quadraticCurveTo(W * gx + 4 + sw, sceneH * gy - 9, W * gx + 6 + sw, sceneH * gy - 14);
      g.stroke();
    });
  }

  function drawStep3Bg() {
    const waterTop = sceneH * 0.30;
    const shoreX = W * 0.50;

    // Sky
    const sky = g.createLinearGradient(0, 0, 0, waterTop + 20);
    sky.addColorStop(0, '#7cc6e8');
    sky.addColorStop(1, '#daf1fa');
    g.fillStyle = sky;
    g.fillRect(0, 0, W, waterTop + 30);
    drawSun(W * 0.86, sceneH * 0.14, Math.max(13, sceneH * 0.052));
    drawCloud(((simTime * 7) % (W + 120)) - 60, sceneH * 0.15, sceneScale() * 0.72);

    // Ocean left half
    const sea = g.createLinearGradient(0, waterTop, 0, sceneH);
    sea.addColorStop(0, '#4bb8d4');
    sea.addColorStop(0.55, '#2b86a8');
    sea.addColorStop(1, '#1c5d78');
    g.fillStyle = sea;
    g.beginPath();
    g.moveTo(0, waterTop);
    for (let x = 0; x <= shoreX + 12; x += 18) {
      g.lineTo(x, waterTop + Math.sin(x * 0.06 + simTime * 2.4) * 3.5);
    }
    g.lineTo(shoreX + 44, sceneH);
    g.lineTo(0, sceneH);
    g.closePath();
    g.fill();

    // Sunbeams under water
    g.fillStyle = 'rgba(255,255,255,0.08)';
    for (let i = 0; i < 3; i++) {
      const rx = W * (0.09 + i * 0.14);
      g.beginPath();
      g.moveTo(rx, waterTop);
      g.lineTo(rx + 22, waterTop);
      g.lineTo(rx - 12, sceneH);
      g.lineTo(rx - 40, sceneH);
      g.closePath();
      g.fill();
    }

    // Gentle seaweed
    g.strokeStyle = '#2d8267';
    g.lineWidth = 5 * sceneScale();
    g.lineCap = 'round';
    [[0.08, 0.99, 44], [0.12, 0.99, 32], [0.41, 0.99, 36]].forEach(([sx, sy, h], idx) => {
      const sw = Math.sin(simTime * 1.8 + idx) * 7;
      g.beginPath();
      g.moveTo(W * sx, sceneH * sy);
      g.quadraticCurveTo(W * sx + sw, sceneH * sy - h * 0.5 * sceneScale(), W * sx - sw * 0.5, sceneH * sy - h * sceneScale());
      g.stroke();
    });

    // Sandy right shore
    const sand = g.createLinearGradient(shoreX, waterTop, W, sceneH);
    sand.addColorStop(0, '#f0d6a7');
    sand.addColorStop(0.6, '#e0ba83');
    sand.addColorStop(1, '#c99c68');
    g.fillStyle = sand;
    g.beginPath();
    g.moveTo(shoreX - 8, waterTop + 6);
    g.quadraticCurveTo(W * 0.65, waterTop - 16, W, waterTop - 10);
    g.lineTo(W, sceneH);
    g.lineTo(shoreX + 36, sceneH);
    g.quadraticCurveTo(shoreX + 16, sceneH * 0.62, shoreX - 8, waterTop + 6);
    g.closePath();
    g.fill();

    // Soft wave foam at shoreline
    g.strokeStyle = 'rgba(255,255,255,0.75)';
    g.lineWidth = 3.5;
    g.beginPath();
    g.moveTo(shoreX - 8 + Math.sin(simTime * 2) * 3, waterTop + 6);
    g.quadraticCurveTo(shoreX + 14 + Math.sin(simTime * 2 + 1) * 4, sceneH * 0.62, shoreX + 34 + Math.sin(simTime * 2) * 3, sceneH);
    g.stroke();

    // Subtle target zone hints during play
    if (steps[3].phase === 'play' || (drag && drag.active) || kb.holding) {
      const hoverW = hoverTarget === 'water' || (kb.holding && kb.targetIdx === 0);
      const hoverL = hoverTarget === 'land' || (kb.holding && kb.targetIdx === 1);
      g.save();
      g.setLineDash([7, 6]);
      g.lineWidth = hoverW ? 3 : 2;
      g.strokeStyle = hoverW ? '#ffffff' : 'rgba(255,255,255,0.45)';
      rrect(W * 0.08, waterTop + 8, W * 0.36, sceneH * 0.25, 16);
      g.stroke();
      g.lineWidth = hoverL ? 3 : 2;
      g.strokeStyle = hoverL ? '#1f555c' : 'rgba(31,85,92,0.35)';
      rrect(W * 0.56, sceneH * 0.42, W * 0.38, sceneH * 0.30, 16);
      g.stroke();
      g.restore();
    }

    // Coastal pebbles & grass tufts on land
    g.fillStyle = '#b99d7a';
    g.beginPath();
    g.ellipse(W * 0.88, sceneH * 0.82, 16 * sceneScale(), 8 * sceneScale(), 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#609652';
    g.lineWidth = 2.4;
    [[0.66, 0.32], [0.89, 0.35], [0.74, 0.86]].forEach(([gx, gy], idx) => {
      const sw = Math.sin(simTime * 2 + idx) * 2.5;
      g.beginPath();
      g.moveTo(W * gx, sceneH * gy);
      g.lineTo(W * gx - 6 + sw, sceneH * gy - 14);
      g.moveTo(W * gx, sceneH * gy);
      g.lineTo(W * gx + 5 + sw, sceneH * gy - 13);
      g.stroke();
    });
  }

  // Drawing helpers: Dashed target slot outline
  function drawDashedHighlight(x, y, r, active) {
    g.save();
    g.strokeStyle = active ? '#1f555c' : 'rgba(31,85,92,0.5)';
    g.lineWidth = active ? 3.5 : 2;
    g.setLineDash([7, 5]);
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.stroke();
    g.restore();
  }

  function applyShake(id) {
    if (!reducedMotion && shakes[id]) {
      return Math.sin(shakes[id] * 46) * 8;
    }
    return 0;
  }

  // Drawing helpers: Body part mini-illustrations (for cards & drag ghost)
  function drawPartGraphic(id, cx, cy, s = 1) {
    g.save();
    g.translate(cx, cy);
    g.scale(s, s);
    if (id === 'wing') {
      g.fillStyle = '#8b5e3c';
      g.strokeStyle = '#4e311d';
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(-22, 8);
      g.quadraticCurveTo(-18, -16, 16, -16);
      g.quadraticCurveTo(26, -12, 18, -2);
      g.lineTo(22, 6);
      g.lineTo(12, 6);
      g.lineTo(14, 14);
      g.lineTo(2, 11);
      g.quadraticCurveTo(-10, 14, -22, 8);
      g.closePath();
      g.fill();
      g.stroke();
      g.strokeStyle = '#e7caa5';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(-12, 3);
      g.quadraticCurveTo(0, -8, 12, -8);
      g.moveTo(-8, 8);
      g.quadraticCurveTo(2, 0, 14, 1);
      g.stroke();
    } else if (id === 'fin') {
      const fg = g.createLinearGradient(-18, -14, 18, 14);
      fg.addColorStop(0, '#f5a55e');
      fg.addColorStop(1, '#e86f4c');
      g.fillStyle = fg;
      g.strokeStyle = '#a9482c';
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(-18, 0);
      g.quadraticCurveTo(-4, -18, 18, -15);
      g.quadraticCurveTo(6, 0, 18, 15);
      g.quadraticCurveTo(-4, 18, -18, 0);
      g.closePath();
      g.fill();
      g.stroke();
      g.strokeStyle = 'rgba(255,245,220,0.75)';
      g.lineWidth = 1.3;
      [-9, -3, 3, 9].forEach((dy) => {
        g.beginPath();
        g.moveTo(-14, 0);
        g.lineTo(11, dy);
        g.stroke();
      });
    } else if (id === 'legs') {
      g.fillStyle = '#e7b563';
      g.strokeStyle = '#7c5621';
      g.lineWidth = 1.4;
      [-10, 9].forEach((lx) => {
        g.beginPath();
        g.moveTo(lx - 4, -16);
        g.lineTo(lx + 5, -16);
        g.lineTo(lx + 2, 12);
        g.quadraticCurveTo(lx + 7, 16, lx + 2, 18);
        g.lineTo(lx - 6, 18);
        g.quadraticCurveTo(lx - 6, 13, lx - 3, 12);
        g.closePath();
        g.fill();
        g.stroke();
        g.fillStyle = '#2d241b';
        g.beginPath();
        g.arc(lx, -7, 2.1, 0, Math.PI * 2);
        g.arc(lx + 1, 2, 1.9, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#e7b563';
      });
    } else if (id === 'beak') {
      g.fillStyle = '#f2a93b';
      g.strokeStyle = '#995c14';
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(-18, -8);
      g.quadraticCurveTo(4, -10, 20, 2);
      g.lineTo(-18, 3);
      g.closePath();
      g.fill();
      g.stroke();
      g.fillStyle = '#d98a26';
      g.beginPath();
      g.moveTo(-18, 3);
      g.lineTo(14, 3);
      g.quadraticCurveTo(-2, 12, -18, 10);
      g.closePath();
      g.fill();
      g.stroke();
    } else if (id === 'tongue') {
      g.strokeStyle = '#e56888';
      g.lineWidth = 7.5;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(-22, 10);
      g.bezierCurveTo(-12, -14, 14, -14, 18, 2);
      g.arc(10, 3, 7, 0, Math.PI * 1.4, false);
      g.stroke();
      g.strokeStyle = '#f7a6bc';
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(-19, 8);
      g.bezierCurveTo(-11, -11, 12, -11, 16, 1);
      g.stroke();
    } else if (id === 'teeth') {
      g.fillStyle = '#ffffff';
      g.strokeStyle = '#7b8a8e';
      g.lineWidth = 1.5;
      // Top gums + sharp fangs
      g.fillStyle = '#df8a84';
      rrect(-22, -14, 44, 10, 5);
      g.fill();
      g.fillStyle = '#ffffff';
      [[-16, 13], [-5, 9], [5, 9], [16, 13]].forEach(([tx, len]) => {
        g.beginPath();
        g.moveTo(tx - 5, -6);
        g.lineTo(tx, -6 + len * 1.6);
        g.lineTo(tx + 5, -6);
        g.closePath();
        g.fill();
        g.stroke();
      });
    }
    g.restore();
  }

  // Drawing helpers: Animals (realistic proportions & features!)
  function drawOwl() {
    const base = getAnimalAnchor('owl');
    const st = steps[1];
    const placed = Boolean(st.placed.owl);
    const anim = anims.owl;
    let x = base.x + applyShake('owl');
    let y = base.y;
    let flap = 0;
    let flying = false;
    if (anim?.active) {
      const p = anim.t / anim.dur;
      const arc = Math.sin(p * Math.PI);
      x += Math.sin(p * Math.PI * 2) * (W * 0.14);
      y -= arc * (sceneH * 0.24);
      flap = Math.sin(anim.t * 18);
      flying = arc > 0.08;
    }
    const s = sceneScale() * 0.92;
    const blink = (simTime % 3.8) > 3.65;
    const breathe = Math.sin(simTime * 2.2) * 1.5;

    g.save();
    g.translate(x, y + (flying ? 0 : breathe * 0.4));
    g.scale(s, s);

    // Wings: dashed slot if missing, full flapping feathered wings if placed
    if (placed) {
      const spread = flying ? 1 + flap * 0.18 : 0.2;
      [-1, 1].forEach((side) => {
        g.save();
        g.scale(side, 1);
        g.translate(18, -4);
        g.rotate(flying ? (-0.35 + flap * 0.55) : 0.15);
        g.fillStyle = '#7d5232';
        g.strokeStyle = '#482d1a';
        g.lineWidth = 1.6;
        g.beginPath();
        g.moveTo(0, -6);
        g.quadraticCurveTo(32 * spread + 16, -24, 52 * spread + 6, -4);
        g.quadraticCurveTo(38 * spread + 8, 22, 10, 26);
        g.quadraticCurveTo(0, 14, 0, -6);
        g.closePath();
        g.fill();
        g.stroke();
        // Feather bars
        g.strokeStyle = '#d9b992';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(8, 2);
        g.quadraticCurveTo(22 * spread + 8, -4, 34 * spread + 4, 2);
        g.moveTo(8, 12);
        g.quadraticCurveTo(18 * spread + 6, 8, 26 * spread + 4, 12);
        g.stroke();
        g.restore();
      });
    } else {
      [-1, 1].forEach((side) => {
        g.save();
        g.scale(side, 1);
        g.fillStyle = 'rgba(255,255,255,0.45)';
        g.strokeStyle = '#1f555c';
        g.lineWidth = 2;
        g.setLineDash([5, 4]);
        g.beginPath();
        g.moveTo(18, -8);
        g.quadraticCurveTo(44, -18, 48, 2);
        g.quadraticCurveTo(42, 22, 20, 26);
        g.closePath();
        g.fill();
        g.stroke();
        g.restore();
      });
    }

    // Talons gripping cactus
    g.strokeStyle = '#4a3f38';
    g.lineWidth = 3;
    g.lineCap = 'round';
    [-10, 10].forEach((tx) => {
      g.beginPath();
      g.moveTo(tx, 30);
      g.lineTo(tx - 4, 38);
      g.moveTo(tx, 30);
      g.lineTo(tx + 4, 38);
      g.stroke();
    });

    // Body
    const bg = g.createRadialGradient(-4, 0, 8, 0, 8, 36);
    bg.addColorStop(0, '#c89e72');
    bg.addColorStop(0.6, '#966b47');
    bg.addColorStop(1, '#6f4b2e');
    g.fillStyle = bg;
    g.strokeStyle = '#4a301c';
    g.lineWidth = 1.6;
    g.beginPath();
    g.ellipse(0, 6, 25, 29, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    // Cream streaked belly
    g.fillStyle = '#efd9be';
    g.beginPath();
    g.ellipse(0, 12, 16, 20, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#8b5e3c';
    for (let r = 0; r < 3; r++) {
      for (let c = -1; c <= 1; c++) {
        g.beginPath();
        g.ellipse(c * 7, 4 + r * 8, 2.2, 3.6, 0, 0, Math.PI * 2);
        g.fill();
      }
    }

    // Head + distinct ear tufts (耳羽)
    g.fillStyle = '#8e633f';
    g.strokeStyle = '#4a301c';
    g.beginPath();
    g.moveTo(-21, -24);
    g.lineTo(-27, -42); // Left ear tuft
    g.lineTo(-10, -32);
    g.quadraticCurveTo(0, -36, 10, -32);
    g.lineTo(27, -42);  // Right ear tuft
    g.lineTo(21, -24);
    g.arc(0, -16, 22, -0.35, Math.PI + 0.35, false);
    g.closePath();
    g.fill();
    g.stroke();

    // Heart facial disc
    g.fillStyle = '#f5e4cd';
    g.beginPath();
    g.arc(-8, -16, 10, 0, Math.PI * 2);
    g.arc(8, -16, 10, 0, Math.PI * 2);
    g.fill();

    // Eyes
    [-8, 8].forEach((ex) => {
      if (blink) {
        g.strokeStyle = '#2d2119';
        g.lineWidth = 2.2;
        g.beginPath();
        g.moveTo(ex - 5, -16);
        g.lineTo(ex + 5, -16);
        g.stroke();
      } else {
        g.fillStyle = '#f4b933';
        g.strokeStyle = '#38271b';
        g.lineWidth = 1.4;
        g.beginPath();
        g.arc(ex, -16, 6.2, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        g.fillStyle = '#1f1a16';
        g.beginPath();
        g.arc(ex, -16, 3.2, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#ffffff';
        g.beginPath();
        g.arc(ex - 1.5, -17.5, 1.3, 0, Math.PI * 2);
        g.fill();
      }
    });

    // Small hooked beak
    g.fillStyle = '#5c524b';
    g.beginPath();
    g.moveTo(-4, -12);
    g.lineTo(4, -12);
    g.lineTo(0, -4);
    g.closePath();
    g.fill();
    g.restore();

    if (hoverTarget === 'owl' || (kb.holding && kb.targetIdx === 0 && curStep === 1)) {
      drawDashedHighlight(base.x, base.y, base.r * 0.95, true);
    }
  }

  function drawFish() {
    const base = getAnimalAnchor('fish');
    const st = steps[1];
    const placed = Boolean(st.placed.fish);
    const anim = anims.fish;
    let x = base.x + applyShake('fish');
    let y = base.y + Math.sin(simTime * 2.5) * 3;
    let wag = Math.sin(simTime * 5) * 0.08;
    let dir = 1;
    if (anim?.active) {
      const p = anim.t / anim.dur;
      x += Math.sin(p * Math.PI * 2) * (W * 0.09);
      y += Math.sin(p * Math.PI * 4) * 6;
      dir = Math.cos(p * Math.PI * 2) >= 0 ? 1 : -1;
      wag = Math.sin(anim.t * 22) * 0.35;
    }
    const s = sceneScale() * 0.95;

    g.save();
    g.translate(x, y);
    g.scale(dir * s, s);

    // Fins: dashed silhouettes if missing, full fins if placed
    if (placed) {
      const fg = g.createLinearGradient(-46, -20, -20, 20);
      fg.addColorStop(0, '#f29f58');
      fg.addColorStop(1, '#dc6241');
      // Tail fin
      g.save();
      g.translate(-28, 0);
      g.rotate(wag);
      g.fillStyle = fg;
      g.strokeStyle = '#993d24';
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(2, 0);
      g.quadraticCurveTo(-16, -24, -28, -20);
      g.quadraticCurveTo(-18, 0, -28, 20);
      g.quadraticCurveTo(-16, 24, 2, 0);
      g.closePath();
      g.fill();
      g.stroke();
      g.restore();
      // Dorsal fin
      g.fillStyle = fg;
      g.beginPath();
      g.moveTo(-12, -16);
      g.quadraticCurveTo(0, -34, 16, -15);
      g.closePath();
      g.fill();
      g.stroke();
    } else {
      g.save();
      g.fillStyle = 'rgba(255,255,255,0.42)';
      g.strokeStyle = '#1f555c';
      g.lineWidth = 2;
      g.setLineDash([5, 4]);
      g.beginPath();
      g.moveTo(-26, 0);
      g.quadraticCurveTo(-46, -22, -56, -18);
      g.quadraticCurveTo(-46, 0, -56, 18);
      g.quadraticCurveTo(-46, 22, -26, 0);
      g.closePath();
      g.fill();
      g.stroke();
      g.beginPath();
      g.moveTo(-12, -16);
      g.quadraticCurveTo(0, -34, 16, -15);
      g.closePath();
      g.fill();
      g.stroke();
      g.restore();
    }

    // Body
    const bg = g.createLinearGradient(0, -22, 0, 22);
    bg.addColorStop(0, '#f4b357');
    bg.addColorStop(0.55, '#f29346');
    bg.addColorStop(1, '#fbe0b6');
    g.fillStyle = bg;
    g.strokeStyle = '#8f471f';
    g.lineWidth = 1.6;
    g.beginPath();
    g.ellipse(2, 0, 32, 19, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    // Scale curves
    g.strokeStyle = 'rgba(255,255,255,0.42)';
    g.lineWidth = 1.4;
    for (let sx = -10; sx <= 6; sx += 8) {
      g.beginPath();
      g.arc(sx, -2, 5, -0.8, 0.8);
      g.arc(sx - 4, 6, 5, -0.8, 0.8);
      g.stroke();
    }

    // Gill curve
    g.strokeStyle = '#994a24';
    g.lineWidth = 1.8;
    g.beginPath();
    g.arc(14, 0, 10, Math.PI * 0.72, Math.PI * 1.28);
    g.stroke();

    // Eye & smile
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(21, -4, 5.2, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#1f2629';
    g.beginPath();
    g.arc(22.5, -4, 2.8, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#75391a';
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(28, 4);
    g.quadraticCurveTo(32, 6, 33, 2);
    g.stroke();

    // Side pectoral fin (if placed)
    if (placed) {
      g.fillStyle = '#f5a55e';
      g.strokeStyle = '#993d24';
      g.beginPath();
      g.moveTo(10, 4);
      g.quadraticCurveTo(-4, 16, 4, 18);
      g.quadraticCurveTo(14, 14, 10, 4);
      g.closePath();
      g.fill();
      g.stroke();
    }
    g.restore();

    if (hoverTarget === 'fish' || (kb.holding && kb.targetIdx === 1 && curStep === 1)) {
      drawDashedHighlight(base.x, base.y, base.r * 0.95, true);
    }
  }

  function drawCheetah() {
    const base = getAnimalAnchor('cheetah');
    const st = steps[1];
    const placed = Boolean(st.placed.cheetah);
    const anim = anims.cheetah;
    let x = base.x + applyShake('cheetah');
    let y = base.y;
    let stride = 0;
    let running = false;
    if (anim?.active) {
      const p = anim.t / anim.dur;
      x += Math.sin(p * Math.PI * 2) * (W * 0.11);
      stride = Math.sin(anim.t * 20);
      y -= Math.abs(Math.sin(anim.t * 10)) * 7;
      running = true;
    }
    const s = sceneScale() * 0.94;
    const blink = (simTime % 4.3) > 4.15;

    g.save();
    g.translate(x, y);
    g.scale(s, s);

    // Shadow
    g.fillStyle = 'rgba(110,68,36,0.2)';
    g.beginPath();
    g.ellipse(0, 42, 42, 7, 0, 0, Math.PI * 2);
    g.fill();

    // Long ringed tail
    g.strokeStyle = '#dba759';
    g.lineWidth = 7.5;
    g.lineCap = 'round';
    const sway = Math.sin(simTime * 3) * 5;
    g.beginPath();
    g.moveTo(28, -2);
    g.quadraticCurveTo(50, -14 + sway, 56, 4 + sway);
    g.stroke();
    // Tail rings
    g.strokeStyle = '#2d241b';
    g.lineWidth = 2.6;
    [[44, -8 + sway * 0.5], [51, -4 + sway * 0.8], [55, 2 + sway]].forEach(([tx, ty]) => {
      g.beginPath();
      g.moveTo(tx - 2, ty - 2);
      g.lineTo(tx + 2, ty + 2);
      g.stroke();
    });

    // Legs: dashed contour beneath body if missing, slender spotted running legs if placed
    if (placed) {
      const angles = running ? [stride * 0.55, -stride * 0.55, -stride * 0.5, stride * 0.5] : [0, 0.08, -0.05, 0.05];
      const lxPos = [-20, -11, 16, 25];
      lxPos.forEach((lx, i) => {
        g.save();
        g.translate(lx, 10);
        g.rotate(angles[i]);
        g.fillStyle = i % 2 === 0 ? '#e3b05d' : '#c99345';
        g.strokeStyle = '#6f4c1e';
        g.lineWidth = 1.4;
        g.beginPath();
        g.moveTo(-4, 0);
        g.lineTo(4, 0);
        g.lineTo(3, 28);
        g.quadraticCurveTo(-5, 32, -6, 28);
        g.closePath();
        g.fill();
        g.stroke();
        g.fillStyle = '#2d241b';
        g.beginPath();
        g.arc(0, 12, 1.8, 0, Math.PI * 2);
        g.arc(-1, 20, 1.6, 0, Math.PI * 2);
        g.fill();
        g.restore();
      });
    } else {
      g.save();
      g.fillStyle = 'rgba(255,255,255,0.45)';
      g.strokeStyle = '#1f555c';
      g.lineWidth = 2;
      g.setLineDash([5, 4]);
      rrect(-32, 12, 62, 30, 10);
      g.fill();
      g.stroke();
      // Faint leg outlines inside dashed box
      g.strokeStyle = 'rgba(31,85,92,0.38)';
      [-20, -10, 14, 24].forEach((lx) => {
        g.beginPath();
        g.moveTo(lx, 15);
        g.lineTo(lx, 38);
        g.stroke();
      });
      g.restore();
    }

    // Athletic body
    const cg = g.createLinearGradient(0, -16, 0, 16);
    cg.addColorStop(0, '#ecb967');
    cg.addColorStop(0.65, '#dfb05b');
    cg.addColorStop(1, '#f7e5bc');
    g.fillStyle = cg;
    g.strokeStyle = '#6e4c1e';
    g.lineWidth = 1.6;
    g.beginPath();
    g.ellipse(0, 0, 32, 16, -0.05, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    // Classic solid round/oval black spots!
    g.fillStyle = '#2b2218';
    [[-16, -6, 2.8], [-6, -8, 3], [6, -6, 2.7], [16, -4, 3], [-10, 2, 2.4], [2, 3, 2.8], [13, 4, 2.4], [23, 0, 2.2], [-22, 1, 2.2]].forEach(([sx, sy, r]) => {
      g.beginPath();
      g.ellipse(sx, sy, r, r * 0.85, 0, 0, Math.PI * 2);
      g.fill();
    });

    // Head (facing left slightly toward center)
    g.save();
    g.translate(-29, -15);
    // Small rounded ears
    g.fillStyle = '#d9a452';
    g.strokeStyle = '#6e4c1e';
    g.beginPath();
    g.arc(-4, -14, 5.5, 0, Math.PI * 2);
    g.arc(9, -13, 5, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    // Face shape
    g.fillStyle = '#eeba68';
    g.beginPath();
    g.ellipse(0, 0, 15, 13, -0.1, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    // Muzzle cream patch
    g.fillStyle = '#f8e6c2';
    g.beginPath();
    g.ellipse(-7, 5, 7, 5.5, 0, 0, Math.PI * 2);
    g.fill();
    // Eyes
    if (!blink) {
      g.fillStyle = '#d98f22';
      g.beginPath();
      g.arc(-7, -3, 3, 0, Math.PI * 2);
      g.arc(3, -3, 2.8, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#1b140d';
      g.beginPath();
      g.arc(-7, -3, 1.6, 0, Math.PI * 2);
      g.arc(3, -3, 1.5, 0, Math.PI * 2);
      g.fill();
    } else {
      g.strokeStyle = '#2b2218';
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(-10, -3); g.lineTo(-4, -3);
      g.moveTo(0, -3); g.lineTo(6, -3);
      g.stroke();
    }
    // Black nose
    g.fillStyle = '#241c15';
    g.beginPath();
    g.arc(-11, 2.5, 2.6, 0, Math.PI * 2);
    g.fill();
    // Iconic cheetah black TEAR MARKS (淚紋) curving from inner eye corners down to mouth!
    g.strokeStyle = '#1e1610';
    g.lineWidth = 2.4;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(-7.5, -0.5);
    g.quadraticCurveTo(-9, 5, -9, 9);
    g.moveTo(1.5, -0.5);
    g.quadraticCurveTo(-3, 5, -5.5, 9.5);
    g.stroke();
    g.restore();

    g.restore();

    if (hoverTarget === 'cheetah' || (kb.holding && kb.targetIdx === 2 && curStep === 1)) {
      drawDashedHighlight(base.x, base.y, base.r * 0.95, true);
    }
  }

  function drawBird() {
    const base = getAnimalAnchor('bird');
    const st = steps[2];
    const placed = Boolean(st.placed.bird);
    const anim = anims.bird;
    let x = base.x + applyShake('bird');
    let y = base.y;
    let tilt = 0;
    let holdingBerry = false;
    if (anim?.active) {
      const p = anim.t / anim.dur;
      if (p < 0.5) {
        const k = Math.sin((p / 0.5) * Math.PI);
        x -= k * 24 * sceneScale();
        tilt = -k * 0.45;
      } else {
        holdingBerry = true;
        y -= Math.sin(((p - 0.5) / 0.5) * Math.PI) * 10;
      }
    }
    const s = sceneScale() * 0.96;

    g.save();
    g.translate(x, y);
    g.scale(s, s);
    // Feet
    g.strokeStyle = '#755336';
    g.lineWidth = 2.6;
    g.beginPath();
    g.moveTo(-5, 22); g.lineTo(-7, 36);
    g.moveTo(6, 22); g.lineTo(8, 36);
    g.moveTo(-12, 36); g.lineTo(0, 36);
    g.moveTo(2, 36); g.lineTo(14, 36);
    g.stroke();

    g.rotate(tilt);
    // Tail feathers
    g.fillStyle = '#5e4738';
    g.beginPath();
    g.moveTo(20, 4);
    g.lineTo(44, -8);
    g.lineTo(46, 2);
    g.lineTo(20, 14);
    g.closePath();
    g.fill();

    // Round plump body
    g.fillStyle = '#8b654d';
    g.strokeStyle = '#4e3525';
    g.lineWidth = 1.6;
    g.beginPath();
    g.ellipse(0, 4, 24, 20, -0.1, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    // Cream belly
    g.fillStyle = '#f5e7d2';
    g.beginPath();
    g.ellipse(-4, 10, 15, 13, 0, 0, Math.PI * 2);
    g.fill();
    // Folded wing
    g.fillStyle = '#704d37';
    g.beginPath();
    g.ellipse(6, 4, 14, 9, -0.2, 0, Math.PI * 2);
    g.fill();
    // Head
    g.fillStyle = '#8b654d';
    g.beginPath();
    g.arc(-14, -14, 15, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    // Bright dark eye
    g.fillStyle = '#1d1916';
    g.beginPath();
    g.arc(-18, -16, 3.6, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(-19, -17, 1.3, 0, Math.PI * 2);
    g.fill();

    // Beak slot or placed beak
    if (placed) {
      g.fillStyle = '#f2a93b';
      g.strokeStyle = '#995c14';
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(-27, -19);
      g.lineTo(-46, -12);
      g.lineTo(-27, -7);
      g.closePath();
      g.fill();
      g.stroke();
      if (holdingBerry) {
        g.fillStyle = '#d93d4a';
        g.beginPath();
        g.arc(-43, -10, 5.5, 0, Math.PI * 2);
        g.fill();
      }
    } else {
      g.save();
      g.fillStyle = 'rgba(255,255,255,0.48)';
      g.strokeStyle = '#1f555c';
      g.lineWidth = 2;
      g.setLineDash([4, 4]);
      g.beginPath();
      g.moveTo(-27, -19);
      g.lineTo(-47, -12);
      g.lineTo(-27, -6);
      g.closePath();
      g.fill();
      g.stroke();
      g.restore();
    }
    g.restore();

    if (hoverTarget === 'bird' || (kb.holding && kb.targetIdx === 0 && curStep === 2)) {
      drawDashedHighlight(base.x, base.y, base.r * 0.95, true);
    }
  }

  function drawFrog() {
    const base = getAnimalAnchor('frog');
    const st = steps[2];
    const placed = Boolean(st.placed.frog);
    const anim = anims.frog;
    const x = base.x + applyShake('frog');
    const y = base.y + Math.sin(simTime * 2) * 1.4;
    const s = sceneScale() * 0.96;

    // Hovering fly above frog
    const flyX = base.x + Math.sin(simTime * 2.8) * (34 * s);
    const flyY = base.y - sceneH * 0.30 + Math.cos(simTime * 5.2) * (10 * s);
    let drawFly = !flyCaught;
    let tongueExt = 0;
    if (anim?.active) {
      const p = anim.t / anim.dur;
      tongueExt = p < 0.35 ? (p / 0.35) : Math.max(0, 1 - (p - 0.35) / 0.5);
    }

    if (drawFly) {
      g.save();
      g.translate(flyX, flyY);
      const wf = Math.sin(simTime * 38) * 0.45;
      g.fillStyle = 'rgba(220,245,255,0.85)';
      g.strokeStyle = '#607880';
      g.lineWidth = 1;
      g.save(); g.rotate(-0.4 + wf); g.beginPath(); g.ellipse(-6, -5, 7, 3.5, 0, 0, Math.PI * 2); g.fill(); g.stroke(); g.restore();
      g.save(); g.rotate(0.4 - wf); g.beginPath(); g.ellipse(6, -5, 7, 3.5, 0, 0, Math.PI * 2); g.fill(); g.stroke(); g.restore();
      g.fillStyle = '#2e3438';
      g.beginPath();
      g.ellipse(0, 0, 6, 4.5, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    g.save();
    g.translate(x, y);
    g.scale(s, s);

    // Folded hind legs
    g.fillStyle = '#438941';
    g.strokeStyle = '#2b5d2a';
    g.lineWidth = 1.6;
    [-1, 1].forEach((side) => {
      g.beginPath();
      g.ellipse(side * 24, 16, 14, 11, side * 0.2, 0, Math.PI * 2);
      g.fill();
      g.stroke();
    });

    // Body
    const fg = g.createLinearGradient(0, -18, 0, 26);
    fg.addColorStop(0, '#6db85c');
    fg.addColorStop(0.65, '#4c9947');
    fg.addColorStop(1, '#cde092');
    g.fillStyle = fg;
    g.beginPath();
    g.ellipse(0, 6, 26, 20, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    // Throat/belly
    g.fillStyle = '#dbeab0';
    g.beginPath();
    g.ellipse(0, 14, 18, 10, 0, 0, Math.PI * 2);
    g.fill();
    // Subtle spots
    g.fillStyle = 'rgba(42,96,42,0.45)';
    [[-10, 0], [10, 2], [0, 4]].forEach(([sx, sy]) => {
      g.beginPath(); g.arc(sx, sy, 3.2, 0, Math.PI * 2); g.fill();
    });

    // Bulging frog eyes
    [-13, 13].forEach((ex) => {
      g.fillStyle = '#5fb052';
      g.beginPath(); g.arc(ex, -14, 10, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = '#f6c343';
      g.beginPath(); g.arc(ex, -15, 6.2, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#1f261b';
      g.beginPath(); g.ellipse(ex, -15, 3.4, 2.2, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(ex - 1.5, -16.5, 1.3, 0, Math.PI * 2); g.fill();
    });

    // Mouth line
    g.strokeStyle = '#295729';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(-16, -2);
    g.quadraticCurveTo(0, placed && tongueExt > 0.05 ? 6 : 2, 16, -2);
    g.stroke();

    // Tongue slot or active shooting tongue
    if (!placed) {
      g.save();
      g.fillStyle = 'rgba(255,255,255,0.45)';
      g.strokeStyle = '#1f555c';
      g.lineWidth = 2;
      g.setLineDash([4, 4]);
      g.beginPath();
      g.moveTo(0, -1);
      g.bezierCurveTo(10, -28, 34, -36, 30, -16);
      g.stroke();
      g.restore();
    } else if (tongueExt > 0.05) {
      const tx = (flyX - x) / s * tongueExt;
      const ty = (flyY - y) / s * tongueExt;
      g.strokeStyle = '#e56888';
      g.lineWidth = 7;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(0, -1);
      g.lineTo(tx, ty);
      g.stroke();
      g.fillStyle = '#d94d72';
      g.beginPath(); g.arc(tx, ty, 5.5, 0, Math.PI * 2); g.fill();
      if (flyCaught) {
        g.fillStyle = '#2e3438';
        g.beginPath(); g.ellipse(tx, ty, 5, 4, 0, 0, Math.PI * 2); g.fill();
      }
    }
    g.restore();

    if (hoverTarget === 'frog' || (kb.holding && kb.targetIdx === 1 && curStep === 2)) {
      drawDashedHighlight(base.x, base.y, base.r * 0.95, true);
    }
  }

  function drawFox() {
    const base = getAnimalAnchor('fox');
    const st = steps[2];
    const placed = Boolean(st.placed.fox);
    const anim = anims.fox;
    let x = base.x + applyShake('fox');
    let y = base.y;
    let chew = 0;
    if (anim?.active) {
      const p = anim.t / anim.dur;
      x -= Math.sin(p * Math.PI) * 14 * sceneScale();
      chew = Math.abs(Math.sin(anim.t * 14)) * 5;
      y += Math.sin(p * Math.PI) * 6;
    }
    const s = sceneScale() * 0.94;

    g.save();
    g.translate(x, y);
    g.scale(s, s);

    // Shadow
    g.fillStyle = 'rgba(100,68,36,0.2)';
    g.beginPath();
    g.ellipse(4, 38, 38, 7, 0, 0, Math.PI * 2);
    g.fill();

    // Bushy tail with white tip
    const wag = Math.sin(simTime * 3) * 4;
    g.fillStyle = '#d4702f';
    g.strokeStyle = '#7d3b14';
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(22, 8);
    g.quadraticCurveTo(50, -8 + wag, 52, 16 + wag);
    g.quadraticCurveTo(36, 26 + wag, 18, 22);
    g.closePath();
    g.fill();
    g.stroke();
    g.fillStyle = '#f8efe4';
    g.beginPath();
    g.ellipse(47, 13 + wag, 7, 9, 0.4, 0, Math.PI * 2);
    g.fill();

    // Dark fox legs
    g.fillStyle = '#473026';
    [-14, 14].forEach((lx) => {
      rrect(lx - 4, 14, 8, 24, 4);
      g.fill();
    });

    // Body
    g.fillStyle = '#d97834';
    g.strokeStyle = '#7d3b14';
    g.beginPath();
    g.ellipse(0, 8, 24, 19, -0.05, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    // Fluffy cream chest
    g.fillStyle = '#faf0e3';
    g.beginPath();
    g.ellipse(-12, 12, 11, 13, 0, 0, Math.PI * 2);
    g.fill();

    // Large pointed ears
    g.fillStyle = '#d97834';
    g.beginPath();
    g.moveTo(-22, -18); g.lineTo(-27, -42); g.lineTo(-10, -28); g.closePath();
    g.moveTo(-4, -22); g.lineTo(6, -42); g.lineTo(10, -20); g.closePath();
    g.fill();
    g.stroke();
    g.fillStyle = '#f9eee2';
    g.beginPath();
    g.moveTo(-21, -24); g.lineTo(-23, -36); g.lineTo(-13, -27); g.closePath();
    g.fill();

    // Head + pointed snout
    g.fillStyle = '#d97834';
    g.beginPath();
    g.ellipse(-12, -14, 16, 14, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    // Cream cheeks & snout
    g.fillStyle = '#f8ede0';
    g.beginPath();
    g.moveTo(-22, -16);
    g.lineTo(-42, -9);
    g.quadraticCurveTo(-36, 0, -16, -2);
    g.closePath();
    g.fill();
    g.stroke();
    // Black nose
    g.fillStyle = '#241c18';
    g.beginPath();
    g.arc(-41, -9, 3.2, 0, Math.PI * 2);
    g.fill();
    // Amber eye
    g.fillStyle = '#241c18';
    g.beginPath(); g.arc(-18, -17, 3.2, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffffff';
    g.beginPath(); g.arc(-19, -18, 1.2, 0, Math.PI * 2); g.fill();

    // Mouth & teeth slot or sharp white fangs
    if (placed) {
      g.fillStyle = '#632520';
      g.beginPath();
      g.ellipse(-30, -3, 8, 3.5 + chew * 0.4, 0.1, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.strokeStyle = '#6a787c';
      g.lineWidth = 1;
      [[-34, -5], [-28, -5]].forEach(([tx, ty]) => {
        g.beginPath();
        g.moveTo(tx - 2.4, ty);
        g.lineTo(tx, ty + 6.5);
        g.lineTo(tx + 2.4, ty);
        g.closePath();
        g.fill();
        g.stroke();
      });
    } else {
      g.save();
      g.fillStyle = 'rgba(255,255,255,0.5)';
      g.strokeStyle = '#1f555c';
      g.lineWidth = 2;
      g.setLineDash([4, 4]);
      rrect(-40, -8, 18, 11, 4);
      g.fill();
      g.stroke();
      g.restore();
    }
    g.restore();

    if (hoverTarget === 'fox' || (kb.holding && kb.targetIdx === 2 && curStep === 2)) {
      drawDashedHighlight(base.x, base.y, base.r * 0.95, true);
    }
  }

  function drawShark() {
    const base = getAnimalAnchor('shark');
    const isDragging = drag && drag.active && drag.id === 'shark';
    let x = isDragging ? drag.x + drag.offsetX : base.x + applyShake('shark');
    let y = isDragging ? drag.y + drag.offsetY : base.y + Math.sin(simTime * 2) * 3;
    if (!isDragging && sharkBounce > 0 && !reducedMotion) {
      x += Math.sin(sharkBounce * 26) * 16;
    }
    const s = sceneScale() * 0.96;

    g.save();
    g.translate(x, y);
    g.scale(s, s);
    if (selectedId === 'shark' || kb.focusId === 'shark') {
      g.save();
      g.strokeStyle = '#ffd166';
      g.lineWidth = 3;
      g.setLineDash([6, 4]);
      g.beginPath(); g.ellipse(0, 0, 62, 34, 0, 0, Math.PI * 2); g.stroke();
      g.restore();
    }

    // Tail wag
    const wag = Math.sin(simTime * 5) * 0.14;
    g.save();
    g.translate(-42, 0);
    g.rotate(wag);
    g.fillStyle = '#537388';
    g.strokeStyle = '#324a59';
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(4, 0);
    g.quadraticCurveTo(-14, -22, -26, -24);
    g.quadraticCurveTo(-14, -2, -16, 4);
    g.quadraticCurveTo(-12, 16, -20, 20);
    g.quadraticCurveTo(-8, 12, 4, 4);
    g.closePath();
    g.fill();
    g.stroke();
    g.restore();

    // Tall dorsal fin
    g.fillStyle = '#4e6f84';
    g.strokeStyle = '#324a59';
    g.beginPath();
    g.moveTo(-12, -14);
    g.quadraticCurveTo(-2, -38, 12, -16);
    g.closePath();
    g.fill();
    g.stroke();

    // Streamlined body
    const sg = g.createLinearGradient(0, -22, 0, 20);
    sg.addColorStop(0, '#5d7f96');
    sg.addColorStop(0.55, '#6e91a8');
    sg.addColorStop(0.62, '#eef5f7');
    sg.addColorStop(1, '#dce8ed');
    g.fillStyle = sg;
    g.beginPath();
    g.ellipse(0, 0, 48, 20, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    // Pectoral fin
    g.fillStyle = '#4e6f84';
    g.beginPath();
    g.moveTo(10, 8);
    g.quadraticCurveTo(-4, 24, -10, 22);
    g.quadraticCurveTo(-2, 12, 4, 8);
    g.closePath();
    g.fill();
    g.stroke();

    // 5 prominent GILL SLITS (鰓裂) opening/closing with water flow lines!
    const flare = (Math.sin(simTime * 3.8) + 1) * 0.5;
    for (let i = 0; i < 5; i++) {
      const gx = 10 + i * 4.5;
      g.strokeStyle = '#243845';
      g.lineWidth = 1.6 + flare * 1.1;
      g.beginPath();
      g.moveTo(gx, -7);
      g.quadraticCurveTo(gx - 2.2 - flare * 1.2, 0, gx, 7);
      g.stroke();
    }
    // Translucent water stream exiting gills
    g.strokeStyle = `rgba(175,244,255,${0.35 + flare * 0.45})`;
    g.lineWidth = 1.8;
    for (let j = -1; j <= 1; j++) {
      const ox = (simTime * 28 + j * 9) % 24;
      g.beginPath();
      g.moveTo(10 - ox, j * 5);
      g.lineTo(-2 - ox, j * 5);
      g.stroke();
    }

    // Eye & snout smile
    g.fillStyle = '#1b262c';
    g.beginPath(); g.arc(33, -4, 3.2, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffffff';
    g.beginPath(); g.arc(34, -5, 1.1, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#2b404d';
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(28, 7);
    g.quadraticCurveTo(36, 10, 42, 6);
    g.stroke();
    g.restore();

    // Clear non-overlapping label pill pointing to gill slits
    if (!isDragging) {
      const labelX = Math.max(36, Math.min(W * 0.42, x + 20 * s));
      const labelY = Math.min(sceneH - 18, y + 40 * s);
      g.save();
      g.strokeStyle = 'rgba(255,255,255,0.9)';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(x + 18 * s, y + 10 * s);
      g.lineTo(labelX, labelY - 12);
      g.stroke();
      g.restore();
      pill('鰓', labelX, labelY, '#ffffff', '#1f3436', '#1f555c');
    }
  }

  function drawSalamander() {
    const base = getAnimalAnchor('salamander');
    const st = steps[3];
    const isDragging = drag && drag.active && drag.id === 'salamander';
    const flyingDemo = cardFly && cardFly.id === 'salamander';
    let x = base.x;
    let y = base.y;
    if (isDragging) {
      x = drag.x + drag.offsetX;
      y = drag.y + drag.offsetY;
    } else if (flyingDemo) {
      const k = Math.min(1, cardFly.t / cardFly.dur);
      const e = 1 - Math.pow(1 - k, 3);
      x = cardFly.fromX + (cardFly.toX - cardFly.fromX) * e;
      y = cardFly.fromY + (cardFly.toY - cardFly.fromY) * e - Math.sin(k * Math.PI) * 28;
    }
    const s = sceneScale() * 0.92;
    const inLand = st.salamanderIn === 'land' && !isDragging;
    const inWater = st.salamanderIn === 'water' && !isDragging;
    const chestBreath = inLand ? (1 + Math.sin(simTime * 3.6) * 0.14) : 1;
    const tailWag = Math.sin(simTime * (inWater ? 5.2 : 2.1)) * (inWater ? 6 : 2.5);

    g.save();
    g.translate(x, y);
    g.scale(s, s);
    if (selectedId === 'salamander' || kb.focusId === 'salamander') {
      g.save();
      g.strokeStyle = '#ffd166';
      g.lineWidth = 3;
      g.setLineDash([6, 4]);
      g.beginPath(); g.ellipse(0, 0, 50, 28, 0, 0, Math.PI * 2); g.stroke();
      g.restore();
    }

    // Gentle shadow on land
    if (inLand) {
      g.fillStyle = 'rgba(110,75,40,0.22)';
      g.beginPath();
      g.ellipse(0, 14, 34, 6, 0, 0, Math.PI * 2);
      g.fill();
    }

    // Splayed cute legs
    g.strokeStyle = '#2d3b2d';
    g.lineWidth = 5;
    g.lineCap = 'round';
    [[-12, -8, -18, -17], [-12, 8, -18, 17], [10, -8, 15, -17], [10, 8, 15, 17]].forEach(([x1, y1, x2, y2]) => {
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    });

    // Tail
    g.fillStyle = '#384738';
    g.strokeStyle = '#222d22';
    g.lineWidth = 1.4;
    g.beginPath();
    g.moveTo(-18, -6);
    g.quadraticCurveTo(-36, -5 + tailWag * 0.6, -48, tailWag);
    g.quadraticCurveTo(-36, 8 + tailWag * 0.6, -18, 7);
    g.closePath();
    g.fill();
    g.stroke();

    // Body (visibly expands when breathing on land!)
    g.save();
    g.scale(1, chestBreath);
    g.fillStyle = '#3e523e';
    g.beginPath();
    g.ellipse(0, 0, 24, 11, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    // Bright golden tiger-salamander spots!
    g.fillStyle = '#f5c749';
    [[-14, -3, 3.2], [-4, 2, 3.5], [4, -4, 3], [12, 3, 2.8], [-28, tailWag * 0.4, 2.6]].forEach(([sx, sy, r]) => {
      g.beginPath(); g.arc(sx, sy, r, 0, Math.PI * 2); g.fill();
    });
    g.restore();

    // Cute soft pink feathery gill hints near neck
    g.strokeStyle = '#e58a99';
    g.lineWidth = 2.2;
    [-1, 1].forEach((side) => {
      const gw = Math.sin(simTime * 4) * 1.5;
      g.beginPath();
      g.moveTo(16, side * 7);
      g.lineTo(12, side * (14 + gw));
      g.moveTo(19, side * 6);
      g.lineTo(16, side * (13 - gw));
      g.stroke();
    });

    // Head
    g.fillStyle = '#445944';
    g.strokeStyle = '#222d22';
    g.beginPath();
    g.ellipse(25, 0, 12, 9.5, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    // Eyes
    [-4, 4].forEach((ey) => {
      g.fillStyle = '#181f18';
      g.beginPath(); g.arc(28, ey, 2.4, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(29, ey - 0.8, 0.9, 0, Math.PI * 2); g.fill();
    });
    // Breathing air puffs on land!
    if (inLand) {
      const pulse = (Math.sin(simTime * 3.6) + 1) * 0.5;
      g.strokeStyle = `rgba(31,85,92,${0.25 + pulse * 0.5})`;
      g.lineWidth = 2;
      for (let i = 0; i < 2; i++) {
        g.beginPath();
        g.arc(41 + i * 7 + pulse * 4, -2, 4 + i * 2, -0.7, 0.7);
        g.stroke();
      }
    }
    g.restore();

    // Non-overlapping status pills
    if (inWater) {
      pill('在水中取得氧氣', Math.max(76, Math.min(W * 0.44, x)), Math.max(24, y - 42 * s), '#e6f5f7', '#1f555c', '#1f555c');
    } else if (inLand) {
      pill('在陸地上呼吸空氣', Math.min(W - 76, Math.max(W * 0.58, x)), Math.max(24, y - 46 * s), '#fff5ee', '#8c3f26', '#d47c5e');
    }
  }

  // Drawing bottom tray cards
  function drawTray() {
    g.save();
    g.fillStyle = '#f4f8f8';
    g.fillRect(0, sceneH, W, trayH);
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(0, sceneH);
    g.lineTo(W, sceneH);
    g.stroke();

    const st = steps[curStep];
    const cards = getCardRects();
    const isInteractive = st.phase === 'play';

    if (curStep === 3) {
      cards.forEach((c) => {
        const tried = c.id === 'water' ? st.triedWater : st.triedLand;
        const active = kb.holding && ((c.id === 'water' && kb.targetIdx === 0) || (c.id === 'land' && kb.targetIdx === 1));
        rrect(c.x, c.y, c.w, c.h, 14);
        g.fillStyle = tried ? '#e6f5f7' : '#ffffff';
        g.fill();
        g.lineWidth = active ? 3 : 2;
        g.strokeStyle = active ? '#1f555c' : (tried ? '#2f8a96' : '#c6dce0');
        g.stroke();
        g.font = `700 17px ${FONT}`;
        g.fillStyle = '#1f3436';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(tried ? `✓ ${c.label}` : c.label, c.cx, c.cy);
      });
      g.restore();
      return;
    }

    cards.forEach((c) => {
      const placed = Boolean(st.placed[c.target]);
      const draggedOut = (drag && drag.active && drag.id === c.id) || (cardFly && cardFly.id === c.id);
      const selected = selectedId === c.id || kb.focusId === c.id;

      rrect(c.x, c.y, c.w, c.h, 14);
      if (placed) {
        g.fillStyle = '#e6f5f7';
        g.fill();
        g.strokeStyle = '#9ec7cd';
        g.lineWidth = 1.5;
        g.setLineDash([4, 4]);
        g.stroke();
        g.setLineDash([]);
        g.font = `700 15px ${FONT}`;
        g.fillStyle = '#1f555c';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(`✓ ${c.label}`, c.cx, c.cy);
      } else {
        g.save();
        if (!isInteractive) g.globalAlpha = 0.72;
        g.shadowColor = selected ? 'rgba(31,85,92,0.28)' : 'rgba(31,52,54,0.08)';
        g.shadowBlur = selected ? 10 : 5;
        g.shadowOffsetY = 2;
        g.fillStyle = '#ffffff';
        g.fill();
        g.shadowColor = 'transparent';
        g.strokeStyle = selected ? '#1f555c' : '#c7dce0';
        g.lineWidth = selected ? 3 : 2;
        g.stroke();
        if (!draggedOut) {
          drawPartGraphic(c.id, c.cx, c.y + c.h * 0.36, W < 360 ? 0.72 : 0.88);
        }
        g.font = `700 15px ${FONT}`;
        g.fillStyle = '#1f3436';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(c.label, c.cx, c.y + c.h * 0.78);
        g.restore();
      }
    });
    g.restore();
  }

  function drawParticles() {
    bubbles.forEach((b) => {
      const a = Math.max(0, 1 - b.life / b.maxLife);
      g.save();
      g.globalAlpha = a * 0.9;
      g.fillStyle = 'rgba(215,248,255,0.75)';
      g.strokeStyle = '#ffffff';
      g.lineWidth = 1.4;
      g.beginPath();
      g.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      g.fill();
      g.stroke();
      g.restore();
    });
    dusts.forEach((d) => {
      const a = Math.max(0, 1 - d.life / d.maxLife);
      g.save();
      g.globalAlpha = a * 0.5;
      g.fillStyle = '#e7caa5';
      g.beginPath();
      g.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });
    sparkles.forEach((p) => {
      const a = Math.max(0, 1 - p.life / p.maxLife);
      g.save();
      g.globalAlpha = a;
      g.fillStyle = p.color;
      g.translate(p.x, p.y);
      g.beginPath();
      g.moveTo(0, -p.r);
      g.lineTo(p.r * 0.35, -p.r * 0.35);
      g.lineTo(p.r, 0);
      g.lineTo(p.r * 0.35, p.r * 0.35);
      g.lineTo(0, p.r);
      g.lineTo(-p.r * 0.35, p.r * 0.35);
      g.lineTo(-p.r, 0);
      g.lineTo(-p.r * 0.35, -p.r * 0.35);
      g.closePath();
      g.fill();
      g.restore();
    });
  }

  function drawDraggingCard() {
    if (curStep === 3) return;
    let id = null;
    let x = 0;
    let y = 0;
    if (drag && drag.active) {
      id = drag.id;
      x = drag.x;
      y = drag.y;
    } else if (cardFly) {
      id = cardFly.id;
      const k = Math.min(1, cardFly.t / cardFly.dur);
      const e = 1 - Math.pow(1 - k, 3);
      x = cardFly.fromX + (cardFly.toX - cardFly.fromX) * e;
      y = cardFly.fromY + (cardFly.toY - cardFly.fromY) * e - (cardFly.mode === 'demo' ? Math.sin(k * Math.PI) * 32 : 0);
    } else if (kb.holding && kb.focusId) {
      const tgtId = STEP_META[curStep].animals[kb.targetIdx];
      const a = getAnimalAnchor(tgtId);
      id = kb.focusId;
      x = a.x;
      y = a.y - 34;
    }
    if (!id) return;
    g.save();
    g.shadowColor = 'rgba(31,52,54,0.22)';
    g.shadowBlur = 12;
    g.shadowOffsetY = 5;
    rrect(x - 36, y - 28, 72, 56, 14);
    g.fillStyle = 'rgba(255,255,255,0.96)';
    g.fill();
    g.shadowColor = 'transparent';
    g.strokeStyle = '#1f555c';
    g.lineWidth = 2.5;
    g.stroke();
    drawPartGraphic(id, x, y, 0.92);
    g.restore();
  }

  function render() {
    if (destroyed) return;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);

    if (curStep === 1) {
      drawStep1Bg();
      drawFish();
      drawCheetah();
      drawOwl();
    } else if (curStep === 2) {
      drawStep2Bg();
      drawBird();
      drawFrog();
      drawFox();
    } else {
      drawStep3Bg();
      drawShark();
      drawSalamander();
    }

    drawParticles();
    drawTray();
    drawDraggingCard();
  }

  // Unified tick loop via ctx.onTick ONLY
  function onFrame(arg) {
    if (destroyed) return;
    let dt = 0.016;
    if (typeof arg === 'number' && Number.isFinite(arg)) {
      if (arg > 100) {
        dt = lastRawT !== null && arg > lastRawT ? (arg - lastRawT) / 1000 : 0.016;
        lastRawT = arg;
      } else if (arg > 0.25) {
        dt = arg / 1000;
      } else {
        dt = arg;
      }
    }
    dt = Math.min(Math.max(dt, 0.001), 0.05);
    update(dt);
    render();
  }

  const ro = new ResizeObserver(measure);
  ro.observe(stage);
  measure();
  updateUI();

  const stopTick = typeof ctx?.onTick === 'function' ? ctx.onTick(onFrame) : null;

  function getState() {
    const st = steps[curStep];
    return {
      step: curStep,
      phase: st.phase,
      placed: { ...st.placed },
      wrongTries: st.wrongTries,
      salamanderIn: st.salamanderIn,
      triedWater: st.triedWater,
      triedLand: st.triedLand,
    };
  }

  const api = {
    setStep(n) { setStep(n); },
    setParam(key, value) {
      const st = steps[curStep];
      if (key === 'step') { setStep(value); return; }
      if (key === 'muted') { muted = Boolean(value); updateUI(); return; }
      if (key === 'guess') { st.guess = value; updateUI(); return; }
      if (key === 'phase') { st.phase = value; updateUI(); return; }
      if (key === 'placed' && value && typeof value === 'object') { st.placed = { ...value }; updateUI(); render(); return; }
      if (key === 'wrongTries') { st.wrongTries = Number(value) || 0; updateUI(); return; }
      if (key === 'salamanderIn') {
        st.salamanderIn = value;
        salPos = getStep3TargetSalPos(value);
        updateUI(); render(); return;
      }
      if (key === 'triedWater') { st.triedWater = Boolean(value); updateUI(); return; }
      if (key === 'triedLand') { st.triedLand = Boolean(value); updateUI(); return; }
    },
    run() { playDemo(true); },
    state: getState,
  };
  (window.__labs ||= {})['A1_animal_parts'] = api;

  return {
    reset: resetAll,
    destroy() {
      destroyed = true;
      ro.disconnect();
      if (typeof stopTick === 'function') stopTick();
      if (window.__labs?.['A1_animal_parts'] === api) delete window.__labs['A1_animal_parts'];
      if (audioCtx && typeof audioCtx.close === 'function') {
        try { audioCtx.close(); } catch {}
      }
    },
  };
}
