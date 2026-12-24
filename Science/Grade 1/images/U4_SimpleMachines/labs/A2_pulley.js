export const css = ".lab{--lab-bg:#ffffff;--lab-soft:#f4f8f8;--lab-border:#d7e6e8;--lab-radius:14px;--lab-ink:#1f3436;--lab-muted:#5e7376;--lab-accent:#1f555c;--lab-accent-soft:#e6f5f7;--lab-warm:#f2a28a;--lab-font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;font-family:var(--lab-font);color:var(--lab-ink);background:var(--lab-bg);border:1px solid var(--lab-border);border-radius:var(--lab-radius);padding:12px;max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:10px;box-sizing:border-box;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;gap:8px;width:100%}.lab .ck-ui-tabs{display:flex;flex:1 1 auto;gap:6px;min-width:0}.lab .ck-ui-tab{flex:1 1 0;min-height:44px;min-width:0;display:flex;align-items:center;justify-content:center;white-space:nowrap}.lab .ck-ui-icon{flex:0 0 44px;width:44px;min-height:44px;display:flex;align-items:center;justify-content:center}.lab-stage{width:100%;border:1px solid var(--lab-border);border-radius:var(--lab-radius);background:#dff2fa;overflow:hidden;position:relative}.lab-canvas{display:block;width:100%;touch-action:none;user-select:none;-webkit-user-select:none}.lab-bottom{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:10px;align-items:stretch}.lab.is-narrow .lab-bottom{grid-template-columns:minmax(0,1fr)}.lab-msg,.lab-ctrl{background:var(--lab-soft);border:1px solid var(--lab-border);border-radius:var(--lab-radius);padding:12px;display:flex;flex-direction:column;gap:8px;min-width:0}.lab-prompt{margin:0;font-size:16px;line-height:1.45;font-weight:700;color:var(--lab-ink)}.lab-sub{margin:0;font-size:15px;line-height:1.45;color:var(--lab-ink)}.lab-quote{margin:0;padding:8px 10px;border-left:4px solid var(--lab-accent);background:var(--lab-accent-soft);border-radius:8px;font-size:15px;line-height:1.45;color:var(--lab-accent);font-weight:600}.lab-choices{display:flex;flex-wrap:wrap;gap:8px;margin-top:2px}.lab .ck-ui-choice{flex:1 1 118px;min-height:44px;display:flex;align-items:center;justify-content:center;gap:4px}.lab-ops{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-op{flex:1 1 110px;min-height:44px;display:flex;align-items:center;justify-content:center;gap:4px}.lab-sec{display:flex}.lab .ck-ui-sec{width:100%;min-height:44px;display:flex;align-items:center;justify-content:center}.lab .ck-ui-nav{display:flex;gap:8px;margin-top:auto;width:100%}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1 1 0;min-height:44px;display:flex;align-items:center;justify-content:center}.lab-badge-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.lab-chip{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:999px;background:var(--lab-bg);border:1px solid var(--lab-border);font-size:14px;font-weight:700;color:var(--lab-accent)}.lab-chip.is-good{background:#e5f6eb;border-color:#b7e2c7;color:#1f5c3a}.lab-chip.is-try{background:#fff1eb;border-color:#f4c6b8;color:#8c3d29}.lab [hidden]{display:none}";
export const html = "<div class=\"lab\" data-role=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 水井</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 乾草</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 滑輪組</button></div><button type=\"button\" class=\"ck-ui-icon\" data-role=\"mute\" aria-label=\"靜音\" aria-pressed=\"false\">🔊</button></div><div class=\"lab-stage\" data-role=\"stage\"><canvas class=\"lab-canvas\" data-role=\"canvas\" aria-label=\"滑輪互動實驗畫面\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-msg\" data-role=\"msg\" aria-live=\"polite\"></div><div class=\"lab-ctrl\" data-role=\"ctrl\"><div class=\"lab-ops\" data-role=\"ops\" hidden></div><div class=\"lab-sec\" data-role=\"sec\" hidden></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-role=\"prev\" disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-role=\"next\">下一步 →</button></div></div></div></div>";
const FONT_STACK = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
    const TAU = Math.PI * 2;

    const STEP_DATA = {
      1: {
        question: '萊恩把繩子往下拉，水桶會往哪裡走？',
        choices: [
          { id: 'up', label: '⬆️ 往上升' },
          { id: 'down', label: '⬇️ 往下沉' },
          { id: 'still', label: '😐 不會動' },
        ],
        correct: 'up',
        actText: '把繩子末端往下拖，或按「示範」。',
        winTitle: '猜對了！往下拉，水桶往上升！',
        missTitle: '其實是往上升！往下拉，水桶往上升。',
        finding: '滑輪改變了拉力的方向。',
        quote: '課本說：透過向下拉的方式，把物體向上抬高。',
      },
      2: {
        question: '哪一種方法比較容易把乾草送進閣樓？',
        choices: [
          { id: 'pulley', label: '🛞 用滑輪吊' },
          { id: 'ladder', label: '🙌 爬梯子抱' },
        ],
        correct: 'pulley',
        actText: '選一個方法，把乾草送進閣樓。',
        winTitle: '猜對了！用滑輪比較容易！',
        missTitle: '其實用滑輪比較容易！',
        finding: '站在地上往下拉，就能把乾草吊上去。',
        quote: '課本說：農夫利用滑輪把東西吊進閣樓。',
      },
      3: {
        question: '哪一組拉起石頭比較省力？',
        choices: [
          { id: 'two', label: '🛞🛞 兩個滑輪' },
          { id: 'one', label: '🛞 一個滑輪' },
        ],
        correct: 'two',
        actText: '分別往下拉兩組繩子，或按「示範」。',
        winTitle: '猜對了！兩個滑輪比較省力！',
        missTitle: '其實兩個滑輪比較省力！',
        finding: '拉的繩子變長，用的力氣變小。',
        quote: '課本說：兩個或更多的滑輪一起使用，能讓提起重物輕鬆許多。',
      },
    };

    function clamp(v, lo, hi) {
      return v < lo ? lo : v > hi ? hi : v;
    }

    function round2(v) {
      return Math.round(v * 100) / 100;
    }

    function round3(v) {
      return Math.round(v * 1000) / 1000;
    }

    function drawRoundRect(c, x, y, w, h, r) {
      const rr = Math.min(r, w / 2, h / 2);
      c.beginPath();
      c.moveTo(x + rr, y);
      c.arcTo(x + w, y, x + w, y + h, rr);
      c.arcTo(x + w, y + h, x, y + h, rr);
      c.arcTo(x, y + h, x, y, rr);
      c.arcTo(x, y, x + w, y, rr);
      c.closePath();
    }

    function makeAudio(ctxAudio) {
      let ac = null;
      let muted = Boolean(ctxAudio && ctxAudio.muted);
      let lastCreak = 0;
      let lastStep = 0;

      function ensureAC() {
        if (muted) return null;
        if (ctxAudio && (ctxAudio.ctx || ctxAudio.context)) {
          const ext = ctxAudio.ctx || ctxAudio.context;
          if (ext.state === 'suspended') ext.resume().catch(() => {});
          return ext;
        }
        if (!ac) {
          const Ctor = window.AudioContext || window.webkitAudioContext;
          if (!Ctor) return null;
          ac = new Ctor();
        }
        if (ac.state === 'suspended') ac.resume().catch(() => {});
        return ac;
      }

      function tone(f0, f1, dur, type, vol, delay) {
        const a = ensureAC();
        if (!a) return;
        const t0 = a.currentTime + (delay || 0);
        const osc = a.createOscillator();
        const g = a.createGain();
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(f0, t0);
        if (f1 !== f0) osc.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t0 + dur);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(vol || 0.12, t0 + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        osc.connect(g);
        g.connect(a.destination);
        osc.start(t0);
        osc.stop(t0 + dur + 0.02);
      }

      return {
        isMuted: () => muted,
        setMuted(v) {
          muted = Boolean(v);
          try {
            if (ctxAudio && typeof ctxAudio.setMuted === 'function') ctxAudio.setMuted(muted);
          } catch {}
        },
        toggle() {
          this.setMuted(!muted);
          return muted;
        },
        pop() {
          tone(360, 620, 0.08, 'sine', 0.11, 0);
        },
        oops() {
          tone(290, 220, 0.14, 'triangle', 0.08, 0);
        },
        chime() {
          tone(523, 523, 0.16, 'sine', 0.11, 0);
          tone(659, 659, 0.16, 'sine', 0.11, 0.09);
          tone(784, 784, 0.28, 'sine', 0.12, 0.18);
        },
        thud() {
          tone(145, 58, 0.14, 'sine', 0.14, 0);
        },
        creak() {
          const now = performance.now();
          if (now - lastCreak < 210) return;
          lastCreak = now;
          tone(510, 720, 0.075, 'triangle', 0.04, 0);
          tone(720, 480, 0.075, 'triangle', 0.035, 0.07);
        },
        step() {
          const now = performance.now();
          if (now - lastStep < 310) return;
          lastStep = now;
          tone(210, 140, 0.06, 'triangle', 0.07, 0);
        },
        splash() {
          const a = ensureAC();
          if (!a) return;
          const t0 = a.currentTime;
          const len = Math.floor(a.sampleRate * 0.24);
          const buf = a.createBuffer(1, len, a.sampleRate);
          const data = buf.getChannelData(0);
          for (let i = 0; i < len; i++) {
            data[i] = (Math.random() * 2 - 1) * (1 - i / len);
          }
          const src = a.createBufferSource();
          src.buffer = buf;
          const filt = a.createBiquadFilter();
          filt.type = 'bandpass';
          filt.frequency.setValueAtTime(920, t0);
          filt.frequency.exponentialRampToValueAtTime(280, t0 + 0.24);
          filt.Q.value = 1.6;
          const g = a.createGain();
          g.gain.setValueAtTime(0.18, t0);
          g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.24);
          src.connect(filt);
          filt.connect(g);
          g.connect(a.destination);
          src.start(t0);
          tone(440, 690, 0.09, 'sine', 0.07, 0.03);
          tone(580, 860, 0.08, 'sine', 0.06, 0.09);
        },
      };
    }

    export function mount(root, ctx) {
      const labEl = root.querySelector('[data-role="lab"]');
      const stageEl = root.querySelector('[data-role="stage"]');
      const canvas = root.querySelector('[data-role="canvas"]');
      const msgEl = root.querySelector('[data-role="msg"]');
      const opsEl = root.querySelector('[data-role="ops"]');
      const secEl = root.querySelector('[data-role="sec"]');
      const prevBtn = root.querySelector('[data-role="prev"]');
      const nextBtn = root.querySelector('[data-role="next"]');
      const muteBtn = root.querySelector('[data-role="mute"]');
      const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));

      const signal = ctx && ctx.signal ? ctx.signal : new AbortController().signal;
      const isPoster = Boolean(ctx && ctx.shot === 'poster');
      const sound = makeAudio(ctx && ctx.audio ? ctx.audio : null);
      const g = canvas.getContext('2d');

      const rmQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      let reducedMotion = rmQuery.matches;

      let W = 600;
      let H = 375;
      let dpr = 1;
      let destroyed = false;

      const S = {
        step: 1,
        phase: 'guess',
        time: 0,
        guesses: { 1: null, 2: null, 3: null },
        p1: {
          rope: 0,
          angle: 0,
          splashed: false,
          reachedTop: false,
          dragging: false,
          demo: false,
          latch: false,
          creakT: 0,
          splashT: 0,
          grabOffset: 0,
        },
        p2: {
          method: null,
          prog: 0,
          angle: 0,
          loadInLoft: false,
          ladderDone: false,
          pulleyDone: false,
          dragging: false,
          demo: false,
          grabOffset: 0,
        },
        p3: {
          pulleyCount: 1,
          r: { 1: 0, 2: 0 },
          done: { 1: false, 2: false },
          ang: { f1: 0, f2: 0, m2: 0 },
          draggingSide: null,
          demoSide: null,
          grabOffset: 0,
        },
        sparkles: [],
        hoverCursor: 'default',
      };

      const layoutCache = {
        s1: null,
        s2: null,
        s3: null,
      };

      function syncPosterState() {
        S.step = 1;
        S.phase = 'result';
        S.time = 1.6;
        S.guesses[1] = 'up';
        S.p1.rope = 0.78;
        S.p1.angle = 0.78 * 5.2;
        S.p1.splashed = true;
        S.p1.reachedTop = true;
        S.p1.latch = true;
        S.p1.splashT = 0.35;
        S.p1.creakT = 0.5;
        spawnSparkles(0.45, 0.38, 10);
      }

      function spawnSparkles(nx, ny, count) {
        if (reducedMotion && !isPoster) return;
        for (let i = 0; i < count; i++) {
          const ang = (TAU * i) / count + Math.random() * 0.4;
          const spd = 22 + Math.random() * 38;
          S.sparkles.push({
            x: nx * W,
            y: ny * H,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 16,
            life: 0.7 + Math.random() * 0.35,
            maxLife: 1.0,
            size: 5 + Math.random() * 4,
          });
        }
      }

      function getEffortHands() {
        if (S.step === 1) return S.phase === 'guess' ? 0 : 3;
        if (S.step === 2) {
          if (S.p2.method === 'ladder') return 5;
          if (S.p2.method === 'pulley') return 3;
          return 0;
        }
        return S.p3.pulleyCount === 2 ? 2 : 4;
      }

      function getState() {
        const step = S.step;
        const bucketHeight = round3(S.p1.rope);
        const ropePulled = step === 1
          ? bucketHeight
          : step === 2
            ? (S.p2.method === 'pulley' ? round3(S.p2.prog) : 0)
            : round3(S.p3.pulleyCount === 2 ? S.p3.r[2] / 4 : S.p3.r[1] / 2);

        const ropeLength = step === 3
          ? round2(S.p3.r[S.p3.pulleyCount])
          : step === 1
            ? round2(S.p1.rope * 2)
            : round2(S.p2.prog * 2);

        const loadRise = step === 3
          ? (S.p3.pulleyCount === 2 ? ropeLength / 2 : ropeLength)
          : ropeLength;

        return {
          step,
          phase: S.phase,
          ropePulled,
          bucketHeight,
          method: S.p2.method,
          loadInLoft: S.p2.loadInLoft,
          pulleyCount: S.p3.pulleyCount,
          effortHands: getEffortHands(),
          ropeLength,
          loadRise,
        };
      }

      function resetStepData(step) {
        S.guesses[step] = null;
        S.sparkles = [];
        if (step === 1) {
          S.p1.rope = 0;
          S.p1.angle = 0;
          S.p1.splashed = false;
          S.p1.reachedTop = false;
          S.p1.dragging = false;
          S.p1.demo = false;
          S.p1.latch = false;
          S.p1.creakT = 0;
          S.p1.splashT = 0;
        } else if (step === 2) {
          S.p2.method = null;
          S.p2.prog = 0;
          S.p2.angle = 0;
          S.p2.loadInLoft = false;
          S.p2.ladderDone = false;
          S.p2.pulleyDone = false;
          S.p2.dragging = false;
          S.p2.demo = false;
        } else {
          S.p3.pulleyCount = 1;
          S.p3.r[1] = 0;
          S.p3.r[2] = 0;
          S.p3.done[1] = false;
          S.p3.done[2] = false;
          S.p3.ang.f1 = 0;
          S.p3.ang.f2 = 0;
          S.p3.ang.m2 = 0;
          S.p3.draggingSide = null;
          S.p3.demoSide = null;
        }
      }

      function setStep(n, silent) {
        const next = clamp(parseInt(n, 10) || 1, 1, 3);
        S.step = next;
        S.phase = S.guesses[next] ? (isStepDone(next) ? 'result' : 'act') : 'guess';
        S.p1.dragging = false;
        S.p1.demo = false;
        S.p2.dragging = false;
        S.p2.demo = false;
        S.p3.draggingSide = null;
        S.p3.demoSide = null;
        if (!silent) sound.pop();
        renderUI();
        draw();
      }

      function isStepDone(step) {
        if (step === 1) return S.p1.reachedTop;
        if (step === 2) return S.p2.pulleyDone;
        return S.p3.done[1] && S.p3.done[2];
      }

      function updateMuteUI() {
        const m = sound.isMuted();
        muteBtn.textContent = m ? '🔇' : '🔊';
        muteBtn.setAttribute('aria-pressed', String(m));
        muteBtn.setAttribute('aria-label', m ? '開啟聲音' : '靜音');
      }

      function escapeHtml(str) {
        return String(str)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');
      }

      function renderUI() {
        for (const btn of tabBtns) {
          const idx = Number(btn.getAttribute('data-step'));
          const active = idx === S.step;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', String(active));
        }

        prevBtn.disabled = S.step <= 1;
        nextBtn.disabled = S.step >= 3;

        const data = STEP_DATA[S.step];
        const guess = S.guesses[S.step];

        if (S.phase === 'guess') {
          let choicesHtml = '';
          for (const ch of data.choices) {
            const sel = guess === ch.id ? ' is-selected' : '';
            choicesHtml += `<button type="button" class="ck-ui-choice${sel}" data-guess="${escapeHtml(ch.id)}">${escapeHtml(ch.label)}</button>`;
          }
          msgEl.innerHTML =
            `<p class="lab-prompt">${escapeHtml(data.question)}</p>` +
            `<div class="lab-choices">${choicesHtml}</div>`;
          opsEl.hidden = true;
          opsEl.innerHTML = '';
          secEl.hidden = true;
          secEl.innerHTML = '';
          return;
        }

        if (S.phase === 'act') {
          let prompt = data.actText;
          let extra = '';
          if (S.step === 2) {
            if (S.p2.method === 'ladder') {
              if (S.p2.ladderDone) {
                prompt = '用 5 隻小手，又慢又晃。';
                extra = '<p class="lab-sub">再試試「🛞 用滑輪吊上去」吧！</p>';
              } else {
                prompt = '萊恩正抱著乾草爬梯子。';
                extra = '<p class="lab-sub">也可以按「示範」看一次。</p>';
              }
            } else if (S.p2.method === 'pulley') {
              prompt = '把繩子往下拉，或按「示範」。';
            }
          } else if (S.step === 3) {
            if (S.p3.done[1] && !S.p3.done[2]) {
              prompt = '左邊拉好了！再拉右邊兩個滑輪。';
            } else if (!S.p3.done[1] && S.p3.done[2]) {
              prompt = '右邊拉好了！再拉左邊一個滑輪。';
            }
          }
          const badge = guess === data.correct
            ? '<div class="lab-badge-row"><span class="lab-chip is-good">你猜得很棒，動手試試看！</span></div>'
            : '<div class="lab-badge-row"><span class="lab-chip is-try">動手試試看，答案就在裡面！</span></div>';
          msgEl.innerHTML = `${badge}<p class="lab-prompt">${escapeHtml(prompt)}</p>${extra}`;
        } else {
          const right = guess === data.correct;
          const headline = right ? data.winTitle : data.missTitle;
          const chipCls = right ? 'is-good' : 'is-try';
          const chipText = right ? '猜對了' : '看看結果';
          msgEl.innerHTML =
            `<div class="lab-badge-row"><span class="lab-chip ${chipCls}">${chipText}</span></div>` +
            `<p class="lab-prompt">${escapeHtml(headline)}</p>` +
            `<p class="lab-sub">${escapeHtml(data.finding)}</p>` +
            `<p class="lab-quote">${escapeHtml(data.quote)}</p>`;
        }

        let opsHtml = '';
        if (S.step === 1) {
          opsHtml = '<button type="button" class="ck-ui-op" data-op="demo">示範</button>';
        } else if (S.step === 2) {
          const onL = S.p2.method === 'ladder' ? ' is-on' : '';
          const onP = S.p2.method === 'pulley' ? ' is-on' : '';
          opsHtml =
            `<button type="button" class="ck-ui-op${onL}" data-op="method-ladder">爬梯子抱</button>` +
            `<button type="button" class="ck-ui-op${onP}" data-op="method-pulley">用滑輪吊</button>` +
            `<button type="button" class="ck-ui-op" data-op="demo">示範</button>`;
        } else {
          const on1 = S.p3.pulleyCount === 1 ? ' is-on' : '';
          const on2 = S.p3.pulleyCount === 2 ? ' is-on' : '';
          opsHtml =
            `<button type="button" class="ck-ui-op${on1}" data-op="p3-1">一個滑輪</button>` +
            `<button type="button" class="ck-ui-op${on2}" data-op="p3-2">兩個滑輪</button>` +
            `<button type="button" class="ck-ui-op" data-op="demo">示範</button>`;
        }
        opsEl.innerHTML = opsHtml;
        opsEl.hidden = false;

        secEl.innerHTML = '<button type="button" class="ck-ui-sec" data-op="retry">再試一次</button>';
        secEl.hidden = false;
      }

      function setStep1Rope(val, fromUserDragOrDemo) {
        const prev = S.p1.rope;
        const next = clamp(val, 0, 1);
        const delta = next - prev;
        S.p1.rope = next;
        const grooveR = layoutCache.s1 ? layoutCache.s1.grooveR : 28;
        const travel = layoutCache.s1 ? layoutCache.s1.travel : 90;
        S.p1.angle += (delta * travel) / Math.max(12, grooveR);

        if (delta > 0.002) {
          S.p1.creakT = 0.25;
          if (fromUserDragOrDemo) sound.creak();
        }
        if (prev < 0.72 && next >= 0.72 && !S.p1.splashed) {
          S.p1.splashed = true;
          S.p1.splashT = 0.9;
          if (fromUserDragOrDemo) sound.splash();
        }
        if (next < 0.5) {
          S.p1.splashed = false;
        }
        if (next >= 0.93 && !S.p1.reachedTop) {
          S.p1.reachedTop = true;
          S.p1.latch = true;
          S.phase = 'result';
          if (fromUserDragOrDemo) sound.chime();
          spawnSparkles(0.38, 0.36, 12);
          renderUI();
        }
      }

      function setStep3Rope(side, val, fromUser) {
        const maxR = side === 2 ? 4 : 2;
        const prev = S.p3.r[side];
        const next = clamp(val, 0, maxR);
        const delta = next - prev;
        S.p3.r[side] = next;

        const l3 = layoutCache.s3;
        const gridPx = l3 ? l3.gridPx : 36;
        const gR = l3 ? l3.grooveR : 14;
        const dPx = delta * gridPx;

        if (side === 1) {
          S.p3.ang.f1 += dPx / Math.max(10, gR);
        } else {
          S.p3.ang.f2 += dPx / Math.max(10, gR);
          S.p3.ang.m2 -= (dPx * 0.5) / Math.max(10, gR);
        }

        if (delta > 0.005 && fromUser) sound.creak();

        if (next >= maxR - 0.04 && !S.p3.done[side]) {
          S.p3.r[side] = maxR;
          S.p3.done[side] = true;
          if (fromUser) sound.chime();
          spawnSparkles(side === 1 ? 0.25 : 0.75, 0.38, 10);
          if (S.p3.done[1] && S.p3.done[2]) {
            S.phase = 'result';
            spawnSparkles(0.5, 0.28, 14);
          }
          renderUI();
        }
      }

      function selectMethod2(method, autoStart) {
        S.p2.method = method;
        S.p2.prog = 0;
        S.p2.loadInLoft = false;
        S.p2.dragging = false;
        S.p2.demo = Boolean(autoStart);
        if (method === 'ladder') {
          S.p2.ladderDone = false;
          if (autoStart) sound.step();
        } else {
          sound.pop();
        }
        renderUI();
      }

      function triggerDemo() {
        if (S.phase === 'guess') {
          S.guesses[S.step] = STEP_DATA[S.step].correct;
          S.phase = 'act';
          renderUI();
        }

        if (S.step === 1) {
          if (S.p1.rope >= 0.92) {
            S.p1.rope = 0;
            S.p1.splashed = false;
            S.p1.reachedTop = false;
            S.p1.latch = false;
          }
          S.p1.dragging = false;
          S.p1.demo = true;
          S.p1.latch = true;
          sound.pop();
        } else if (S.step === 2) {
          if (!S.p2.method) {
            S.p2.method = 'pulley';
          }
          if (S.p2.prog >= 0.96) {
            S.p2.prog = 0;
            S.p2.loadInLoft = false;
          }
          S.p2.dragging = false;
          S.p2.demo = true;
          renderUI();
        } else {
          let targetSide = S.p3.pulleyCount;
          if (S.p3.done[targetSide] && !S.p3.done[targetSide === 1 ? 2 : 1]) {
            targetSide = targetSide === 1 ? 2 : 1;
            S.p3.pulleyCount = targetSide;
          } else if (S.p3.r[targetSide] >= (targetSide === 2 ? 3.95 : 1.95)) {
            S.p3.r[targetSide] = 0;
            S.p3.done[targetSide] = false;
          }
          S.p3.draggingSide = null;
          S.p3.demoSide = targetSide;
          renderUI();
        }
      }

      function resize() {
        const rect = stageEl.getBoundingClientRect();
        const cw = Math.max(240, Math.round(rect.width || labEl.clientWidth || 600));
        const isNarrow = (labEl.clientWidth || cw) < 560;
        labEl.classList.toggle('is-narrow', isNarrow);
        const ratio = isNarrow ? 1.1 : 1.6;
        const ch = clamp(Math.round(cw / ratio), 240, 480);

        W = cw;
        H = ch;
        dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
        canvas.style.width = `${W}px`;
        canvas.style.height = `${H}px`;
        draw();
      }

      function computeStep1Layout() {
        const groundY = Math.round(H * 0.77);
        const wellW = Math.round(clamp(W * 0.25, 84, 134));
        const wellCx = Math.round(clamp(W * 0.34, wellW * 0.5 + 34, W * 0.40));
        const wellHalf = wellW / 2;
        const wallH = Math.round(clamp(H * 0.14, 42, 64));
        const rimY = groundY - wallH;
        const shaftBottomY = Math.min(H - 14, groundY + Math.round(clamp(H * 0.08, 22, 34)));
        const grooveR = Math.round(wellHalf * 0.56 + 4);
        const R = Math.round(grooveR * 1.24);
        const pulleyCx = wellCx + grooveR;
        const pulleyCy = Math.round(clamp(H * 0.27, 74, 118));
        const bucketW = Math.round(clamp(wellW * 0.44, 38, 56));
        const bucketH = Math.round(clamp(H * 0.088, 26, 38));
        const bucketBottomLow = shaftBottomY - 6;
        const bucketBottomHigh = rimY - Math.round(clamp(H * 0.055, 16, 26));
        const travel = Math.max(46, Math.min(bucketBottomLow - bucketBottomHigh, groundY - 22 - (pulleyCy + R + 16)));
        const handHighY = pulleyCy + R + 14;
        const ropePullX = pulleyCx + grooveR;
        const ryanX = Math.min(W - 40, ropePullX + Math.round(clamp(W * 0.095, 34, 54)));
        return {
          groundY,
          wellW,
          wellCx,
          wellHalf,
          wallH,
          rimY,
          shaftBottomY,
          grooveR,
          R,
          pulleyCx,
          pulleyCy,
          bucketW,
          bucketH,
          bucketBottomLow,
          travel,
          handHighY,
          ropePullX,
          ryanX,
          bucketX: wellCx,
        };
      }

      function computeStep2Layout() {
        const groundY = Math.round(H * 0.80);
        const barnX = Math.round(clamp(W * 0.04, 10, 28));
        const barnW = Math.round(clamp(W * 0.44, 134, 290));
        const barnH = Math.round(clamp(H * 0.54, 152, 240));
        const barnTopY = groundY - barnH;
        const barnRight = barnX + barnW;
        const loftW = Math.round(barnW * 0.30);
        const loftH = Math.round(barnH * 0.27);
        const loftX = barnRight - loftW - Math.round(barnW * 0.09);
        const loftSillY = barnTopY + Math.round(barnH * 0.44);
        const loftTopY = loftSillY - loftH;
        const beamY = loftTopY - Math.round(clamp(H * 0.06, 16, 24));
        const grooveR = Math.round(clamp(W * 0.04, 14, 22));
        const R = Math.round(grooveR * 1.25);
        const hayX = barnRight + grooveR + Math.round(clamp(W * 0.025, 10, 20));
        const pulleyCx = hayX + grooveR;
        const pulleyCy = beamY + R + 12;
        const ropePullX = pulleyCx + grooveR;
        const beamTipX = pulleyCx + R + 10;
        const hayW = Math.round(clamp(W * 0.11, 42, 62));
        const hayH = Math.round(hayW * 0.72);
        const hayLowY = groundY - hayH / 2;
        const hayHighY = loftSillY - hayH * 0.42;
        const travel = Math.max(54, hayLowY - hayHighY);
        const handHighY = pulleyCy + R + 16;
        const ryanX = Math.min(W - 36, ropePullX + Math.round(clamp(W * 0.10, 34, 58)));
        const ladderBotX = barnRight + Math.round(clamp(W * 0.13, 42, 74));
        const ladderTopX = loftX + loftW * 0.52;
        return {
          groundY,
          barnX,
          barnW,
          barnH,
          barnTopY,
          barnRight,
          loftX,
          loftW,
          loftH,
          loftTopY,
          loftSillY,
          beamY,
          beamTipX,
          grooveR,
          R,
          pulleyCx,
          pulleyCy,
          hayX,
          ropePullX,
          hayW,
          hayH,
          hayLowY,
          hayHighY,
          travel,
          handHighY,
          ryanX,
          ladderBotX,
          ladderTopX,
        };
      }

      function computeStep3Layout() {
        const groundY = Math.round(H - clamp(H * 0.10, 28, 44));
        const beamY = Math.round(clamp(H * 0.21, 64, 92));
        const grooveR = Math.round(clamp(W * 0.036, 12, 22));
        const R = Math.round(grooveR * 1.25);
        const fy = beamY + R + 8;
        const handleTopY = fy + R + 8;
        const maxPullPx = Math.max(100, groundY - 22 - handleTopY);
        const gridPx = Math.min(54, Math.max(25, Math.floor(maxPullPx / 4)));
        const stoneW = Math.round(clamp(W * 0.125, 42, 74));
        const stoneH = Math.round(clamp(gridPx * 0.9, 26, 46));
        const hookGap = R + 10;
        const rulerW = Math.round(clamp(W * 0.075, 25, 36));
        const half = W * 0.5;

        const leftSpan = stoneW * 0.5 + grooveR * 2 + 14 + rulerW;
        const fx1 = Math.round(half * 0.5 - leftSpan * 0.5 + stoneW * 0.5 + grooveR);
        const stone1X = fx1 - grooveR;
        const rope1X = fx1 + grooveR;
        const ruler1X = rope1X + Math.round(clamp(W * 0.032, 12, 20));

        const rightSpan = stoneW * 0.5 + grooveR * 3 + 14 + rulerW;
        const mx2 = Math.round(half + half * 0.5 - rightSpan * 0.5 + stoneW * 0.5);
        const fx2 = mx2 + grooveR * 2;
        const anchor2X = mx2 - grooveR;
        const strand2X = mx2 + grooveR;
        const rope2X = fx2 + grooveR;
        const ruler2X = rope2X + Math.round(clamp(W * 0.032, 12, 20));

        return {
          groundY,
          beamY,
          grooveR,
          R,
          fy,
          handleTopY,
          gridPx,
          stoneW,
          stoneH,
          hookGap,
          rulerW,
          half,
          fx1,
          stone1X,
          rope1X,
          ruler1X,
          mx2,
          fx2,
          anchor2X,
          strand2X,
          rope2X,
          ruler2X,
        };
      }

      function drawBackground(groundY, isBarn) {
        const sky = g.createLinearGradient(0, 0, 0, groundY);
        sky.addColorStop(0, '#b5e3f6');
        sky.addColorStop(0.65, '#e2f4fb');
        sky.addColorStop(1, '#fff5e3');
        g.fillStyle = sky;
        g.fillRect(0, 0, W, groundY + 4);

        const sunX = isBarn ? W * 0.87 : W * 0.84;
        const sunY = H * 0.16;
        const sunR = Math.round(clamp(H * 0.075, 18, 28));
        const sunGlow = g.createRadialGradient(sunX, sunY, sunR * 0.4, sunX, sunY, sunR * 2.2);
        sunGlow.addColorStop(0, 'rgba(255, 240, 173, 0.95)');
        sunGlow.addColorStop(0.5, 'rgba(255, 232, 150, 0.35)');
        sunGlow.addColorStop(1, 'rgba(255, 232, 150, 0)');
        g.fillStyle = sunGlow;
        g.beginPath();
        g.arc(sunX, sunY, sunR * 2.2, 0, TAU);
        g.fill();
        g.fillStyle = '#ffe58f';
        g.beginPath();
        g.arc(sunX, sunY, sunR, 0, TAU);
        g.fill();

        const drift = isPoster ? 0 : S.time * 7;
        drawCloud(((W * 0.16 + drift) % (W + 120)) - 60, H * 0.15, clamp(W * 0.075, 28, 44));
        drawCloud(((W * 0.62 + drift * 0.7) % (W + 120)) - 60, H * 0.22, clamp(W * 0.06, 22, 34));

        g.fillStyle = '#b9d8ad';
        g.beginPath();
        g.moveTo(0, groundY);
        g.quadraticCurveTo(W * 0.22, groundY - H * 0.16, W * 0.52, groundY - H * 0.05);
        g.quadraticCurveTo(W * 0.78, groundY - H * 0.17, W, groundY - H * 0.04);
        g.lineTo(W, groundY + 4);
        g.closePath();
        g.fill();

        g.fillStyle = '#9fc78e';
        g.beginPath();
        g.moveTo(0, groundY - H * 0.02);
        g.quadraticCurveTo(W * 0.35, groundY - H * 0.10, W * 0.68, groundY - H * 0.03);
        g.quadraticCurveTo(W * 0.88, groundY - H * 0.08, W, groundY - H * 0.02);
        g.lineTo(W, groundY + 4);
        g.closePath();
        g.fill();

        drawFence(groundY - 2);

        const grass = g.createLinearGradient(0, groundY, 0, H);
        grass.addColorStop(0, '#88c16c');
        grass.addColorStop(0.5, '#6ca956');
        grass.addColorStop(1, '#588f46');
        g.fillStyle = grass;
        g.fillRect(0, groundY, W, H - groundY);

        g.strokeStyle = '#a3d485';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(0, groundY + 1);
        g.lineTo(W, groundY + 1);
        g.stroke();

        const sway = reducedMotion ? 0 : Math.sin(S.time * 2.1) * 2.4;
        g.strokeStyle = '#4e823d';
        g.lineWidth = 2;
        g.lineCap = 'round';
        for (let i = 0; i < 8; i++) {
          const gx = W * (0.06 + i * 0.125);
          const gy = groundY + 8 + (i % 2) * 8;
          g.beginPath();
          g.moveTo(gx, gy);
          g.quadraticCurveTo(gx - 3 + sway, gy - 7, gx - 5 + sway, gy - 11);
          g.moveTo(gx, gy);
          g.quadraticCurveTo(gx + 3 + sway, gy - 8, gx + 6 + sway, gy - 12);
          g.stroke();
        }
      }

      function drawCloud(x, y, s) {
        g.save();
        g.fillStyle = 'rgba(255, 255, 255, 0.88)';
        g.beginPath();
        g.arc(x, y, s * 0.52, 0, TAU);
        g.arc(x + s * 0.48, y - s * 0.18, s * 0.62, 0, TAU);
        g.arc(x + s * 1.0, y, s * 0.48, 0, TAU);
        g.closePath();
        g.fill();
        g.restore();
      }

      function drawFence(groundY) {
        g.save();
        g.fillStyle = '#c8a27a';
        g.strokeStyle = '#9c7853';
        g.lineWidth = 1;
        const postH = Math.round(clamp(H * 0.085, 24, 34));
        g.fillRect(0, groundY - postH * 0.72, W, 4);
        g.fillRect(0, groundY - postH * 0.34, W, 4);
        for (let x = 18; x < W; x += Math.round(clamp(W * 0.11, 40, 62))) {
          g.fillRect(x, groundY - postH, 7, postH);
          g.strokeRect(x, groundY - postH, 7, postH);
        }
        g.restore();
      }

      function drawEffortBar() {
        const hands = getEffortHands();
        const padX = 10;
        const pillY = 8;
        const pillH = 30;
        g.save();
        g.font = `700 15px ${FONT_STACK}`;
        const label = '力氣';
        const lw = g.measureText(label).width;
        const handStep = 21;
        const pillW = padX * 2 + lw + 8 + handStep * 5;
        drawRoundRect(g, 8, pillY, pillW, pillH, 15);
        g.fillStyle = 'rgba(255, 255, 255, 0.94)';
        g.fill();
        g.strokeStyle = '#d0e2e5';
        g.lineWidth = 1.5;
        g.stroke();

        g.fillStyle = '#1f3436';
        g.textAlign = 'left';
        g.textBaseline = 'middle';
        g.fillText(label, 8 + padX, pillY + pillH / 2 + 1);

        const hx0 = 8 + padX + lw + 15;
        g.textAlign = 'center';
        g.font = `700 16px ${FONT_STACK}`;
        for (let i = 0; i < 5; i++) {
          g.globalAlpha = i < hands ? 1 : 0.2;
          g.fillText('✋', hx0 + i * handStep, pillY + pillH / 2 + 1);
        }
        g.restore();
      }

      function drawRopeSeg(x1, y1, x2, y2, w) {
        g.save();
        g.lineCap = 'round';
        g.strokeStyle = '#8b6334';
        g.lineWidth = w + 1.8;
        g.beginPath();
        g.moveTo(x1, y1);
        g.lineTo(x2, y2);
        g.stroke();
        g.strokeStyle = '#e5c185';
        g.lineWidth = w;
        g.beginPath();
        g.moveTo(x1, y1);
        g.lineTo(x2, y2);
        g.stroke();
        g.setLineDash([4, 5]);
        g.strokeStyle = '#b98d4f';
        g.lineWidth = Math.max(1.2, w * 0.35);
        g.beginPath();
        g.moveTo(x1, y1);
        g.lineTo(x2, y2);
        g.stroke();
        g.restore();
      }

      function drawPulleyBack(cx, cy, R, grooveR, mountMode, anchorY) {
        g.save();
        g.fillStyle = 'rgba(30, 45, 50, 0.18)';
        g.beginPath();
        g.arc(cx + 2, cy + 3, R, 0, TAU);
        g.fill();

        const rimG = g.createRadialGradient(cx - R * 0.25, cy - R * 0.25, R * 0.2, cx, cy, R);
        rimG.addColorStop(0, '#c89b6e');
        rimG.addColorStop(0.75, '#8e6238');
        rimG.addColorStop(1, '#603f22');
        g.fillStyle = rimG;
        g.beginPath();
        g.arc(cx, cy, R, 0, TAU);
        g.fill();

        g.fillStyle = '#4a311a';
        g.beginPath();
        g.arc(cx, cy, grooveR + 3.2, 0, TAU);
        g.fill();

        if (mountMode === 'top') {
          g.strokeStyle = '#53646a';
          g.lineWidth = 4;
          g.lineCap = 'round';
          g.beginPath();
          g.moveTo(cx, anchorY);
          g.lineTo(cx, cy - R * 0.35);
          g.stroke();
        }
        g.restore();
      }

      function drawPulleyRopeArc(cx, cy, grooveR, startAng, endAng, anticlockwise, ropeW) {
        g.save();
        g.strokeStyle = '#8b6334';
        g.lineWidth = ropeW + 1.8;
        g.beginPath();
        g.arc(cx, cy, grooveR, startAng, endAng, anticlockwise);
        g.stroke();
        g.strokeStyle = '#e5c185';
        g.lineWidth = ropeW;
        g.beginPath();
        g.arc(cx, cy, grooveR, startAng, endAng, anticlockwise);
        g.stroke();
        g.setLineDash([4, 5]);
        g.strokeStyle = '#b98d4f';
        g.lineWidth = Math.max(1.2, ropeW * 0.35);
        g.beginPath();
        g.arc(cx, cy, grooveR, startAng, endAng, anticlockwise);
        g.stroke();
        g.restore();
      }

      function drawPulleyFront(cx, cy, grooveR, angle, mountMode, anchorY, ropeW) {
        const innerR = Math.max(6, grooveR - ropeW * 0.55);
        g.save();
        g.translate(cx, cy);
        g.rotate(angle);

        const faceG = g.createRadialGradient(-innerR * 0.25, -innerR * 0.25, 2, 0, 0, innerR);
        faceG.addColorStop(0, '#f3d7ad');
        faceG.addColorStop(0.75, '#c48d53');
        faceG.addColorStop(1, '#946233');
        g.fillStyle = faceG;
        g.beginPath();
        g.arc(0, 0, innerR, 0, TAU);
        g.fill();

        g.strokeStyle = '#6f4824';
        g.lineWidth = Math.max(2, innerR * 0.16);
        for (let i = 0; i < 4; i++) {
          const a = (i * Math.PI) / 2;
          g.beginPath();
          g.moveTo(0, 0);
          g.lineTo(Math.cos(a) * (innerR - 1), Math.sin(a) * (innerR - 1));
          g.stroke();
        }
        g.fillStyle = '#e96d51';
        g.beginPath();
        g.arc(innerR * 0.62, 0, Math.max(2.6, innerR * 0.18), 0, TAU);
        g.fill();
        g.restore();

        g.save();
        g.strokeStyle = '#53646a';
        g.lineWidth = 4.2;
        g.lineCap = 'round';
        if (mountMode === 'top') {
          g.beginPath();
          g.moveTo(cx, anchorY);
          g.lineTo(cx, cy);
          g.stroke();
        } else if (mountMode === 'bottom') {
          g.beginPath();
          g.moveTo(cx, cy);
          g.lineTo(cx, anchorY);
          g.stroke();
        }

        const pinG = g.createRadialGradient(cx - 1.5, cy - 1.5, 0.5, cx, cy, 5.2);
        pinG.addColorStop(0, '#eef3f5');
        pinG.addColorStop(1, '#4f6066');
        g.fillStyle = pinG;
        g.beginPath();
        g.arc(cx, cy, Math.max(3.6, grooveR * 0.22), 0, TAU);
        g.fill();
        g.strokeStyle = '#2d3b40';
        g.lineWidth = 1;
        g.stroke();
        g.restore();
      }

      function drawRopeHandle(x, y, active, pulse) {
        g.save();
        if (pulse && !reducedMotion) {
          const a = 0.28 + Math.sin(S.time * 5) * 0.18;
          g.fillStyle = `rgba(242, 162, 138, ${a.toFixed(2)})`;
          g.beginPath();
          g.arc(x, y, 22, 0, TAU);
          g.fill();
        } else if (active) {
          g.fillStyle = 'rgba(31, 85, 92, 0.20)';
          g.beginPath();
          g.arc(x, y, 20, 0, TAU);
          g.fill();
        }

        drawRoundRect(g, x - 14, y - 8, 28, 16, 8);
        const hg = g.createLinearGradient(x, y - 8, x, y + 8);
        hg.addColorStop(0, active ? '#f6a488' : '#e87d5f');
        hg.addColorStop(1, '#c55033');
        g.fillStyle = hg;
        g.fill();
        g.strokeStyle = '#7e2f1b';
        g.lineWidth = 1.6;
        g.stroke();

        g.fillStyle = '#fff3ed';
        g.beginPath();
        g.arc(x - 6, y - 2.5, 2.2, 0, TAU);
        g.fill();

        if (pulse) {
          g.fillStyle = '#c55033';
          g.beginPath();
          g.moveTo(x - 6, y + 14);
          g.lineTo(x + 6, y + 14);
          g.lineTo(x, y + 22);
          g.closePath();
          g.fill();
        }
        g.restore();
      }

      function drawRyan(x, feetY, scale, opts) {
        const faceLeft = Boolean(opts.faceLeft);
        const handX = opts.handX;
        const handY = opts.handY;
        const mood = opts.mood || 'normal';
        const wobble = opts.wobble || 0;
        const holdHay = Boolean(opts.holdHay);

        g.save();
        g.translate(x, feetY);
        g.rotate(wobble);
        g.scale(scale, scale);

        const crouch = opts.crouch || 0;

        g.fillStyle = 'rgba(31, 52, 54, 0.16)';
        g.beginPath();
        g.ellipse(0, 0, 17, 5, 0, 0, TAU);
        g.fill();

        g.fillStyle = '#6c4930';
        drawRoundRect(g, -13, -8, 12, 8, 4);
        g.fill();
        drawRoundRect(g, 2, -8, 12, 8, 4);
        g.fill();

        g.fillStyle = '#3c6e9c';
        g.fillRect(-10, -24 + crouch, 8, 17 - crouch);
        g.fillRect(2, -24 + crouch, 8, 17 - crouch);

        g.fillStyle = '#4ea662';
        drawRoundRect(g, -13, -44 + crouch, 26, 23, 8);
        g.fill();

        g.fillStyle = '#3c6e9c';
        drawRoundRect(g, -11, -36 + crouch, 22, 16, 4);
        g.fill();
        g.fillRect(-9, -43 + crouch, 4, 10);
        g.fillRect(5, -43 + crouch, 4, 10);

        g.fillStyle = '#f2c762';
        g.beginPath();
        g.arc(-7, -34 + crouch, 2, 0, TAU);
        g.arc(7, -34 + crouch, 2, 0, TAU);
        g.fill();

        const headY = -60 + crouch;
        const headG = g.createRadialGradient(-4, headY - 5, 4, 0, headY, 20);
        headG.addColorStop(0, '#ffe8d2');
        headG.addColorStop(1, '#f4c096');
        g.fillStyle = headG;
        g.beginPath();
        g.arc(0, headY, 17, 0, TAU);
        g.fill();
        g.strokeStyle = '#c48f67';
        g.lineWidth = 1.2;
        g.stroke();

        g.fillStyle = '#5c3b24';
        g.beginPath();
        g.arc(0, headY - 4, 17.5, Math.PI * 0.96, Math.PI * 2.04);
        g.quadraticCurveTo(8, headY - 12, 0, headY - 10);
        g.quadraticCurveTo(-9, headY - 13, -17, headY - 2);
        g.closePath();
        g.fill();
        g.beginPath();
        g.moveTo(-4, headY - 19);
        g.quadraticCurveTo(3, headY - 28, 7, headY - 19);
        g.closePath();
        g.fill();

        const eyeDir = faceLeft ? -4 : 4;
        const blink = !isPoster && Math.sin(S.time * 1.9) > 0.98;
        g.fillStyle = '#2d2018';
        g.strokeStyle = '#2d2018';
        g.lineWidth = 2;
        g.lineCap = 'round';

        if (mood === 'strain') {
          g.beginPath();
          g.moveTo(eyeDir - 7, headY - 2);
          g.lineTo(eyeDir - 3, headY + 1);
          g.moveTo(eyeDir - 7, headY + 4);
          g.lineTo(eyeDir - 3, headY + 1);
          g.moveTo(eyeDir + 7, headY - 2);
          g.lineTo(eyeDir + 3, headY + 1);
          g.moveTo(eyeDir + 7, headY + 4);
          g.lineTo(eyeDir + 3, headY + 1);
          g.stroke();
        } else if (mood === 'happy') {
          g.beginPath();
          g.arc(eyeDir - 5, headY + 1, 3.2, Math.PI * 1.1, Math.PI * 1.9);
          g.stroke();
          g.beginPath();
          g.arc(eyeDir + 5, headY + 1, 3.2, Math.PI * 1.1, Math.PI * 1.9);
          g.stroke();
        } else if (blink) {
          g.beginPath();
          g.moveTo(eyeDir - 8, headY + 1);
          g.lineTo(eyeDir - 2, headY + 1);
          g.moveTo(eyeDir + 2, headY + 1);
          g.lineTo(eyeDir + 8, headY + 1);
          g.stroke();
        } else {
          g.beginPath();
          g.arc(eyeDir - 5, headY + 1, 2.3, 0, TAU);
          g.arc(eyeDir + 5, headY + 1, 2.3, 0, TAU);
          g.fill();
        }

        g.fillStyle = 'rgba(242, 130, 118, 0.45)';
        g.beginPath();
        g.arc(eyeDir - 9, headY + 6, 3.4, 0, TAU);
        g.arc(eyeDir + 9, headY + 6, 3.4, 0, TAU);
        g.fill();

        g.strokeStyle = '#7c3f2c';
        g.lineWidth = 1.8;
        g.beginPath();
        if (mood === 'strain') {
          g.arc(eyeDir, headY + 11, 3.8, Math.PI * 1.15, Math.PI * 1.85);
        } else if (mood === 'happy') {
          g.arc(eyeDir, headY + 6, 5.2, 0.15, Math.PI - 0.15);
        } else {
          g.arc(eyeDir, headY + 6, 4.0, 0.25, Math.PI - 0.25);
        }
        g.stroke();

        if (mood === 'strain' && !reducedMotion) {
          const dropY = headY - 12 + ((S.time * 28) % 10);
          g.fillStyle = '#6ec6f5';
          g.beginPath();
          g.arc(eyeDir + 15, dropY, 3, 0, TAU);
          g.fill();
        }

        g.restore();

        if (holdHay) {
          g.save();
          g.strokeStyle = '#f4c096';
          g.lineWidth = 7 * scale;
          g.lineCap = 'round';
          const sx = x;
          const sy = feetY + (-38 + crouch) * scale;
          g.beginPath();
          g.moveTo(sx - 10 * scale, sy);
          g.lineTo(sx - 12 * scale, sy - 24 * scale);
          g.moveTo(sx + 10 * scale, sy);
          g.lineTo(sx + 12 * scale, sy - 24 * scale);
          g.stroke();
          g.restore();
        } else if (typeof handX === 'number' && typeof handY === 'number') {
          g.save();
          const shoulderX = x + (faceLeft ? -9 : 9) * scale;
          const shoulderY = feetY + (-38 + crouch) * scale;
          g.strokeStyle = '#f4c096';
          g.lineWidth = 6.5 * scale;
          g.lineCap = 'round';
          g.beginPath();
          g.moveTo(shoulderX, shoulderY);
          g.lineTo(handX, handY);
          g.stroke();

          g.fillStyle = '#ffe2c7';
          g.beginPath();
          g.arc(handX, handY, 5.2 * scale, 0, TAU);
          g.fill();
          g.strokeStyle = '#c48f67';
          g.lineWidth = 1;
          g.stroke();
          g.restore();
        }
      }

      function drawHayBale(cx, cy, w, h, rot) {
        g.save();
        g.translate(cx, cy);
        g.rotate(rot || 0);
        const hg = g.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
        hg.addColorStop(0, '#f8d86c');
        hg.addColorStop(0.65, '#e2b241');
        hg.addColorStop(1, '#c48d24');
        drawRoundRect(g, -w / 2, -h / 2, w, h, 6);
        g.fillStyle = hg;
        g.fill();
        g.strokeStyle = '#9c6e18';
        g.lineWidth = 1.6;
        g.stroke();

        g.strokeStyle = '#fff0a6';
        g.lineWidth = 1.4;
        for (let i = 0; i < 6; i++) {
          const sy = -h * 0.34 + i * (h * 0.14);
          g.beginPath();
          g.moveTo(-w * 0.42, sy);
          g.lineTo(w * 0.42, sy + (i % 2 === 0 ? 1.5 : -1.5));
          g.stroke();
        }
        g.strokeStyle = '#8b5a2b';
        g.lineWidth = 2.4;
        g.beginPath();
        g.moveTo(-w * 0.24, -h / 2);
        g.lineTo(-w * 0.24, h / 2);
        g.moveTo(w * 0.24, -h / 2);
        g.lineTo(w * 0.24, h / 2);
        g.stroke();
        g.restore();
      }

      function drawStone(cx, cy, w, h) {
        g.save();
        g.translate(cx, cy);

        g.strokeStyle = '#53646a';
        g.lineWidth = 3;
        g.beginPath();
        g.arc(0, -h * 0.5, 5, Math.PI, 0);
        g.stroke();

        const sg = g.createRadialGradient(-w * 0.18, -h * 0.18, 4, 0, 0, w * 0.6);
        sg.addColorStop(0, '#c7ccd0');
        sg.addColorStop(0.65, '#8f999f');
        sg.addColorStop(1, '#5e686f');
        g.fillStyle = sg;
        g.beginPath();
        g.moveTo(-w * 0.42, -h * 0.24);
        g.quadraticCurveTo(-w * 0.15, -h * 0.52, w * 0.24, -h * 0.44);
        g.quadraticCurveTo(w * 0.52, -h * 0.24, w * 0.46, h * 0.26);
        g.quadraticCurveTo(w * 0.18, h * 0.52, -w * 0.26, h * 0.48);
        g.quadraticCurveTo(-w * 0.52, h * 0.28, -w * 0.42, -h * 0.24);
        g.closePath();
        g.fill();
        g.strokeStyle = '#434d52';
        g.lineWidth = 1.6;
        g.stroke();

        g.strokeStyle = 'rgba(255, 255, 255, 0.35)';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(-w * 0.26, -h * 0.18);
        g.quadraticCurveTo(-w * 0.05, -h * 0.34, w * 0.18, -h * 0.26);
        g.stroke();

        g.strokeStyle = '#735334';
        g.lineWidth = 2.6;
        g.beginPath();
        g.moveTo(-w * 0.18, -h * 0.44);
        g.lineTo(-w * 0.22, h * 0.45);
        g.moveTo(w * 0.18, -h * 0.43);
        g.lineTo(w * 0.20, h * 0.45);
        g.stroke();
        g.restore();
      }

      function drawBadge(cx, cy, lines, bg, border, ink, minW) {
        g.save();
        g.font = `700 15px ${FONT_STACK}`;
        let maxW = minW || 0;
        for (const ln of lines) {
          maxW = Math.max(maxW, g.measureText(ln).width);
        }
        const pw = maxW + 18;
        const lh = 20;
        const ph = lines.length * lh + 8;
        drawRoundRect(g, cx - pw / 2, cy - ph / 2, pw, ph, 10);
        g.fillStyle = bg;
        g.fill();
        g.strokeStyle = border;
        g.lineWidth = 1.6;
        g.stroke();

        g.fillStyle = ink;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        lines.forEach((ln, idx) => {
          g.fillText(ln, cx, cy - ph / 2 + 4 + lh * (idx + 0.5) + 1);
        });
        g.restore();
      }

      function drawStep1() {
        const L = computeStep1Layout();
        layoutCache.s1 = L;
        drawBackground(L.groundY, false);

        const ropeW = 4;
        const bucketBottom = L.bucketBottomLow - S.p1.rope * L.travel;
        const bucketTop = bucketBottom - L.bucketH;
        const handY = L.handHighY + S.p1.rope * L.travel;
        const postL = L.wellCx - L.wellHalf - 8;
        const postR = L.wellCx + L.wellHalf + 8;
        const beamY = L.pulleyCy - L.R - 14;

        g.save();
        g.fillStyle = '#8b5e34';
        g.strokeStyle = '#5c3c1e';
        g.lineWidth = 1.4;
        g.fillRect(postL, beamY, 10, L.groundY - beamY + 4);
        g.strokeRect(postL, beamY, 10, L.groundY - beamY + 4);
        g.fillRect(postR - 10, beamY, 10, L.groundY - beamY + 4);
        g.strokeRect(postR - 10, beamY, 10, L.groundY - beamY + 4);

        const beamRight = Math.max(postR + 12, L.pulleyCx + L.R + 10);
        g.fillRect(postL - 10, beamY - 8, beamRight - (postL - 10), 12);
        g.strokeRect(postL - 10, beamY - 8, beamRight - (postL - 10), 12);

        g.fillStyle = '#b45a40';
        g.beginPath();
        g.moveTo(postL - 22, beamY - 4);
        g.lineTo((postL + beamRight) / 2, beamY - 26);
        g.lineTo(beamRight + 16, beamY - 4);
        g.closePath();
        g.fill();
        g.stroke();
        g.restore();

        const wellLeft = L.wellCx - L.wellHalf;
        g.save();
        drawRoundRect(g, wellLeft - 4, L.rimY, L.wellW + 8, L.shaftBottomY - L.rimY, 6);
        g.fillStyle = '#24475a';
        g.fill();

        const waterY = L.shaftBottomY - 22;
        const wg = g.createLinearGradient(0, waterY, 0, L.shaftBottomY);
        wg.addColorStop(0, '#4bb3d8');
        wg.addColorStop(1, '#1e698d');
        g.fillStyle = wg;
        g.fillRect(wellLeft + 4, waterY, L.wellW - 8, L.shaftBottomY - waterY);
        const ripple = reducedMotion ? 0 : Math.sin(S.time * 4) * 2;
        g.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(wellLeft + 10, waterY + 5);
        g.quadraticCurveTo(L.wellCx, waterY + 2 + ripple, wellLeft + L.wellW - 10, waterY + 5);
        g.stroke();
        g.restore();

        drawPulleyBack(L.pulleyCx, L.pulleyCy, L.R, L.grooveR, 'top', beamY);
        drawRopeSeg(L.bucketX, L.pulleyCy, L.bucketX, bucketTop - 10, ropeW);
        drawRopeSeg(L.ropePullX, L.pulleyCy, L.ropePullX, handY, ropeW);
        drawPulleyRopeArc(L.pulleyCx, L.pulleyCy, L.grooveR, Math.PI, 0, false, ropeW);
        drawPulleyFront(L.pulleyCx, L.pulleyCy, L.grooveR, S.p1.angle, 'top', beamY, ropeW);

        g.save();
        const bw = L.bucketW;
        const bh = L.bucketH;
        const bx = L.bucketX;
        g.strokeStyle = '#4e5d62';
        g.lineWidth = 2.4;
        g.beginPath();
        g.arc(bx, bucketTop, bw * 0.42, Math.PI, 0);
        g.stroke();

        const bktG = g.createLinearGradient(bx - bw / 2, bucketTop, bx + bw / 2, bucketBottom);
        bktG.addColorStop(0, '#c69359');
        bktG.addColorStop(1, '#84582d');
        g.fillStyle = bktG;
        g.beginPath();
        g.moveTo(bx - bw * 0.48, bucketTop);
        g.lineTo(bx + bw * 0.48, bucketTop);
        g.lineTo(bx + bw * 0.36, bucketBottom);
        g.lineTo(bx - bw * 0.36, bucketBottom);
        g.closePath();
        g.fill();
        g.strokeStyle = '#5c3c1c';
        g.lineWidth = 1.6;
        g.stroke();

        g.strokeStyle = '#4f5d63';
        g.lineWidth = 2.5;
        g.beginPath();
        g.moveTo(bx - bw * 0.44, bucketTop + bh * 0.28);
        g.lineTo(bx + bw * 0.44, bucketTop + bh * 0.28);
        g.moveTo(bx - bw * 0.39, bucketBottom - bh * 0.22);
        g.lineTo(bx + bw * 0.39, bucketBottom - bh * 0.22);
        g.stroke();

        g.fillStyle = '#58c0e4';
        g.beginPath();
        g.ellipse(bx, bucketTop + 1, bw * 0.44, 4.2, 0, 0, TAU);
        g.fill();
        g.restore();

        g.save();
        const wallY = L.rimY;
        const rows = 3;
        const stoneH = Math.round((L.groundY - wallY) / rows);
        const sideW = Math.round(L.wellW * 0.22);
        for (let r = 0; r < rows; r++) {
          const sy = wallY + r * stoneH;
          g.fillStyle = r % 2 === 0 ? '#a9adb0' : '#969b9f';
          g.strokeStyle = '#5f6569';
          g.lineWidth = 1.4;
          drawRoundRect(g, wellLeft - 4, sy, sideW + 4, stoneH, 3);
          g.fill();
          g.stroke();
          drawRoundRect(g, wellLeft + L.wellW - sideW, sy, sideW + 4, stoneH, 3);
          g.fill();
          g.stroke();
        }
        g.fillStyle = '#c4c7c9';
        g.strokeStyle = '#5f6569';
        drawRoundRect(g, wellLeft - 8, wallY - 6, sideW + 10, 10, 4);
        g.fill();
        g.stroke();
        drawRoundRect(g, wellLeft + L.wellW - sideW - 2, wallY - 6, sideW + 10, 10, 4);
        g.fill();
        g.stroke();
        g.restore();

        if (S.p1.splashT > 0) {
          g.save();
          const p = 1 - S.p1.splashT / 0.9;
          g.fillStyle = `rgba(92, 200, 240, ${(1 - p).toFixed(2)})`;
          for (let i = 0; i < 6; i++) {
            const side = i % 2 === 0 ? -1 : 1;
            const spread = (Math.floor(i / 2) + 1) * 10;
            const dx = side * (12 + spread * p);
            const dy = -16 * p + 26 * p * p - Math.floor(i / 2) * 3;
            g.beginPath();
            g.arc(L.bucketX + dx, L.rimY - 10 + dy, 4.5 * (1 - p * 0.4), 0, TAU);
            g.fill();
          }
          if (S.p1.splashT > 0.25) {
            drawBadge(L.pulleyCx, L.pulleyCy - L.R - 26, ['咿呀！'], '#fff8e5', '#d9a441', '#7c5310', 54);
          }
          g.restore();
        }

        const ryanScale = clamp(H / 340, 0.85, 1.15);
        const crouch = S.p1.rope * 10;
        const mood = S.phase === 'result' ? 'happy' : 'normal';
        drawRyan(L.ryanX, L.groundY + 6, ryanScale, {
          faceLeft: true,
          handX: L.ropePullX,
          handY,
          crouch,
          mood,
        });

        const showHandle = S.phase !== 'guess';
        drawRopeHandle(L.ropePullX, handY, S.p1.dragging, showHandle && S.p1.rope < 0.08);

        if (S.phase !== 'guess') {
          const narrow = W < 440;
          const upLines = narrow ? ['升：往上', '⬆️'] : ['升：往上 ⬆️'];
          const downLines = narrow ? ['拉：往下', '⬇️'] : ['拉：往下 ⬇️'];
          const upX = Math.max(46, wellLeft - (narrow ? 34 : 52));
          const upY = clamp(bucketTop - 4, 58, L.groundY - 40);
          drawBadge(upX, upY, upLines, 'rgba(230,245,247,0.96)', '#1f555c', '#1f555c', narrow ? 68 : 96);

          const downX = Math.min(W - 44, L.ryanX + (narrow ? -2 : 24));
          const downY = clamp(handY - (narrow ? 56 : 58), 64, L.groundY - 76);
          if (downX - L.pulleyCx > 32 || downY > L.pulleyCy + 20) {
            drawBadge(downX, downY, downLines, 'rgba(255,241,235,0.96)', '#d26245', '#8c341d', narrow ? 68 : 96);
          }
        }
      }

      function drawStep2() {
        const L = computeStep2Layout();
        layoutCache.s2 = L;
        drawBackground(L.groundY, true);

        g.save();
        const roofPeakX = L.barnX + L.barnW * 0.5;
        const roofPeakY = Math.max(48, L.barnTopY - Math.round(H * 0.11));

        const barnG = g.createLinearGradient(L.barnX, L.barnTopY, L.barnRight, L.groundY);
        barnG.addColorStop(0, '#d75c47');
        barnG.addColorStop(1, '#aa3e2c');
        g.fillStyle = barnG;
        g.beginPath();
        g.moveTo(L.barnX, L.groundY);
        g.lineTo(L.barnX, L.barnTopY);
        g.lineTo(roofPeakX, roofPeakY);
        g.lineTo(L.barnRight, L.barnTopY);
        g.lineTo(L.barnRight, L.groundY);
        g.closePath();
        g.fill();
        g.strokeStyle = '#732518';
        g.lineWidth = 2;
        g.stroke();

        g.strokeStyle = 'rgba(90, 24, 14, 0.25)';
        g.lineWidth = 1.4;
        for (let bx = L.barnX + 16; bx < L.barnRight; bx += 18) {
          g.beginPath();
          g.moveTo(bx, L.barnTopY + 8);
          g.lineTo(bx, L.groundY);
          g.stroke();
        }

        g.strokeStyle = '#73482e';
        g.lineWidth = 7;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(L.barnX - 10, L.barnTopY + 4);
        g.lineTo(roofPeakX, roofPeakY - 4);
        g.lineTo(L.barnRight + 10, L.barnTopY + 4);
        g.stroke();

        g.fillStyle = '#3c291d';
        g.fillRect(L.loftX, L.loftTopY, L.loftW, L.loftH);
        g.strokeStyle = '#f8f2e7';
        g.lineWidth = 4;
        g.strokeRect(L.loftX, L.loftTopY, L.loftW, L.loftH);

        if (S.p2.loadInLoft) {
          drawHayBale(L.loftX + L.loftW * 0.5, L.loftSillY - L.hayH * 0.42, L.loftW * 0.82, L.hayH * 0.72, 0);
        }

        const doorW = Math.round(L.barnW * 0.42);
        const doorH = Math.round(L.barnH * 0.34);
        const doorX = L.barnX + Math.round(L.barnW * 0.14);
        const doorY = L.groundY - doorH;
        g.fillStyle = '#993424';
        g.fillRect(doorX, doorY, doorW, doorH);
        g.strokeStyle = '#f8f2e7';
        g.lineWidth = 3.5;
        g.strokeRect(doorX, doorY, doorW, doorH);
        g.beginPath();
        g.moveTo(doorX, doorY);
        g.lineTo(doorX + doorW, doorY + doorH);
        g.moveTo(doorX + doorW, doorY);
        g.lineTo(doorX, doorY + doorH);
        g.stroke();

        g.fillStyle = '#8b5e34';
        g.strokeStyle = '#5c3c1e';
        g.lineWidth = 1.6;
        g.fillRect(L.loftX - 8, L.beamY, L.beamTipX - (L.loftX - 8), 11);
        g.strokeRect(L.loftX - 8, L.beamY, L.beamTipX - (L.loftX - 8), 11);
        g.restore();

        const ryanScale = clamp(H / 345, 0.82, 1.1);

        if (S.p2.method === 'ladder') {
          g.save();
          const lx0 = L.ladderBotX;
          const ly0 = L.groundY + 4;
          const lx1 = L.ladderTopX;
          const ly1 = L.loftSillY + 4;
          const sep = 18;
          g.strokeStyle = '#a67442';
          g.lineWidth = 5;
          g.lineCap = 'round';
          g.beginPath();
          g.moveTo(lx0 - sep / 2, ly0);
          g.lineTo(lx1 - sep / 2, ly1);
          g.moveTo(lx0 + sep / 2, ly0);
          g.lineTo(lx1 + sep / 2, ly1);
          g.stroke();

          const rungs = 6;
          g.strokeStyle = '#d3a26a';
          g.lineWidth = 3.5;
          for (let i = 1; i <= rungs; i++) {
            const t = i / (rungs + 1);
            const rx = lx0 + (lx1 - lx0) * t;
            const ry = ly0 + (ly1 - ly0) * t;
            g.beginPath();
            g.moveTo(rx - sep / 2, ry);
            g.lineTo(rx + sep / 2, ry);
            g.stroke();
          }
          g.restore();

          const p = S.p2.prog;
          const cx = lx0 + (lx1 - lx0) * p;
          const cy = ly0 + (ly1 - ly0) * p;
          const wob = !reducedMotion && p > 0 && p < 1 ? Math.sin(S.time * 9) * 0.11 : 0;

          drawRyan(cx, cy, ryanScale * 0.96, {
            faceLeft: true,
            holdHay: !S.p2.loadInLoft,
            wobble: wob,
            mood: S.p2.loadInLoft ? 'normal' : 'strain',
          });
          if (!S.p2.loadInLoft) {
            drawHayBale(cx, cy - 64 * ryanScale, L.hayW * 0.92, L.hayH * 0.88, wob * 1.4);
          }
        } else if (S.p2.method === 'pulley') {
          const ropeW = 3.6;
          const hayY = L.hayLowY - S.p2.prog * L.travel;
          const handY = L.handHighY + S.p2.prog * L.travel;

          drawPulleyBack(L.pulleyCx, L.pulleyCy, L.R, L.grooveR, 'top', L.beamY + 6);
          if (!S.p2.loadInLoft) {
            drawRopeSeg(L.hayX, L.pulleyCy, L.hayX, hayY - L.hayH * 0.5, ropeW);
          } else {
            drawRopeSeg(L.hayX, L.pulleyCy, L.hayX, L.loftSillY - L.hayH * 0.65, ropeW);
          }
          drawRopeSeg(L.ropePullX, L.pulleyCy, L.ropePullX, handY, ropeW);
          drawPulleyRopeArc(L.pulleyCx, L.pulleyCy, L.grooveR, Math.PI, 0, false, ropeW);
          drawPulleyFront(L.pulleyCx, L.pulleyCy, L.grooveR, S.p2.angle, 'top', L.beamY + 6, ropeW);

          if (!S.p2.loadInLoft) {
            drawHayBale(L.hayX, hayY, L.hayW, L.hayH, 0);
          }

          g.save();
          g.fillStyle = 'rgba(230, 245, 247, 0.72)';
          drawRoundRect(g, L.ryanX - 24, L.groundY - 2, 48, 12, 6);
          g.fill();
          g.restore();

          drawRyan(L.ryanX, L.groundY + 6, ryanScale, {
            faceLeft: true,
            handX: L.ropePullX,
            handY,
            crouch: S.p2.prog * 8,
            mood: S.p2.loadInLoft ? 'happy' : 'normal',
          });
          drawRopeHandle(L.ropePullX, handY, S.p2.dragging, !S.p2.loadInLoft && S.p2.prog < 0.08);
        } else {
          drawHayBale(L.hayX, L.hayLowY, L.hayW, L.hayH, 0);
          drawRyan(L.ryanX, L.groundY + 6, ryanScale, {
            faceLeft: true,
            mood: 'normal',
          });
        }
      }

      function drawRulerStrip(x, topY, w, gridPx, cells, filled) {
        g.save();
        g.font = `700 15px ${FONT_STACK}`;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        for (let i = 0; i < cells; i++) {
          const cy = topY + i * gridPx;
          const amount = clamp(filled - i, 0, 1);
          drawRoundRect(g, x, cy + 1, w, gridPx - 2, 5);
          g.fillStyle = i % 2 === 0 ? 'rgba(255, 255, 255, 0.90)' : 'rgba(236, 245, 247, 0.90)';
          g.fill();
          if (amount > 0) {
            g.save();
            g.beginPath();
            drawRoundRect(g, x, cy + 1, w, (gridPx - 2) * amount, 5);
            g.clip();
            g.fillStyle = '#f6b39d';
            g.fillRect(x, cy + 1, w, gridPx - 2);
            g.restore();
          }
          drawRoundRect(g, x, cy + 1, w, gridPx - 2, 5);
          g.strokeStyle = '#6c8d92';
          g.lineWidth = 1.4;
          g.stroke();

          g.fillStyle = amount > 0.45 ? '#6e2514' : '#1f3436';
          g.fillText(String(i + 1), x + w / 2, cy + gridPx / 2 + 1);
        }
        g.restore();
      }

      function drawStep3() {
        const L = computeStep3Layout();
        layoutCache.s3 = L;
        drawBackground(L.groundY, false);

        g.save();
        g.setLineDash([6, 6]);
        g.strokeStyle = 'rgba(31, 85, 92, 0.35)';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(L.half, 46);
        g.lineTo(L.half, H - 6);
        g.stroke();
        g.restore();

        const targetBottomY = L.groundY - 2 * L.gridPx;
        g.save();
        g.setLineDash([5, 5]);
        g.strokeStyle = 'rgba(31, 85, 92, 0.45)';
        g.lineWidth = 1.6;
        g.beginPath();
        g.moveTo(10, targetBottomY);
        g.lineTo(W - 10, targetBottomY);
        g.stroke();
        g.restore();

        g.save();
        g.fillStyle = '#8b5e34';
        g.strokeStyle = '#5c3c1e';
        g.lineWidth = 1.6;
        const postPad = 12;
        g.fillRect(postPad, L.beamY, L.half - postPad * 2, 10);
        g.strokeRect(postPad, L.beamY, L.half - postPad * 2, 10);
        g.fillRect(L.half + postPad, L.beamY, L.half - postPad * 2, 10);
        g.strokeRect(L.half + postPad, L.beamY, L.half - postPad * 2, 10);
        g.restore();

        const active1 = S.p3.pulleyCount === 1;
        const active2 = S.p3.pulleyCount === 2;
        drawBadge(L.half * 0.5, L.beamY - 11, ['1 個滑輪'], active1 ? '#e6f5f7' : '#ffffff', active1 ? '#1f555c' : '#a9c0c4', '#1f3436', 84);
        drawBadge(L.half + L.half * 0.5, L.beamY - 11, ['2 個滑輪'], active2 ? '#e6f5f7' : '#ffffff', active2 ? '#1f555c' : '#a9c0c4', '#1f3436', 84);

        const ropeW = Math.max(2.8, Math.min(3.8, W * 0.008));

        const r1 = S.p3.r[1];
        const rise1 = r1;
        const stone1Bottom = L.groundY - rise1 * L.gridPx;
        const stone1Cy = stone1Bottom - L.stoneH * 0.5;
        const handle1Y = L.handleTopY + r1 * L.gridPx;

        drawPulleyBack(L.fx1, L.fy, L.R, L.grooveR, 'top', L.beamY + 6);
        drawRopeSeg(L.stone1X, L.fy, L.stone1X, stone1Bottom - L.stoneH, ropeW);
        drawRopeSeg(L.rope1X, L.fy, L.rope1X, handle1Y, ropeW);
        drawPulleyRopeArc(L.fx1, L.fy, L.grooveR, Math.PI, 0, false, ropeW);
        drawPulleyFront(L.fx1, L.fy, L.grooveR, S.p3.ang.f1, 'top', L.beamY + 6, ropeW);
        drawStone(L.stone1X, stone1Cy, L.stoneW, L.stoneH);
        drawRulerStrip(L.ruler1X, L.handleTopY, L.rulerW, L.gridPx, 2, r1);
        drawRopeHandle(L.rope1X, handle1Y, S.p3.draggingSide === 1, S.phase !== 'guess' && !S.p3.done[1] && r1 < 0.05);

        const r2 = S.p3.r[2];
        const rise2 = r2 * 0.5;
        const stone2Bottom = L.groundY - rise2 * L.gridPx;
        const stone2Cy = stone2Bottom - L.stoneH * 0.5;
        const my2 = stone2Bottom - L.stoneH - L.hookGap;
        const handle2Y = L.handleTopY + r2 * L.gridPx;

        g.save();
        g.strokeStyle = '#53646a';
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(L.anchor2X, L.beamY + 8);
        g.lineTo(L.anchor2X, L.beamY + 18);
        g.stroke();
        g.fillStyle = '#53646a';
        g.beginPath();
        g.arc(L.anchor2X, L.beamY + 19, 3.2, 0, TAU);
        g.fill();
        g.restore();

        drawPulleyBack(L.fx2, L.fy, L.R, L.grooveR, 'top', L.beamY + 6);
        drawPulleyBack(L.mx2, my2, L.R, L.grooveR, 'bottom', stone2Bottom - L.stoneH);
        drawRopeSeg(L.anchor2X, L.beamY + 19, L.anchor2X, my2, ropeW);
        drawRopeSeg(L.strand2X, my2, L.strand2X, L.fy, ropeW);
        drawRopeSeg(L.rope2X, L.fy, L.rope2X, handle2Y, ropeW);
        drawPulleyRopeArc(L.mx2, my2, L.grooveR, Math.PI, 0, true, ropeW);
        drawPulleyRopeArc(L.fx2, L.fy, L.grooveR, Math.PI, 0, false, ropeW);
        drawPulleyFront(L.mx2, my2, L.grooveR, S.p3.ang.m2, 'bottom', stone2Bottom - L.stoneH, ropeW);
        drawPulleyFront(L.fx2, L.fy, L.grooveR, S.p3.ang.f2, 'top', L.beamY + 6, ropeW);
        drawStone(L.mx2, stone2Cy, L.stoneW, L.stoneH);
        drawRulerStrip(L.ruler2X, L.handleTopY, L.rulerW, L.gridPx, 4, r2);
        drawRopeHandle(L.rope2X, handle2Y, S.p3.draggingSide === 2, S.phase !== 'guess' && !S.p3.done[2] && r2 < 0.05);

        g.save();
        g.font = `700 15px ${FONT_STACK}`;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        const footY = L.groundY + (H - L.groundY) * 0.52;
        g.globalAlpha = S.p3.done[1] || r1 > 0.1 ? 1 : 0.65;
        g.fillStyle = '#ffffff';
        g.fillText('✋✋✋✋', L.half * 0.5, footY);
        g.globalAlpha = S.p3.done[2] || r2 > 0.1 ? 1 : 0.65;
        g.fillText('✋✋', L.half + L.half * 0.5, footY);
        g.restore();
      }

      function drawSparkles() {
        if (!S.sparkles.length) return;
        g.save();
        for (const sp of S.sparkles) {
          const a = clamp(sp.life / sp.maxLife, 0, 1);
          g.globalAlpha = a;
          g.fillStyle = '#ffd54f';
          g.translate(sp.x, sp.y);
          g.beginPath();
          for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) / 2;
            g.lineTo(Math.cos(ang) * sp.size, Math.sin(ang) * sp.size);
            g.lineTo(Math.cos(ang + Math.PI / 4) * (sp.size * 0.35), Math.sin(ang + Math.PI / 4) * (sp.size * 0.35));
          }
          g.closePath();
          g.fill();
          g.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        g.restore();
      }

      function draw() {
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.clearRect(0, 0, W, H);
        if (S.step === 1) drawStep1();
        else if (S.step === 2) drawStep2();
        else drawStep3();
        drawEffortBar();
        drawSparkles();
      }

      function tick(dtRaw) {
        if (destroyed) return;
        const dt = dtRaw > 0.5 ? Math.min(dtRaw / 1000, 0.05) : Math.min(Math.max(dtRaw || 0.016, 0), 0.05);
        if (!isPoster) {
          S.time += dt;
        }

        if (S.p1.creakT > 0 && !isPoster) S.p1.creakT = Math.max(0, S.p1.creakT - dt);
        if (S.p1.splashT > 0 && !isPoster) S.p1.splashT = Math.max(0, S.p1.splashT - dt);

        if (!isPoster) {
          for (let i = S.sparkles.length - 1; i >= 0; i--) {
            const sp = S.sparkles[i];
            sp.x += sp.vx * dt;
            sp.y += sp.vy * dt;
            sp.vy += 60 * dt;
            sp.life -= dt;
            if (sp.life <= 0) S.sparkles.splice(i, 1);
          }

          if (S.step === 1) {
            if (S.p1.demo) {
              setStep1Rope(S.p1.rope + dt * 0.72, true);
              if (S.p1.rope >= 0.999) {
                S.p1.demo = false;
                S.p1.latch = true;
              }
            } else if (!S.p1.dragging && !S.p1.latch && S.p1.rope > 0) {
              const next = Math.max(0, S.p1.rope - dt * 0.30);
              setStep1Rope(next, false);
              if (next === 0) sound.thud();
            }
          } else if (S.step === 2) {
            if (S.p2.demo) {
              if (S.p2.method === 'ladder') {
                S.p2.prog = clamp(S.p2.prog + dt * 0.24, 0, 1);
                sound.step();
                if (S.p2.prog >= 1) {
                  S.p2.demo = false;
                  S.p2.loadInLoft = true;
                  S.p2.ladderDone = true;
                  sound.thud();
                  renderUI();
                }
              } else if (S.p2.method === 'pulley') {
                const prev = S.p2.prog;
                S.p2.prog = clamp(S.p2.prog + dt * 0.62, 0, 1);
                const travel = layoutCache.s2 ? layoutCache.s2.travel : 120;
                const gR = layoutCache.s2 ? layoutCache.s2.grooveR : 18;
                S.p2.angle += ((S.p2.prog - prev) * travel) / Math.max(12, gR);
                sound.creak();
                if (S.p2.prog >= 0.98) {
                  S.p2.prog = 1;
                  S.p2.demo = false;
                  S.p2.loadInLoft = true;
                  S.p2.pulleyDone = true;
                  S.phase = 'result';
                  sound.chime();
                  spawnSparkles(0.45, 0.36, 12);
                  renderUI();
                }
              }
            } else if (S.p2.method === 'pulley' && !S.p2.dragging && !S.p2.loadInLoft && S.p2.prog > 0) {
              const prev = S.p2.prog;
              S.p2.prog = Math.max(0, S.p2.prog - dt * 0.30);
              const travel = layoutCache.s2 ? layoutCache.s2.travel : 120;
              const gR = layoutCache.s2 ? layoutCache.s2.grooveR : 18;
              S.p2.angle += ((S.p2.prog - prev) * travel) / Math.max(12, gR);
              if (S.p2.prog === 0) sound.thud();
            }
          } else if (S.step === 3) {
            if (S.p3.demoSide) {
              const side = S.p3.demoSide;
              const speed = side === 2 ? 1.5 : 1.05;
              const maxR = side === 2 ? 4 : 2;
              setStep3Rope(side, S.p3.r[side] + dt * speed, true);
              if (S.p3.r[side] >= maxR - 0.01) {
                S.p3.demoSide = null;
                // Local patch: the demo continues with the other rig so both get pulled.
                const other = side === 1 ? 2 : 1;
                if (!S.p3.done[other] && S.phase === 'act') {
                  S.p3.pulleyCount = other;
                  S.p3.demoSide = other;
                  renderUI();
                }
              }
            } else {
              for (const side of [1, 2]) {
                if (S.p3.draggingSide !== side && !S.p3.done[side] && S.p3.r[side] > 0) {
                  const prev = S.p3.r[side];
                  const next = Math.max(0, prev - dt * 0.7);
                  setStep3Rope(side, next, false);
                  if (next === 0) sound.thud();
                }
              }
            }
          }
        }

        draw();
      }

      function canvasPoint(e) {
        const rect = canvas.getBoundingClientRect();
        return {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        };
      }

      function onPointerDown(e) {
        if (S.phase === 'guess') return;
        const p = canvasPoint(e);
        if (S.step === 1 && layoutCache.s1) {
          const L = layoutCache.s1;
          const handY = L.handHighY + S.p1.rope * L.travel;
          if (Math.abs(p.x - L.ropePullX) < 42 || Math.abs(p.x - L.ryanX) < 38) {
            S.p1.dragging = true;
            S.p1.demo = false;
            S.p1.latch = false;
            S.p1.grabOffset = p.y - handY;
            canvas.setPointerCapture(e.pointerId);
            sound.pop();
          }
        } else if (S.step === 2 && S.p2.method === 'pulley' && !S.p2.loadInLoft && layoutCache.s2) {
          const L = layoutCache.s2;
          const handY = L.handHighY + S.p2.prog * L.travel;
          if (Math.abs(p.x - L.ropePullX) < 46 || Math.abs(p.x - L.ryanX) < 40) {
            S.p2.dragging = true;
            S.p2.demo = false;
            S.p2.grabOffset = p.y - handY;
            canvas.setPointerCapture(e.pointerId);
            sound.pop();
          }
        } else if (S.step === 3 && layoutCache.s3) {
          const L = layoutCache.s3;
          const side = p.x < L.half ? 1 : 2;
          S.p3.pulleyCount = side;
          const ropeX = side === 1 ? L.rope1X : L.rope2X;
          const handleY = L.handleTopY + S.p3.r[side] * L.gridPx;
          if (Math.abs(p.x - ropeX) < 58 || (side === 1 ? p.x < L.half : p.x >= L.half)) {
            S.p3.draggingSide = side;
            S.p3.demoSide = null;
            S.p3.grabOffset = p.y - handleY;
            canvas.setPointerCapture(e.pointerId);
            sound.pop();
            renderUI();
          }
        }
      }

      function onPointerMove(e) {
        const p = canvasPoint(e);
        if (S.phase === 'guess') {
          canvas.style.cursor = 'default';
          return;
        }
        if (S.p1.dragging && S.step === 1 && layoutCache.s1) {
          const L = layoutCache.s1;
          const val = (p.y - S.p1.grabOffset - L.handHighY) / Math.max(10, L.travel);
          setStep1Rope(val, true);
          canvas.style.cursor = 'grabbing';
          return;
        }
        if (S.p2.dragging && S.step === 2 && layoutCache.s2) {
          const L = layoutCache.s2;
          const prev = S.p2.prog;
          const next = clamp((p.y - S.p2.grabOffset - L.handHighY) / Math.max(10, L.travel), 0, 1);
          S.p2.prog = next;
          S.p2.angle += ((next - prev) * L.travel) / Math.max(12, L.grooveR);
          if (next > prev + 0.004) sound.creak();
          if (next >= 0.96) {
            S.p2.prog = 1;
            S.p2.loadInLoft = true;
            S.p2.pulleyDone = true;
            S.p2.dragging = false;
            S.phase = 'result';
            sound.chime();
            spawnSparkles(0.45, 0.36, 12);
            renderUI();
          }
          canvas.style.cursor = 'grabbing';
          return;
        }
        if (S.p3.draggingSide && S.step === 3 && layoutCache.s3) {
          const L = layoutCache.s3;
          const side = S.p3.draggingSide;
          const rVal = (p.y - S.p3.grabOffset - L.handleTopY) / Math.max(10, L.gridPx);
          setStep3Rope(side, rVal, true);
          canvas.style.cursor = 'grabbing';
          return;
        }
        canvas.style.cursor = 'grab';
      }

      function onPointerUp(e) {
        if (S.p1.dragging) {
          S.p1.dragging = false;
          S.p1.latch = false;
          try { canvas.releasePointerCapture(e.pointerId); } catch {}
        }
        if (S.p2.dragging) {
          S.p2.dragging = false;
          try { canvas.releasePointerCapture(e.pointerId); } catch {}
        }
        if (S.p3.draggingSide) {
          S.p3.draggingSide = null;
          try { canvas.releasePointerCapture(e.pointerId); } catch {}
        }
        canvas.style.cursor = S.phase === 'guess' ? 'default' : 'grab';
      }

      function onRootClick(e) {
        const btn = e.target.closest('button');
        if (!btn || !root.contains(btn) || btn.disabled) return;

        if (btn.classList.contains('ck-ui-tab')) {
          setStep(Number(btn.getAttribute('data-step')));
          return;
        }
        if (btn === prevBtn) {
          setStep(S.step - 1);
          return;
        }
        if (btn === nextBtn) {
          setStep(S.step + 1);
          return;
        }
        if (btn === muteBtn) {
          sound.toggle();
          updateMuteUI();
          return;
        }
        const guess = btn.getAttribute('data-guess');
        if (guess) {
          S.guesses[S.step] = guess;
          S.phase = 'act';
          if (guess === STEP_DATA[S.step].correct) sound.pop();
          else sound.oops();
          renderUI();
          draw();
          return;
        }
        const op = btn.getAttribute('data-op');
        if (!op) return;
        if (op === 'demo') {
          triggerDemo();
        } else if (op === 'retry') {
          resetStepData(S.step);
          S.phase = 'guess';
          sound.pop();
          renderUI();
          draw();
        } else if (op === 'method-ladder') {
          selectMethod2('ladder', true);
        } else if (op === 'method-pulley') {
          selectMethod2('pulley', false);
        } else if (op === 'p3-1') {
          S.p3.pulleyCount = 1;
          sound.pop();
          renderUI();
          draw();
        } else if (op === 'p3-2') {
          S.p3.pulleyCount = 2;
          sound.pop();
          renderUI();
          draw();
        }
      }

      function onKeyDown(e) {
        const tag = e.target && e.target.tagName ? e.target.tagName : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        if (e.code === 'Space') {
          if (tag === 'BUTTON' && root.contains(e.target)) return;
          e.preventDefault();
          triggerDemo();
        } else if (e.key === 'ArrowDown') {
          if (S.phase === 'guess') return;
          e.preventDefault();
          if (S.step === 1) {
            S.p1.demo = false;
            S.p1.latch = true;
            setStep1Rope(S.p1.rope + 0.14, true);
          } else if (S.step === 2 && S.p2.method === 'pulley' && !S.p2.loadInLoft) {
            const prev = S.p2.prog;
            S.p2.prog = clamp(S.p2.prog + 0.16, 0, 1);
            const L = layoutCache.s2;
            if (L) S.p2.angle += ((S.p2.prog - prev) * L.travel) / Math.max(12, L.grooveR);
            sound.creak();
            if (S.p2.prog >= 0.96) {
              S.p2.prog = 1;
              S.p2.loadInLoft = true;
              S.p2.pulleyDone = true;
              S.phase = 'result';
              sound.chime();
              spawnSparkles(0.45, 0.36, 12);
              renderUI();
            }
          } else if (S.step === 3) {
            const side = S.p3.pulleyCount;
            S.p3.demoSide = null;
            setStep3Rope(side, S.p3.r[side] + 0.25, true);
          }
        } else if (e.key === 'ArrowUp') {
          if (S.phase === 'guess') return;
          e.preventDefault();
          if (S.step === 1) {
            S.p1.demo = false;
            S.p1.latch = true;
            setStep1Rope(S.p1.rope - 0.14, false);
          } else if (S.step === 2 && S.p2.method === 'pulley' && !S.p2.loadInLoft) {
            const prev = S.p2.prog;
            S.p2.prog = clamp(S.p2.prog - 0.16, 0, 1);
            const L = layoutCache.s2;
            if (L) S.p2.angle += ((S.p2.prog - prev) * L.travel) / Math.max(12, L.grooveR);
          } else if (S.step === 3) {
            const side = S.p3.pulleyCount;
            S.p3.demoSide = null;
            S.p3.done[side] = false;
            setStep3Rope(side, S.p3.r[side] - 0.25, false);
          }
        } else if (e.key === '1' && S.phase !== 'guess') {
          if (S.step === 2) selectMethod2('ladder', true);
          else if (S.step === 3) {
            S.p3.pulleyCount = 1;
            sound.pop();
            renderUI();
            draw();
          }
        } else if (e.key === '2' && S.phase !== 'guess') {
          if (S.step === 2) selectMethod2('pulley', false);
          else if (S.step === 3) {
            S.p3.pulleyCount = 2;
            sound.pop();
            renderUI();
            draw();
          }
        }
      }

      root.addEventListener('click', onRootClick, { signal });
      canvas.addEventListener('pointerdown', onPointerDown, { signal });
      canvas.addEventListener('pointermove', onPointerMove, { signal });
      canvas.addEventListener('pointerup', onPointerUp, { signal });
      canvas.addEventListener('pointercancel', onPointerUp, { signal });
      window.addEventListener('keydown', onKeyDown, { signal });
      rmQuery.addEventListener('change', (ev) => {
        reducedMotion = ev.matches;
      }, { signal });

      const ro = new ResizeObserver(() => resize());
      ro.observe(stageEl);

      const unsubscribeTick = ctx && typeof ctx.onTick === 'function' ? ctx.onTick(tick) : null;

      if (isPoster) {
        syncPosterState();
      }
      updateMuteUI();
      renderUI();
      resize();

      const hook = {
        setStep(n) {
          setStep(n, true);
        },
        setParam(key, value) {
          if (key === 'phase' && (value === 'guess' || value === 'act' || value === 'result')) {
            S.phase = value;
            if (value !== 'guess' && !S.guesses[S.step]) {
              S.guesses[S.step] = STEP_DATA[S.step].correct;
            }
          } else if (key === 'guess') {
            S.guesses[S.step] = value;
            if (S.phase === 'guess') S.phase = 'act';
          } else if (key === 'ropePulled') {
            const v = clamp(Number(value) || 0, 0, 1);
            if (S.step === 1) {
              S.p1.latch = true;
              setStep1Rope(v, false);
            } else if (S.step === 2) {
              S.p2.prog = v;
              S.p2.loadInLoft = v >= 0.96;
            } else {
              const side = S.p3.pulleyCount;
              setStep3Rope(side, v * (side === 2 ? 4 : 2), false);
            }
          } else if (key === 'bucketHeight') {
            S.p1.latch = true;
            setStep1Rope(clamp(Number(value) || 0, 0, 1), false);
          } else if (key === 'method' && (value === 'ladder' || value === 'pulley' || value === null)) {
            S.p2.method = value;
            S.p2.prog = 0;
            S.p2.loadInLoft = false;
            S.p2.demo = false;
          } else if (key === 'loadInLoft') {
            S.p2.loadInLoft = Boolean(value);
            S.p2.prog = S.p2.loadInLoft ? 1 : 0;
          } else if (key === 'pulleyCount') {
            S.p3.pulleyCount = Number(value) === 2 ? 2 : 1;
          } else if (key === 'ropeLength') {
            const side = S.p3.pulleyCount;
            setStep3Rope(side, Number(value) || 0, false);
          } else if (key === 'loadRise') {
            const side = S.p3.pulleyCount;
            const rVal = (Number(value) || 0) * (side === 2 ? 2 : 1);
            setStep3Rope(side, rVal, false);
          } else if (key === 'muted') {
            sound.setMuted(Boolean(value));
            updateMuteUI();
          }
          renderUI();
          draw();
        },
        run() {
          triggerDemo();
          if (S.step === 1) {
            S.p1.demo = false;
            S.p1.latch = true;
            setStep1Rope(1, false);
          } else if (S.step === 2) {
            S.p2.demo = false;
            S.p2.prog = 1;
            S.p2.loadInLoft = true;
            if (S.p2.method === 'ladder') {
              S.p2.ladderDone = true;
            } else {
              S.p2.pulleyDone = true;
              S.phase = 'result';
            }
          } else if (S.step === 3) {
            const side = S.p3.demoSide || S.p3.pulleyCount;
            S.p3.demoSide = null;
            setStep3Rope(side, side === 2 ? 4 : 2, false);
          }
          renderUI();
          draw();
        },
        state() {
          return getState();
        },
      };
      (window.__labs ||= {})['A2_pulley'] = hook;

      return {
        reset() {
          resetStepData(1);
          resetStepData(2);
          resetStepData(3);
          S.step = 1;
          S.phase = 'guess';
          renderUI();
          draw();
        },
        destroy() {
          destroyed = true;
          ro.disconnect();
          if (typeof unsubscribeTick === 'function') unsubscribeTick();
          if (window.__labs && window.__labs['A2_pulley'] === hook) {
            delete window.__labs['A2_pulley'];
          }
        },
      };
    }
