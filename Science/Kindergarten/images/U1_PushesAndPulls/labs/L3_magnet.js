export const css = ".lab{--card:#ffffff;--bg:#f4f8f8;--line:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--pri:#1f555c;--pri-soft:#e6f5f7;--acc:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab-tabs{display:flex;flex-wrap:nowrap;gap:6px;flex:1;min-width:0;overflow-x:auto}.lab-tabs .ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;padding:6px 8px;white-space:nowrap}.lab-top .ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;border:1px solid var(--line);border-radius:14px;overflow:hidden;background:#e9d2b5;margin-bottom:12px}.lab-canvas{display:block;width:100%;height:auto;touch-action:none;outline:none;cursor:grab}.lab-canvas:active{cursor:grabbing}.lab-canvas:focus-visible{outline:3px solid var(--pri);outline-offset:-3px}.lab-bottom{display:flex;flex-direction:row;align-items:stretch;gap:12px}.lab-msg{flex:1.35 1 0;min-width:0;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px}.lab-ctrl{flex:1 1 0;min-width:0;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px}.lab-q{margin:0;font-size:24px;line-height:1.35;font-weight:700;color:var(--ink)}.lab-sub{margin:0;font-size:18px;line-height:1.45;color:var(--muted)}.lab-res{margin:0;font-size:20px;line-height:1.45;font-weight:700;color:var(--pri)}.lab-book{margin:0;padding:8px 12px;background:var(--pri-soft);border-left:4px solid var(--pri);border-radius:8px;font-size:17px;line-height:1.45;color:var(--ink)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab-choices .ck-ui-choice{flex:1 1 92px;min-height:54px;padding:8px 10px;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap}.lab-ops{display:flex;flex-wrap:wrap;gap:8px}.lab-ops .ck-ui-op{flex:1 1 110px;min-height:52px;padding:8px 12px;white-space:nowrap}.lab-secs{display:flex;flex-wrap:wrap;gap:8px}.lab-secs .ck-ui-sec{flex:1 1 110px;min-height:52px;padding:8px 12px;white-space:nowrap}.lab-ctrl .ck-ui-nav{margin-top:auto;display:flex;gap:8px;width:100%}.lab-ctrl .ck-ui-nav .ck-ui-prev,.lab-ctrl .ck-ui-nav .ck-ui-next{flex:1 1 0;min-height:52px;padding:8px 10px;white-space:nowrap}.is-hidden{display:none !important}@media (max-width:559px){.lab-bottom{flex-direction:column}.lab-q{font-size:22px}.lab-res{font-size:19px}}@media (max-width:520px){.lab{padding:8px}.lab-tabs .ck-ui-tab{font-size:12px;padding:6px 4px;min-height:42px}.lab-choices{flex-wrap:nowrap}.lab-choices .ck-ui-choice{flex:1 1 0;min-width:0;padding:6px 4px;font-size:14px}}";
export const html = "<div class=\"lab\" data-lab=\"L3_magnet\"><div class=\"lab-top\"><div class=\"ck-ui-tabs lab-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 吸東西</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 一樣的極</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 不同極</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"lab-stage\" data-stage><canvas class=\"lab-canvas\" data-canvas tabindex=\"0\" aria-label=\"磁鐵木頭桌面實驗區\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-msg\" aria-live=\"polite\"><p class=\"lab-q\" data-q></p><div class=\"lab-choices\" data-choices></div><p class=\"lab-sub\" data-hint></p><p class=\"lab-res is-hidden\" data-res></p><p class=\"lab-book is-hidden\" data-book></p></div><div class=\"lab-ctrl\"><div class=\"lab-ops is-hidden\" data-ops><button type=\"button\" class=\"ck-ui-op\" data-demo>示範</button><button type=\"button\" class=\"ck-ui-op is-hidden\" data-flip>翻面</button></div><div class=\"lab-secs is-hidden\" data-secs><button type=\"button\" class=\"ck-ui-sec\" data-retry>再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const lab = root.querySelector('.lab');
  const stage = root.querySelector('[data-stage]');
  const canvas = root.querySelector('[data-canvas]');
  const g = canvas.getContext('2d');
  const tabs = Array.from(root.querySelectorAll('[data-step]'));
  const muteBtn = root.querySelector('[data-mute]');
  const qEl = root.querySelector('[data-q]');
  const choicesEl = root.querySelector('[data-choices]');
  const hintEl = root.querySelector('[data-hint]');
  const resEl = root.querySelector('[data-res]');
  const bookEl = root.querySelector('[data-book]');
  const opsEl = root.querySelector('[data-ops]');
  const demoBtn = root.querySelector('[data-demo]');
  const flipBtn = root.querySelector('[data-flip]');
  const secsEl = root.querySelector('[data-secs]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sig = { signal: ctx.signal };

  const STEPS = {
    1: {
      q: '磁鐵會拉哪一個？',
      hint: '拖著磁鐵靠近桌上的東西！',
      book: '課本說：「磁鐵可以拉動某些種類的金屬。」',
      choices: [
        { id: 'clip', label: '📎 迴紋針' },
        { id: 'wood', label: '🧱 木頭積木' },
        { id: 'duck', label: '🦆 塑膠小鴨' }
      ]
    },
    2: {
      q: 'N 碰 N，會怎樣？',
      hint: '拖著磁鐵靠近左邊的磁鐵。',
      book: '課本說：「兩個相同的極會互相推。」',
      choices: [
        { id: 'repel', label: '↔️ 推開' },
        { id: 'attract', label: '🧲 拉在一起' }
      ]
    },
    3: {
      q: 'N 碰 S，會怎樣？',
      hint: '先按「翻面」再靠近磁鐵！',
      book: '課本說：「不同的極會互相拉。」',
      choices: [
        { id: 'repel', label: '↔️ 推開' },
        { id: 'attract', label: '🧲 拉在一起' }
      ]
    }
  };

  let W = 640, H = 360, dpr = 1, narrow = false;
  let step = 1;
  let phase = 'guess'; // guess | play | result
  let guess = null;
  let result = '';
  let done = false;
  let demoActive = false;
  // Forces act only after the student drags the magnet or presses 示範,
  // never right after a guess.
  let engaged = false;
  let demoTimer = 0;
  let tAll = 0;

  let magW = 160, magH = 58;
  let fixed = { x: 160, y: 180 };
  let held = { x: 460, y: 180, vx: 0, vy: 0, flipped: false, dragging: false, dx: 0, dy: 0 };
  let items = [];
  let stuck = [];
  let particles = [];
  let pops = [];
  let trail = [];
  let snapped = false;
  let lastForce = 0; // -1 repel, 1 attract, 0 none
  let repelCd = 0;
  let shakeT = 0;
  let soundPlayed = { repel: false, attract: false };

  function updateAudioIcon() {
    muteBtn.textContent = ctx.audio.enabled ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-pressed', String(!ctx.audio.enabled));
  }

  function playTone(freq, endFreq, dur, vol, type = 'triangle') {
    if (!ctx.audio.enabled || !ctx.audio.context) return;
    try {
      const ac = ctx.audio.context;
      if (ac.state === 'suspended') ac.resume().catch(() => {});
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + dur);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_) {}
  }

  function playSnap(strength = 1) {
    playTone(220 * strength + 120, 620, 0.09, Math.min(0.22, 0.12 * strength), 'triangle');
    playTone(540, 260, 0.07, Math.min(0.16, 0.08 * strength), 'square');
  }

  function playRepel() {
    playTone(320, 140, 0.18, 0.14, 'sine');
  }

  function playPop() {
    playTone(520, 780, 0.08, 0.09, 'sine');
  }

  function spawnParticles(x, y, color, count = 12) {
    if (reduceMotion) count = Math.min(count, 3);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = 1.6 + Math.random() * 3.4;
      particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 3 + Math.random() * 4, life: 1, color });
    }
  }

  function spawnPop(text, x, y, color = '#1f555c') {
    pops = pops.filter(p => p.text !== text || p.life < 0.45);
    pops.push({ text, x, y, color, life: 1, scale: 0.6 });
  }

  function makeItems() {
    const defs = [
      { id: 'clip', name: '迴紋針', iron: true },
      { id: 'nail', name: '鐵釘', iron: true },
      { id: 'spoon', name: '鐵湯匙', iron: true },
      { id: 'wood', name: '木頭積木', iron: false },
      { id: 'duck', name: '塑膠小鴨', iron: false },
      { id: 'eraser', name: '橡皮擦', iron: false }
    ];
    items = defs.map((d, i) => ({
      ...d,
      x: 0, y: 0, vx: 0, vy: 0,
      stuck: false, ox: 0, oy: 0,
      wobble: 0, phase: i * 1.1, size: 68
    }));
    layoutItems();
  }

  function layoutItems() {
    if (!items.length) return;
    if (narrow) {
      const cols = 3;
      const padX = Math.max(46, W * 0.17);
      const spanX = W - padX * 2;
      const rowsY = [H * 0.24, H * 0.47];
      items.forEach((it, i) => {
        if (it.stuck) return;
        const c = i % cols;
        const r = Math.floor(i / cols);
        it.x = padX + (cols > 1 ? (c / (cols - 1)) * spanX : 0);
        it.y = rowsY[r];
      });
    } else {
      const cols = 3;
      const padX = Math.max(80, W * 0.15);
      const spanX = W - padX * 2;
      const rowsY = [H * 0.26, H * 0.74];
      items.forEach((it, i) => {
        if (it.stuck) return;
        const c = i % cols;
        const r = Math.floor(i / cols);
        it.x = padX + (c / (cols - 1)) * spanX;
        it.y = rowsY[r];
      });
    }
  }

  function layoutMagnets(resetPos = false) {
    magW = narrow ? Math.max(160, Math.min(182, W * 0.46)) : Math.max(168, Math.min(198, W * 0.28));
    magH = narrow ? 56 : 62;
    if (step === 1) {
      if (resetPos) {
        held.x = W * 0.5;
        held.y = narrow ? H * 0.78 : H * 0.5;
        held.vx = 0; held.vy = 0;
        held.flipped = false;
      }
    } else {
      if (narrow) {
        // Two magnets side by side must fit inside the narrow canvas when they snap together.
        magW = Math.min(magW, (W - 24) / 2);
        fixed.x = magW * 0.5 + 8;
        fixed.y = H * 0.42;
        if (resetPos) {
          held.x = W * 0.76;
          held.y = H * 0.68;
          held.vx = 0; held.vy = 0;
        }
      } else {
        fixed.x = Math.max(magW * 0.62, W * 0.25);
        fixed.y = H * 0.52;
        if (resetPos) {
          held.x = Math.min(W - magW * 0.62, W * 0.76);
          held.y = H * 0.52;
          held.vx = 0; held.vy = 0;
        }
      }
    }
    clampHeld();
  }

  function clampHeld() {
    const hw = magW * 0.5, hh = magH * 0.5;
    held.x = Math.max(hw + 8, Math.min(W - hw - 8, held.x));
    held.y = Math.max(hh + 8, Math.min(H - hh - 8, held.y));
    // Steps 2-3: the held magnet cannot pass through the fixed one.
    if (step >= 2 && Math.abs(held.y - fixed.y) < magH * 1.2 && held.x < fixed.x + magW && held.x > fixed.x - magW) {
      held.x = fixed.x + magW;
      if (held.vx < 0) held.vx = 0;
    }
  }

  function resize() {
    const w = Math.max(300, Math.min(800, stage.clientWidth || 640));
    narrow = w < 520;
    const h = narrow ? Math.max(360, Math.min(460, Math.round(w * 1.02))) : Math.max(280, Math.min(420, Math.round(w * 0.54)));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = w;
    H = h;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.height = H + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    layoutMagnets(false);
    if (step === 1) layoutItems();
  }

  function renderUI() {
    const info = STEPS[step];
    tabs.forEach(t => {
      const on = Number(t.dataset.step) === step;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
    });
    qEl.textContent = info.q;
    choicesEl.innerHTML = '';
    info.choices.forEach(c => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ck-ui-choice' + (guess === c.id ? ' is-selected' : '');
      b.textContent = c.label;
      b.disabled = phase === 'result';
      b.addEventListener('click', () => {
        if (phase === 'result') return;
        guess = c.id;
        if (phase === 'guess') phase = 'play';
        playPop();
        renderUI();
      }, sig);
      choicesEl.appendChild(b);
    });

    const guessed = phase !== 'guess';
    opsEl.classList.toggle('is-hidden', !guessed);
    secsEl.classList.toggle('is-hidden', !guessed);
    flipBtn.classList.toggle('is-hidden', step === 1);
    flipBtn.classList.toggle('is-on', step > 1 && held.flipped);
    flipBtn.textContent = held.flipped ? '翻回 N 朝左' : '翻面 (S 朝左)';

    hintEl.textContent = phase === 'guess' ? '先選一個猜一猜！' : (phase === 'play' ? info.hint : '');
    hintEl.classList.toggle('is-hidden', phase === 'result');

    if (phase === 'result') {
      resEl.textContent = result;
      resEl.classList.remove('is-hidden');
      bookEl.textContent = info.book;
      bookEl.classList.remove('is-hidden');
    } else {
      resEl.classList.add('is-hidden');
      bookEl.classList.add('is-hidden');
    }

    prevBtn.disabled = step === 1;
    nextBtn.disabled = step === 3;
  }

  function resetStepState(keepGuess = false) {
    demoActive = false;
    engaged = false;
    demoTimer = 0;
    snapped = false;
    lastForce = 0;
    repelCd = 0;
    soundPlayed = { repel: false, attract: false };
    stuck = [];
    particles = [];
    pops = [];
    trail = [];
    held.dragging = false;
    held.vx = 0;
    held.vy = 0;
    held.flipped = false;
    if (!keepGuess) {
      guess = null;
      phase = 'guess';
      result = '';
    } else {
      phase = guess ? 'play' : 'guess';
      result = '';
    }
    if (step === 1) makeItems();
    layoutMagnets(true);
    renderUI();
  }

  function goStep(n) {
    step = Math.max(1, Math.min(3, n));
    resetStepState(false);
  }

  function finishStep(resText) {
    if (phase === 'result') return;
    phase = 'result';
    result = resText;
    if (step === 3) done = true;
    renderUI();
  }

  function runDemo() {
    if (phase === 'guess') {
      guess = STEPS[step].choices[0].id;
      phase = 'play';
      renderUI();
    }
    demoActive = true;
    engaged = true;
    demoTimer = 0;
    held.dragging = false;
    if (step === 3 && !held.flipped) {
      held.flipped = true;
      playPop();
      renderUI();
    }
  }

  function flipMagnet() {
    if (phase === 'guess') return;
    held.flipped = !held.flipped;
    snapped = false;
    soundPlayed = { repel: false, attract: false };
    playPop();
    spawnPop('翻面！', held.x, held.y - magH * 0.72, '#1f555c');
    if (step === 2 || step === 3) {
      if (Math.abs(held.x - fixed.x) < magW * 1.15) {
        held.x = Math.min(W - magW * 0.55 - 8, fixed.x + magW * 1.55);
      }
    }
    renderUI();
  }

  function pointerPos(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function hitHeld(px, py) {
    return Math.abs(px - held.x) <= magW * 0.58 && Math.abs(py - held.y) <= magH * 0.72;
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (phase === 'guess') {
      spawnPop('先猜一猜！', W * 0.5, H * 0.5, '#c96f4b');
      return;
    }
    const p = pointerPos(e);
    if (hitHeld(p.x, p.y)) {
      demoActive = false;
      engaged = true;
      held.dragging = true;
      held.dx = p.x - held.x;
      held.dy = p.y - held.y;
      snapped = false;
      canvas.setPointerCapture(e.pointerId);
    }
  }, sig);

  canvas.addEventListener('pointermove', (e) => {
    if (!held.dragging) return;
    const p = pointerPos(e);
    const nx = p.x - held.dx;
    const ny = p.y - held.dy;
    held.vx = (nx - held.x) * 0.6;
    held.vy = (ny - held.y) * 0.6;
    held.x = nx;
    held.y = ny;
    clampHeld();
  }, sig);

  function endDrag(e) {
    if (held.dragging) {
      held.dragging = false;
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
    }
  }
  canvas.addEventListener('pointerup', endDrag, sig);
  canvas.addEventListener('pointercancel', endDrag, sig);

  canvas.addEventListener('keydown', (e) => {
    if (phase === 'guess') return;
    const move = 18;
    if (e.key.startsWith('Arrow')) { engaged = true; snapped = false; }
    if (e.key === 'ArrowLeft') { held.x -= move; clampHeld(); demoActive = false; e.preventDefault(); }
    else if (e.key === 'ArrowRight') { held.x += move; clampHeld(); demoActive = false; e.preventDefault(); }
    else if (e.key === 'ArrowUp') { held.y -= move; clampHeld(); demoActive = false; e.preventDefault(); }
    else if (e.key === 'ArrowDown') { held.y += move; clampHeld(); demoActive = false; e.preventDefault(); }
    else if (e.key === 'f' || e.key === 'F') {
      if (step > 1) flipMagnet();
      e.preventDefault();
    }
  }, sig);

  tabs.forEach(t => {
    t.addEventListener('click', () => goStep(Number(t.dataset.step)), sig);
  });
  prevBtn.addEventListener('click', () => goStep(step - 1), sig);
  nextBtn.addEventListener('click', () => goStep(step + 1), sig);
  demoBtn.addEventListener('click', runDemo, sig);
  flipBtn.addEventListener('click', flipMagnet, sig);
  retryBtn.addEventListener('click', () => resetStepState(true), sig);
  muteBtn.addEventListener('click', () => {
    ctx.audio.setEnabled(!ctx.audio.enabled);
    updateAudioIcon();
  }, sig);

  function updateDemo(dt) {
    if (!demoActive) return;
    demoTimer += dt;
    if (step === 1) {
      const targets = items.filter(i => i.iron && !i.stuck);
      if (targets.length) {
        const tg = targets[0];
        held.x += (tg.x - held.x) * 0.08;
        held.y += (tg.y - held.y) * 0.08;
        clampHeld();
      } else {
        demoActive = false;
      }
    } else if (step === 2) {
      const tx = fixed.x + magW * 1.15;
      const ty = fixed.y;
      held.x += (tx - held.x) * 0.06;
      held.y += (ty - held.y) * 0.09;
      clampHeld();
      if (demoTimer > 2200) demoActive = false;
    } else if (step === 3) {
      const tx = fixed.x + magW;
      const ty = fixed.y;
      if (!snapped) {
        held.x += (tx - held.x) * 0.065;
        held.y += (ty - held.y) * 0.1;
        clampHeld();
      } else {
        demoActive = false;
      }
    }
  }

  function stepPhysics(dt) {
    tAll += dt * 0.001;
    if (repelCd > 0) repelCd -= dt;
    if (shakeT > 0) shakeT -= dt;

    updateDemo(dt);

    if (!held.dragging && !snapped) {
      held.x += held.vx;
      held.y += held.vy;
      held.vx *= 0.86;
      held.vy *= 0.86;
      clampHeld();
    }

    const speed = Math.hypot(held.vx, held.vy);
    if (speed > 2.2) {
      trail.push({ x: held.x, y: held.y, life: 1, vx: held.vx, vy: held.vy });
      if (trail.length > 10) trail.shift();
    }

    lastForce = 0;

    if (step === 1) {
      const pullR = magW * 1.1;
      for (const it of items) {
        if (it.stuck) {
          it.x = held.x + it.ox;
          it.y = held.y + it.oy;
          continue;
        }
        const dx = held.x - it.x;
        const dy = held.y - it.y;
        const dist = Math.hypot(dx, dy);
        if (it.iron && dist < pullR && engaged && phase !== 'guess') {
          const f = Math.pow(1 - dist / pullR, 1.5) * 9.5 + 1.4;
          it.vx += (dx / Math.max(1, dist)) * f * 0.25;
          it.vy += (dy / Math.max(1, dist)) * f * 0.25;
          it.x += it.vx;
          it.y += it.vy;
          it.vx *= 0.8;
          it.vy *= 0.8;
          if (dist < magW * 0.44 + 14) {
            it.stuck = true;
            it.ox = Math.max(-magW * 0.36, Math.min(magW * 0.36, it.x - held.x));
            it.oy = Math.max(-magH * 0.45, Math.min(magH * 0.45, it.y - held.y));
            if (!stuck.includes(it.id)) stuck.push(it.id);
            playSnap(1.1);
            spawnParticles(it.x, it.y, '#f2a28a', 14);
            spawnPop('喀！吸住了', it.x, it.y - 34, '#1f555c');
            if (stuck.length >= 3) {
              const ok = guess === 'clip';
              finishStep((ok ? '猜對了！' : '看看結果：') + '磁鐵會拉鐵做的東西，不會拉木頭和塑膠。');
            }
          }
        } else if (!it.iron && dist < magW * 0.56 && engaged && phase !== 'guess' && it.wobble <= 0) {
          it.wobble = 1;
          spawnPop('不動喔', it.x, it.y - 38, '#5e7376');
        }
        if (it.wobble > 0) it.wobble = Math.max(0, it.wobble - dt * 0.003);
      }
    } else {
      // Fixed magnet: S on left, N on right (facing right)
      // Held magnet: flipped=false => N on left (faces N -> REPEL); flipped=true => S on left (faces N -> ATTRACT)
      const dx = held.x - fixed.x;
      const dy = held.y - fixed.y;
      const gap = dx - magW;
      const samePole = !held.flipped;
      const range = magW * 2.0;

      if (Math.abs(dy) < magH * 1.45 && gap > -magW * 0.2 && gap < range && engaged && phase !== 'guess') {
        const strength = Math.pow(1 - Math.max(0, gap) / range, 2);
        if (samePole) {
          lastForce = -1;
          if (gap < magW * 0.85) {
            const push = 4.2 + strength * 12;
            held.vx += push * 0.35;
            held.x = Math.min(W - magW * 0.5 - 8, held.x + push * 0.65);
            demoActive = false;
            if (repelCd <= 0) {
              repelCd = 650;
              if (!reduceMotion) shakeT = 180;
              playRepel();
              spawnParticles(fixed.x + magW * 0.5 + Math.max(8, gap * 0.5), fixed.y, '#4da3e0', 10);
              spawnPop('推開！', (fixed.x + held.x) * 0.5, Math.min(fixed.y, held.y) - 46, '#216694');
              if (step === 2) {
                const ok = guess === 'repel';
                finishStep((ok ? '猜對了！' : '看看結果：') + 'N 和 N 一樣，會互相推開！');
              }
            }
          }
        } else {
          lastForce = 1;
          if (!snapped) {
            const pull = 2.0 + strength * 10.5;
            held.vx -= pull * 0.25;
            held.y += (fixed.y - held.y) * 0.14;
            if (held.dragging && gap < 0) {
              // While held, the magnets touch but can still be pulled apart.
              held.x = fixed.x + magW;
            }
            if (gap < 18 && !held.dragging) {
              snapped = true;
              held.x = fixed.x + magW;
              held.y = fixed.y;
              held.vx = 0; held.vy = 0;
              held.dragging = false;
              demoActive = false;
              if (!reduceMotion) shakeT = 140;
              playSnap(1.4);
              spawnParticles(fixed.x + magW * 0.5, fixed.y, '#f2a28a', 18);
              spawnPop('喀！拉在一起！', fixed.x + magW * 0.5, fixed.y - 50, '#c95c2b');
              if (step === 3) {
                const ok = guess === 'attract';
                finishStep((ok ? '猜對了！' : '看看結果：') + 'N 和 S 不一樣，會拉在一起！');
              }
            }
          } else {
            held.x = fixed.x + magW;
            held.y = fixed.y;
          }
        }
      }
    }

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.92;
      p.vy *= 0.92;
      p.life -= dt * 0.0022;
    });
    particles = particles.filter(p => p.life > 0);

    pops.forEach(p => {
      p.y -= dt * 0.028;
      p.scale = Math.min(1.08, p.scale + dt * 0.004);
      p.life -= dt * 0.0012;
    });
    pops = pops.filter(p => p.life > 0);

    trail.forEach(tr => { tr.life -= dt * 0.004; });
    trail = trail.filter(tr => tr.life > 0);
  }

  function roundRect(x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }

  function drawWood() {
    const grd = g.createLinearGradient(0, 0, 0, H);
    grd.addColorStop(0, '#edd4b3');
    grd.addColorStop(0.5, '#e6c8a0');
    grd.addColorStop(1, '#dcba8e');
    g.fillStyle = grd;
    g.fillRect(0, 0, W, H);

    // Subtle wood planks
    g.strokeStyle = 'rgba(130, 88, 46, 0.14)';
    g.lineWidth = 1.5;
    const rows = 5;
    for (let i = 1; i < rows; i++) {
      const y = (H / rows) * i;
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(W, y);
      g.stroke();
    }
    // Wood grain lines
    g.strokeStyle = 'rgba(120, 78, 38, 0.09)';
    g.lineWidth = 2;
    for (let i = 0; i < 12; i++) {
      const y = ((i + 0.5) * H) / 12;
      g.beginPath();
      for (let x = 0; x <= W; x += 28) {
        const wy = y + Math.sin(x * 0.015 + i * 1.7) * 5;
        if (x === 0) g.moveTo(x, wy);
        else g.lineTo(x, wy);
      }
      g.stroke();
    }
  }

  function drawMagnet(x, y, w, h, leftPole, labelTop) {
    const hw = w * 0.5, hh = h * 0.5;
    g.save();
    g.translate(x, y);

    // Shadow
    g.fillStyle = 'rgba(60, 40, 20, 0.22)';
    roundRect(-hw + 4, -hh + 6, w, h, 10);
    g.fill();

    // Left half
    const leftRed = leftPole === 'N';
    g.fillStyle = leftRed ? '#e04f4f' : '#3a7bd5';
    roundRect(-hw, -hh, hw + 2, h, 10);
    g.fill();
    g.fillRect(-2, -hh, 4, h);

    // Right half
    g.fillStyle = leftRed ? '#3a7bd5' : '#e04f4f';
    roundRect(-2, -hh, hw + 2, h, 10);
    g.fill();
    g.fillRect(-2, -hh, 4, h);

    // Divider line
    g.fillStyle = 'rgba(255,255,255,0.45)';
    g.fillRect(-1.5, -hh, 3, h);

    // Gloss highlight
    const hl = g.createLinearGradient(0, -hh, 0, -hh + h * 0.48);
    hl.addColorStop(0, 'rgba(255,255,255,0.38)');
    hl.addColorStop(1, 'rgba(255,255,255,0.0)');
    g.fillStyle = hl;
    roundRect(-hw + 4, -hh + 3, w - 8, h * 0.44, 7);
    g.fill();

    // Border
    g.strokeStyle = 'rgba(30, 40, 45, 0.35)';
    g.lineWidth = 2;
    roundRect(-hw, -hh, w, h, 10);
    g.stroke();

    // Letters
    g.fillStyle = '#ffffff';
    g.font = `900 ${Math.round(h * 0.54)}px system-ui, sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(leftPole, -hw * 0.5, 1);
    g.fillText(leftRed ? 'S' : 'N', hw * 0.5, 1);

    // Small pole names
    g.fillStyle = '#3b2c1e';
    g.font = `700 ${narrow ? 13 : 14}px system-ui, sans-serif`;
    g.fillText(leftRed ? '北極' : '南極', -hw * 0.5, hh + 15);
    g.fillText(leftRed ? '南極' : '北極', hw * 0.5, hh + 15);

    if (labelTop) {
      g.fillStyle = '#1f555c';
      g.font = `700 ${narrow ? 13 : 14}px system-ui, sans-serif`;
      g.fillText(labelTop, 0, -hh - 14);
    }

    g.restore();
  }

  function drawItem(it) {
    const wob = it.wobble > 0 ? Math.sin(tAll * 38) * 6 * it.wobble : 0;
    const breath = it.stuck ? 0 : Math.sin(tAll * 2 + it.phase) * 1.5;
    g.save();
    g.translate(it.x + wob, it.y + breath);

    // Soft mat/shadow
    g.fillStyle = 'rgba(60, 40, 20, 0.16)';
    g.beginPath();
    g.ellipse(2, 16, 26, 10, 0, 0, Math.PI * 2);
    g.fill();

    if (it.id === 'clip') {
      g.strokeStyle = '#7e8e99';
      g.lineWidth = 5;
      g.lineCap = 'round';
      g.beginPath();
      g.roundRect(-22, -11, 44, 22, 11);
      g.stroke();
      g.strokeStyle = '#d8e3ea';
      g.lineWidth = 2.5;
      g.beginPath();
      g.roundRect(-14, -6, 28, 12, 6);
      g.stroke();
    } else if (it.id === 'nail') {
      g.fillStyle = '#8b9aa3';
      g.beginPath();
      g.moveTo(-26, -3); g.lineTo(20, -3); g.lineTo(30, 0); g.lineTo(20, 3); g.lineTo(-26, 3);
      g.closePath();
      g.fill();
      g.fillStyle = '#5f6f79';
      roundRect(-30, -10, 8, 20, 3);
      g.fill();
    } else if (it.id === 'spoon') {
      g.fillStyle = '#b4c2c9';
      roundRect(-28, -4, 34, 8, 4);
      g.fill();
      g.beginPath();
      g.ellipse(16, 0, 15, 10, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#e5edf2';
      g.beginPath();
      g.ellipse(15, -2, 8, 5, 0, 0, Math.PI * 2);
      g.fill();
    } else if (it.id === 'wood') {
      g.fillStyle = '#c98e4e';
      roundRect(-22, -18, 44, 36, 6);
      g.fill();
      g.fillStyle = '#dfa869';
      roundRect(-22, -18, 44, 14, 5);
      g.fill();
      g.strokeStyle = '#8a5d2e';
      g.lineWidth = 2;
      roundRect(-22, -18, 44, 36, 6);
      g.stroke();
    } else if (it.id === 'duck') {
      g.fillStyle = '#f7d046';
      g.beginPath();
      g.ellipse(-2, 4, 20, 14, 0, 0, Math.PI * 2);
      g.fill();
      g.beginPath();
      g.arc(10, -8, 11, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#f08c2b';
      g.beginPath();
      g.moveTo(19, -9); g.lineTo(29, -5); g.lineTo(19, -2);
      g.closePath();
      g.fill();
      g.fillStyle = '#263238';
      g.beginPath();
      g.arc(13, -10, 2.2, 0, Math.PI * 2);
      g.fill();
    } else if (it.id === 'eraser') {
      g.fillStyle = '#f2a2b5';
      roundRect(-22, -12, 26, 24, 5);
      g.fill();
      g.fillStyle = '#7bb8e8';
      roundRect(2, -12, 20, 24, 5);
      g.fill();
      g.strokeStyle = 'rgba(40,40,40,0.22)';
      g.lineWidth = 1.5;
      roundRect(-22, -12, 44, 24, 5);
      g.stroke();
    }

    if (!it.stuck) {
      g.fillStyle = '#2b2218';
      g.font = `700 ${narrow ? 13 : 14}px system-ui, sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'top';
      g.fillText(it.name, 0, 22);
    }

    g.restore();
  }

  function drawForceArrows() {
    if (step === 1 || lastForce === 0) return;
    const x1 = fixed.x + magW * 0.5 + 4;
    const x2 = held.x - magW * 0.5 - 4;
    const cy = fixed.y;
    const mid = (x1 + x2) * 0.5;
    const color = lastForce < 0 ? '#2b7fc4' : '#e67e22';
    g.save();
    g.strokeStyle = color;
    g.fillStyle = color;
    g.lineWidth = 5;
    g.lineCap = 'round';
    if (lastForce < 0) {
      // Outward arrows
      drawArrow(mid - 6, cy, Math.max(x1, mid - 38), cy, color);
      drawArrow(mid + 6, cy, Math.min(x2, mid + 38), cy, color);
    } else {
      // Inward arrows
      if (x2 - x1 > 24) {
        drawArrow(x1, cy, mid - 4, cy, color);
        drawArrow(x2, cy, mid + 4, cy, color);
      }
    }
    g.restore();
  }

  function drawArrow(x1, y1, x2, y2, color) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    g.strokeStyle = color;
    g.fillStyle = color;
    g.lineWidth = 4.5;
    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(x2, y2);
    g.stroke();
    g.beginPath();
    g.moveTo(x2, y2);
    g.lineTo(x2 - 11 * Math.cos(a - 0.55), y2 - 11 * Math.sin(a - 0.55));
    g.lineTo(x2 - 11 * Math.cos(a + 0.55), y2 - 11 * Math.sin(a + 0.55));
    g.closePath();
    g.fill();
  }

  function draw() {
    g.save();
    if (shakeT > 0 && !reduceMotion) {
      const m = (shakeT / 180) * 4;
      g.translate((Math.random() - 0.5) * m * 2, (Math.random() - 0.5) * m * 2);
    }

    drawWood();

    // Motion trail
    for (const tr of trail) {
      g.fillStyle = `rgba(255,255,255,${tr.life * 0.28})`;
      roundRect(tr.x - magW * 0.48, tr.y - magH * 0.48, magW * 0.96, magH * 0.96, 10);
      g.fill();
    }

    if (step === 1) {
      for (const it of items) {
        if (!it.stuck) drawItem(it);
      }
      drawMagnet(held.x, held.y, magW, magH, 'N', phase === 'guess' ? '' : '拖我靠近！');
      for (const it of items) {
        if (it.stuck) drawItem(it);
      }
    } else {
      drawMagnet(fixed.x, fixed.y, magW, magH, 'S', '固定的磁鐵');
      drawForceArrows();
      const leftPole = held.flipped ? 'S' : 'N';
      drawMagnet(held.x, held.y, magW, magH, leftPole, phase === 'guess' ? '' : '手上的磁鐵');
    }

    // Particles
    for (const p of particles) {
      g.globalAlpha = Math.max(0, p.life);
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;

    // Onomatopoeia pops
    for (const p of pops) {
      g.save();
      g.globalAlpha = Math.max(0, Math.min(1, p.life * 1.4));
      g.translate(p.x, p.y);
      g.scale(p.scale, p.scale);
      g.font = '900 22px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineWidth = 5;
      g.strokeStyle = 'rgba(255,255,255,0.92)';
      g.strokeText(p.text, 0, 0);
      g.fillStyle = p.color;
      g.fillText(p.text, 0, 0);
      g.restore();
    }

    g.restore();
  }

  const ro = new ResizeObserver(resize);
  ro.observe(stage);
  resize();
  updateAudioIcon();
  makeItems();
  resetStepState(false);

  if (ctx.shot === 'poster') {
    step = 2;
    guess = 'repel';
    phase = 'play';
    engaged = true;
    lastForce = -1;
    layoutMagnets(true);
    held.x = fixed.x + magW * 1.42;
    held.y = fixed.y;
    spawnPop('推開！', (fixed.x + held.x) * 0.5, fixed.y - 52, '#216694');
    renderUI();
  }

  ctx.onTick((dt) => {
    stepPhysics(dt);
    draw();
  });

  function reset() {
    done = false;
    goStep(1);
  }

  function destroy() {
    ro.disconnect();
    demoActive = false;
  }

  (window.__labs ||= {})['L3_magnet'] = {
    setStep(n) { goStep(n); },
    setParam(key, value) {
      if (key === 'flipped') { held.flipped = Boolean(value); renderUI(); }
      else if (key === 'guess') { guess = value; phase = 'play'; renderUI(); }
      else if (key === 'heldX') { held.x = Number(value); clampHeld(); }
      else if (key === 'heldY') { held.y = Number(value); clampHeld(); }
    },
    run() { runDemo(); },
    state() {
      return {
        step,
        phase,
        guess,
        held: { x: Math.round(held.x), y: Math.round(held.y), flipped: held.flipped },
        stuck: [...stuck],
        result,
        done
      };
    }
  };

  return { reset, destroy };
}
