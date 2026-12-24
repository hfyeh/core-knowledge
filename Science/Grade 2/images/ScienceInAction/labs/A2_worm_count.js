export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--line:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--accent:#1f555c;--accent-soft:#e6f5f7;--coral:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:var(--radius);padding:12px;width:100%;max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:10px;overflow-x:hidden}.lab,.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab [hidden]{display:none !important}.lab-head{display:flex;align-items:center;gap:8px;min-width:0}.lab .ck-ui-tabs{display:flex;flex-wrap:nowrap;gap:6px;flex:1 1 auto;min-width:0}.lab .ck-ui-tab{min-height:44px;flex:1 1 0;min-width:0;padding-left:4px;padding-right:4px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center}.lab .ck-ui-icon{min-width:44px;min-height:44px;flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center}.lab-stage{width:100%;background:var(--card);border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;line-height:0}.lab-canvas{display:block;width:100%;touch-action:none;user-select:none;-webkit-user-select:none;cursor:pointer}.lab-canvas:focus-visible{outline:3px solid var(--accent);outline-offset:-3px}.lab-panel{display:flex;flex-direction:column;gap:10px}.lab.is-wide .lab-panel{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(230px,1fr);align-items:stretch;gap:10px}.lab-msg,.lab-ctrl{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:12px 14px;display:flex;flex-direction:column;gap:10px;min-width:0}.lab-ctrl{justify-content:space-between}.lab-ctrl-top{display:flex;flex-direction:column;gap:8px}.lab-prompt{margin:0;font-size:16px;font-weight:700;line-height:1.45;color:var(--ink)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-choice{min-height:44px;flex:1 1 120px;display:inline-flex;align-items:center;justify-content:center;gap:6px}.lab-result{display:flex;flex-direction:column;gap:6px}.lab-verdict,.lab-finding,.lab-quote{margin:0;line-height:1.45;font-size:15px}.lab-verdict{font-weight:700;color:var(--accent)}.lab-finding{color:var(--ink)}.lab-quote{padding:8px 10px;background:var(--accent-soft);border-left:4px solid var(--accent);border-radius:8px;color:var(--ink)}.lab-ops{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-op{min-height:44px;flex:1 1 100px;display:inline-flex;align-items:center;justify-content:center}.lab .ck-ui-sec{min-height:44px;width:100%;display:inline-flex;align-items:center;justify-content:center}.lab .ck-ui-nav{display:flex;gap:8px;margin-top:auto}.lab .ck-ui-prev,.lab .ck-ui-next{min-height:44px;flex:1 1 0;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center}";
export const html = "<div class=\"lab\"><div class=\"lab-head\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 倒芥末水</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 找環帶</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 數體節</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"靜音\" aria-pressed=\"false\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"數體節認蚯蚓互動畫面\"></canvas></div><div class=\"lab-panel\"><div class=\"lab-msg\" aria-live=\"polite\"><p class=\"lab-prompt\" data-prompt></p><div class=\"lab-choices\" data-choices></div><div class=\"lab-result\" data-result hidden><p class=\"lab-verdict\" data-verdict></p><p class=\"lab-finding\" data-finding></p><p class=\"lab-quote\" data-quote></p></div></div><div class=\"lab-ctrl\"><div class=\"lab-ctrl-top\" data-ctrl-top hidden><div class=\"lab-ops\"><button type=\"button\" class=\"ck-ui-op\" data-demo>示範</button><button type=\"button\" class=\"ck-ui-op\" data-next-worm hidden>下一條蚯蚓</button></div><button type=\"button\" class=\"ck-ui-sec\" data-retry>再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
const WORMS = { '甲': 14, '乙': 18, '丙': 26 };
    const WORM_KEYS = ['甲', '乙', '丙'];
    const FONT_STACK = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';

    const STEP_COPY = {
      1: {
        question: '把芥末水倒進土裡，會怎樣？',
        choices: [
          { value: 'worms', label: '🪱 蚯蚓鑽出來' },
          { value: 'grass', label: '🌱 長出小草' }
        ],
        actPrompt: '拖水桶到土上倒倒看！也可以按「示範」。',
        quote: '課本說：蚯蚓就會鑽到地表上來。'
      },
      2: {
        question: '環帶在哪裡？',
        choices: [
          { value: 'head', label: '靠近嘴巴那一半' },
          { value: 'tail', label: '靠近尾巴那一半' }
        ],
        actPrompt: '拖放大鏡找一找，點環帶！也可以按「示範」。',
        quote: '課本說：長得像寬寬環狀的部位，也就是環帶。'
      },
      3: {
        question: '這條蚯蚓是哪一種？',
        choices: [
          { value: '甲', label: '甲' },
          { value: '乙', label: '乙' },
          { value: '丙', label: '丙' }
        ],
        actPrompt: '從嘴巴一節一節點到環帶。也可以按「示範」。',
        quote: '課本說：科學家會從嘴巴開始數到環帶之間有幾個體節。'
      }
    };

    function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
    function lerp(a, b, t) { return a + (b - a) * t; }
    function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
    function easeInOut(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

    function shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
      }
      return a;
    }

    function roundRectPath(ctx, x, y, w, h, r) {
      const rr = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + rr, y);
      ctx.arcTo(x + w, y, x + w, y + h, rr);
      ctx.arcTo(x + w, y + h, x, y + h, rr);
      ctx.arcTo(x, y + h, x, y, rr);
      ctx.arcTo(x, y, x + w, y, rr);
      ctx.closePath();
    }

    export function mount(root, ctx = {}) {
      const signal = ctx.signal;
      const labEl = root.querySelector('.lab');
      const canvas = root.querySelector('.lab-canvas');
      const c2d = canvas.getContext('2d');
      const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
      const muteBtn = root.querySelector('[data-mute]');
      const promptEl = root.querySelector('[data-prompt]');
      const choicesEl = root.querySelector('[data-choices]');
      const resultEl = root.querySelector('[data-result]');
      const verdictEl = root.querySelector('[data-verdict]');
      const findingEl = root.querySelector('[data-finding]');
      const quoteEl = root.querySelector('[data-quote]');
      const ctrlTopEl = root.querySelector('[data-ctrl-top]');
      const demoBtn = root.querySelector('[data-demo]');
      const nextWormBtn = root.querySelector('[data-next-worm]');
      const retryBtn = root.querySelector('[data-retry]');
      const prevBtn = root.querySelector('[data-prev]');
      const nextBtn = root.querySelector('[data-next]');

      // Reduced motion tracking
      const rmQuery = typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
      let reducedMotion = !!(rmQuery && rmQuery.matches);
      if (rmQuery && rmQuery.addEventListener) {
        rmQuery.addEventListener('change', (e) => { reducedMotion = e.matches; }, { signal });
      }

      // Audio helper
      let localMuted = false;
      let localAudioCtx = null;
      function isMuted() {
        if (ctx.audio && typeof ctx.audio.muted === 'boolean') return ctx.audio.muted;
        return localMuted;
      }
      function syncMuteIcon() {
        const m = isMuted();
        muteBtn.textContent = m ? '🔇' : '🔊';
        muteBtn.setAttribute('aria-pressed', String(m));
        muteBtn.setAttribute('aria-label', m ? '開啟聲音' : '靜音');
      }
      function toggleMute() {
        localMuted = !isMuted();
        try {
          if (ctx.audio && typeof ctx.audio.toggle === 'function') ctx.audio.toggle();
          else if (ctx.audio && typeof ctx.audio.setMuted === 'function') ctx.audio.setMuted(localMuted);
          else if (ctx.audio && 'muted' in ctx.audio) ctx.audio.muted = localMuted;
        } catch (_) {}
        syncMuteIcon();
      }
      function getAudioCtx() {
        if (ctx.audio && (ctx.audio.context || ctx.audio.ctx)) {
          return ctx.audio.context || ctx.audio.ctx;
        }
        if (!localAudioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return null;
          localAudioCtx = new AC();
        }
        if (localAudioCtx.state === 'suspended') {
          localAudioCtx.resume().catch(() => {});
        }
        return localAudioCtx;
      }
      function playSound(kind) {
        if (isMuted() || ctx.shot === 'poster') return;
        try {
          const ac = getAudioCtx();
          if (!ac) return;
          const now = ac.currentTime;
          const tone = (freqA, freqB, dur, type, vol, delay = 0) => {
            const osc = ac.createOscillator();
            const g = ac.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freqA, now + delay);
            if (freqB !== freqA) {
              osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqB), now + delay + dur);
            }
            g.gain.setValueAtTime(0.0001, now + delay);
            g.gain.linearRampToValueAtTime(vol, now + delay + 0.012);
            g.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
            osc.connect(g);
            g.connect(ac.destination);
            osc.start(now + delay);
            osc.stop(now + delay + dur + 0.02);
          };
          if (kind === 'click') {
            tone(740, 320, 0.048, 'triangle', 0.14);
          } else if (kind === 'pop') {
            tone(230, 520, 0.11, 'sine', 0.14);
          } else if (kind === 'warn') {
            tone(220, 175, 0.11, 'triangle', 0.11, 0);
            tone(195, 160, 0.12, 'triangle', 0.09, 0.12);
          } else if (kind === 'ding') {
            tone(880, 880, 0.36, 'sine', 0.12, 0);
            tone(1320, 1320, 0.42, 'sine', 0.09, 0.06);
          } else if (kind === 'pour') {
            tone(300, 180, 0.18, 'sine', 0.07, 0);
            tone(390, 260, 0.18, 'sine', 0.07, 0.12);
            tone(460, 290, 0.2, 'sine', 0.06, 0.26);
          }
        } catch (_) {}
      }

      // Lab state
      const state = {
        step: 1,
        phase: 'guess',
        guess: null,
        wormsUp: false,
        clitellumFound: false,
        wormOrder: shuffle(WORM_KEYS),
        wormIndex: 0,
        worm: '甲',
        counted: 0
      };
      state.worm = state.wormOrder[0];

      // Visual & interaction state
      let cw = 640;
      let ch = 400;
      let time = 0;
      let blinkTimer = 2.6;
      let isBlinking = false;

      // Step 1 animation state
      let bucketDrag = false;
      let bucketX = 0;
      let bucketY = 0;
      let bucketPlaced = false;
      let bucketTilt = 0;
      let pourT = 0;       // 0..1 water soaking
      let wormT = 0;       // 0..1 emergence
      let poppedCount = 0;
      let s1DemoT = -1;

      // Step 2 animation state
      let lensX = 0.72;    // normalized 0..1 across canvas
      let lensY = 0.65;
      let lensDrag = false;
      let lensDragMoved = false;
      let lensStartX = 0;
      let lensStartY = 0;
      let s2DemoT = -1;
      let s2HintTimer = 0;
      let clitGlowT = 0;

      // Step 3 animation state
      let s3Dragging = false;
      let s3LastDragSeg = -1;
      let cursorIdx = 0;
      let showCursor = false;
      let flashIdx = -2;   // -1 = clit, >=0 = segment
      let flashTimer = 0;
      let warnTimer = 0;
      let warnText = '';
      let s3DemoActive = false;
      let s3DemoTimer = 0;

      // Sparkles
      const sparkles = [];
      function addSparkles(x, y, count = 12) {
        if (reducedMotion || ctx.shot === 'poster') return;
        for (let i = 0; i < count; i++) {
          const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
          const spd = 28 + Math.random() * 52;
          sparkles.push({
            x, y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 12,
            life: 0.45 + Math.random() * 0.35,
            maxLife: 0.8,
            size: 3 + Math.random() * 4,
            color: i % 2 === 0 ? '#ffe074' : '#f2a28a'
          });
        }
      }

      // Compute layout helper (single source of truth)
      function getCardRect(w, h) {
        if (w >= 560) {
          const cwCard = Math.min(286, Math.max(262, Math.round(w * 0.36)));
          return { mode: 'side', x: w - cwCard - 12, y: 10, w: cwCard, h: 112 };
        }
        return { mode: 'top', x: 8, y: 6, w: w - 16, h: 88 };
      }

      function getStep1Geo(w, h) {
        const card = getCardRect(w, h);
        const wide = w >= 560;
        const soilTop = wide ? Math.round(h * 0.62) : Math.round(h * 0.64);
        const lauraX = wide ? Math.round(w * 0.17) : Math.round(w * 0.21);
        const lauraY = soilTop + (wide ? 12 : 8);
        const lauraScale = wide ? clamp(w / 680, 0.85, 1.1) : clamp(w / 460, 0.66, 0.82);
        const restBX = wide ? Math.round(w * 0.36) : Math.round(w * 0.50);
        const restBY = soilTop + (wide ? 18 : 10);
        const targetX = wide ? Math.round(w * 0.66) : Math.round(w * 0.68);
        const targetY = soilTop - (wide ? 38 : 30);
        const wormPositions = [
          { x: wide ? w * 0.52 : w * 0.32, y: soilTop + (wide ? 54 : 42), key: '甲', scale: wide ? 0.92 : 0.72 },
          { x: wide ? w * 0.68 : w * 0.55, y: soilTop + (wide ? 72 : 58), key: '乙', scale: wide ? 1.0 : 0.76 },
          { x: wide ? w * 0.84 : w * 0.79, y: soilTop + (wide ? 52 : 40), key: '丙', scale: wide ? 0.95 : 0.72 }
        ];
        return { card, wide, soilTop, lauraX, lauraY, lauraScale, restBX, restBY, targetX, targetY, wormPositions };
      }

      function getWormLayout(step, wormKey, w, h) {
        const card = getCardRect(w, h);
        const wide = w >= 560;
        const count = step === 2 ? WORMS['甲'] : WORMS[wormKey];
        let mouthX, usableW, wormY, bodyR, pillY, labelY, numY, trayTop, trayBot;

        if (wide) {
          usableW = step === 2 ? Math.min(w * 0.75, 620) : Math.min(w * 0.86, 684);
          mouthX = (w - usableW) / 2;
          trayTop = Math.round(h * 0.43);
          trayBot = Math.round(h * 0.90);
          wormY = Math.round(lerp(trayTop, trayBot, 0.54));
          bodyR = clamp(Math.round(w * 0.036), 21, 30);
          pillY = Math.round(h * 0.34);
          labelY = wormY - bodyR - 26;
          numY = wormY + bodyR + 28;
        } else {
          mouthX = w < 350 ? 9 : 12;
          usableW = w - mouthX * 2;
          trayTop = card.y + card.h + Math.round((h - (card.y + card.h)) * 0.24);
          trayBot = h - 18;
          wormY = Math.round(lerp(trayTop, trayBot, 0.46));
          bodyR = w < 350 ? 16 : 19;
          pillY = card.y + card.h + 26;
          labelY = wormY - bodyR - 22;
          numY = wormY + bodyR + 26;
        }

        const segW = step === 2
          ? Math.max(9, usableW / 36.8)
          : Math.max(9, usableW / 37);
        const preLen = count * segW;
        const rem = Math.max(58, usableW - preLen);
        const clitW = step === 2
          ? Math.min(segW * 3.8, rem * 0.34)
          : Math.min(segW * 3.8, rem * 0.42);
        const clitStart = mouthX + preLen;
        const clitEnd = clitStart + clitW;
        const tailEnd = Math.min(w - mouthX, clitEnd + Math.max(28, rem - clitW));

        const segX = [];
        for (let i = 0; i <= count; i++) {
          segX.push(mouthX + i * segW);
        }

        const clitR = Math.round(bodyR * 1.2);
        const lensR = wide ? clamp(Math.round(w * 0.075), 48, 60) : clamp(Math.round(w * 0.115), 38, 48);

        return {
          card, wide, count, mouthX, usableW, wormY, bodyR, clitR,
          segW, segX, clitStart, clitEnd, tailEnd,
          pillY, labelY, numY, trayTop, trayBot, lensR
        };
      }

      function wormYOffset(x, layout) {
        const t = clamp((x - layout.mouthX) / Math.max(1, layout.tailEnd - layout.mouthX), 0, 1);
        return Math.sin(t * Math.PI) * -5;
      }

      function currentAnswer() {
        if (state.step === 1) return 'worms';
        if (state.step === 2) return 'head';
        return state.worm;
      }

      function resetStepVisuals(stepNum) {
        bucketDrag = false;
        bucketPlaced = false;
        bucketTilt = 0;
        pourT = 0;
        wormT = 0;
        poppedCount = 0;
        s1DemoT = -1;
        lensDrag = false;
        s2DemoT = -1;
        s2HintTimer = 0;
        clitGlowT = 0;
        s3Dragging = false;
        s3LastDragSeg = -1;
        cursorIdx = 0;
        showCursor = false;
        flashIdx = -2;
        flashTimer = 0;
        warnTimer = 0;
        warnText = '';
        s3DemoActive = false;
        s3DemoTimer = 0;

        if (stepNum === 1) {
          const g = getStep1Geo(cw, ch);
          bucketX = g.restBX;
          bucketY = g.restBY;
        } else if (stepNum === 2) {
          lensX = 0.72;
          lensY = 0.68;
        }
      }

      function enterStep(n, preserveOutcome = false) {
        const target = clamp(Math.round(n), 1, 3);
        state.step = target;
        state.phase = 'guess';
        state.guess = null;
        if (!preserveOutcome) {
          if (target === 1) state.wormsUp = false;
          if (target === 2) state.clitellumFound = false;
          if (target === 3) state.counted = 0;
        }
        resetStepVisuals(target);
        if (target === 1 && state.wormsUp) {
          bucketPlaced = true;
          pourT = 1;
          wormT = 1;
          poppedCount = 3;
          bucketTilt = 0.9;
        }
        updateUI();
        render();
      }

      function selectGuess(val) {
        if (state.phase !== 'guess') return;
        state.guess = val;
        state.phase = 'act';
        playSound('click');
        if (state.step === 3) {
          cursorIdx = 0;
          state.counted = 0;
        }
        updateUI();
        render();
      }

      function finishStep1() {
        state.wormsUp = true;
        if (state.phase !== 'result') {
          state.phase = 'result';
          playSound('ding');
          const g = getStep1Geo(cw, ch);
          addSparkles(g.wormPositions[1].x, g.wormPositions[1].y - 10, 14);
        }
        updateUI();
      }

      function finishStep2() {
        state.clitellumFound = true;
        clitGlowT = 1;
        if (state.phase !== 'result') {
          state.phase = 'result';
          playSound('ding');
          const l = getWormLayout(2, state.worm, cw, ch);
          addSparkles((l.clitStart + l.clitEnd) / 2, l.wormY, 14);
        }
        updateUI();
      }

      function finishStep3() {
        state.counted = WORMS[state.worm];
        s3DemoActive = false;
        if (state.phase !== 'result') {
          state.phase = 'result';
          playSound('ding');
          const l = getWormLayout(3, state.worm, cw, ch);
          addSparkles((l.clitStart + l.clitEnd) / 2, l.wormY, 14);
          const c = l.card;
          addSparkles(c.x + c.w * 0.5, c.y + c.h * 0.5, 10);
        }
        updateUI();
      }

      function nextWorm() {
        state.wormIndex = (state.wormIndex + 1) % state.wormOrder.length;
        state.worm = state.wormOrder[state.wormIndex];
        state.counted = 0;
        state.guess = null;
        state.phase = 'guess';
        resetStepVisuals(3);
        playSound('click');
        updateUI();
        render();
      }

      function retryStep() {
        state.phase = 'guess';
        state.guess = null;
        if (state.step === 1) state.wormsUp = false;
        if (state.step === 2) state.clitellumFound = false;
        if (state.step === 3) state.counted = 0;
        resetStepVisuals(state.step);
        playSound('click');
        updateUI();
        render();
      }

      function runDemo() {
        if (state.phase === 'guess') {
          state.guess = currentAnswer();
          state.phase = 'act';
        }
        if (state.step === 1) {
          bucketPlaced = false;
          pourT = 0;
          wormT = 0;
          poppedCount = 0;
          bucketTilt = 0;
          const g = getStep1Geo(cw, ch);
          bucketX = g.restBX;
          bucketY = g.restBY;
          s1DemoT = 0;
          state.wormsUp = false;
        } else if (state.step === 2) {
          state.clitellumFound = false;
          clitGlowT = 0;
          s2DemoT = 0;
          lensX = 0.78;
          lensY = 0.62;
        } else if (state.step === 3) {
          state.counted = 0;
          cursorIdx = 0;
          warnTimer = 0;
          flashTimer = 0;
          s3DemoActive = true;
          s3DemoTimer = 0;
        }
        updateUI();
        render();
      }

      // Build/update DOM UI
      function updateUI() {
        tabBtns.forEach((btn) => {
          const s = Number(btn.dataset.step);
          const active = s === state.step;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', String(active));
        });
        prevBtn.disabled = state.step === 1;
        nextBtn.disabled = state.step === 3;

        const copy = STEP_COPY[state.step];
        const showCtrlTop = state.phase !== 'guess';
        ctrlTopEl.hidden = !showCtrlTop;
        nextWormBtn.hidden = !(state.step === 3 && showCtrlTop);
        demoBtn.disabled = (s1DemoT >= 0) || (s2DemoT >= 0) || s3DemoActive;

        // Choices buttons
        if (state.phase === 'guess') {
          promptEl.textContent = copy.question;
          choicesEl.hidden = false;
          resultEl.hidden = true;
          choicesEl.innerHTML = '';
          copy.choices.forEach((c) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ck-ui-choice' + (state.guess === c.value ? ' is-selected' : '');
            btn.textContent = c.label;
            btn.addEventListener('click', () => selectGuess(c.value), { signal });
            choicesEl.appendChild(btn);
          });
        } else if (state.phase === 'act') {
          promptEl.textContent = copy.actPrompt;
          choicesEl.hidden = false;
          resultEl.hidden = true;
          choicesEl.innerHTML = '';
          copy.choices.forEach((c) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ck-ui-choice' + (state.guess === c.value ? ' is-selected' : '');
            btn.textContent = c.label;
            btn.disabled = true;
            choicesEl.appendChild(btn);
          });
        } else {
          // Result phase
          promptEl.textContent = copy.question;
          choicesEl.hidden = true;
          resultEl.hidden = false;
          const correct = state.guess === currentAnswer();
          if (state.step === 1) {
            verdictEl.textContent = correct ? '猜對了！蚯蚓鑽到地面上了。' : '猜錯了，蚯蚓鑽到地面上了。';
            findingEl.textContent = '現在可以仔細觀察牠們。';
          } else if (state.step === 2) {
            verdictEl.textContent = correct ? '猜對了！環帶在靠近嘴巴那一半。' : '環帶其實在靠近嘴巴那一半。';
            findingEl.textContent = '環帶又寬又像一個環。';
          } else {
            verdictEl.textContent = correct
              ? `猜對了！是${state.worm}蚯蚓。`
              : `數完才知道，是${state.worm}蚯蚓。`;
            findingEl.textContent = '數字不一樣，種類就不一樣。';
          }
          quoteEl.textContent = copy.quote;
        }
        syncMuteIcon();
      }

      // Drawing helpers
      function drawSkyAndForest(ctx2, w, h, soilTop, dense) {
        const sky = ctx2.createLinearGradient(0, 0, 0, soilTop);
        sky.addColorStop(0, '#d8eef2');
        sky.addColorStop(0.58, '#edf7e6');
        sky.addColorStop(1, '#f8f2d8');
        ctx2.fillStyle = sky;
        ctx2.fillRect(0, 0, w, soilTop + 20);

        // Soft sunbeams
        ctx2.save();
        ctx2.fillStyle = 'rgba(255, 250, 215, 0.28)';
        for (let i = 0; i < 3; i++) {
          const sx = w * (0.14 + i * 0.28);
          ctx2.beginPath();
          ctx2.moveTo(sx, 0);
          ctx2.lineTo(sx + w * 0.08, 0);
          ctx2.lineTo(sx + w * 0.22, soilTop + 10);
          ctx2.lineTo(sx + w * 0.04, soilTop + 10);
          ctx2.closePath();
          ctx2.fill();
        }
        ctx2.restore();

        // Drifting clouds
        const cloudDrift = ctx.shot === 'poster' ? 18 : (time * 9) % (w + 180);
        const drawCloud = (cx, cy, s) => {
          ctx2.fillStyle = 'rgba(255,255,255,0.78)';
          ctx2.beginPath();
          ctx2.arc(cx, cy, 18 * s, 0, Math.PI * 2);
          ctx2.arc(cx + 18 * s, cy - 8 * s, 21 * s, 0, Math.PI * 2);
          ctx2.arc(cx + 38 * s, cy, 16 * s, 0, Math.PI * 2);
          ctx2.fill();
        };
        drawCloud(((cloudDrift + w * 0.15) % (w + 140)) - 70, h * 0.14, dense ? 0.9 : 0.72);
        drawCloud(((cloudDrift * 0.65 + w * 0.62) % (w + 140)) - 70, h * 0.24, dense ? 0.75 : 0.58);

        // Far hill
        ctx2.fillStyle = '#a4cca3';
        ctx2.beginPath();
        ctx2.moveTo(0, soilTop);
        ctx2.quadraticCurveTo(w * 0.28, soilTop - h * 0.22, w * 0.56, soilTop - h * 0.08);
        ctx2.quadraticCurveTo(w * 0.82, soilTop - h * 0.20, w, soilTop - h * 0.05);
        ctx2.lineTo(w, soilTop + 20);
        ctx2.lineTo(0, soilTop + 20);
        ctx2.closePath();
        ctx2.fill();

        // Forest trees
        const trees = dense
          ? [0.06, 0.22, 0.39, 0.55, 0.74, 0.92]
          : [0.06, 0.24, 0.52, 0.88];
        trees.forEach((tx, idx) => {
          const x = w * tx;
          const trunkW = dense ? 16 : 12;
          const trunkH = h * (idx % 2 === 0 ? 0.30 : 0.24);
          const sway = Math.sin(time * 0.9 + idx * 1.4) * 2.5;
          ctx2.fillStyle = idx % 2 === 0 ? '#7c5c43' : '#8d6b4f';
          ctx2.fillRect(x - trunkW / 2, soilTop - trunkH, trunkW, trunkH + 14);
          ctx2.fillStyle = idx % 3 === 0 ? '#5b8e58' : idx % 3 === 1 ? '#6fa161' : '#7eb06a';
          ctx2.beginPath();
          ctx2.arc(x + sway, soilTop - trunkH - 12, trunkW * 2.2, 0, Math.PI * 2);
          ctx2.arc(x - trunkW * 1.3 + sway * 0.7, soilTop - trunkH + 6, trunkW * 1.65, 0, Math.PI * 2);
          ctx2.arc(x + trunkW * 1.3 + sway * 0.8, soilTop - trunkH + 4, trunkW * 1.6, 0, Math.PI * 2);
          ctx2.fill();
          // Soft highlight
          ctx2.fillStyle = 'rgba(220,245,190,0.28)';
          ctx2.beginPath();
          ctx2.arc(x - trunkW * 0.5 + sway, soilTop - trunkH - 22, trunkW * 1.1, 0, Math.PI * 2);
          ctx2.fill();
        });
      }

      function drawSoilAndDetails(ctx2, w, h, soilTop, soakProgress) {
        // Warm sandy path lip
        ctx2.fillStyle = '#c8ae82';
        ctx2.fillRect(0, soilTop - 8, w, 14);

        // Rich soil gradient
        const soilGrad = ctx2.createLinearGradient(0, soilTop, 0, h);
        soilGrad.addColorStop(0, '#855c3c');
        soilGrad.addColorStop(0.25, '#6d472d');
        soilGrad.addColorStop(1, '#4c301c');
        ctx2.fillStyle = soilGrad;
        ctx2.fillRect(0, soilTop, w, h - soilTop);

        // Organic top edge
        ctx2.fillStyle = '#6f9c54';
        for (let i = 0; i < w + 24; i += 26) {
          ctx2.beginPath();
          ctx2.ellipse(i, soilTop, 16, 6, 0, Math.PI, Math.PI * 2);
          ctx2.fill();
        }

        // Tree roots peeking inside soil
        ctx2.strokeStyle = '#9c724c';
        ctx2.lineWidth = 4;
        ctx2.lineCap = 'round';
        ctx2.beginPath();
        ctx2.moveTo(w * 0.08, soilTop + 2);
        ctx2.quadraticCurveTo(w * 0.14, soilTop + 28, w * 0.05, soilTop + 52);
        ctx2.moveTo(w * 0.11, soilTop + 18);
        ctx2.quadraticCurveTo(w * 0.18, soilTop + 34, w * 0.22, soilTop + 56);
        ctx2.moveTo(w * 0.93, soilTop + 4);
        ctx2.quadraticCurveTo(w * 0.87, soilTop + 26, w * 0.95, soilTop + 54);
        ctx2.stroke();

        // Soil speckles & pebbles
        for (let i = 0; i < 28; i++) {
          const px = ((i * 73) % (w - 20)) + 10;
          const py = soilTop + 18 + ((i * 41) % Math.max(20, h - soilTop - 26));
          ctx2.fillStyle = i % 3 === 0 ? 'rgba(205,178,142,0.34)' : 'rgba(54,32,18,0.42)';
          ctx2.beginPath();
          ctx2.ellipse(px, py, 3 + (i % 3), 2 + (i % 2), i * 0.6, 0, Math.PI * 2);
          ctx2.fill();
        }

        // Soaking golden mustard water patch
        if (soakProgress > 0) {
          const pCX = w >= 560 ? w * 0.68 : w * 0.56;
          const maxRX = w >= 560 ? w * 0.26 : w * 0.34;
          const rx = maxRX * easeOutCubic(soakProgress);
          const ry = (h - soilTop) * 0.66 * easeOutCubic(soakProgress);
          const soakGrad = ctx2.createRadialGradient(pCX, soilTop + 6, 4, pCX, soilTop + 18, Math.max(rx, ry));
          soakGrad.addColorStop(0, 'rgba(232, 189, 58, 0.72)');
          soakGrad.addColorStop(0.55, 'rgba(182, 134, 42, 0.45)');
          soakGrad.addColorStop(1, 'rgba(120, 82, 34, 0)');
          ctx2.fillStyle = soakGrad;
          ctx2.beginPath();
          ctx2.ellipse(pCX, soilTop + 12, rx, ry, 0, 0, Math.PI * 2);
          ctx2.fill();

          // Glossy puddle on surface
          ctx2.fillStyle = `rgba(244, 206, 78, ${0.72 * clamp(soakProgress * 1.6, 0, 1)})`;
          ctx2.beginPath();
          ctx2.ellipse(pCX, soilTop + 4, rx * 0.85, 8 + 3 * Math.sin(time * 2), 0, 0, Math.PI * 2);
          ctx2.fill();
        }

        // Fallen autumn leaves
        const leaves = [
          { x: w * 0.08, y: soilTop + 2, r: -0.35, c: '#d97a4f' },
          { x: w * 0.31, y: soilTop + 4, r: 0.4, c: '#e5b34f' },
          { x: w * 0.90, y: soilTop + 3, r: -0.2, c: '#c86a44' }
        ];
        leaves.forEach((lf) => {
          ctx2.save();
          ctx2.translate(lf.x, lf.y);
          ctx2.rotate(lf.r);
          ctx2.fillStyle = lf.c;
          ctx2.beginPath();
          ctx2.ellipse(0, 0, 12, 5.5, 0, 0, Math.PI * 2);
          ctx2.fill();
          ctx2.strokeStyle = 'rgba(90,46,20,0.45)';
          ctx2.lineWidth = 1.2;
          ctx2.beginPath();
          ctx2.moveTo(-10, 0);
          ctx2.lineTo(10, 0);
          ctx2.stroke();
          ctx2.restore();
        });

        // Swaying grass tufts
        const tufts = [0.04, 0.25, 0.44, 0.88, 0.96];
        ctx2.strokeStyle = '#4e8344';
        ctx2.lineWidth = 2.6;
        ctx2.lineCap = 'round';
        tufts.forEach((tx, idx) => {
          const bx = w * tx;
          const sway = Math.sin(time * 1.9 + idx * 1.2) * 3.5;
          for (let k = -1; k <= 1; k++) {
            ctx2.beginPath();
            ctx2.moveTo(bx + k * 4, soilTop + 2);
            ctx2.quadraticCurveTo(bx + k * 7 + sway * 0.5, soilTop - 10, bx + k * 10 + sway, soilTop - 18 - (k === 0 ? 5 : 0));
            ctx2.stroke();
          }
        });
      }

      function drawLaura(ctx2, x, y, s, withGlass) {
        ctx2.save();
        ctx2.translate(x, y);
        ctx2.scale(s, s);
        const bob = Math.sin(time * 2.1) * 1.8;

        // Soft ground shadow
        ctx2.fillStyle = 'rgba(42,26,14,0.22)';
        ctx2.beginPath();
        ctx2.ellipse(0, 10, 34, 8, 0, 0, Math.PI * 2);
        ctx2.fill();

        // Brown boots
        ctx2.fillStyle = '#6d4c32';
        ctx2.beginPath();
        ctx2.ellipse(-10, 5, 13, 8, -0.1, 0, Math.PI * 2);
        ctx2.ellipse(16, 6, 13, 8, 0.1, 0, Math.PI * 2);
        ctx2.fill();

        // Squatting khaki pants
        ctx2.fillStyle = '#cbb282';
        ctx2.beginPath();
        ctx2.ellipse(-4, -14 + bob * 0.5, 22, 18, 0.15, 0, Math.PI * 2);
        ctx2.ellipse(14, -10 + bob * 0.5, 16, 14, -0.25, 0, Math.PI * 2);
        ctx2.fill();
        ctx2.strokeStyle = '#a88d5e';
        ctx2.lineWidth = 2;
        ctx2.beginPath();
        ctx2.moveTo(0, -24 + bob * 0.5);
        ctx2.quadraticCurveTo(8, -14 + bob * 0.5, 4, -2 + bob * 0.5);
        ctx2.stroke();

        // Ponytail behind head
        ctx2.save();
        ctx2.translate(-22, -68 + bob);
        ctx2.rotate(-0.2 + Math.sin(time * 1.8) * 0.05);
        ctx2.fillStyle = '#5b3a29';
        ctx2.beginPath();
        ctx2.ellipse(-14, 14, 12, 22, 0.35, 0, Math.PI * 2);
        ctx2.fill();
        // Coral hair tie
        ctx2.fillStyle = '#f2a28a';
        ctx2.beginPath();
        ctx2.ellipse(-2, 0, 7, 5, 0.2, 0, Math.PI * 2);
        ctx2.fill();
        ctx2.restore();

        // Olive green shirt torso
        ctx2.fillStyle = '#6b7f47';
        roundRectPath(ctx2, -20, -56 + bob, 40, 36, 14);
        ctx2.fill();
        // Collar & buttons
        ctx2.fillStyle = '#556835';
        ctx2.beginPath();
        ctx2.moveTo(-10, -56 + bob);
        ctx2.lineTo(0, -45 + bob);
        ctx2.lineTo(10, -56 + bob);
        ctx2.closePath();
        ctx2.fill();
        ctx2.fillStyle = '#f4f0dc';
        ctx2.beginPath();
        ctx2.arc(0, -39 + bob, 2.2, 0, Math.PI * 2);
        ctx2.arc(0, -30 + bob, 2.2, 0, Math.PI * 2);
        ctx2.fill();

        // Head
        ctx2.fillStyle = '#f8d8bc';
        ctx2.beginPath();
        ctx2.arc(0, -76 + bob, 25, 0, Math.PI * 2);
        ctx2.fill();

        // Hair cap & side bangs
        ctx2.fillStyle = '#5b3a29';
        ctx2.beginPath();
        ctx2.arc(0, -80 + bob, 26, Math.PI * 0.92, Math.PI * 2.08);
        ctx2.quadraticCurveTo(18, -72 + bob, 14, -77 + bob);
        ctx2.quadraticCurveTo(4, -85 + bob, -10, -76 + bob);
        ctx2.quadraticCurveTo(-20, -72 + bob, -25, -77 + bob);
        ctx2.closePath();
        ctx2.fill();
        // Hair gloss
        ctx2.strokeStyle = 'rgba(180,128,96,0.45)';
        ctx2.lineWidth = 3;
        ctx2.beginPath();
        ctx2.arc(-2, -83 + bob, 17, Math.PI * 1.15, Math.PI * 1.7);
        ctx2.stroke();

        // Rosy cheeks
        ctx2.fillStyle = 'rgba(242,150,136,0.5)';
        ctx2.beginPath();
        ctx2.ellipse(-12, -70 + bob, 5, 3.2, 0, 0, Math.PI * 2);
        ctx2.ellipse(13, -70 + bob, 5, 3.2, 0, 0, Math.PI * 2);
        ctx2.fill();

        // Eyes (blinking!)
        ctx2.strokeStyle = '#33221a';
        ctx2.fillStyle = '#33221a';
        ctx2.lineWidth = 2.4;
        ctx2.lineCap = 'round';
        if (isBlinking) {
          ctx2.beginPath();
          ctx2.arc(-8, -74 + bob, 4, 0.15, Math.PI - 0.15);
          ctx2.stroke();
          ctx2.beginPath();
          ctx2.arc(9, -74 + bob, 4, 0.15, Math.PI - 0.15);
          ctx2.stroke();
        } else {
          ctx2.beginPath();
          ctx2.arc(-8, -74 + bob, 3.2, 0, Math.PI * 2);
          ctx2.arc(9, -74 + bob, 3.2, 0, Math.PI * 2);
          ctx2.fill();
          ctx2.fillStyle = '#ffffff';
          ctx2.beginPath();
          ctx2.arc(-7, -75.2 + bob, 1.1, 0, Math.PI * 2);
          ctx2.arc(10, -75.2 + bob, 1.1, 0, Math.PI * 2);
          ctx2.fill();
        }

        // Smile
        ctx2.strokeStyle = '#9c5244';
        ctx2.lineWidth = 2.2;
        ctx2.beginPath();
        ctx2.arc(1, -67 + bob, 6, 0.2, Math.PI - 0.2);
        ctx2.stroke();

        // Arm holding magnifying glass
        if (withGlass) {
          ctx2.strokeStyle = '#6b7f47';
          ctx2.lineWidth = 10;
          ctx2.lineCap = 'round';
          ctx2.beginPath();
          ctx2.moveTo(15, -45 + bob);
          ctx2.lineTo(31, -36 + bob);
          ctx2.stroke();
          ctx2.fillStyle = '#f8d8bc';
          ctx2.beginPath();
          ctx2.arc(32, -35 + bob, 6.2, 0, Math.PI * 2);
          ctx2.fill();

          // Handheld magnifying glass
          ctx2.save();
          ctx2.translate(38, -42 + bob);
          ctx2.rotate(0.45);
          ctx2.fillStyle = '#9c6238';
          roundRectPath(ctx2, -3, 0, 6, 18, 3);
          ctx2.fill();
          ctx2.fillStyle = 'rgba(218,246,250,0.72)';
          ctx2.strokeStyle = '#dfb04b';
          ctx2.lineWidth = 4;
          ctx2.beginPath();
          ctx2.arc(0, -14, 13, 0, Math.PI * 2);
          ctx2.fill();
          ctx2.stroke();
          ctx2.strokeStyle = 'rgba(255,255,255,0.8)';
          ctx2.lineWidth = 2;
          ctx2.beginPath();
          ctx2.arc(-3, -16, 7, Math.PI * 1.1, Math.PI * 1.6);
          ctx2.stroke();
          ctx2.restore();
        }
        ctx2.restore();
      }

      function drawBucket(ctx2, x, y, tilt, pouring, labelOn) {
        ctx2.save();
        ctx2.translate(x, y);
        ctx2.rotate(tilt);

        // Handle
        ctx2.strokeStyle = '#6f8b8e';
        ctx2.lineWidth = 3;
        ctx2.beginPath();
        ctx2.arc(0, -14, 21, Math.PI, Math.PI * 2);
        ctx2.stroke();
        ctx2.fillStyle = '#a0683e';
        roundRectPath(ctx2, -7, -38, 14, 6, 3);
        ctx2.fill();

        // Bucket body
        const bGrad = ctx2.createLinearGradient(-22, 0, 22, 0);
        bGrad.addColorStop(0, '#c7e3e6');
        bGrad.addColorStop(0.5, '#f0f8f8');
        bGrad.addColorStop(1, '#98bfc4');
        ctx2.fillStyle = bGrad;
        ctx2.beginPath();
        ctx2.moveTo(-22, -16);
        ctx2.lineTo(22, -16);
        ctx2.lineTo(17, 22);
        ctx2.lineTo(-17, 22);
        ctx2.closePath();
        ctx2.fill();
        ctx2.strokeStyle = '#4c797f';
        ctx2.lineWidth = 2.2;
        ctx2.stroke();

        // Golden mustard liquid inside rim
        ctx2.fillStyle = '#ecc24b';
        ctx2.beginPath();
        ctx2.ellipse(0, -16, 21.5, 6.5, 0, 0, Math.PI * 2);
        ctx2.fill();
        ctx2.strokeStyle = '#4c797f';
        ctx2.lineWidth = 2;
        ctx2.stroke();

        if (labelOn) {
          ctx2.fillStyle = '#8b5e10';
          ctx2.font = `700 15px ${FONT_STACK}`;
          ctx2.textAlign = 'center';
          ctx2.textBaseline = 'middle';
          ctx2.fillText('芥末', 0, 4);
        }
        ctx2.restore();

        // Pouring golden stream
        if (pouring > 0) {
          const sx = x + Math.cos(tilt - 0.15) * 20;
          const sy = y + Math.sin(tilt - 0.15) * 20;
          const streamLen = pouring * 78;
          ctx2.save();
          ctx2.strokeStyle = '#ecc24b';
          ctx2.lineWidth = 7;
          ctx2.lineCap = 'round';
          ctx2.beginPath();
          ctx2.moveTo(sx, sy);
          ctx2.quadraticCurveTo(sx + 10, sy + streamLen * 0.45, sx + 4, sy + streamLen);
          ctx2.stroke();
          ctx2.strokeStyle = 'rgba(255,244,185,0.75)';
          ctx2.lineWidth = 2.5;
          ctx2.beginPath();
          ctx2.moveTo(sx - 1.5, sy + 2);
          ctx2.quadraticCurveTo(sx + 7, sy + streamLen * 0.45, sx + 2.5, sy + streamLen - 2);
          ctx2.stroke();
          ctx2.restore();
        }
      }

      function drawMiniCardWorm(ctx2, x, y, w, key) {
        const count = WORMS[key];
        const ratio = count / 37;
        const clitStart = x + w * ratio;
        const clitW = w * 0.13;
        // Shadow
        ctx2.fillStyle = 'rgba(60,30,20,0.14)';
        ctx2.beginPath();
        ctx2.ellipse(x + w / 2, y + 3, w * 0.49, 4.5, 0, 0, Math.PI * 2);
        ctx2.fill();
        // Body
        ctx2.strokeStyle = '#bc6578';
        ctx2.lineWidth = 7.5;
        ctx2.lineCap = 'round';
        ctx2.beginPath();
        ctx2.moveTo(x + 3, y);
        ctx2.quadraticCurveTo(x + w * 0.5, y - 3, x + w - 3, y);
        ctx2.stroke();
        // Gloss
        ctx2.strokeStyle = 'rgba(255,225,230,0.65)';
        ctx2.lineWidth = 2;
        ctx2.beginPath();
        ctx2.moveTo(x + 5, y - 2);
        ctx2.quadraticCurveTo(x + w * 0.5, y - 5, x + w - 5, y - 2);
        ctx2.stroke();
        // Clitellum
        ctx2.strokeStyle = '#f0a36f';
        ctx2.lineWidth = 9.5;
        ctx2.lineCap = 'butt';
        ctx2.beginPath();
        ctx2.moveTo(clitStart, y - 1);
        ctx2.lineTo(clitStart + clitW, y - 1);
        ctx2.stroke();
      }

      function drawCard(ctx2, w, h, highlightKey) {
        const card = getCardRect(w, h);
        ctx2.save();
        // Drop shadow
        ctx2.fillStyle = 'rgba(31,52,54,0.12)';
        roundRectPath(ctx2, card.x + 2, card.y + 4, card.w, card.h, 12);
        ctx2.fill();

        // Card surface
        ctx2.fillStyle = '#fffdf8';
        ctx2.strokeStyle = '#d7e6e8';
        ctx2.lineWidth = 1.6;
        roundRectPath(ctx2, card.x, card.y, card.w, card.h, 12);
        ctx2.fill();
        ctx2.stroke();

        ctx2.textBaseline = 'middle';
        if (card.mode === 'side') {
          const rowH = (card.h - 12) / 3;
          WORM_KEYS.forEach((key, idx) => {
            const ry = card.y + 6 + rowH * idx;
            const cy = ry + rowH / 2;
            const isHi = highlightKey === key;
            if (isHi) {
              const glow = reducedMotion ? 0.85 : 0.72 + 0.25 * Math.sin(time * 6);
              ctx2.fillStyle = `rgba(255, 224, 150, ${glow * 0.65})`;
              ctx2.strokeStyle = '#f28b5a';
              ctx2.lineWidth = 2.4;
              roundRectPath(ctx2, card.x + 6, ry + 1, card.w - 12, rowH - 2, 8);
              ctx2.fill();
              ctx2.stroke();
            }
            drawMiniCardWorm(ctx2, card.x + 12, cy, 44, key);
            ctx2.fillStyle = '#1f3436';
            ctx2.font = `700 15px ${FONT_STACK}`;
            ctx2.textAlign = 'left';
            ctx2.fillText(`${key}蚯蚓`, card.x + 62, cy);
            ctx2.textAlign = 'right';
            ctx2.fillStyle = isHi ? '#b84b1e' : '#1f555c';
            const txt = idx === 0 ? `嘴巴到環帶：${WORMS[key]} 節` : `${WORMS[key]} 節`;
            ctx2.fillText(txt, card.x + card.w - 12, cy);
          });
        } else {
          // Top horizontal bar for narrow screens
          ctx2.fillStyle = '#1f555c';
          ctx2.font = `700 15px ${FONT_STACK}`;
          ctx2.textAlign = 'center';
          ctx2.fillText('嘴巴到環帶', card.x + card.w / 2, card.y + 16);

          const colW = (card.w - 12) / 3;
          WORM_KEYS.forEach((key, idx) => {
            const cx0 = card.x + 6 + colW * idx;
            const cx = cx0 + colW / 2;
            const isHi = highlightKey === key;
            if (isHi) {
              const glow = reducedMotion ? 0.85 : 0.72 + 0.25 * Math.sin(time * 6);
              ctx2.fillStyle = `rgba(255, 224, 150, ${glow * 0.7})`;
              ctx2.strokeStyle = '#f28b5a';
              ctx2.lineWidth = 2.2;
              roundRectPath(ctx2, cx0 + 2, card.y + 28, colW - 4, card.h - 34, 8);
              ctx2.fill();
              ctx2.stroke();
            }
            const mw = Math.min(68, colW - 18);
            drawMiniCardWorm(ctx2, cx - mw / 2, card.y + 39, mw, key);
            ctx2.fillStyle = '#1f3436';
            ctx2.font = `700 15px ${FONT_STACK}`;
            ctx2.textAlign = 'center';
            ctx2.fillText(`${key}蚯蚓`, cx, card.y + 58);
            ctx2.fillStyle = isHi ? '#b84b1e' : '#1f555c';
            ctx2.fillText(`${WORMS[key]} 節`, cx, card.y + 77);
          });
        }
        ctx2.restore();
      }

      function drawStep1Worm(ctx2, cx, cy, key, scale, emerge) {
        if (emerge <= 0.01) return;
        const wiggle = Math.sin(time * 4.5 + cx * 0.05) * 3.5;
        const hLen = 48 * scale * easeOutCubic(emerge);
        const startX = cx - hLen;
        const endX = cx + hLen;
        const yOff = (1 - easeOutCubic(emerge)) * 34;

        ctx2.save();
        ctx2.translate(0, yOff);
        // Dirt hole mound
        ctx2.fillStyle = '#3f2616';
        ctx2.beginPath();
        ctx2.ellipse(cx - 12 * scale, cy + 4, 16 * scale, 6 * scale, 0, 0, Math.PI * 2);
        ctx2.fill();

        // Body shadow
        ctx2.strokeStyle = 'rgba(30,15,8,0.28)';
        ctx2.lineWidth = 15 * scale;
        ctx2.lineCap = 'round';
        ctx2.beginPath();
        ctx2.moveTo(startX, cy + 4);
        ctx2.quadraticCurveTo(cx, cy - 16 * scale + wiggle + 4, endX, cy + 3);
        ctx2.stroke();

        // Pink-purple body
        ctx2.strokeStyle = '#c86e82';
        ctx2.lineWidth = 13 * scale;
        ctx2.beginPath();
        ctx2.moveTo(startX, cy);
        ctx2.quadraticCurveTo(cx, cy - 16 * scale + wiggle, endX, cy);
        ctx2.stroke();

        // Glossy top highlight
        ctx2.strokeStyle = 'rgba(255,220,228,0.65)';
        ctx2.lineWidth = 3.2 * scale;
        ctx2.beginPath();
        ctx2.moveTo(startX + 4, cy - 3 * scale);
        ctx2.quadraticCurveTo(cx, cy - 19 * scale + wiggle, endX - 4, cy - 3 * scale);
        ctx2.stroke();

        // Segment ticks
        const nTicks = 9;
        ctx2.strokeStyle = 'rgba(92,38,54,0.45)';
        ctx2.lineWidth = 1.4;
        for (let i = 1; i < nTicks; i++) {
          const t = i / nTicks;
          const px = lerp(startX, endX, t);
          const py = (1 - t) * (1 - t) * cy + 2 * (1 - t) * t * (cy - 16 * scale + wiggle) + t * t * cy;
          ctx2.beginPath();
          ctx2.moveTo(px, py - 5 * scale);
          ctx2.lineTo(px, py + 5 * scale);
          ctx2.stroke();
        }

        // Clitellum position varies slightly per worm
        const ct = key === '甲' ? 0.34 : key === '乙' ? 0.48 : 0.62;
        const clX = lerp(startX, endX, ct);
        const clY = (1 - ct) * (1 - ct) * cy + 2 * (1 - ct) * ct * (cy - 16 * scale + wiggle) + ct * ct * cy;
        ctx2.fillStyle = '#f0a36f';
        ctx2.beginPath();
        ctx2.ellipse(clX, clY, 10 * scale, 8 * scale, 0, 0, Math.PI * 2);
        ctx2.fill();
        ctx2.restore();
      }

      // Worm silhouette path helper for Steps 2 & 3
      function buildWormBodyPath(ctx2, layout, shakeY = 0) {
        const { mouthX, clitStart, tailEnd, wormY, bodyR } = layout;
        const samples = 48;
        const topPts = [];
        const botPts = [];
        for (let i = 0; i <= samples; i++) {
          const t = i / samples;
          const x = lerp(mouthX, tailEnd, t);
          const cy = wormY + wormYOffset(x, layout) + shakeY;
          let r = bodyR;
          if (x < mouthX + bodyR * 0.9) {
            const mt = (x - mouthX) / (bodyR * 0.9);
            r = bodyR * (0.28 + 0.72 * Math.sqrt(Math.max(0, mt)));
          } else if (x > clitStart) {
            const tt = (x - clitStart) / Math.max(1, tailEnd - clitStart);
            r = bodyR * (1 - 0.68 * Math.pow(tt, 1.8));
          }
          topPts.push([x, cy - r]);
          botPts.push([x, cy + r]);
        }
        ctx2.beginPath();
        ctx2.moveTo(mouthX, wormY + wormYOffset(mouthX, layout) + shakeY);
        for (let i = 0; i < topPts.length; i++) ctx2.lineTo(topPts[i][0], topPts[i][1]);
        ctx2.lineTo(tailEnd + 3, wormY + wormYOffset(tailEnd, layout) + shakeY);
        for (let i = botPts.length - 1; i >= 0; i--) ctx2.lineTo(botPts[i][0], botPts[i][1]);
        ctx2.closePath();
      }

      function drawZoomedWorm(ctx2, layout, opts) {
        const { mouthX, clitStart, clitEnd, tailEnd, wormY, bodyR, clitR, segX, segW, count } = layout;
        const {
          grooveAlpha = 0.85,
          grooveWidth = 1.6,
          counted = 0,
          highlightCursor = -1,
          flash = -2,
          clitGlow = 0,
          showNumbers = false,
          showClitLabel = false,
          shakeX = 0
        } = opts;

        ctx2.save();
        ctx2.translate(shakeX, 0);

        // Soft shadow on sandy ground
        ctx2.fillStyle = 'rgba(72,48,26,0.22)';
        ctx2.beginPath();
        ctx2.ellipse((mouthX + tailEnd) / 2, wormY + bodyR * 0.92, (tailEnd - mouthX) * 0.49, bodyR * 0.56, 0, 0, Math.PI * 2);
        ctx2.fill();

        // Body base gradient
        ctx2.save();
        buildWormBodyPath(ctx2, layout);
        const bodyGrad = ctx2.createLinearGradient(0, wormY - bodyR - 6, 0, wormY + bodyR + 4);
        bodyGrad.addColorStop(0, '#f4c5cd');
        bodyGrad.addColorStop(0.28, '#d98492');
        bodyGrad.addColorStop(0.66, '#bc6578');
        bodyGrad.addColorStop(1, '#843f54');
        ctx2.fillStyle = bodyGrad;
        ctx2.fill();

        // Clip inside worm silhouette for highlights and grooves
        ctx2.clip();

        // Counted segments highlight (Step 3)
        if (counted > 0) {
          for (let i = 0; i < Math.min(counted, count); i++) {
            const x0 = segX[i];
            const x1 = segX[i + 1];
            const latest = i === counted - 1;
            ctx2.fillStyle = latest ? 'rgba(255, 224, 110, 0.72)' : 'rgba(255, 210, 122, 0.42)';
            ctx2.fillRect(x0, wormY - bodyR - 14, x1 - x0, bodyR * 2 + 28);
          }
        }

        // Keyboard/hover cursor segment highlight
        if (highlightCursor >= 0 && highlightCursor < count) {
          const x0 = segX[highlightCursor];
          const x1 = segX[highlightCursor + 1];
          ctx2.fillStyle = 'rgba(230, 245, 247, 0.52)';
          ctx2.fillRect(x0, wormY - bodyR - 14, x1 - x0, bodyR * 2 + 28);
        }

        // Wrong-skip flash
        if (flash >= 0 && flash < count && flashTimer > 0) {
          const x0 = segX[flash];
          const x1 = segX[flash + 1];
          const a = clamp(flashTimer * 1.4, 0, 0.8);
          ctx2.fillStyle = `rgba(235, 76, 60, ${a})`;
          ctx2.fillRect(x0, wormY - bodyR - 14, x1 - x0, bodyR * 2 + 28);
        }

        // Specular gloss ribbon
        ctx2.fillStyle = 'rgba(255, 236, 240, 0.36)';
        ctx2.beginPath();
        ctx2.moveTo(mouthX + 8, wormY - bodyR * 0.55);
        ctx2.quadraticCurveTo((mouthX + tailEnd) / 2, wormY - bodyR * 0.88, tailEnd - 12, wormY - bodyR * 0.25);
        ctx2.lineTo(tailEnd - 12, wormY - bodyR * 0.05);
        ctx2.quadraticCurveTo((mouthX + tailEnd) / 2, wormY - bodyR * 0.52, mouthX + 8, wormY - bodyR * 0.32);
        ctx2.closePath();
        ctx2.fill();

        // EXACT pre-clitellum divider lines: segX[1]..segX[count]
        // This creates exact `count` segments between mouthX (segX[0]) and clitStart (segX[count]).
        for (let i = 1; i <= count; i++) {
          const gx = segX[i];
          const gy = wormY + wormYOffset(gx, layout);
          const bow = Math.min(4.2, segW * 0.28);
          ctx2.strokeStyle = `rgba(82, 30, 48, ${grooveAlpha})`;
          ctx2.lineWidth = grooveWidth;
          ctx2.beginPath();
          ctx2.moveTo(gx, gy - bodyR - 2);
          ctx2.quadraticCurveTo(gx + bow, gy, gx, gy + bodyR + 2);
          ctx2.stroke();

          // Tiny ridge highlight next to groove
          ctx2.strokeStyle = `rgba(255, 226, 232, ${grooveAlpha * 0.48})`;
          ctx2.lineWidth = 1;
          ctx2.beginPath();
          ctx2.moveTo(gx + 1.4, gy - bodyR + 2);
          ctx2.quadraticCurveTo(gx + bow + 1.4, gy, gx + 1.4, gy + bodyR - 2);
          ctx2.stroke();
        }

        // Subtle tail divider lines behind clitellum
        const tailLen = tailEnd - clitEnd;
        const tailSteps = Math.max(2, Math.floor(tailLen / segW));
        for (let i = 1; i < tailSteps; i++) {
          const gx = clitEnd + (tailLen * i) / tailSteps;
          const gy = wormY + wormYOffset(gx, layout);
          const tt = (gx - clitStart) / Math.max(1, tailEnd - clitStart);
          const rr = bodyR * (1 - 0.65 * Math.pow(tt, 1.8));
          ctx2.strokeStyle = `rgba(82, 30, 48, ${grooveAlpha * 0.62})`;
          ctx2.lineWidth = Math.max(1, grooveWidth * 0.85);
          ctx2.beginPath();
          ctx2.moveTo(gx, gy - rr - 1);
          ctx2.quadraticCurveTo(gx + 2.5, gy, gx, gy + rr + 1);
          ctx2.stroke();
        }
        ctx2.restore();

        // Outer contour stroke
        buildWormBodyPath(ctx2, layout);
        ctx2.strokeStyle = 'rgba(116, 48, 68, 0.55)';
        ctx2.lineWidth = 1.6;
        ctx2.stroke();

        // Clitellum plump orange band
        const clitMidX = (clitStart + clitEnd) / 2;
        const clitMidY = wormY + wormYOffset(clitMidX, layout);
        const clitW = clitEnd - clitStart;
        const pulse = (clitGlow > 0 && !reducedMotion) ? 1 + 0.08 * Math.sin(time * 7) : 1;

        if (clitGlow > 0 || (state.step === 3 && state.counted === count && state.phase === 'act')) {
          ctx2.save();
          const ga = reducedMotion ? 0.45 : 0.38 + 0.25 * Math.sin(time * 6);
          ctx2.fillStyle = `rgba(255, 224, 108, ${ga})`;
          roundRectPath(ctx2, clitStart - 6, clitMidY - clitR - 7, clitW + 12, clitR * 2 + 14, 12);
          ctx2.fill();
          ctx2.restore();
        }
        if (flash === -1 && flashTimer > 0) {
          ctx2.fillStyle = `rgba(235, 76, 60, ${clamp(flashTimer * 1.4, 0, 0.65)})`;
          roundRectPath(ctx2, clitStart - 5, clitMidY - clitR - 5, clitW + 10, clitR * 2 + 10, 10);
          ctx2.fill();
        }

        const cGrad = ctx2.createLinearGradient(0, clitMidY - clitR, 0, clitMidY + clitR);
        cGrad.addColorStop(0, '#fde0bd');
        cGrad.addColorStop(0.32, '#f4ae76');
        cGrad.addColorStop(0.75, '#df844d');
        cGrad.addColorStop(1, '#ae542d');
        ctx2.save();
        ctx2.translate(clitMidX, clitMidY);
        ctx2.scale(1, pulse);
        roundRectPath(ctx2, -clitW / 2, -clitR, clitW, clitR * 2, 8);
        ctx2.fillStyle = cGrad;
        ctx2.fill();
        ctx2.strokeStyle = clitGlow > 0 ? '#b84b1e' : 'rgba(130, 58, 28, 0.68)';
        ctx2.lineWidth = clitGlow > 0 ? 2.6 : 1.7;
        ctx2.stroke();
        // Specular streak on clitellum
        ctx2.fillStyle = 'rgba(255,248,232,0.52)';
        roundRectPath(ctx2, -clitW / 2 + 4, -clitR + 4, Math.max(4, clitW - 8), Math.max(4, clitR * 0.34), 4);
        ctx2.fill();
        ctx2.restore();

        // Tiny cute mouth dimple
        ctx2.strokeStyle = '#6f293c';
        ctx2.lineWidth = 2;
        ctx2.beginPath();
        ctx2.arc(mouthX + 4, wormY + wormYOffset(mouthX, layout) + 1, 3, 0.4, Math.PI * 0.9);
        ctx2.stroke();

        ctx2.restore();

        // Persistent mouth label + arrow (above-left, non-overlapping)
        const mArrowX = mouthX + 6;
        const mTipY = wormY + wormYOffset(mArrowX, layout) - bodyR * 0.72;
        ctx2.save();
        ctx2.strokeStyle = '#1f555c';
        ctx2.fillStyle = '#1f555c';
        ctx2.lineWidth = 2.2;
        ctx2.beginPath();
        ctx2.moveTo(mArrowX, layout.labelY + 10);
        ctx2.lineTo(mArrowX, mTipY - 4);
        ctx2.stroke();
        ctx2.beginPath();
        ctx2.moveTo(mArrowX - 5, mTipY - 9);
        ctx2.lineTo(mArrowX, mTipY - 2);
        ctx2.lineTo(mArrowX + 5, mTipY - 9);
        ctx2.closePath();
        ctx2.fill();
        ctx2.font = `700 15px ${FONT_STACK}`;
        ctx2.textAlign = 'left';
        ctx2.textBaseline = 'bottom';
        ctx2.fillText('嘴巴', Math.max(6, mouthX - 2), layout.labelY + 9);
        ctx2.restore();

        // Clitellum label
        if (showClitLabel) {
          const lx = clamp(clitMidX, 54, cw - 36);
          const cTipY = clitMidY - clitR - 3;
          ctx2.save();
          ctx2.strokeStyle = '#b84b1e';
          ctx2.fillStyle = '#b84b1e';
          ctx2.lineWidth = 2.2;
          ctx2.beginPath();
          ctx2.moveTo(clitMidX, layout.labelY + 10);
          ctx2.lineTo(clitMidX, cTipY);
          ctx2.stroke();
          ctx2.beginPath();
          ctx2.moveTo(clitMidX - 5, cTipY - 6);
          ctx2.lineTo(clitMidX, cTipY + 1);
          ctx2.lineTo(clitMidX + 5, cTipY - 6);
          ctx2.closePath();
          ctx2.fill();
          ctx2.font = `700 15px ${FONT_STACK}`;
          ctx2.textAlign = 'center';
          ctx2.textBaseline = 'bottom';
          ctx2.fillText('環帶', lx, layout.labelY + 9);
          ctx2.restore();
        }

        // Segment numbers (non-overlapping rule!)
        if (showNumbers && counted > 0) {
          ctx2.save();
          ctx2.font = `700 15px ${FONT_STACK}`;
          ctx2.textAlign = 'center';
          ctx2.textBaseline = 'top';
          const last = Math.min(counted, count);
          const allFit = segW >= 24;
          let candidates = [];
          if (allFit) {
            for (let n = 1; n <= last; n++) candidates.push(n);
          } else {
            // Show 1, multiples of 5, and the current last counted segment
            const set = new Set([1, last]);
            for (let n = 5; n <= last; n += 5) set.add(n);
            candidates = Array.from(set).sort((a, b) => a - b);
          }
          // Filter overlaps giving priority to `last` and `1`
          const kept = [];
          const minGap = 26;
          candidates.forEach((n) => {
            const cx = (segX[n - 1] + segX[n]) / 2;
            const label = String(n);
            if (n === last) {
              while (kept.length && Math.abs(kept[kept.length - 1].cx - cx) < minGap) {
                kept.pop();
              }
              kept.push({ n, cx, label });
            } else {
              if (!kept.length || Math.abs(kept[kept.length - 1].cx - cx) >= minGap) {
                kept.push({ n, cx, label });
              }
            }
          });
          kept.forEach(({ n, cx, label }) => {
            const tx = clamp(cx, 12, cw - 12);
            const isLast = n === last;
            ctx2.fillStyle = isLast ? '#b84b1e' : '#1f3436';
            // Tiny tick line connecting segment to number
            ctx2.strokeStyle = isLast ? '#b84b1e' : 'rgba(31,52,54,0.45)';
            ctx2.lineWidth = isLast ? 2 : 1.4;
            ctx2.beginPath();
            ctx2.moveTo(cx, wormY + wormYOffset(cx, layout) + bodyR + 3);
            ctx2.lineTo(tx, layout.numY - 3);
            ctx2.stroke();
            ctx2.fillText(label, tx, layout.numY);
          });
          ctx2.restore();
        }
      }

      function drawTrayBackdrop(ctx2, w, h, layout) {
        // Soft forest backdrop above tray
        drawSkyAndForest(ctx2, w, h, layout.trayTop + 8, false);

        // Mini Laura watching in wide mode
        if (w >= 500) {
          drawLaura(ctx2, layout.wide ? w * 0.14 : w * 0.12, layout.trayTop + 14, layout.wide ? 0.80 : 0.56, false);
        }

        // Rich dark earth border around warm sandy observation mat
        ctx2.fillStyle = '#6d472d';
        ctx2.fillRect(0, layout.trayTop, w, h - layout.trayTop);

        const matGrad = ctx2.createLinearGradient(0, layout.trayTop + 8, 0, layout.trayBot);
        matGrad.addColorStop(0, '#f3e7cf');
        matGrad.addColorStop(0.55, '#ebdab9');
        matGrad.addColorStop(1, '#dfc89e');
        ctx2.fillStyle = matGrad;
        roundRectPath(ctx2, 4, layout.trayTop + 6, w - 8, layout.trayBot - layout.trayTop - 4, 14);
        ctx2.fill();
        ctx2.strokeStyle = '#c5ad80';
        ctx2.lineWidth = 2;
        ctx2.stroke();

        // Subtle sand speckles
        for (let i = 0; i < 24; i++) {
          const sx = 12 + ((i * 89) % (w - 24));
          const sy = layout.trayTop + 14 + ((i * 37) % Math.max(20, layout.trayBot - layout.trayTop - 22));
          ctx2.fillStyle = 'rgba(130, 96, 56, 0.18)';
          ctx2.beginPath();
          ctx2.arc(sx, sy, 1.5 + (i % 2), 0, Math.PI * 2);
          ctx2.fill();
        }

        // Two decorative corner autumn leaves on mat edges
        const drawLeaf = (lx, ly, rot, col) => {
          ctx2.save();
          ctx2.translate(lx, ly);
          ctx2.rotate(rot);
          ctx2.fillStyle = col;
          ctx2.beginPath();
          ctx2.ellipse(0, 0, 12, 5.5, 0, 0, Math.PI * 2);
          ctx2.fill();
          ctx2.restore();
        };
        drawLeaf(24, layout.trayBot - 8, -0.25, '#d97a4f');
        drawLeaf(w - 26, layout.trayBot - 7, 0.3, '#e5b34f');
      }

      function drawPill(ctx2, text, x, y, bgColor, textColor, borderColor) {
        ctx2.save();
        ctx2.font = `700 15px ${FONT_STACK}`;
        const tw = ctx2.measureText(text).width;
        const pw = Math.min(cw - 16, tw + 24);
        const ph = 30;
        const px = clamp(x - pw / 2, 8, cw - pw - 8);
        const py = y - ph / 2;
        ctx2.fillStyle = bgColor;
        ctx2.strokeStyle = borderColor;
        ctx2.lineWidth = 2;
        roundRectPath(ctx2, px, py, pw, ph, 15);
        ctx2.fill();
        ctx2.stroke();
        ctx2.fillStyle = textColor;
        ctx2.textAlign = 'center';
        ctx2.textBaseline = 'middle';
        ctx2.fillText(text, px + pw / 2, py + ph / 2 + 0.5);
        ctx2.restore();
      }

      function drawMagnifier(ctx2, layout, gx, gy, r) {
        // Clip circle & redraw zoomed sharp worm inside lens
        ctx2.save();
        ctx2.beginPath();
        ctx2.arc(gx, gy, r, 0, Math.PI * 2);
        ctx2.clip();

        ctx2.fillStyle = '#f8f3e4';
        ctx2.fillRect(gx - r, gy - r, r * 2, r * 2);

        const zoom = 1.28;
        ctx2.save();
        ctx2.translate(gx, gy);
        ctx2.scale(zoom, zoom);
        ctx2.translate(-gx, -gy);
        drawZoomedWorm(ctx2, layout, {
          grooveAlpha: 0.96,
          grooveWidth: 2.1,
          clitGlow: state.clitellumFound ? 1 : (gx >= layout.clitStart && gx <= layout.clitEnd ? 0.55 : 0),
          showClitLabel: state.clitellumFound
        });
        ctx2.restore();

        // Subtle aqua lens tint & curved glint
        ctx2.fillStyle = 'rgba(220, 248, 252, 0.14)';
        ctx2.beginPath();
        ctx2.arc(gx, gy, r, 0, Math.PI * 2);
        ctx2.fill();
        ctx2.strokeStyle = 'rgba(255,255,255,0.75)';
        ctx2.lineWidth = 4;
        ctx2.beginPath();
        ctx2.arc(gx, gy, r - 9, Math.PI * 1.12, Math.PI * 1.56);
        ctx2.stroke();
        ctx2.restore();

        // Wooden handle pointing down-right
        ctx2.save();
        ctx2.translate(gx, gy);
        ctx2.rotate(0.76);
        ctx2.fillStyle = '#8b5732';
        roundRectPath(ctx2, r - 2, -6, 36, 12, 6);
        ctx2.fill();
        ctx2.strokeStyle = '#5c361c';
        ctx2.lineWidth = 1.6;
        ctx2.stroke();
        ctx2.restore();

        // Brass rim
        ctx2.strokeStyle = '#e0ac42';
        ctx2.lineWidth = 6;
        ctx2.beginPath();
        ctx2.arc(gx, gy, r, 0, Math.PI * 2);
        ctx2.stroke();
        ctx2.strokeStyle = '#9c6e1c';
        ctx2.lineWidth = 1.5;
        ctx2.beginPath();
        ctx2.arc(gx, gy, r + 3, 0, Math.PI * 2);
        ctx2.stroke();
      }

      function drawSparkles(ctx2) {
        for (let i = 0; i < sparkles.length; i++) {
          const sp = sparkles[i];
          const a = clamp(sp.life / sp.maxLife, 0, 1);
          ctx2.save();
          ctx2.globalAlpha = a;
          ctx2.translate(sp.x, sp.y);
          ctx2.fillStyle = sp.color;
          ctx2.beginPath();
          for (let k = 0; k < 8; k++) {
            const ang = (Math.PI * k) / 4;
            const rad = k % 2 === 0 ? sp.size : sp.size * 0.35;
            if (k === 0) ctx2.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
            else ctx2.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          }
          ctx2.closePath();
          ctx2.fill();
          ctx2.restore();
        }
      }

      function render() {
        const w = cw;
        const h = ch;
        c2d.clearRect(0, 0, w, h);

        if (state.step === 1) {
          const g = getStep1Geo(w, h);
          drawSkyAndForest(c2d, w, h, g.soilTop, true);
          drawSoilAndDetails(c2d, w, h, g.soilTop, pourT);

          // Target ring when dragging bucket in act phase
          if (state.phase === 'act' && !bucketPlaced) {
            const pulse = reducedMotion ? 0.6 : 0.45 + 0.35 * Math.sin(time * 5);
            c2d.save();
            c2d.setLineDash([7, 6]);
            c2d.strokeStyle = `rgba(255, 232, 128, ${pulse + 0.25})`;
            c2d.lineWidth = 3;
            c2d.beginPath();
            c2d.ellipse(g.targetX, g.soilTop + 6, g.wide ? 64 : 48, 16, 0, 0, Math.PI * 2);
            c2d.stroke();
            c2d.restore();
          }

          // Three emerging worms
          g.wormPositions.forEach((wp, idx) => {
            const sub = clamp((wormT - idx * 0.16) / 0.65, 0, 1);
            drawStep1Worm(c2d, wp.x, wp.y, wp.key, wp.scale, sub);
          });

          // Laura crouching beside soil
          drawLaura(c2d, g.lauraX, g.lauraY, g.lauraScale, true);

          // Mustard water bucket
          const showPour = bucketPlaced && pourT > 0 && pourT < 0.85 ? Math.sin(pourT / 0.85 * Math.PI) : 0;
          const bx = bucketDrag ? bucketX : (bucketPlaced ? g.targetX - 18 : g.restBX);
          const by = bucketDrag ? bucketY : (bucketPlaced ? g.targetY : g.restBY + (state.phase === 'act' && !reducedMotion ? Math.sin(time * 3.5) * 3 : 0));
          drawBucket(c2d, bx, by, bucketTilt, showPour, true);

          // Prompt pill inside scene when act phase awaits drag
          if (state.phase === 'act' && !bucketPlaced) {
            drawPill(c2d, '拖到土上倒水', g.targetX, g.soilTop - (g.wide ? 76 : 62), 'rgba(255,253,248,0.95)', '#1f555c', '#1f555c');
          }

          drawCard(c2d, w, h, null);
        } else if (state.step === 2) {
          const layout = getWormLayout(2, state.worm, w, h);
          drawTrayBackdrop(c2d, w, h, layout);

          // Outside lens: soft segment lines so lens magnification shines
          drawZoomedWorm(c2d, layout, {
            grooveAlpha: 0.28,
            grooveWidth: 1.3,
            clitGlow: state.clitellumFound ? 1 : 0,
            showClitLabel: state.clitellumFound
          });

          // Draw magnifying glass if active or found
          const gx = lensX * w;
          const gy = lensY * h;
          if (state.phase !== 'guess') {
            drawMagnifier(c2d, layout, gx, gy, layout.lensR);
          }

          if (state.clitellumFound) {
            drawPill(c2d, '找到環帶了！', w / 2, layout.pillY, '#fff3db', '#b84b1e', '#f28b5a');
          } else if (s2HintTimer > 0) {
            drawPill(c2d, '再往嘴巴那邊找找看', w / 2, layout.pillY, '#fffdf8', '#1f555c', '#f2a28a');
          } else if (state.phase === 'act') {
            drawPill(c2d, '移放大鏡找，再點環帶', w / 2, layout.pillY, 'rgba(255,253,248,0.95)', '#1f555c', '#1f555c');
          }

          drawCard(c2d, w, h, null);
        } else {
          // Step 3: counting segments
          const layout = getWormLayout(3, state.worm, w, h);
          drawTrayBackdrop(c2d, w, h, layout);

          const shakeX = (flashTimer > 0 && !reducedMotion) ? Math.sin(time * 58) * 3.5 : 0;
          const finished = state.phase === 'result';

          drawZoomedWorm(c2d, layout, {
            grooveAlpha: 0.9,
            grooveWidth: 1.6,
            counted: state.counted,
            highlightCursor: (showCursor && state.phase === 'act') ? cursorIdx : -1,
            flash: flashIdx,
            clitGlow: finished ? 1 : 0,
            showNumbers: state.counted > 0,
            showClitLabel: true,
            shakeX
          });

          // Cue banner pill above worm
          if (warnTimer > 0 && warnText) {
            drawPill(c2d, warnText, w / 2, layout.pillY, '#ffece6', '#a8341c', '#e66e56');
          } else if (finished) {
            drawPill(c2d, `從嘴巴到環帶：${layout.count} 節`, w / 2, layout.pillY, '#fff3db', '#b84b1e', '#f28b5a');
          } else if (state.phase === 'act') {
            if (state.counted === layout.count) {
              drawPill(c2d, '點環帶停下來！', w / 2, layout.pillY, '#fff3db', '#b84b1e', '#f28b5a');
            } else if (state.counted > 0) {
              drawPill(c2d, `數到第 ${state.counted} 節`, w / 2, layout.pillY, '#e6f5f7', '#1f555c', '#1f555c');
            } else {
              drawPill(c2d, '點第 1 節開始數', w / 2, layout.pillY, 'rgba(255,253,248,0.95)', '#1f555c', '#1f555c');
            }
          }

          drawCard(c2d, w, h, finished ? state.worm : null);
        }

        drawSparkles(c2d);
      }

      // Interaction helpers
      function getPointerPos(e) {
        const rect = canvas.getBoundingClientRect();
        return { x: e.clientX - rect.left, y: e.clientY - rect.top };
      }

      function hitSegment(px, py, layout) {
        if (Math.abs(py - layout.wormY) > Math.max(40, layout.bodyR * 2.2)) return null;
        if (px >= layout.clitStart - 3 && px <= layout.clitEnd + 4) return 'clit';
        for (let i = 0; i < layout.count; i++) {
          if (px >= layout.segX[i] && px <= layout.segX[i + 1]) return i;
        }
        return null;
      }

      function triggerWarn(idx, msg) {
        flashIdx = idx;
        flashTimer = 0.55;
        warnText = msg;
        warnTimer = 1.6;
        playSound('warn');
      }

      function tryCountSegment(hit, isDragSwipe) {
        const layout = getWormLayout(3, state.worm, cw, ch);
        if (hit === 'clit') {
          if (state.counted >= layout.count) {
            finishStep3();
          } else {
            triggerWarn(-1, '要從嘴巴開始，一節一節數');
          }
          return;
        }
        if (typeof hit !== 'number') return;

        if (hit === state.counted) {
          state.counted = hit + 1;
          cursorIdx = Math.min(state.counted, layout.count);
          warnTimer = 0;
          playSound('click');
          addSparkles((layout.segX[hit] + layout.segX[hit + 1]) / 2, layout.wormY - layout.bodyR, 4);
        } else if (isDragSwipe && hit > state.counted && s3LastDragSeg === state.counted - 1) {
          // Catch up cleanly on rapid swipe starting sequentially
          state.counted = hit + 1;
          cursorIdx = Math.min(state.counted, layout.count);
          warnTimer = 0;
          playSound('click');
        } else if (hit > state.counted) {
          triggerWarn(hit, '要從嘴巴開始，一節一節數');
        }
      }

      // Pointer events
      canvas.addEventListener('pointerdown', (e) => {
        if (state.phase === 'guess') return;
        const pos = getPointerPos(e);
        try { canvas.setPointerCapture?.(e.pointerId); } catch (_) {}

        if (state.step === 1 && state.phase === 'act' && !bucketPlaced) {
          const g = getStep1Geo(cw, ch);
          const dist = Math.hypot(pos.x - g.restBX, pos.y - g.restBY);
          if (dist < 48) {
            bucketDrag = true;
            bucketX = pos.x;
            bucketY = pos.y;
          }
        } else if (state.step === 2 && state.phase === 'act') {
          const layout = getWormLayout(2, state.worm, cw, ch);
          lensDrag = true;
          lensDragMoved = false;
          lensStartX = pos.x;
          lensStartY = pos.y;
          // Jump lens smoothly to touch/click spot
          lensX = clamp(pos.x / cw, 0.08, 0.92);
          lensY = clamp(pos.y / ch, 0.25, 0.9);
          if (pos.x >= layout.clitStart - 6 && pos.x <= layout.clitEnd + 6 && Math.abs(pos.y - layout.wormY) <= 44) {
            // Wait until pointerup to confirm tap vs drag, handled smoothly
          }
        } else if (state.step === 3 && state.phase === 'act') {
          if (s3DemoActive) return;
          const layout = getWormLayout(3, state.worm, cw, ch);
          const hit = hitSegment(pos.x, pos.y, layout);
          s3Dragging = true;
          s3LastDragSeg = typeof hit === 'number' ? hit : -1;
          showCursor = false;
          if (hit !== null) {
            tryCountSegment(hit, false);
          }
        }
        render();
      }, { signal });

      canvas.addEventListener('pointermove', (e) => {
        if (state.phase === 'guess') return;
        const pos = getPointerPos(e);

        if (state.step === 1 && bucketDrag) {
          bucketX = clamp(pos.x, 30, cw - 30);
          bucketY = clamp(pos.y, 40, ch - 30);
          const g = getStep1Geo(cw, ch);
          bucketTilt = clamp((bucketX - g.restBX) / 140, 0, 0.45);
          render();
        } else if (state.step === 2 && lensDrag) {
          if (Math.hypot(pos.x - lensStartX, pos.y - lensStartY) > 6) lensDragMoved = true;
          lensX = clamp(pos.x / cw, 0.08, 0.92);
          lensY = clamp(pos.y / ch, 0.25, 0.9);
          render();
        } else if (state.step === 3 && s3Dragging && state.phase === 'act' && !s3DemoActive) {
          const layout = getWormLayout(3, state.worm, cw, ch);
          const hit = hitSegment(pos.x, pos.y, layout);
          if (typeof hit === 'number' && hit !== s3LastDragSeg) {
            if (hit === state.counted || (hit > state.counted && s3LastDragSeg === state.counted - 1)) {
              tryCountSegment(hit, true);
            }
            s3LastDragSeg = hit;
            render();
          }
        }
      }, { signal });

      function endPointer(e) {
        try { canvas.releasePointerCapture?.(e.pointerId); } catch (_) {}
        if (state.step === 1 && bucketDrag) {
          bucketDrag = false;
          const g = getStep1Geo(cw, ch);
          if (Math.hypot(bucketX - g.targetX, bucketY - g.soilTop) < 110 || bucketX > g.soilTop * 0.85 && bucketX > g.restBX + 45) {
            bucketPlaced = true;
            pourT = 0.01;
            wormT = 0;
            poppedCount = 0;
            bucketTilt = 0.95;
            playSound('pour');
          } else {
            bucketX = g.restBX;
            bucketY = g.restBY;
            bucketTilt = 0;
          }
          render();
        } else if (state.step === 2 && lensDrag) {
          lensDrag = false;
          const layout = getWormLayout(2, state.worm, cw, ch);
          const gx = lensX * cw;
          const gy = lensY * ch;
          const overClit = gx >= layout.clitStart - 8 && gx <= layout.clitEnd + 8 && Math.abs(gy - layout.wormY) <= layout.bodyR * 2.4;
          if (overClit) {
            finishStep2();
          } else if (!lensDragMoved && Math.abs(gy - layout.wormY) <= layout.bodyR * 2.4) {
            s2HintTimer = 1.6;
            playSound('click');
          }
          render();
        } else if (state.step === 3 && s3Dragging) {
          s3Dragging = false;
          s3LastDragSeg = -1;
        }
      }
      canvas.addEventListener('pointerup', endPointer, { signal });
      canvas.addEventListener('pointercancel', endPointer, { signal });

      // Button listeners
      tabBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          playSound('click');
          enterStep(Number(btn.dataset.step));
        }, { signal });
      });
      prevBtn.addEventListener('click', () => {
        if (state.step > 1) { playSound('click'); enterStep(state.step - 1); }
      }, { signal });
      nextBtn.addEventListener('click', () => {
        if (state.step < 3) { playSound('click'); enterStep(state.step + 1); }
      }, { signal });
      demoBtn.addEventListener('click', () => runDemo(), { signal });
      nextWormBtn.addEventListener('click', () => nextWorm(), { signal });
      retryBtn.addEventListener('click', () => retryStep(), { signal });
      muteBtn.addEventListener('click', () => toggleMute(), { signal });

      // Keyboard controls
      labEl.addEventListener('keydown', (e) => {
        const tag = e.target && e.target.tagName;
        const isBtn = tag === 'BUTTON';
        if (e.key === ' ' && !isBtn) {
          if (state.phase === 'act' || state.phase === 'result') {
            e.preventDefault();
            runDemo();
          }
          return;
        }
        if ((e.key === 'n' || e.key === 'N') && state.step === 3) {
          e.preventDefault();
          nextWorm();
          return;
        }
        if (state.phase !== 'act') return;
        if (state.step === 2) {
          const layout = getWormLayout(2, state.worm, cw, ch);
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            lensX = clamp(lensX - 0.04, 0.08, 0.92);
            lensY = layout.wormY / ch;
            render();
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            lensX = clamp(lensX + 0.04, 0.08, 0.92);
            lensY = layout.wormY / ch;
            render();
          } else if (e.key === 'Enter' && !isBtn) {
            e.preventDefault();
            const gx = lensX * cw;
            if (gx >= layout.clitStart - 12 && gx <= layout.clitEnd + 12) finishStep2();
            else { s2HintTimer = 1.6; playSound('click'); render(); }
          }
        } else if (state.step === 3) {
          const layout = getWormLayout(3, state.worm, cw, ch);
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            showCursor = true;
            cursorIdx = clamp(cursorIdx - 1, 0, layout.count);
            render();
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            showCursor = true;
            cursorIdx = clamp(cursorIdx + 1, 0, layout.count);
            render();
          } else if (e.key === 'Enter' && !isBtn) {
            e.preventDefault();
            showCursor = true;
            if (cursorIdx === layout.count) tryCountSegment('clit', false);
            else tryCountSegment(cursorIdx, false);
            render();
          }
        }
      }, { signal });

      // Tick animation loop via ctx.onTick ONLY
      function onTick(rawDt) {
        if (ctx.shot === 'poster') return;
        const dt = (typeof rawDt === 'number' && rawDt > 0 && rawDt < 0.25) ? rawDt : 0.016;
        time += dt;

        // Blink timer
        blinkTimer -= dt;
        if (isBlinking && blinkTimer <= 0) {
          isBlinking = false;
          blinkTimer = 2.8 + Math.random() * 2.2;
        } else if (!isBlinking && blinkTimer <= 0) {
          isBlinking = true;
          blinkTimer = 0.14;
        }

        // Decay timers
        if (flashTimer > 0) flashTimer = Math.max(0, flashTimer - dt);
        if (warnTimer > 0) warnTimer = Math.max(0, warnTimer - dt);
        if (s2HintTimer > 0) s2HintTimer = Math.max(0, s2HintTimer - dt);

        // Sparkles update
        for (let i = sparkles.length - 1; i >= 0; i--) {
          const sp = sparkles[i];
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          sp.vy += 40 * dt;
          sp.life -= dt;
          if (sp.life <= 0) sparkles.splice(i, 1);
        }

        // Step 1 demo glide
        if (state.step === 1 && s1DemoT >= 0) {
          const g = getStep1Geo(cw, ch);
          s1DemoT += dt;
          if (s1DemoT < 0.65) {
            const p = easeInOut(s1DemoT / 0.65);
            bucketDrag = true;
            bucketX = lerp(g.restBX, g.targetX - 18, p);
            bucketY = lerp(g.restBY, g.targetY, p);
            bucketTilt = lerp(0, 0.95, p);
          } else {
            bucketDrag = false;
            bucketPlaced = true;
            bucketTilt = 0.95;
            s1DemoT = -1;
            pourT = 0.01;
            playSound('pour');
            updateUI();
          }
        }

        // Step 1 pour & worm emergence
        if (state.step === 1 && bucketPlaced) {
          if (pourT < 1) {
            pourT = Math.min(1, pourT + dt * 0.72);
          }
          if (pourT > 0.35 && wormT < 1) {
            wormT = Math.min(1, wormT + dt * 0.68);
            const shouldPop = wormT > 0.7 ? 3 : wormT > 0.42 ? 2 : wormT > 0.12 ? 1 : 0;
            while (poppedCount < shouldPop) {
              poppedCount++;
              playSound('pop');
            }
          }
          if (wormT >= 1 && state.phase === 'act') {
            finishStep1();
          }
        }

        // Step 2 demo glide
        if (state.step === 2 && s2DemoT >= 0) {
          const layout = getWormLayout(2, state.worm, cw, ch);
          s2DemoT += dt;
          const dur = 1.25;
          const targetLX = ((layout.clitStart + layout.clitEnd) / 2) / cw;
          const targetLY = layout.wormY / ch;
          if (s2DemoT < dur) {
            const p = easeInOut(s2DemoT / dur);
            lensX = lerp(0.78, targetLX, p);
            lensY = lerp(0.62, targetLY, p);
          } else {
            lensX = targetLX;
            lensY = targetLY;
            s2DemoT = -1;
            finishStep2();
          }
        }

        // Step 3 demo counting
        if (state.step === 3 && s3DemoActive) {
          s3DemoTimer += dt;
          const layout = getWormLayout(3, state.worm, cw, ch);
          if (s3DemoTimer >= 0.11) {
            s3DemoTimer = 0;
            if (state.counted < layout.count) {
              tryCountSegment(state.counted, false);
            } else {
              s3DemoActive = false;
              finishStep3();
            }
          }
        }

        render();
      }

      // Responsive canvas sizing via ResizeObserver
      function resize() {
        const w = clamp(Math.floor(labEl.clientWidth - 24) || 320, 280, 776);
        const wide = w >= 560;
        labEl.classList.toggle('is-wide', wide);
        const ratio = wide ? 1.6 : 1.1;
        const h = clamp(Math.round(w / ratio), 240, 480);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        cw = w;
        ch = h;
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (state.step === 1 && !bucketDrag && !bucketPlaced) {
          const g = getStep1Geo(cw, ch);
          bucketX = g.restBX;
          bucketY = g.restBY;
        }
        render();
      }

      const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(() => resize()) : null;
      if (ro) ro.observe(labEl);

      // Poster shot preset
      if (ctx.shot === 'poster') {
        state.step = 1;
        state.phase = 'result';
        state.guess = 'worms';
        state.wormsUp = true;
        bucketPlaced = true;
        bucketTilt = 0.95;
        pourT = 1;
        wormT = 1;
        poppedCount = 3;
        time = 1.2;
      }

      resize();
      updateUI();
      render();

      const unsubTick = typeof ctx.onTick === 'function' ? ctx.onTick(onTick) : null;

      // Test hook API
      const api = {
        setStep(n) {
          enterStep(Number(n), false);
        },
        setParam(key, value) {
          if (key === 'step') { enterStep(Number(value), false); return; }
          if (key === 'guess') {
            state.guess = value;
            if (state.phase === 'guess') state.phase = 'act';
          } else if (key === 'phase') {
            state.phase = value;
          } else if (key === 'worm' && WORMS[value]) {
            state.worm = value;
            const idx = state.wormOrder.indexOf(value);
            if (idx >= 0) state.wormIndex = idx;
            state.counted = 0;
          } else if (key === 'wormsUp') {
            state.wormsUp = Boolean(value);
            if (state.wormsUp) { bucketPlaced = true; pourT = 1; wormT = 1; poppedCount = 3; bucketTilt = 0.95; }
          } else if (key === 'clitellumFound') {
            state.clitellumFound = Boolean(value);
            clitGlowT = state.clitellumFound ? 1 : 0;
          } else if (key === 'counted') {
            state.counted = clamp(Math.round(Number(value) || 0), 0, WORMS[state.worm]);
          }
          updateUI();
          render();
        },
        run() {
          runDemo();
        },
        state() {
          return {
            step: state.step,
            phase: state.phase,
            guess: state.guess,
            wormsUp: state.wormsUp,
            clitellumFound: state.clitellumFound,
            worm: state.worm,
            counted: state.counted,
            answer: currentAnswer()
          };
        }
      };
      (window.__labs ||= {})['A2_worm_count'] = api;

      function reset() {
        state.wormOrder = shuffle(WORM_KEYS);
        state.wormIndex = 0;
        state.worm = state.wormOrder[0];
        state.wormsUp = false;
        state.clitellumFound = false;
        state.counted = 0;
        enterStep(1, false);
      }

      function destroy() {
        if (ro) ro.disconnect();
        if (typeof unsubTick === 'function') unsubTick();
        if (localAudioCtx && typeof localAudioCtx.close === 'function') {
          localAudioCtx.close().catch(() => {});
          localAudioCtx = null;
        }
        if (window.__labs && window.__labs['A2_worm_count'] === api) {
          delete window.__labs['A2_worm_count'];
        }
      }

      return { reset, destroy };
    }
