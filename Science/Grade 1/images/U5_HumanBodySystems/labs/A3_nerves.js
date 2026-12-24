export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--line:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--pri:#1f555c;--pri-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;--font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;padding:12px;background:var(--bg);color:var(--ink);font-family:var(--font);border:1px solid var(--line);border-radius:var(--radius);overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab [hidden]{display:none !important}.lab .topbar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex-wrap:wrap;align-items:center;gap:6px;flex:1 1 auto;min-width:0}.lab .ck-ui-tab{min-height:44px;flex:1 1 auto;min-width:0;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.lab .ck-ui-icon{min-width:44px;min-height:44px;flex:0 0 44px;display:inline-flex;align-items:center;justify-content:center}.lab .stage-wrap{width:100%;background:var(--card);border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;margin-bottom:8px;position:relative}.lab .scene-canvas{display:block;width:100%;height:240px;touch-action:none;user-select:none;-webkit-user-select:none}.lab .legend-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px 18px;padding:6px 10px 10px;font-size:15px;color:var(--muted)}.lab .legend-item{display:inline-flex;align-items:center;gap:6px;line-height:1.3}.lab .dot{width:12px;height:12px;border-radius:50%;display:inline-block;flex-shrink:0}.lab .dot-blue{background:#2cb8ff;box-shadow:0 0 0 3px rgba(44,184,255,0.28)}.lab .dot-yellow{background:#ffd429;box-shadow:0 0 0 3px rgba(255,198,25,0.34)}.lab .panel{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:10px;align-items:stretch}.lab.is-narrow .panel{grid-template-columns:minmax(0,1fr)}.lab .msg-card,.lab .ctrl-card{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:12px;display:flex;flex-direction:column;gap:10px;min-width:0}.lab .step-title{margin:0;font-size:17px;font-weight:700;color:var(--pri);line-height:1.35}.lab .msg-text{margin:0;font-size:16px;line-height:1.5;color:var(--ink)}.lab .msg-sub{margin:0;font-size:15px;line-height:1.5;color:var(--muted)}.lab .book-quote{margin:2px 0 0;padding:8px 10px;background:var(--pri-soft);border-left:4px solid var(--pri);border-radius:8px;font-size:15px;line-height:1.45;color:var(--pri);font-weight:600}.lab .choices{display:flex;flex-direction:column;gap:8px}.lab .ck-ui-choice{width:100%;min-height:46px;display:flex;align-items:center;justify-content:flex-start;gap:8px}.lab .op-group{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-op{min-height:46px;flex:1 1 104px;display:inline-flex;align-items:center;justify-content:center;gap:4px}.lab .sec-group{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-sec{min-height:44px;flex:1 1 120px;display:inline-flex;align-items:center;justify-content:center}.lab .ck-ui-nav{margin-top:auto;display:flex;align-items:stretch;justify-content:space-between;gap:8px;width:100%}.lab .ck-ui-prev,.lab .ck-ui-next{min-height:44px;flex:1 1 0;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.lab.is-narrow{padding:8px}.lab.is-narrow .ck-ui-tabs{gap:4px}.lab.is-narrow .msg-card,.lab.is-narrow .ctrl-card{padding:10px}.lab .ck-ui-tabs{flex-wrap:nowrap}.lab .ck-ui-tab{white-space:nowrap}.lab.is-narrow .ck-ui-tab{padding-left:4px;padding-right:4px;font-size:14px;min-width:0}";
export const html = "<div class=\"lab\" role=\"region\" aria-label=\"大腦傳訊息互動實驗\"><div class=\"topbar\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" data-step=\"1\" aria-selected=\"true\" aria-label=\"步驟一：大腦叫手臂動\">① 動手腳</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"2\" aria-selected=\"false\" aria-label=\"步驟二：感覺送回大腦\">② 傳感覺</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"3\" aria-selected=\"false\" aria-label=\"步驟三：接住球\">③ 接住球</button></div><button type=\"button\" class=\"ck-ui-icon\" data-role=\"mute\" aria-label=\"靜音\" aria-pressed=\"false\">🔊</button></div><div class=\"stage-wrap\"><canvas class=\"scene-canvas\" aria-label=\"葛蕾絲和大腦、脊髓、神經的互動畫面\"></canvas></div><div class=\"legend-bar\" aria-hidden=\"true\"><span class=\"legend-item\"><span class=\"dot dot-blue\"></span>大腦 → 身體</span><span class=\"legend-item\"><span class=\"dot dot-yellow\"></span>身體 → 大腦</span></div><div class=\"panel\"><section class=\"msg-card\" aria-live=\"polite\"><h3 class=\"step-title\" data-role=\"step-title\"></h3><p class=\"msg-text\" data-role=\"msg-main\"></p><p class=\"msg-sub\" data-role=\"msg-sub\" hidden></p><p class=\"book-quote\" data-role=\"msg-quote\" hidden></p><div class=\"choices\" data-role=\"choices\" role=\"group\" aria-label=\"先猜猜看\"></div></section><section class=\"ctrl-card\" aria-label=\"操作區\"><div class=\"op-group\" data-role=\"ops\" hidden></div><div class=\"sec-group\" data-role=\"secs\" hidden><button type=\"button\" class=\"ck-ui-sec\" data-role=\"retry\">再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-role=\"prev\" disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-role=\"next\">下一步 →</button></div></section></div></div>";
const STEPS = {
      1: {
        title: '① 大腦叫手臂動',
        question: '是誰叫手臂舉起來的？',
        choices: [
          { id: 'heart', label: '❤️ 心臟', ok: false },
          { id: 'brain', label: '🧠 大腦', ok: true },
          { id: 'lung', label: '🫁 肺', ok: false }
        ],
        hint: '點一下大腦，或按「送出訊息」！',
        ops: [
          { id: 'arm', label: '送出訊息' },
          { id: 'leg', label: '抬腿' },
          { id: 'demo', label: '示範' }
        ],
        resOkArm: '猜對了！大腦送出訊息，手臂就動了！',
        resBadArm: '原來是大腦！大腦叫手臂舉起來。',
        resOkLeg: '猜對了！大腦送出訊息，腳就抬起來！',
        resBadLeg: '原來是大腦！大腦叫腳抬起來。',
        found: '訊息沿著神經跑到肌肉。',
        quote: '課本說：大腦向肌肉發送訊息來控制它們。'
      },
      2: {
        title: '② 感覺送回大腦',
        question: '手摸到小貓，訊息會跑到哪裡？',
        choices: [
          { id: 'foot', label: '🦶 腳', ok: false },
          { id: 'belly', label: '🫃 肚子', ok: false },
          { id: 'brain', label: '🧠 大腦', ok: true }
        ],
        hint: '按「摸」「聽」「看」，或點旁邊的東西！',
        ops: [
          { id: 'touch', label: '✋ 摸' },
          { id: 'hear', label: '👂 聽' },
          { id: 'see', label: '👀 看' },
          { id: 'demo', label: '示範' }
        ],
        resOk: '猜對了！感覺都送到大腦！',
        resBad: '原來是大腦！感覺都送到大腦。',
        found: '神經把訊息送到大腦。',
        quote: '課本說：神經將訊息從身體各處傳遞到大腦。'
      },
      3: {
        title: '③ 接住球！',
        question: '要接住球，訊息要怎麼走？',
        choices: [
          { id: 'hand-eye', label: '✋→👀 手到眼睛', ok: false },
          { id: 'eye-brain-hand', label: '👀→🧠→✋ 眼睛到大腦再到手', ok: true },
          { id: 'no-brain', label: '🙅 不用大腦', ok: false }
        ],
        hint: '按「丟球」，看看訊息怎麼走！',
        ops: [
          { id: 'throw', label: '丟球' },
          { id: 'demo', label: '示範' }
        ],
        resOk: '猜對了！接到球了！',
        resBad: '原來要先看再動！接到球了！',
        found: '眼睛看到，大腦叫手去接。',
        quote: '課本說：大腦控制著身體所做的一切事情。'
      }
    };

    const SENSE_THOUGHT = {
      touch: '軟軟的小貓！',
      hear: '叮噹！是鈴鐺',
      see: '黃色的花'
    };

    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const lerp = (a, b, t) => a + (b - a) * t;
    const easeOut = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
    const easeInOut = (t) => {
      const x = clamp(t, 0, 1);
      return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
    };

    function roundRectPath(ctx, x, y, w, h, r) {
      const rad = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + rad, y);
      ctx.arcTo(x + w, y, x + w, y + h, rad);
      ctx.arcTo(x + w, y + h, x, y + h, rad);
      ctx.arcTo(x, y + h, x, y, rad);
      ctx.arcTo(x, y, x + w, y, rad);
      ctx.closePath();
    }

    function polyLength(pts) {
      let total = 0;
      for (let i = 1; i < pts.length; i++) {
        total += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      }
      return total;
    }

    function samplePolyline(pts, t) {
      if (!pts.length) return { x: 0, y: 0 };
      if (pts.length === 1) return { x: pts[0].x, y: pts[0].y };
      const target = clamp(t, 0, 1) * polyLength(pts);
      let acc = 0;
      for (let i = 1; i < pts.length; i++) {
        const ax = pts[i - 1].x;
        const ay = pts[i - 1].y;
        const bx = pts[i].x;
        const by = pts[i].y;
        const seg = Math.hypot(bx - ax, by - ay);
        if (acc + seg >= target || i === pts.length - 1) {
          const u = seg > 0.0001 ? clamp((target - acc) / seg, 0, 1) : 1;
          return { x: lerp(ax, bx, u), y: lerp(ay, by, u) };
        }
        acc += seg;
      }
      return { x: pts[pts.length - 1].x, y: pts[pts.length - 1].y };
    }

    function strokePolyline(ctx, pts) {
      if (pts.length < 2) return;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i].x, pts[i].y);
      }
      ctx.stroke();
    }

    function distToPoint(px, py, q) {
      return Math.hypot(px - q.x, py - q.y);
    }

    function createAudio(hostAudio) {
      let ownCtx = null;
      let localMuted = false;

      function isMuted() {
        if (localMuted) return true;
        if (hostAudio && typeof hostAudio.muted === 'boolean') return hostAudio.muted;
        if (hostAudio && typeof hostAudio.isMuted === 'function') return Boolean(hostAudio.isMuted());
        return false;
      }

      function setMuted(val) {
        localMuted = Boolean(val);
        if (hostAudio) {
          if (typeof hostAudio.setMuted === 'function') {
            hostAudio.setMuted(localMuted);
          } else if (typeof hostAudio.toggle === 'function' && hostAudio.muted !== undefined && hostAudio.muted !== localMuted) {
            hostAudio.toggle();
          }
        }
      }

      function getCtx() {
        if (isMuted()) return null;
        if (hostAudio && hostAudio.ctx) return hostAudio.ctx;
        if (hostAudio && typeof hostAudio.getContext === 'function') {
          const c = hostAudio.getContext();
          if (c) return c;
        }
        if (!ownCtx) {
          const Ctor = window.AudioContext || window.webkitAudioContext;
          if (!Ctor) return null;
          ownCtx = new Ctor();
        }
        if (ownCtx.state === 'suspended') {
          ownCtx.resume().catch(() => {});
        }
        return ownCtx;
      }

      function tone(freqA, freqB, dur, type = 'sine', gain = 0.08, delay = 0) {
        const ac = getCtx();
        if (!ac) return;
        const t0 = ac.currentTime + delay;
        const osc = ac.createOscillator();
        const g = ac.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freqA, t0);
        if (freqB !== freqA) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqB), t0 + dur);
        }
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(gain, t0 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        osc.connect(g);
        g.connect(ac.destination);
        osc.start(t0);
        osc.stop(t0 + dur + 0.02);
      }

      return {
        isMuted,
        setMuted,
        toggleMute() {
          setMuted(!isMuted());
          return isMuted();
        },
        play(kind) {
          if (isMuted()) return;
          if (kind === 'pop') {
            tone(360, 560, 0.09, 'sine', 0.07);
          } else if (kind === 'pulse') {
            tone(520, 740, 0.12, 'triangle', 0.055);
          } else if (kind === 'ding') {
            tone(880, 1175, 0.24, 'sine', 0.08);
            tone(1320, 1320, 0.28, 'triangle', 0.045, 0.06);
          } else if (kind === 'bell') {
            tone(1046, 1046, 0.34, 'triangle', 0.075);
            tone(1568, 1568, 0.36, 'sine', 0.055, 0.12);
          } else if (kind === 'cat') {
            tone(540, 720, 0.14, 'sine', 0.055);
            tone(680, 490, 0.18, 'sine', 0.045, 0.11);
          } else if (kind === 'whoosh') {
            tone(300, 190, 0.18, 'sine', 0.05);
          } else if (kind === 'win') {
            tone(659, 659, 0.14, 'sine', 0.065, 0);
            tone(784, 784, 0.14, 'sine', 0.065, 0.09);
            tone(1046, 1046, 0.26, 'triangle', 0.07, 0.18);
          }
        },
        dispose() {
          if (ownCtx) {
            ownCtx.close().catch(() => {});
            ownCtx = null;
          }
        }
      };
    }

    export function mount(root, ctx = {}) {
      const labEl = root.querySelector('.lab');
      const canvas = root.querySelector('.scene-canvas');
      const g = canvas.getContext('2d');
      const tabs = Array.from(root.querySelectorAll('.ck-ui-tab'));
      const muteBtn = root.querySelector('[data-role="mute"]');
      const stepTitleEl = root.querySelector('[data-role="step-title"]');
      const msgMainEl = root.querySelector('[data-role="msg-main"]');
      const msgSubEl = root.querySelector('[data-role="msg-sub"]');
      const msgQuoteEl = root.querySelector('[data-role="msg-quote"]');
      const choicesEl = root.querySelector('[data-role="choices"]');
      const opsEl = root.querySelector('[data-role="ops"]');
      const secsEl = root.querySelector('[data-role="secs"]');
      const retryBtn = root.querySelector('[data-role="retry"]');
      const prevBtn = root.querySelector('[data-role="prev"]');
      const nextBtn = root.querySelector('[data-role="next"]');

      const signal = ctx.signal;
      const isPoster = ctx.shot === 'poster';
      const audio = createAudio(ctx.audio);
      const reducedMotion = Boolean(
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      );

      let width = 640;
      let height = 400;
      let dpr = 1;
      let lastRawTs = null;
      let hoverId = null;

      const state = {
        step: 1,
        phase: 'guess', // 'guess' | 'act' | 'result'
        choiceId: null,
        choiceCorrect: false,
        signals: [], // { dir: 'down'|'up', path: string, progress: number, dur: number }
        armUp: false,
        legUp: false,
        lastMove: 'arm',
        sense: null, // null | 'touch' | 'hear' | 'see'
        thought: null,
        thoughtPop: 0,
        ballCaught: false,
        throwStage: 'idle', // 'idle' | 'flying-sense' | 'flying-motor' | 'caught'
        ballT: 0,
        t: 0,
        armWavePhase: 0,
        legAnim: 0,
        armAnim: 0,
        petAnim: 0,
        bellAnim: 0,
        flowerAnim: 0,
        teacherThrowAnim: 0,
        brainFlash: 0,
        hitFlash: 0,
        sparkles: [], // { x, y, vx, vy, life, maxLife, color, r }
        blinkTimer: 2.2,
        blinking: false
      };

      let hitTargets = [];

      function normDt(arg) {
        if (typeof arg !== 'number' || !Number.isFinite(arg)) return 1 / 60;
        if (arg > 1000) {
          const d = lastRawTs == null ? 1 / 60 : (arg - lastRawTs) / 1000;
          lastRawTs = arg;
          return clamp(d, 0, 0.1);
        }
        if (arg > 0.5) return clamp(arg / 1000, 0, 0.1);
        return clamp(arg, 0, 0.1);
      }

      function spawnSparkles(x, y, color, count = 10) {
        if (reducedMotion || isPoster) return;
        for (let i = 0; i < count; i++) {
          const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
          const sp = 28 + Math.random() * 54;
          state.sparkles.push({
            x,
            y,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp - 12,
            life: 0,
            maxLife: 0.45 + Math.random() * 0.3,
            color,
            r: 2.6 + Math.random() * 2.2
          });
        }
      }

      function resetStepScene() {
        state.signals = [];
        state.armUp = false;
        state.legUp = false;
        state.lastMove = 'arm';
        state.sense = null;
        state.thought = null;
        state.thoughtPop = 0;
        state.ballCaught = false;
        state.throwStage = 'idle';
        state.ballT = 0;
        state.armAnim = 0;
        state.legAnim = 0;
        state.petAnim = 0;
        state.bellAnim = 0;
        state.flowerAnim = 0;
        state.teacherThrowAnim = 0;
        state.brainFlash = 0;
        state.hitFlash = 0;
        state.sparkles = [];
        hoverId = null;
        canvas.style.cursor = 'default';
      }

      function setStep(n) {
        const nextStep = clamp(Number(n) || 1, 1, 3);
        state.step = nextStep;
        state.phase = 'guess';
        state.choiceId = null;
        state.choiceCorrect = false;
        resetStepScene();
        syncUI();
      }

      function choose(choiceId) {
        const cfg = STEPS[state.step];
        const found = cfg.choices.find((c) => c.id === choiceId);
        if (!found) return;
        state.choiceId = found.id;
        state.choiceCorrect = found.ok;
        state.phase = 'act';
        audio.play('pop');
        syncUI();
      }

      function ensureActPhase() {
        if (state.phase === 'guess') {
          const okChoice = STEPS[state.step].choices.find((c) => c.ok);
          state.choiceId = okChoice ? okChoice.id : null;
          state.choiceCorrect = true;
          state.phase = 'act';
        }
      }

      function triggerStep1(target) {
        if (state.phase === 'guess') return;
        state.signals = [];
        state.lastMove = target;
        state.brainFlash = 1;
        if (target === 'leg') {
          state.armUp = false;
          state.signals.push({ dir: 'down', path: 'brain-to-leg', progress: 0, dur: 1.15 });
        } else {
          state.legUp = false;
          state.signals.push({ dir: 'down', path: 'brain-to-arm', progress: 0, dur: 1.0 });
        }
        audio.play('pulse');
        syncOpHighlight();
      }

      function triggerStep2(sense) {
        if (state.phase === 'guess') return;
        state.signals = [];
        state.sense = sense;
        state.thought = null;
        state.thoughtPop = 0;
        if (sense === 'touch') {
          state.signals.push({ dir: 'up', path: 'hand-to-brain', progress: 0, dur: 1.1 });
          audio.play('cat');
        } else if (sense === 'hear') {
          state.bellAnim = 1;
          state.signals.push({ dir: 'up', path: 'ear-to-brain', progress: 0, dur: 0.85 });
          audio.play('bell');
        } else if (sense === 'see') {
          state.flowerAnim = 1;
          state.signals.push({ dir: 'up', path: 'eye-to-brain', progress: 0, dur: 0.85 });
          audio.play('pulse');
        }
        syncOpHighlight();
      }

      function triggerStep3Throw() {
        if (state.phase === 'guess') return;
        state.signals = [];
        state.ballCaught = false;
        state.armUp = false;
        state.armAnim = 0;
        state.thought = null;
        state.throwStage = 'flying-sense';
        state.ballT = 0;
        state.teacherThrowAnim = 1;
        state.signals.push({ dir: 'up', path: 'eye-to-brain', progress: 0, dur: 0.95 });
        audio.play('whoosh');
        syncOpHighlight();
      }

      function runDemo() {
        if (state.step === 1) {
          triggerStep1('arm');
        } else if (state.step === 2) {
          triggerStep2('touch');
        } else {
          triggerStep3Throw();
        }
      }

      function retryStep() {
        resetStepScene();
        if (state.phase !== 'guess') {
          state.phase = 'act';
        }
        audio.play('pop');
        syncUI();
      }

      function syncMuteUI() {
        const m = audio.isMuted();
        muteBtn.textContent = m ? '🔇' : '🔊';
        muteBtn.setAttribute('aria-pressed', String(m));
        muteBtn.setAttribute('aria-label', m ? '開啟聲音' : '靜音');
      }

      function syncOpHighlight() {
        const btns = Array.from(opsEl.querySelectorAll('.ck-ui-op'));
        for (const btn of btns) {
          const op = btn.dataset.op;
          let isOn = false;
          if (state.step === 1) {
            isOn = (op === 'arm' && (state.lastMove === 'arm' && (state.armUp || state.signals.some((s) => s.path === 'brain-to-arm'))))
              || (op === 'leg' && (state.lastMove === 'leg' && (state.legUp || state.signals.some((s) => s.path === 'brain-to-leg'))));
          } else if (state.step === 2) {
            isOn = op === state.sense;
          } else if (state.step === 3) {
            isOn = op === 'throw' && state.throwStage !== 'idle';
          }
          btn.classList.toggle('is-on', isOn);
          btn.setAttribute('aria-pressed', String(isOn));
        }
      }

      function syncUI() {
        const cfg = STEPS[state.step];
        tabs.forEach((t) => {
          const active = Number(t.dataset.step) === state.step;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });

        prevBtn.disabled = state.step <= 1;
        nextBtn.disabled = state.step >= 3;
        stepTitleEl.textContent = cfg.title;

        // Choices
        choicesEl.innerHTML = '';
        if (state.phase === 'guess') {
          msgMainEl.textContent = cfg.question;
          msgSubEl.hidden = true;
          msgQuoteEl.hidden = true;
          choicesEl.hidden = false;
          for (const c of cfg.choices) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ck-ui-choice' + (state.choiceId === c.id ? ' is-selected' : '');
            btn.dataset.choice = c.id;
            btn.textContent = c.label;
            btn.setAttribute('aria-pressed', String(state.choiceId === c.id));
            btn.addEventListener('click', () => choose(c.id), { signal });
            choicesEl.appendChild(btn);
          }
          opsEl.hidden = true;
          secsEl.hidden = true;
          opsEl.innerHTML = '';
        } else {
          choicesEl.hidden = true;
          opsEl.hidden = false;
          secsEl.hidden = false;
          if (state.phase === 'act') {
            msgMainEl.textContent = cfg.hint;
            msgSubEl.hidden = true;
            msgQuoteEl.hidden = true;
          } else {
            let mainText = '';
            if (state.step === 1) {
              if (state.lastMove === 'leg') {
                mainText = state.choiceCorrect ? cfg.resOkLeg : cfg.resBadLeg;
              } else {
                mainText = state.choiceCorrect ? cfg.resOkArm : cfg.resBadArm;
              }
            } else {
              mainText = state.choiceCorrect ? cfg.resOk : cfg.resBad;
            }
            msgMainEl.textContent = mainText;
            msgSubEl.textContent = cfg.found;
            msgSubEl.hidden = false;
            msgQuoteEl.textContent = cfg.quote;
            msgQuoteEl.hidden = false;
          }

          opsEl.innerHTML = '';
          for (const op of cfg.ops) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ck-ui-op';
            btn.dataset.op = op.id;
            btn.textContent = op.label;
            btn.addEventListener('click', () => {
              if (state.step === 1) {
                if (op.id === 'leg') triggerStep1('leg');
                else triggerStep1('arm');
              } else if (state.step === 2) {
                if (op.id === 'demo') triggerStep2('touch');
                else triggerStep2(op.id);
              } else {
                triggerStep3Throw();
              }
            }, { signal });
            opsEl.appendChild(btn);
          }
          syncOpHighlight();
        }
        syncMuteUI();
      }

      function computeLayout() {
        const isNarrow = width < 560;
        const feetY = isNarrow ? height * 0.90 : height * 0.90;
        let gx = width * 0.5;
        let H = Math.min(height * 0.72, width * 0.62);
        let tx = 0;
        let Ht = 0;

        if (state.step === 2) {
          gx = width * 0.50;
          H = isNarrow ? Math.min(height * 0.62, width * 0.56) : Math.min(height * 0.61, width * 0.44);
        } else if (state.step === 3) {
          H = isNarrow ? Math.min(height * 0.59, width * 0.53) : Math.min(height * 0.67, width * 0.44);
          Ht = H * 1.16;
          tx = isNarrow ? width * 0.185 : width * 0.21;
          gx = isNarrow ? width * 0.655 : width * 0.71;
        }
        return { isNarrow, feetY, gx, H, tx, Ht };
      }

      function computeRig(lay) {
        const { gx, feetY, H, tx, Ht, isNarrow } = lay;
        const breathe = reducedMotion ? 0 : Math.sin(state.t * 1.9) * H * 0.006;
        const headBob = breathe * 0.9;

        const hipY = feetY - H * 0.29 + breathe * 0.3;
        const shoulderY = feetY - H * 0.55 + breathe;
        const headCx = gx;
        const headCy = feetY - H * 0.77 + headBob;
        const headRx = H * 0.165;
        const headRy = H * 0.15;

        const brain = {
          x: headCx,
          y: headCy - H * 0.055,
          rx: H * 0.095,
          ry: H * 0.058
        };

        const spineTop = { x: headCx, y: headCy + H * 0.01 };
        const spineBot = { x: headCx, y: hipY + H * 0.015 };
        const armRootL = { x: headCx, y: shoulderY + H * 0.03 };
        const armRootR = { x: headCx, y: shoulderY + H * 0.03 };
        const legRootL = { x: headCx, y: spineBot.y - H * 0.01 };
        const legRootR = { x: headCx, y: spineBot.y - H * 0.01 };

        // Left arm (viewer's left)
        const lSh = { x: gx - H * 0.102, y: shoulderY + H * 0.01 };
        let lEl = { x: gx - H * 0.185, y: shoulderY + H * 0.12 };
        let lHa = { x: gx - H * 0.225, y: shoulderY + H * 0.22 };

        // Right arm (viewer's right)
        const rSh = { x: gx + H * 0.102, y: shoulderY + H * 0.01 };
        let rEl = { x: gx + H * 0.185, y: shoulderY + H * 0.12 };
        let rHa = { x: gx + H * 0.225, y: shoulderY + H * 0.22 };

        // Step 1 right arm waving
        if (state.step === 1 && state.armAnim > 0.01) {
          const e = easeOut(state.armAnim);
          const wave = reducedMotion ? 0 : Math.sin(state.armWavePhase * 6.5) * H * 0.045 * e;
          rEl = {
            x: lerp(rEl.x, gx + H * 0.23, e),
            y: lerp(rEl.y, shoulderY - H * 0.08, e)
          };
          rHa = {
            x: lerp(rHa.x, gx + H * 0.29 + wave, e),
            y: lerp(rHa.y, shoulderY - H * 0.26, e)
          };
        }

        // Step 2 object coordinates
        const catPos = {
          x: state.step === 2 ? gx - Math.max(H * 0.37, isNarrow ? 64 : 84) : 0,
          y: feetY - H * 0.03
        };
        const catHead = { x: catPos.x + H * 0.02, y: catPos.y - H * 0.14 };
        const flowerPos = {
          x: state.step === 2 ? Math.max(38, gx - Math.max(H * 0.62, isNarrow ? 114 : 165)) : 0,
          y: feetY - H * 0.01
        };
        const flowerHead = { x: flowerPos.x, y: headCy + H * 0.02 };
        const bellPos = {
          x: state.step === 2 ? Math.min(width - 38, gx + Math.max(H * 0.62, isNarrow ? 116 : 168)) : 0,
          y: headCy + H * 0.02
        };

        // Step 2 left arm petting cat
        if (state.step === 2 && state.petAnim > 0.01) {
          const e = easeOut(state.petAnim);
          const pat = reducedMotion ? 0 : Math.sin(state.t * 5.2) * H * 0.022 * e;
          lEl = {
            x: lerp(lEl.x, (lSh.x + catHead.x) * 0.52, e),
            y: lerp(lEl.y, shoulderY + H * 0.14, e)
          };
          lHa = {
            x: lerp(lHa.x, catHead.x + H * 0.04, e),
            y: lerp(lHa.y, catHead.y - H * 0.06 + pat, e)
          };
        }

        // Step 3 Teacher Brown & ball arc
        const tShoulderY = feetY - Ht * 0.61;
        const tThrowHand = {
          x: tx + Ht * 0.22 + (state.teacherThrowAnim > 0.1 ? Math.sin(Math.min(1, state.teacherThrowAnim) * Math.PI) * Ht * 0.06 : 0),
          y: tShoulderY + Ht * 0.08 - (state.teacherThrowAnim > 0.1 ? Math.sin(Math.min(1, state.teacherThrowAnim) * Math.PI) * Ht * 0.08 : 0)
        };
        const catchTarget = { x: gx - H * 0.28, y: shoulderY + H * 0.04 };

        if (state.step === 3 && state.armAnim > 0.01) {
          const e = easeOut(state.armAnim);
          lEl = {
            x: lerp(lEl.x, gx - H * 0.20, e),
            y: lerp(lEl.y, shoulderY + H * 0.07, e)
          };
          lHa = {
            x: lerp(lHa.x, catchTarget.x, e),
            y: lerp(lHa.y, catchTarget.y, e)
          };
        }

        const ballP0 = { x: tx + Ht * 0.23, y: tShoulderY + Ht * 0.05 };
        const ballP2 = { x: catchTarget.x - H * 0.02, y: catchTarget.y };
        const ballP1 = {
          x: (ballP0.x + ballP2.x) * 0.5,
          y: Math.min(ballP0.y, ballP2.y) - H * 0.36
        };

        let ball = { x: ballP0.x, y: ballP0.y, r: Math.max(12, H * 0.068) };
        if (state.step === 3) {
          if (state.throwStage === 'flying-sense' || state.throwStage === 'flying-motor' || state.throwStage === 'caught') {
            const u = clamp(state.ballT, 0, 1);
            const omt = 1 - u;
            ball.x = omt * omt * ballP0.x + 2 * omt * u * ballP1.x + u * u * ballP2.x;
            ball.y = omt * omt * ballP0.y + 2 * omt * u * ballP1.y + u * u * ballP2.y;
          } else {
            ball.x = tThrowHand.x;
            ball.y = tThrowHand.y;
          }
        }

        // Legs
        const lHip = { x: gx - H * 0.055, y: hipY };
        const lKnee = { x: gx - H * 0.062, y: feetY - H * 0.145 };
        const lFoot = { x: gx - H * 0.065, y: feetY - H * 0.015 };

        const rHip = { x: gx + H * 0.055, y: hipY };
        let rKnee = { x: gx + H * 0.062, y: feetY - H * 0.145 };
        let rFoot = { x: gx + H * 0.065, y: feetY - H * 0.015 };

        if (state.step === 1 && state.legAnim > 0.01) {
          const e = easeOut(state.legAnim);
          const sway = reducedMotion ? 0 : Math.sin(state.t * 3.5) * H * 0.014 * e;
          rKnee = {
            x: lerp(rKnee.x, gx + H * 0.19, e),
            y: lerp(rKnee.y, feetY - H * 0.22 + sway, e)
          };
          rFoot = {
            x: lerp(rFoot.x, gx + H * 0.24, e),
            y: lerp(rFoot.y, feetY - H * 0.10 + sway, e)
          };
        }

        // Eyes & ears
        const leftEye = { x: headCx - H * 0.062, y: headCy + H * 0.02 };
        const rightEye = { x: headCx + H * 0.062, y: headCy + H * 0.02 };
        const leftEar = { x: headCx - headRx * 0.96, y: headCy + H * 0.02 };
        const rightEar = { x: headCx + headRx * 0.96, y: headCy + H * 0.02 };

        const paths = {
          'brain-to-arm': [
            { x: brain.x, y: brain.y + brain.ry * 0.35 },
            spineTop,
            armRootR,
            rSh,
            rEl,
            rHa
          ],
          'brain-to-leg': [
            { x: brain.x, y: brain.y + brain.ry * 0.35 },
            spineTop,
            legRootR,
            rHip,
            rKnee,
            rFoot
          ],
          'hand-to-brain': [
            lHa,
            lEl,
            lSh,
            armRootL,
            spineTop,
            { x: brain.x, y: brain.y + brain.ry * 0.35 }
          ],
          'ear-to-brain': [
            rightEar,
            { x: headCx + headRx * 0.62, y: headCy - H * 0.03 },
            { x: brain.x + brain.rx * 0.55, y: brain.y + brain.ry * 0.25 }
          ],
          'eye-to-brain': [
            leftEye,
            { x: headCx - headRx * 0.42, y: headCy - H * 0.028 },
            { x: brain.x - brain.rx * 0.42, y: brain.y + brain.ry * 0.32 }
          ],
          'left-leg-static': [
            legRootL,
            lHip,
            lKnee,
            lFoot
          ]
        };

        // Step 3 uses left arm to catch ball
        if (state.step === 3) {
          paths['brain-to-arm'] = [
            { x: brain.x, y: brain.y + brain.ry * 0.35 },
            spineTop,
            armRootL,
            lSh,
            lEl,
            lHa
          ];
        }

        return {
          lay,
          headCx, headCy, headRx, headRy,
          shoulderY, hipY,
          brain, spineTop, spineBot,
          armRootL, armRootR, legRootL, legRootR,
          lSh, lEl, lHa,
          rSh, rEl, rHa,
          lHip, lKnee, lFoot,
          rHip, rKnee, rFoot,
          leftEye, rightEye, leftEar, rightEar,
          catPos, catHead,
          flowerPos, flowerHead,
          bellPos,
          tThrowHand, ballP0, ballP1, ballP2, ball,
          paths
        };
      }

      function drawBackground(rig) {
        const { feetY, H } = rig.lay;
        // Wall
        const wallGrad = g.createLinearGradient(0, 0, 0, feetY);
        wallGrad.addColorStop(0, '#fcf8ef');
        wallGrad.addColorStop(1, '#f0e8d8');
        g.fillStyle = wallGrad;
        g.fillRect(0, 0, width, feetY);

        // Floor
        const floorGrad = g.createLinearGradient(0, feetY, 0, height);
        floorGrad.addColorStop(0, '#eedcc3');
        floorGrad.addColorStop(1, '#e1c9a5');
        g.fillStyle = floorGrad;
        g.fillRect(0, feetY - 8, width, height - feetY + 8);

        // Baseboard
        g.fillStyle = '#e4cfa8';
        g.fillRect(0, feetY - 14, width, 7);
        g.strokeStyle = '#d3ba91';
        g.lineWidth = 1;
        for (let y = feetY + 12; y < height; y += 16) {
          g.beginPath();
          g.moveTo(0, y);
          g.lineTo(width, y);
          g.stroke();
        }

        // Chalkboard (centered behind Grace or middle of scene)
        const cbW = Math.min(width * (state.step === 3 ? 0.56 : 0.44), 310);
        const cbH = Math.min(height * 0.34, 140);
        const cbX = state.step === 3 ? width * 0.24 : (width - cbW) * 0.5;
        const cbY = height * 0.14;
        g.fillStyle = '#cfb08e';
        roundRectPath(g, cbX - 6, cbY - 6, cbW + 12, cbH + 14, 8);
        g.fill();
        g.fillStyle = '#d7e6de';
        roundRectPath(g, cbX, cbY, cbW, cbH, 4);
        g.fill();
        // Faint chalk tray & chalk sticks
        g.fillStyle = '#c49d75';
        g.fillRect(cbX - 2, cbY + cbH + 2, cbW + 4, 6);
        g.fillStyle = '#ffffff';
        g.fillRect(cbX + 16, cbY + cbH - 1, 18, 3);
        g.fillStyle = '#f8d2c6';
        g.fillRect(cbX + 40, cbY + cbH - 1, 16, 3);

        // Classroom window on left (steps 1 & 2 when wide enough)
        if (width >= 480 && state.step !== 3) {
          const wx = 18;
          const wy = height * 0.13;
          const ww = Math.min(width * 0.18, 128);
          const wh = Math.min(height * 0.32, 130);
          g.fillStyle = '#e3f4f8';
          roundRectPath(g, wx, wy, ww, wh, 6);
          g.fill();
          // Drifting cloud
          g.save();
          roundRectPath(g, wx, wy, ww, wh, 6);
          g.clip();
          const drift = reducedMotion ? 0 : ((state.t * 9) % (ww + 60)) - 30;
          g.fillStyle = 'rgba(255,255,255,0.88)';
          g.beginPath();
          g.arc(wx + drift, wy + wh * 0.38, 13, 0, Math.PI * 2);
          g.arc(wx + drift + 14, wy + wh * 0.33, 15, 0, Math.PI * 2);
          g.arc(wx + drift + 27, wy + wh * 0.39, 11, 0, Math.PI * 2);
          g.fill();
          g.restore();
          g.strokeStyle = '#d3b897';
          g.lineWidth = 4;
          roundRectPath(g, wx, wy, ww, wh, 6);
          g.stroke();
          g.lineWidth = 2;
          g.beginPath();
          g.moveTo(wx + ww * 0.5, wy);
          g.lineTo(wx + ww * 0.5, wy + wh);
          g.moveTo(wx, wy + wh * 0.52);
          g.lineTo(wx + ww, wy + wh * 0.52);
          g.stroke();
        }

        // Bunting garland along top
        if (state.step !== 3) {
          g.strokeStyle = '#d3c5b2';
          g.lineWidth = 1.5;
          g.beginPath();
          g.moveTo(0, 12);
          g.quadraticCurveTo(width * 0.5, 28, width, 12);
          g.stroke();
          const colors = ['#f6c8b6', '#cfe4de', '#f8e6b4', '#dfd6ee'];
          const count = width < 460 ? 7 : 11;
          for (let i = 1; i < count; i++) {
            const u = i / count;
            const bx = width * u;
            const by = (1 - u) * (1 - u) * 12 + 2 * (1 - u) * u * 28 + u * u * 12;
            g.fillStyle = colors[i % colors.length];
            g.beginPath();
            g.moveTo(bx - 8, by);
            g.lineTo(bx + 8, by);
            g.lineTo(bx, by + 13);
            g.closePath();
            g.fill();
          }
        }

        // Potted plant on right corner in step 1
        if (state.step === 1 && width >= 430) {
          const px = width - 44;
          const py = feetY - 2;
          const sway = reducedMotion ? 0 : Math.sin(state.t * 1.4) * 3;
          g.fillStyle = '#d89b79';
          g.beginPath();
          g.moveTo(px - 15, py - 24);
          g.lineTo(px + 15, py - 24);
          g.lineTo(px + 11, py);
          g.lineTo(px - 11, py);
          g.closePath();
          g.fill();
          g.fillStyle = '#89b99c';
          g.beginPath();
          g.ellipse(px - 10 + sway * 0.5, py - 34, 7, 15, -0.55, 0, Math.PI * 2);
          g.ellipse(px + 10 + sway * 0.6, py - 36, 7, 16, 0.5, 0, Math.PI * 2);
          g.ellipse(px + sway * 0.7, py - 42, 7, 18, 0.05, 0, Math.PI * 2);
          g.fill();
        }

        // Subtle soft shadow under Grace
        g.fillStyle = 'rgba(130, 108, 86, 0.18)';
        g.beginPath();
        g.ellipse(rig.lay.gx, feetY - 1, H * 0.17, H * 0.032, 0, 0, Math.PI * 2);
        g.fill();
      }

      function drawStep2Props(rig) {
        const { H } = rig.lay;
        const { catPos, catHead, flowerPos, flowerHead, bellPos } = rig;

        // 1. Flower in pot on tall green stem
        const sway = reducedMotion ? 0 : Math.sin(state.t * 1.7) * 2.8;
        const fx = flowerPos.x;
        const fy = flowerPos.y;
        const hx = flowerHead.x + sway;
        const hy = flowerHead.y;
        const fHover = hoverId === 'flower' || state.sense === 'see';
        if (fHover && state.phase !== 'guess') {
          g.fillStyle = 'rgba(255, 224, 92, 0.28)';
          g.beginPath();
          g.arc(hx, hy, Math.max(24, H * 0.13), 0, Math.PI * 2);
          g.fill();
        }
        // Soft shadow
        g.fillStyle = 'rgba(130, 108, 86, 0.16)';
        g.beginPath();
        g.ellipse(fx, fy, 18, 4.5, 0, 0, Math.PI * 2);
        g.fill();
        // Stem
        g.strokeStyle = '#6da665';
        g.lineWidth = Math.max(4, H * 0.022);
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(fx, fy - 20);
        g.quadraticCurveTo(fx - 5, (fy + hy) * 0.5, hx, hy);
        g.stroke();
        // Leaves
        g.fillStyle = '#7bb86f';
        g.beginPath();
        g.ellipse(fx - 10, fy - 42, 11, 5.5, -0.5, 0, Math.PI * 2);
        g.ellipse(fx + 10, fy - 56, 11, 5.5, 0.45, 0, Math.PI * 2);
        g.fill();
        // Terracotta pot
        g.fillStyle = '#d98f6c';
        g.beginPath();
        g.moveTo(fx - 15, fy - 24);
        g.lineTo(fx + 15, fy - 24);
        g.lineTo(fx + 11, fy);
        g.lineTo(fx - 11, fy);
        g.closePath();
        g.fill();
        g.fillStyle = '#e5a484';
        roundRectPath(g, fx - 17, fy - 28, 34, 7, 3);
        g.fill();
        // Yellow petals
        const pRad = Math.max(11, H * 0.068) * (1 + (reducedMotion ? 0 : state.flowerAnim * 0.1));
        for (let i = 0; i < 8; i++) {
          const a = (Math.PI * 2 * i) / 8 + (reducedMotion ? 0 : state.t * 0.25);
          g.fillStyle = i % 2 === 0 ? '#ffd84d' : '#ffca28';
          g.beginPath();
          g.ellipse(hx + Math.cos(a) * pRad * 0.85, hy + Math.sin(a) * pRad * 0.85, pRad * 0.52, pRad * 0.34, a, 0, Math.PI * 2);
          g.fill();
        }
        g.fillStyle = '#b9772a';
        g.beginPath();
        g.arc(hx, hy, pRad * 0.42, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#d79642';
        g.beginPath();
        g.arc(hx - 2, hy - 2, pRad * 0.2, 0, Math.PI * 2);
        g.fill();
        // Gentle sight dashed line when looking
        if (state.sense === 'see') {
          g.save();
          g.strokeStyle = 'rgba(244, 184, 30, 0.55)';
          g.lineWidth = 2;
          g.setLineDash([5, 5]);
          g.beginPath();
          g.moveTo(hx + pRad, hy);
          g.lineTo(rig.leftEye.x - 4, rig.leftEye.y);
          g.stroke();
          g.restore();
        }

        // 2. Fluffy Cat on cushion
        const cx = catPos.x;
        const cy = catPos.y;
        const cHover = hoverId === 'cat' || state.sense === 'touch';
        if (cHover && state.phase !== 'guess') {
          g.fillStyle = 'rgba(255, 224, 92, 0.28)';
          g.beginPath();
          g.ellipse(cx, cy - H * 0.08, Math.max(28, H * 0.16), Math.max(22, H * 0.13), 0, 0, Math.PI * 2);
          g.fill();
        }
        // Cushion
        g.fillStyle = '#a8d3d6';
        g.beginPath();
        g.ellipse(cx, cy, Math.max(25, H * 0.13), Math.max(8, H * 0.036), 0, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#89bcc0';
        g.beginPath();
        g.ellipse(cx, cy + 3, Math.max(23, H * 0.12), Math.max(6, H * 0.025), 0, 0, Math.PI * 2);
        g.fill();
        // Wagging tail
        const tailWag = reducedMotion ? 0 : Math.sin(state.t * (state.sense === 'touch' ? 5 : 2.1)) * 7;
        g.strokeStyle = '#f2a96a';
        g.lineWidth = Math.max(5.5, H * 0.03);
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(cx - H * 0.08, cy - H * 0.04);
        g.quadraticCurveTo(cx - H * 0.17, cy - H * 0.10 + tailWag * 0.5, cx - H * 0.14 + tailWag, cy - H * 0.19);
        g.stroke();
        // Body
        const cr = Math.max(14, H * 0.075);
        g.fillStyle = '#f4b375';
        g.beginPath();
        g.ellipse(cx - 2, cy - cr * 0.65, cr * 1.15, cr * 0.85, 0, 0, Math.PI * 2);
        g.fill();
        // Chest cream patch
        g.fillStyle = '#fff0dd';
        g.beginPath();
        g.ellipse(cx + 3, cy - cr * 0.55, cr * 0.55, cr * 0.55, 0, 0, Math.PI * 2);
        g.fill();
        // Head
        const chx = catHead.x;
        const chy = catHead.y;
        const hr = Math.max(13, H * 0.068);
        // Ears
        g.fillStyle = '#f2a96a';
        g.beginPath();
        g.moveTo(chx - hr * 0.8, chy - hr * 0.35);
        g.lineTo(chx - hr * 0.55, chy - hr * 1.25);
        g.lineTo(chx - hr * 0.05, chy - hr * 0.72);
        g.closePath();
        g.fill();
        g.beginPath();
        g.moveTo(chx + hr * 0.8, chy - hr * 0.35);
        g.lineTo(chx + hr * 0.55, chy - hr * 1.25);
        g.lineTo(chx + hr * 0.05, chy - hr * 0.72);
        g.closePath();
        g.fill();
        g.fillStyle = '#f7c1be';
        g.beginPath();
        g.moveTo(chx - hr * 0.64, chy - hr * 0.45);
        g.lineTo(chx - hr * 0.5, chy - hr * 1.0);
        g.lineTo(chx - hr * 0.16, chy - hr * 0.65);
        g.closePath();
        g.fill();
        g.beginPath();
        g.moveTo(chx + hr * 0.64, chy - hr * 0.45);
        g.lineTo(chx + hr * 0.5, chy - hr * 1.0);
        g.lineTo(chx + hr * 0.16, chy - hr * 0.65);
        g.closePath();
        g.fill();
        g.fillStyle = '#f7b97e';
        g.beginPath();
        g.ellipse(chx, chy, hr * 1.08, hr * 0.92, 0, 0, Math.PI * 2);
        g.fill();
        // Tabby forehead stripes
        g.strokeStyle = '#d98947';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(chx - 4, chy - hr * 0.76);
        g.lineTo(chx - 2, chy - hr * 0.45);
        g.moveTo(chx + 4, chy - hr * 0.76);
        g.lineTo(chx + 2, chy - hr * 0.45);
        g.stroke();
        // Eyes
        g.strokeStyle = '#2d2520';
        g.fillStyle = '#2d2520';
        g.lineWidth = 1.8;
        if (state.sense === 'touch') {
          g.beginPath();
          g.arc(chx - hr * 0.36, chy - hr * 0.05, 3, Math.PI, 0);
          g.stroke();
          g.beginPath();
          g.arc(chx + hr * 0.36, chy - hr * 0.05, 3, Math.PI, 0);
          g.stroke();
        } else {
          g.beginPath();
          g.arc(chx - hr * 0.36, chy - hr * 0.08, 2.3, 0, Math.PI * 2);
          g.arc(chx + hr * 0.36, chy - hr * 0.08, 2.3, 0, Math.PI * 2);
          g.fill();
        }
        // Nose & whiskers
        g.fillStyle = '#eb8d8d';
        g.beginPath();
        g.arc(chx, chy + hr * 0.14, 2.2, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = '#a66b3c';
        g.lineWidth = 1.2;
        g.beginPath();
        g.moveTo(chx - hr * 0.65, chy + hr * 0.14);
        g.lineTo(chx - hr * 1.15, chy + hr * 0.05);
        g.moveTo(chx + hr * 0.65, chy + hr * 0.14);
        g.lineTo(chx + hr * 1.15, chy + hr * 0.05);
        g.stroke();

        // 3. Hanging Brass Bell
        const bx = bellPos.x;
        const by = bellPos.y;
        const swing = reducedMotion ? 0 : Math.sin(state.t * 16) * state.bellAnim * 0.35;
        const bHover = hoverId === 'bell' || state.sense === 'hear';
        if (bHover && state.phase !== 'guess') {
          g.fillStyle = 'rgba(255, 224, 92, 0.28)';
          g.beginPath();
          g.arc(bx, by, Math.max(24, H * 0.13), 0, Math.PI * 2);
          g.fill();
        }
        // Support hook cord
        g.strokeStyle = '#8b7765';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(bx, Math.max(12, by - H * 0.34));
        g.lineTo(bx, by - 14);
        g.stroke();
        g.save();
        g.translate(bx, by - 14);
        g.rotate(swing);
        const br = Math.max(13, H * 0.072);
        const bGrad = g.createLinearGradient(-br, 0, br, br * 1.4);
        bGrad.addColorStop(0, '#ffe67d');
        bGrad.addColorStop(0.55, '#f0be3b');
        bGrad.addColorStop(1, '#c9931c');
        g.fillStyle = bGrad;
        g.beginPath();
        g.moveTo(-br * 0.48, 4);
        g.quadraticCurveTo(-br * 0.9, br * 0.95, -br * 1.05, br * 1.32);
        g.lineTo(br * 1.05, br * 1.32);
        g.quadraticCurveTo(br * 0.9, br * 0.95, br * 0.48, 4);
        g.quadraticCurveTo(0, -6, -br * 0.48, 4);
        g.closePath();
        g.fill();
        g.strokeStyle = '#a87a14';
        g.lineWidth = 1.6;
        g.stroke();
        // Bell clapper
        g.fillStyle = '#996d11';
        g.beginPath();
        g.arc(0, br * 1.42, br * 0.24, 0, Math.PI * 2);
        g.fill();
        // Top knob
        g.fillStyle = '#d19b1f';
        g.beginPath();
        g.arc(0, 0, 4, 0, Math.PI * 2);
        g.fill();
        g.restore();

        // Sound wave arcs when ringing
        if (state.sense === 'hear' || state.bellAnim > 0.05) {
          g.save();
          g.strokeStyle = `rgba(244, 179, 25, ${0.45 + 0.35 * Math.sin(state.t * 10)})`;
          g.lineWidth = 2.4;
          for (let i = 1; i <= 2; i++) {
            const rad = br + i * 9 + (reducedMotion ? 0 : (state.t * 22) % 8);
            g.beginPath();
            g.arc(bx - 4, by + 2, rad, Math.PI * 0.78, Math.PI * 1.25);
            g.stroke();
          }
          g.restore();
        }
      }

      function drawTeacherBrown(rig) {
        const { tx, feetY, Ht, isNarrow } = rig.lay;
        const breathe = reducedMotion ? 0 : Math.sin(state.t * 1.7 + 1) * Ht * 0.005;
        const headY = feetY - Ht * 0.80 + breathe;
        const shY = feetY - Ht * 0.61 + breathe;
        const hipY = feetY - Ht * 0.36 + breathe * 0.4;
        const hr = Ht * 0.135;

        // Shadow
        g.fillStyle = 'rgba(130, 108, 86, 0.18)';
        g.beginPath();
        g.ellipse(tx, feetY - 1, Ht * 0.15, Ht * 0.028, 0, 0, Math.PI * 2);
        g.fill();

        // Legs (dark tights under a skirt) - local patch: Ms. Brown is a woman
        g.strokeStyle = '#6b5a4e';
        g.lineWidth = Math.max(9, Ht * 0.068);
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(tx - Ht * 0.05, hipY);
        g.lineTo(tx - Ht * 0.055, feetY - Ht * 0.025);
        g.moveTo(tx + Ht * 0.05, hipY);
        g.lineTo(tx + Ht * 0.055, feetY - Ht * 0.025);
        g.stroke();
        // Shoes
        g.fillStyle = '#5d4637';
        g.beginPath();
        g.ellipse(tx - Ht * 0.05, feetY - Ht * 0.015, Ht * 0.052, Ht * 0.022, 0, 0, Math.PI * 2);
        g.ellipse(tx + Ht * 0.065, feetY - Ht * 0.015, Ht * 0.052, Ht * 0.022, 0, 0, Math.PI * 2);
        g.fill();

        // Skirt (local patch)
        g.fillStyle = '#8a6a4f';
        g.beginPath();
        g.moveTo(tx - Ht * 0.115, hipY - Ht * 0.02);
        g.lineTo(tx + Ht * 0.115, hipY - Ht * 0.02);
        g.lineTo(tx + Ht * 0.16, hipY + Ht * 0.17);
        g.lineTo(tx - Ht * 0.16, hipY + Ht * 0.17);
        g.closePath();
        g.fill();
        // Torso (green cardigan + cream shirt)
        g.fillStyle = '#5f9a62';
        roundRectPath(g, tx - Ht * 0.125, shY, Ht * 0.25, hipY - shY + Ht * 0.035, Ht * 0.06);
        g.fill();
        g.fillStyle = '#fff6e8';
        g.beginPath();
        g.moveTo(tx - Ht * 0.04, shY);
        g.lineTo(tx + Ht * 0.04, shY);
        g.lineTo(tx + Ht * 0.025, hipY + Ht * 0.01);
        g.lineTo(tx - Ht * 0.025, hipY + Ht * 0.01);
        g.closePath();
        g.fill();

        // Back left arm
        g.strokeStyle = '#5f9a62';
        g.lineWidth = Math.max(7, Ht * 0.055);
        g.beginPath();
        g.moveTo(tx - Ht * 0.11, shY + Ht * 0.02);
        g.lineTo(tx - Ht * 0.16, shY + Ht * 0.18);
        g.stroke();
        g.fillStyle = '#f6cfa9';
        g.beginPath();
        g.arc(tx - Ht * 0.165, shY + Ht * 0.19, Ht * 0.03, 0, Math.PI * 2);
        g.fill();

        // Throwing right arm
        const hPos = rig.tThrowHand;
        g.strokeStyle = '#5f9a62';
        g.lineWidth = Math.max(7, Ht * 0.055);
        g.beginPath();
        g.moveTo(tx + Ht * 0.11, shY + Ht * 0.02);
        g.quadraticCurveTo(tx + Ht * 0.18, shY + Ht * 0.10, hPos.x, hPos.y);
        g.stroke();
        g.fillStyle = '#f6cfa9';
        g.beginPath();
        g.arc(hPos.x, hPos.y, Ht * 0.032, 0, Math.PI * 2);
        g.fill();

        // Neck & head
        g.fillStyle = '#f6cfa9';
        g.fillRect(tx - Ht * 0.035, headY + hr * 0.72, Ht * 0.07, Ht * 0.065);
        // Back hair: shoulder-length curls (local patch)
        g.fillStyle = '#6f4e37';
        g.beginPath();
        g.arc(tx, headY - hr * 0.06, hr * 1.04, Math.PI * 0.9, Math.PI * 2.1);
        g.fill();
        for (const [cx, cy, cr] of [[-1.0, 0.0, 0.34], [1.0, 0.0, 0.34], [-1.02, 0.42, 0.32], [1.02, 0.42, 0.32], [-0.9, 0.8, 0.3], [0.9, 0.8, 0.3], [-0.85, -0.45, 0.36], [0.85, -0.45, 0.36], [-0.45, -0.88, 0.36], [0.45, -0.88, 0.36], [0, -1.0, 0.36]]) {
          g.beginPath();
          g.arc(tx + hr * cx, headY + hr * cy, hr * cr, 0, Math.PI * 2);
          g.fill();
        }
        g.fillStyle = '#f8d3b2';
        g.beginPath();
        g.ellipse(tx, headY, hr * 0.92, hr, 0, 0, Math.PI * 2);
        g.fill();
        // Hair front swoop
        g.fillStyle = '#6f4e37';
        g.beginPath();
        g.ellipse(tx, headY - hr * 0.62, hr * 0.9, hr * 0.42, 0, Math.PI, 0);
        g.fill();
        // Glasses
        g.strokeStyle = '#3a4a4c';
        g.lineWidth = 1.6;
        g.beginPath();
        g.arc(tx - hr * 0.22, headY + hr * 0.02, hr * 0.24, 0, Math.PI * 2);
        g.arc(tx + hr * 0.36, headY + hr * 0.02, hr * 0.24, 0, Math.PI * 2);
        g.stroke();
        g.beginPath();
        g.moveTo(tx + hr * 0.02, headY + hr * 0.02);
        g.lineTo(tx + hr * 0.12, headY + hr * 0.02);
        g.stroke();
        // Eyes
        g.fillStyle = '#2b241f';
        g.beginPath();
        g.arc(tx - hr * 0.20, headY + hr * 0.02, 2.3, 0, Math.PI * 2);
        g.arc(tx + hr * 0.38, headY + hr * 0.02, 2.3, 0, Math.PI * 2);
        g.fill();
        // Smile
        g.strokeStyle = '#8b4e43';
        g.lineWidth = 1.8;
        g.beginPath();
        g.arc(tx + hr * 0.1, headY + hr * 0.28, hr * 0.22, 0.2, Math.PI - 0.2);
        g.stroke();

        // Name label above Teacher Brown
        drawPillLabel(tx, Math.max(22, headY - hr - (isNarrow ? 18 : 22)), '布朗老師', '#6d9b9d', null, null);
      }

      function drawGrace(rig) {
        const { H } = rig.lay;
        const {
          headCx, headCy, headRx, headRy, shoulderY, hipY,
          lSh, lEl, lHa, rSh, rEl, rHa,
          lHip, lKnee, lFoot, rHip, rKnee, rFoot
        } = rig;

        // 1. Ponytail behind head (viewer's left-back so right side stays clear for labels)
        const pSway = reducedMotion ? 0 : Math.sin(state.t * 2.2) * H * 0.012;
        g.fillStyle = '#232931';
        g.beginPath();
        g.moveTo(headCx - headRx * 0.72, headCy - headRy * 0.28);
        g.quadraticCurveTo(headCx - headRx * 1.48, headCy - headRy * 0.10, headCx - headRx * 1.38 + pSway, headCy + headRy * 0.92);
        g.quadraticCurveTo(headCx - headRx * 0.95 + pSway * 0.5, headCy + headRy * 0.70, headCx - headRx * 0.62, headCy + headRy * 0.12);
        g.closePath();
        g.fill();
        // Coral hair tie
        g.fillStyle = '#f2a28a';
        g.beginPath();
        g.ellipse(headCx - headRx * 0.78, headCy - headRy * 0.18, H * 0.025, H * 0.036, 0.35, 0, Math.PI * 2);
        g.fill();

        // 2. Legs & gymnastics slippers
        const legW = Math.max(10, H * 0.068);
        g.strokeStyle = '#f9d4b8';
        g.lineCap = 'round';
        g.lineJoin = 'round';
        g.lineWidth = legW;
        g.beginPath();
        g.moveTo(lHip.x, lHip.y);
        g.lineTo(lKnee.x, lKnee.y);
        g.lineTo(lFoot.x, lFoot.y);
        g.stroke();
        g.beginPath();
        g.moveTo(rHip.x, rHip.y);
        g.lineTo(rKnee.x, rKnee.y);
        g.lineTo(rFoot.x, rFoot.y);
        g.stroke();
        // Shoes
        g.fillStyle = '#eae4f6';
        g.strokeStyle = '#b9a8d6';
        g.lineWidth = 1.5;
        g.beginPath();
        g.ellipse(lFoot.x - H * 0.01, lFoot.y + H * 0.008, H * 0.044, H * 0.022, 0, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        g.beginPath();
        g.ellipse(rFoot.x + H * 0.01, rFoot.y + H * 0.008, H * 0.044, H * 0.022, state.legAnim * 0.2, 0, Math.PI * 2);
        g.fill();
        g.stroke();

        // 3. Arms
        const armW = Math.max(9, H * 0.056);
        g.strokeStyle = '#f9d4b8';
        g.lineWidth = armW;
        g.beginPath();
        g.moveTo(lSh.x, lSh.y);
        g.lineTo(lEl.x, lEl.y);
        g.lineTo(lHa.x, lHa.y);
        g.stroke();
        g.beginPath();
        g.moveTo(rSh.x, rSh.y);
        g.lineTo(rEl.x, rEl.y);
        g.lineTo(rHa.x, rHa.y);
        g.stroke();

        // Hands
        g.fillStyle = '#fbd7bd';
        g.beginPath();
        g.arc(lHa.x, lHa.y, armW * 0.62, 0, Math.PI * 2);
        g.arc(rHa.x, rHa.y, armW * 0.62, 0, Math.PI * 2);
        g.fill();

        // 4. Purple Gymnastics Leotard
        const leoGrad = g.createLinearGradient(headCx - H * 0.12, shoulderY, headCx + H * 0.12, hipY);
        leoGrad.addColorStop(0, '#8d6eb9');
        leoGrad.addColorStop(0.55, '#7658a1');
        leoGrad.addColorStop(1, '#5e4484');
        g.fillStyle = leoGrad;
        g.beginPath();
        g.moveTo(headCx - H * 0.105, shoulderY);
        g.lineTo(headCx + H * 0.105, shoulderY);
        g.lineTo(headCx + H * 0.09, hipY - H * 0.03);
        g.lineTo(headCx + H * 0.11, hipY + H * 0.02);
        g.quadraticCurveTo(headCx, hipY + H * 0.07, headCx - H * 0.11, hipY + H * 0.02);
        g.lineTo(headCx - H * 0.09, hipY - H * 0.03);
        g.closePath();
        g.fill();
        // Cute collar cutout sheen
        g.fillStyle = '#f9d4b8';
        g.beginPath();
        g.ellipse(headCx, shoulderY + H * 0.005, H * 0.055, H * 0.028, 0, 0, Math.PI);
        g.fill();
        // Subtle waistband ribbon
        g.strokeStyle = 'rgba(242, 162, 138, 0.72)';
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(headCx - H * 0.088, hipY - H * 0.055);
        g.lineTo(headCx + H * 0.088, hipY - H * 0.055);
        g.stroke();

        // 5. Neck
        g.fillStyle = '#f9d4b8';
        g.fillRect(headCx - H * 0.038, headCy + headRy * 0.72, H * 0.076, shoulderY - (headCy + headRy * 0.68) + 4);

        // 6. Ears
        g.fillStyle = '#fbd7bd';
        g.beginPath();
        g.ellipse(rig.leftEar.x, rig.leftEar.y, H * 0.026, H * 0.036, 0, 0, Math.PI * 2);
        g.ellipse(rig.rightEar.x, rig.rightEar.y, H * 0.026, H * 0.036, 0, 0, Math.PI * 2);
        g.fill();

        // 7. Head & hair crown
        g.fillStyle = '#232931';
        g.beginPath();
        g.ellipse(headCx, headCy - headRy * 0.14, headRx * 1.07, headRy * 0.99, 0, Math.PI * 0.85, Math.PI * 2.15);
        g.fill();

        const skinGrad = g.createRadialGradient(headCx, headCy - headRy * 0.1, H * 0.02, headCx, headCy, headRx);
        skinGrad.addColorStop(0, '#ffe4cf');
        skinGrad.addColorStop(1, '#f8cfb0');
        g.fillStyle = skinGrad;
        g.beginPath();
        g.ellipse(headCx, headCy, headRx, headRy, 0, 0, Math.PI * 2);
        g.fill();

        // Side framing hair bangs (stays outside the forehead brain view!)
        g.fillStyle = '#232931';
        g.beginPath();
        g.moveTo(headCx - headRx * 1.03, headCy - headRy * 0.08);
        g.quadraticCurveTo(headCx - headRx * 0.98, headCy - headRy * 0.88, headCx - headRx * 0.35, headCy - headRy * 0.96);
        g.quadraticCurveTo(headCx - headRx * 0.72, headCy - headRy * 0.56, headCx - headRx * 0.80, headCy + headRy * 0.02);
        g.closePath();
        g.fill();
        g.beginPath();
        g.moveTo(headCx + headRx * 1.03, headCy - headRy * 0.08);
        g.quadraticCurveTo(headCx + headRx * 0.98, headCy - headRy * 0.88, headCx + headRx * 0.35, headCy - headRy * 0.96);
        g.quadraticCurveTo(headCx + headRx * 0.72, headCy - headRy * 0.56, headCx + headRx * 0.80, headCy + headRy * 0.02);
        g.closePath();
        g.fill();

        // Rosy cheeks
        g.fillStyle = 'rgba(244, 152, 146, 0.45)';
        g.beginPath();
        g.ellipse(headCx - headRx * 0.56, headCy + headRy * 0.34, H * 0.028, H * 0.017, 0, 0, Math.PI * 2);
        g.ellipse(headCx + headRx * 0.56, headCy + headRy * 0.34, H * 0.028, H * 0.017, 0, 0, Math.PI * 2);
        g.fill();

        // Eyes with directional gaze
        let gazeX = 0;
        let gazeY = 0;
        if (state.step === 2) {
          if (state.sense === 'see') gazeX = -1.6;
          else if (state.sense === 'hear') gazeX = 1.6;
          else if (state.sense === 'touch') { gazeX = -1.5; gazeY = 1.4; }
        } else if (state.step === 3 && state.throwStage !== 'idle') {
          gazeX = clamp((rig.ball.x - headCx) / (H * 0.45), -1.8, 0.6);
          gazeY = clamp((rig.ball.y - headCy) / (H * 0.45), -1.0, 1.0);
        }

        const er = Math.max(3, H * 0.021);
        for (const eye of [rig.leftEye, rig.rightEye]) {
          if (state.blinking) {
            g.strokeStyle = '#2c2526';
            g.lineWidth = 2;
            g.beginPath();
            g.moveTo(eye.x - er, eye.y);
            g.lineTo(eye.x + er, eye.y);
            g.stroke();
          } else {
            g.fillStyle = '#232428';
            g.beginPath();
            g.ellipse(eye.x + gazeX, eye.y + gazeY, er * 0.85, er * 1.05, 0, 0, Math.PI * 2);
            g.fill();
            g.fillStyle = '#ffffff';
            g.beginPath();
            g.arc(eye.x + gazeX - er * 0.25, eye.y + gazeY - er * 0.35, er * 0.34, 0, Math.PI * 2);
            g.fill();
          }
        }

        // Smile
        g.strokeStyle = '#a0554f';
        g.lineWidth = 2;
        if (state.ballCaught || state.armUp) {
          g.fillStyle = '#e78782';
          g.beginPath();
          g.arc(headCx, headCy + headRy * 0.44, H * 0.028, 0, Math.PI);
          g.fill();
          g.stroke();
        } else {
          g.beginPath();
          g.arc(headCx, headCy + headRy * 0.38, H * 0.032, 0.2, Math.PI - 0.2);
          g.stroke();
        }
      }

      function drawNervousSystem(rig) {
        const { H } = rig.lay;
        const { brain, spineTop, spineBot, paths } = rig;

        // Translucent anatomy window inside forehead & torso
        g.fillStyle = 'rgba(255, 250, 245, 0.42)';
        g.beginPath();
        g.ellipse(brain.x, brain.y, brain.rx * 1.18, brain.ry * 1.24, 0, 0, Math.PI * 2);
        g.fill();
        roundRectPath(g, brain.x - H * 0.036, spineTop.y, H * 0.072, spineBot.y - spineTop.y + H * 0.02, H * 0.03);
        g.fill();

        // Subtle vertebra tick marks behind spinal cord
        g.strokeStyle = 'rgba(255, 255, 255, 0.65)';
        g.lineWidth = 2;
        for (let y = spineTop.y + H * 0.05; y < spineBot.y; y += H * 0.04) {
          g.beginPath();
          g.moveTo(brain.x - H * 0.022, y);
          g.lineTo(brain.x + H * 0.022, y);
          g.stroke();
        }

        // Branch nerves (soft golden-yellow with faint amber edge so both blue & yellow dots pop)
        const nervePaths = [
          paths['brain-to-arm'],
          paths['brain-to-leg'],
          paths['hand-to-brain'],
          paths['left-leg-static'],
          paths['eye-to-brain'],
          paths['ear-to-brain']
        ];
        g.lineCap = 'round';
        g.lineJoin = 'round';
        for (const pts of nervePaths) {
          g.strokeStyle = 'rgba(130, 96, 18, 0.42)';
          g.lineWidth = Math.max(4.4, H * 0.022);
          strokePolyline(g, pts);
          g.strokeStyle = '#f6d658';
          g.lineWidth = Math.max(2.6, H * 0.013);
          strokePolyline(g, pts);
        }

        // Spinal cord (main central highway)
        g.strokeStyle = 'rgba(168, 76, 102, 0.5)';
        g.lineWidth = Math.max(8, H * 0.036);
        g.beginPath();
        g.moveTo(spineTop.x, spineTop.y);
        g.lineTo(spineBot.x, spineBot.y);
        g.stroke();
        g.strokeStyle = '#ffefca';
        g.lineWidth = Math.max(4.6, H * 0.02);
        g.beginPath();
        g.moveTo(spineTop.x, spineTop.y);
        g.lineTo(spineBot.x, spineBot.y);
        g.stroke();

        // Brain (cute pink two-lobe illustration)
        const bHover = state.step === 1 && state.phase !== 'guess' && hoverId === 'brain';
        const glowAmt = Math.max(state.brainFlash, bHover ? 0.55 : 0);
        if (glowAmt > 0.02 && !reducedMotion) {
          g.fillStyle = `rgba(255, 165, 192, ${glowAmt * 0.42})`;
          g.beginPath();
          g.ellipse(brain.x, brain.y, brain.rx * (1.28 + glowAmt * 0.14), brain.ry * (1.35 + glowAmt * 0.14), 0, 0, Math.PI * 2);
          g.fill();
        }
        // Left & right soft hemispheres
        const bGrad = g.createLinearGradient(brain.x, brain.y - brain.ry, brain.x, brain.y + brain.ry);
        bGrad.addColorStop(0, '#ffb4c6');
        bGrad.addColorStop(1, '#ed829e');
        g.fillStyle = bGrad;
        g.strokeStyle = '#b95572';
        g.lineWidth = 1.6;
        g.beginPath();
        g.ellipse(brain.x - brain.rx * 0.36, brain.y, brain.rx * 0.62, brain.ry * 0.94, -0.1, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        g.beginPath();
        g.ellipse(brain.x + brain.rx * 0.36, brain.y, brain.rx * 0.62, brain.ry * 0.94, 0.1, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        // Cute soft inner folds
        g.strokeStyle = '#d36583';
        g.lineWidth = 1.4;
        g.beginPath();
        g.arc(brain.x - brain.rx * 0.38, brain.y - brain.ry * 0.15, brain.rx * 0.24, 0.4, Math.PI * 1.15);
        g.stroke();
        g.beginPath();
        g.arc(brain.x + brain.rx * 0.38, brain.y - brain.ry * 0.15, brain.rx * 0.24, -0.15, Math.PI * 0.65);
        g.stroke();
        g.beginPath();
        g.moveTo(brain.x, brain.y - brain.ry * 0.72);
        g.lineTo(brain.x, brain.y + brain.ry * 0.62);
        g.stroke();

        // Hint ring on brain in step 1 before action
        if (state.step === 1 && state.phase === 'act' && !state.signals.length && !state.armUp && !state.legUp && !reducedMotion) {
          const pulse = 0.5 + 0.5 * Math.sin(state.t * 4.5);
          g.strokeStyle = `rgba(38, 178, 255, ${0.4 + 0.45 * pulse})`;
          g.lineWidth = 2.4;
          g.beginPath();
          g.ellipse(brain.x, brain.y, brain.rx * (1.16 + 0.12 * pulse), brain.ry * (1.28 + 0.12 * pulse), 0, 0, Math.PI * 2);
          g.stroke();
        }

        // Traveling signal dots (ONLY along exact nerve polylines!)
        for (const sig of state.signals) {
          const pts = paths[sig.path];
          if (!pts) continue;
          const isBlue = sig.dir === 'down';
          const mainColor = isBlue ? '#1eb5ff' : '#ffd829';
          const haloColor = isBlue ? 'rgba(30, 181, 255, 0.38)' : 'rgba(255, 198, 24, 0.46)';
          const tailSteps = reducedMotion ? 0 : 3;
          for (let i = tailSteps; i >= 1; i--) {
            const pt = samplePolyline(pts, sig.progress - i * 0.045);
            g.fillStyle = isBlue ? `rgba(46, 190, 255, ${0.5 - i * 0.12})` : `rgba(255, 206, 36, ${0.55 - i * 0.13})`;
            g.beginPath();
            g.arc(pt.x, pt.y, Math.max(4, H * 0.025) * (1 - i * 0.18), 0, Math.PI * 2);
            g.fill();
          }
          const p = samplePolyline(pts, sig.progress);
          const dr = Math.max(6.2, H * 0.032);
          g.fillStyle = haloColor;
          g.beginPath();
          g.arc(p.x, p.y, dr * 1.9, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = mainColor;
          g.strokeStyle = isBlue ? '#0966a3' : '#c98a08';
          g.lineWidth = 1.6;
          g.beginPath();
          g.arc(p.x, p.y, dr, 0, Math.PI * 2);
          g.fill();
          g.stroke();
          g.fillStyle = '#ffffff';
          g.beginPath();
          g.arc(p.x - dr * 0.25, p.y - dr * 0.25, dr * 0.32, 0, Math.PI * 2);
          g.fill();
        }
      }

      function drawBall(rig) {
        const { ball, ballP0, ballP1, ballP2 } = rig;
        // Faint dashed arc guide while ball is moving or ready in act phase
        if (state.throwStage === 'flying-sense' || state.throwStage === 'flying-motor' || isPoster) {
          g.save();
          g.strokeStyle = 'rgba(240, 111, 91, 0.30)';
          g.lineWidth = 2;
          g.setLineDash([6, 6]);
          g.beginPath();
          g.moveTo(ballP0.x, ballP0.y);
          g.quadraticCurveTo(ballP1.x, ballP1.y, ballP2.x, ballP2.y);
          g.stroke();
          g.restore();
        }

        // Ground shadow under ball
        const shadowScale = clamp(1 - (rig.lay.feetY - ball.y) / (rig.lay.H * 1.6), 0.35, 1);
        g.fillStyle = 'rgba(120, 96, 76, 0.16)';
        g.beginPath();
        g.ellipse(ball.x, rig.lay.feetY - 2, ball.r * shadowScale * 0.95, 4, 0, 0, Math.PI * 2);
        g.fill();

        // Playground ball
        const grad = g.createRadialGradient(ball.x - ball.r * 0.32, ball.y - ball.r * 0.32, 2, ball.x, ball.y, ball.r);
        grad.addColorStop(0, '#ff9c88');
        grad.addColorStop(0.6, '#ee6d58');
        grad.addColorStop(1, '#c84835');
        g.fillStyle = grad;
        g.beginPath();
        g.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
        g.fill();
        // Cream stripe
        g.save();
        g.beginPath();
        g.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
        g.clip();
        g.strokeStyle = '#fff3e2';
        g.lineWidth = Math.max(3, ball.r * 0.25);
        g.beginPath();
        g.ellipse(ball.x, ball.y, ball.r * 0.48, ball.r * 1.1, 0.45 + state.ballT * 3, 0, Math.PI * 2);
        g.stroke();
        g.restore();
        // Specular highlight
        g.fillStyle = 'rgba(255,255,255,0.45)';
        g.beginPath();
        g.arc(ball.x - ball.r * 0.32, ball.y - ball.r * 0.32, ball.r * 0.22, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = '#9c3627';
        g.lineWidth = 1.4;
        g.beginPath();
        g.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
        g.stroke();

        // Pulse ring when clickable in step 3
        if (state.throwStage === 'idle' && state.phase === 'act' && !reducedMotion) {
          const p = 0.5 + 0.5 * Math.sin(state.t * 4.5);
          g.strokeStyle = `rgba(240, 111, 91, ${0.35 + 0.4 * p})`;
          g.lineWidth = 2.2;
          g.beginPath();
          g.arc(ball.x, ball.y, ball.r + 5 + p * 5, 0, Math.PI * 2);
          g.stroke();
        }
      }

      function drawThoughtBubble(rig) {
        if (!state.thought) return;
        const pop = reducedMotion ? 1 : easeOut(clamp(state.thoughtPop, 0, 1));
        if (pop <= 0.02) return;
        const fSize = Math.max(15, width < 450 ? 15 : 16);
        g.font = `700 ${fSize}px system-ui, -apple-system, "Noto Sans TC", "PingFang TC", sans-serif`;
        const tw = g.measureText(state.thought).width;
        const bw = tw + 28;
        const bh = fSize + 20;
        const bx = clamp(rig.brain.x, bw * 0.5 + 8, width - bw * 0.5 - 8);
        const by = Math.max(bh * 0.5 + 10, rig.headCy - rig.headRy - bh * 0.5 - 24);

        // Two trailing tiny bubbles pointing to brain
        g.fillStyle = '#ffffff';
        g.strokeStyle = '#89b4b8';
        g.lineWidth = 1.8;
        g.beginPath();
        g.arc(lerp(rig.brain.x, bx, 0.25), lerp(rig.headCy - rig.headRy - 4, by + bh * 0.5, 0.35), 4.5 * pop, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        g.beginPath();
        g.arc(lerp(rig.brain.x, bx, 0.5), lerp(rig.headCy - rig.headRy - 4, by + bh * 0.5, 0.7), 6.5 * pop, 0, Math.PI * 2);
        g.fill();
        g.stroke();

        g.save();
        g.translate(bx, by);
        g.scale(pop, pop);
        g.fillStyle = '#ffffff';
        g.strokeStyle = '#89b4b8';
        g.lineWidth = 2;
        roundRectPath(g, -bw * 0.5, -bh * 0.5, bw, bh, bh * 0.45);
        g.fill();
        g.stroke();
        g.fillStyle = '#1f3436';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(state.thought, 0, 1);
        g.restore();
      }

      function drawPillLabel(cx, cy, text, strokeColor, targetX, targetY) {
        const fSize = 15;
        g.font = `700 ${fSize}px system-ui, -apple-system, "Noto Sans TC", "PingFang TC", sans-serif`;
        const tw = g.measureText(text).width;
        const pw = tw + 16;
        const ph = 26;
        const x = clamp(cx, pw * 0.5 + 6, width - pw * 0.5 - 6);
        const y = clamp(cy, ph * 0.5 + 6, height - ph * 0.5 - 6);

        if (targetX != null && targetY != null) {
          const edgeX = x < targetX ? x + pw * 0.5 : x - pw * 0.5;
          g.strokeStyle = strokeColor;
          g.lineWidth = 1.8;
          g.beginPath();
          g.moveTo(edgeX, y);
          g.lineTo(targetX, targetY);
          g.stroke();
          g.fillStyle = strokeColor;
          g.beginPath();
          g.arc(targetX, targetY, 3.2, 0, Math.PI * 2);
          g.fill();
        }

        g.fillStyle = 'rgba(255, 255, 255, 0.94)';
        g.strokeStyle = strokeColor;
        g.lineWidth = 1.8;
        roundRectPath(g, x - pw * 0.5, y - ph * 0.5, pw, ph, 13);
        g.fill();
        g.stroke();

        g.fillStyle = '#1f3436';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(text, x, y + 1);
      }

      function drawAnatomyLabels(rig) {
        const { gx, feetY, H, isNarrow } = rig.lay;
        if (state.step === 1) {
          const off = Math.max(H * 0.44, isNarrow ? 92 : 118);
          drawPillLabel(gx + off, rig.brain.y - 4, '大腦', '#d9718e', rig.brain.x + rig.brain.rx * 0.9, rig.brain.y);
          drawPillLabel(gx - off, feetY - H * 0.44, '脊髓', '#d98f46', rig.spineTop.x - 4, feetY - H * 0.44);
          drawPillLabel(gx + off, feetY - H * 0.21, '神經', '#d1aa17', rig.rHip.x + H * 0.02, feetY - H * 0.20);
        } else if (state.step === 2) {
          const brainLblX = Math.min(width - 34, rig.headCx + rig.headRx + (isNarrow ? 34 : 52));
          const brainLblY = rig.brain.y - (isNarrow ? 26 : 16);
          const rightEdgeX = width - 34;
          drawPillLabel(brainLblX, brainLblY, '大腦', '#d9718e', rig.brain.x + rig.brain.rx * 0.85, rig.brain.y - 2);
          drawPillLabel(rightEdgeX, feetY - H * 0.40, '脊髓', '#d98f46', rig.spineTop.x + 5, feetY - H * 0.40);
          drawPillLabel(rightEdgeX, feetY - H * 0.16, '神經', '#d1aa17', rig.rKnee.x + 3, rig.rKnee.y);
        } else {
          const rightEdgeX = isNarrow ? width - 32 : Math.min(width - 42, gx + H * 0.48);
          drawPillLabel(rightEdgeX, rig.brain.y - 6, '大腦', '#d9718e', rig.brain.x + rig.brain.rx * 0.9, rig.brain.y);
          drawPillLabel(rightEdgeX, feetY - H * 0.42, '脊髓', '#d98f46', rig.spineTop.x + 5, feetY - H * 0.42);
          drawPillLabel(rightEdgeX, feetY - H * 0.16, '神經', '#d1aa17', rig.rKnee.x + 3, rig.rKnee.y);
        }
      }

      function drawSparkles() {
        for (const s of state.sparkles) {
          const u = clamp(s.life / s.maxLife, 0, 1);
          g.fillStyle = s.color;
          g.globalAlpha = 1 - u;
          g.beginPath();
          g.arc(s.x, s.y, s.r * (1 - u * 0.4), 0, Math.PI * 2);
          g.fill();
        }
        g.globalAlpha = 1;
      }

      function updateHitTargets(rig) {
        const { H, tx, Ht, feetY } = rig.lay;
        hitTargets = [];
        if (state.phase === 'guess') return;
        if (state.step === 1) {
          hitTargets.push({ id: 'brain', x: rig.brain.x, y: rig.brain.y, r: Math.max(30, H * 0.17) });
          hitTargets.push({ id: 'arm', x: rig.rEl.x, y: rig.rEl.y, r: Math.max(26, H * 0.14) });
          hitTargets.push({ id: 'leg', x: rig.rKnee.x, y: rig.rKnee.y, r: Math.max(28, H * 0.15) });
        } else if (state.step === 2) {
          hitTargets.push({ id: 'cat', x: rig.catPos.x, y: rig.catPos.y - H * 0.10, r: Math.max(30, H * 0.18) });
          hitTargets.push({ id: 'bell', x: rig.bellPos.x, y: rig.bellPos.y + 4, r: Math.max(28, H * 0.16) });
          hitTargets.push({ id: 'flower', x: rig.flowerHead.x, y: rig.flowerHead.y, r: Math.max(28, H * 0.16) });
        } else {
          hitTargets.push({ id: 'ball', x: rig.ball.x, y: rig.ball.y, r: Math.max(28, rig.ball.r + 16) });
          hitTargets.push({ id: 'teacher', x: tx, y: feetY - Ht * 0.45, r: Math.max(36, Ht * 0.28) });
        }
      }

      function render() {
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.clearRect(0, 0, width, height);
        const lay = computeLayout();
        const rig = computeRig(lay);
        updateHitTargets(rig);

        drawBackground(rig);
        if (state.step === 2) drawStep2Props(rig);
        if (state.step === 3) drawTeacherBrown(rig);

        drawGrace(rig);
        drawNervousSystem(rig);

        if (state.step === 3) drawBall(rig);
        if (state.step === 2) drawThoughtBubble(rig);

        drawAnatomyLabels(rig);
        drawSparkles();
      }

      function stepSimulation(dt) {
        state.t += dt;
        if (isPoster) {
          render();
          return;
        }

        // Natural blinking
        state.blinkTimer -= dt;
        if (state.blinkTimer <= 0) {
          if (state.blinking) {
            state.blinking = false;
            state.blinkTimer = 2.6 + Math.random() * 2.2;
          } else {
            state.blinking = true;
            state.blinkTimer = 0.13;
          }
        }

        // Smooth animation eases
        state.armAnim = lerp(state.armAnim, state.armUp ? 1 : 0, Math.min(1, dt * 8));
        state.legAnim = lerp(state.legAnim, state.legUp ? 1 : 0, Math.min(1, dt * 8));
        state.petAnim = lerp(state.petAnim, state.step === 2 && state.sense === 'touch' ? 1 : 0, Math.min(1, dt * 7));
        state.bellAnim = Math.max(0, state.bellAnim - dt * 0.75);
        state.flowerAnim = Math.max(0, state.flowerAnim - dt * 1.1);
        state.teacherThrowAnim = Math.max(0, state.teacherThrowAnim - dt * 1.8);
        state.brainFlash = Math.max(0, state.brainFlash - dt * 1.4);
        if (state.armUp) state.armWavePhase += dt;
        if (state.thought && state.thoughtPop < 1) {
          state.thoughtPop = Math.min(1, state.thoughtPop + dt * 3.8);
        }

        // Sparkles
        for (let i = state.sparkles.length - 1; i >= 0; i--) {
          const s = state.sparkles[i];
          s.life += dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.vy += 60 * dt;
          if (s.life >= s.maxLife) state.sparkles.splice(i, 1);
        }

        const rig = computeRig(computeLayout());

        // Advance signals along polylines
        const arrived = [];
        for (let i = state.signals.length - 1; i >= 0; i--) {
          const sig = state.signals[i];
          sig.progress = Math.min(1, sig.progress + dt / sig.dur);
          if (sig.progress >= 1) {
            arrived.push(sig);
            state.signals.splice(i, 1);
          }
        }

        // Step 3 ball trajectory coupled to signal phases
        if (state.step === 3) {
          if (state.throwStage === 'flying-sense') {
            const upSig = state.signals.find((s) => s.path === 'eye-to-brain');
            state.ballT = upSig ? upSig.progress * 0.46 : 0.46;
          } else if (state.throwStage === 'flying-motor') {
            const dnSig = state.signals.find((s) => s.path === 'brain-to-arm');
            state.ballT = dnSig ? 0.46 + dnSig.progress * 0.54 : 1;
            if (dnSig && dnSig.progress > 0.55) {
              state.armUp = true; // reach forward just as motor signal approaches arm
            }
          } else if (state.throwStage === 'caught') {
            state.ballT = 1;
          }
        }

        for (const sig of arrived) {
          if (state.step === 1) {
            if (sig.path === 'brain-to-arm') {
              state.armUp = true;
              state.legUp = false;
              spawnSparkles(rig.rHa.x, rig.rHa.y, '#2eb5ff', 10);
            } else if (sig.path === 'brain-to-leg') {
              state.legUp = true;
              state.armUp = false;
              spawnSparkles(rig.rFoot.x, rig.rFoot.y, '#2eb5ff', 10);
            }
            audio.play('ding');
            if (state.phase === 'act') {
              state.phase = 'result';
              audio.play('win');
              syncUI();
            } else {
              syncOpHighlight();
            }
          } else if (state.step === 2) {
            state.brainFlash = 1;
            state.thought = SENSE_THOUGHT[state.sense] || '';
            state.thoughtPop = reducedMotion ? 1 : 0.05;
            spawnSparkles(rig.brain.x, rig.brain.y - 6, '#ffd429', 10);
            audio.play('ding');
            if (state.phase === 'act') {
              state.phase = 'result';
              syncUI();
            } else {
              syncOpHighlight();
            }
          } else if (state.step === 3) {
            if (sig.path === 'eye-to-brain' && state.throwStage === 'flying-sense') {
              // ONLY after yellow signal arrives at brain do we launch blue signal
              state.brainFlash = 1;
              state.throwStage = 'flying-motor';
              audio.play('ding');
              spawnSparkles(rig.brain.x, rig.brain.y, '#ffd429', 8);
              state.signals.push({ dir: 'down', path: 'brain-to-arm', progress: 0, dur: 1.05 });
            } else if (sig.path === 'brain-to-arm' && state.throwStage === 'flying-motor') {
              // ballCaught is ONLY true after BOTH yellow up and blue down signals arrive!
              state.throwStage = 'caught';
              state.ballCaught = true;
              state.ballT = 1;
              state.armUp = true;
              spawnSparkles(rig.ballP2.x, rig.ballP2.y, '#2eb5ff', 12);
              audio.play('win');
              state.phase = 'result';
              syncUI();
            }
          }
        }

        render();
      }

      function resize() {
        const rect = canvas.parentElement.getBoundingClientRect();
        const w = clamp(Math.floor(rect.width) || 360, 280, 800);
        const isNarrow = w < 560;
        const ratio = isNarrow ? 1.1 : 1.6;
        const h = Math.round(clamp(w / ratio, 240, 480));
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = w;
        height = h;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        canvas.style.height = `${h}px`;
        labEl.classList.toggle('is-narrow', isNarrow);
        render();
      }

      function getPointerPos(e) {
        const rect = canvas.getBoundingClientRect();
        return {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        };
      }

      function findHit(x, y) {
        for (const t of hitTargets) {
          if (distToPoint(x, y, t) <= t.r) return t.id;
        }
        return null;
      }

      canvas.addEventListener('pointermove', (e) => {
        if (state.phase === 'guess') {
          hoverId = null;
          canvas.style.cursor = 'default';
          return;
        }
        const pt = getPointerPos(e);
        const hit = findHit(pt.x, pt.y);
        hoverId = hit;
        canvas.style.cursor = hit ? 'pointer' : 'default';
      }, { signal });

      canvas.addEventListener('pointerleave', () => {
        hoverId = null;
        canvas.style.cursor = 'default';
      }, { signal });

      canvas.addEventListener('pointerdown', (e) => {
        if (state.phase === 'guess') return;
        const pt = getPointerPos(e);
        const hit = findHit(pt.x, pt.y);
        if (!hit) return;
        if (state.step === 1) {
          if (hit === 'leg') triggerStep1('leg');
          else triggerStep1('arm');
        } else if (state.step === 2) {
          if (hit === 'cat') triggerStep2('touch');
          else if (hit === 'bell') triggerStep2('hear');
          else if (hit === 'flower') triggerStep2('see');
        } else if (state.step === 3) {
          if (hit === 'ball' || hit === 'teacher') triggerStep3Throw();
        }
      }, { signal });

      // Step tabs & navigation
      tabs.forEach((btn) => {
        btn.addEventListener('click', () => {
          const n = Number(btn.dataset.step);
          if (n !== state.step) {
            audio.play('pop');
            setStep(n);
          }
        }, { signal });
      });

      prevBtn.addEventListener('click', () => {
        if (state.step > 1) {
          audio.play('pop');
          setStep(state.step - 1);
        }
      }, { signal });

      nextBtn.addEventListener('click', () => {
        if (state.step < 3) {
          audio.play('pop');
          setStep(state.step + 1);
        }
      }, { signal });

      retryBtn.addEventListener('click', retryStep, { signal });

      muteBtn.addEventListener('click', () => {
        audio.toggleMute();
        syncMuteUI();
      }, { signal });

      // Keyboard controls
      window.addEventListener('keydown', (e) => {
        const tag = e.target && e.target.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        if (state.phase === 'guess') return;

        if (e.code === 'Space') {
          if (root.contains(e.target) || e.target === document.body || e.target === document.documentElement) {
            e.preventDefault();
          }
          runDemo();
        } else if (state.step === 1 && (e.key === '1' || e.key === '2')) {
          triggerStep1(e.key === '1' ? 'arm' : 'leg');
        } else if (state.step === 2 && (e.key === '1' || e.key === '2' || e.key === '3')) {
          triggerStep2(e.key === '1' ? 'touch' : e.key === '2' ? 'hear' : 'see');
        } else if (state.step === 3 && e.key === 'Enter') {
          if (tag === 'BUTTON' && root.contains(e.target)) return;
          triggerStep3Throw();
        }
      }, { signal });

      // Poster shot initialization
      if (isPoster) {
        state.step = 3;
        state.phase = 'act';
        state.choiceId = 'eye-brain-hand';
        state.choiceCorrect = true;
        state.throwStage = 'flying-motor';
        state.ballT = 0.56;
        state.armAnim = 0.55;
        state.armUp = false;
        state.brainFlash = 0.7;
        state.signals = [
          { dir: 'up', path: 'eye-to-brain', progress: 0.65, dur: 1 },
          { dir: 'down', path: 'brain-to-arm', progress: 0.52, dur: 1 }
        ];
      }

      syncUI();
      resize();

      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
      if (ro && canvas.parentElement) ro.observe(canvas.parentElement);

      const unsubTick = typeof ctx.onTick === 'function'
        ? ctx.onTick((dt) => stepSimulation(normDt(dt)))
        : null;

      function getPublicState() {
        return {
          step: state.step,
          phase: state.phase,
          signals: state.signals.map((s) => ({
            dir: s.dir,
            path: s.path,
            progress: Number(s.progress.toFixed(3))
          })),
          armUp: state.armUp,
          legUp: state.legUp,
          sense: state.sense,
          thought: state.thought,
          ballCaught: state.ballCaught
        };
      }

      const api = {
        setStep(n) {
          setStep(n);
          render();
        },
        setParam(key, value) {
          if (key === 'step') {
            setStep(value);
          } else if (key === 'phase' && (value === 'guess' || value === 'act' || value === 'result')) {
            state.phase = value;
            syncUI();
          } else if (key === 'choice' || key === 'guess') {
            choose(String(value));
          } else if (key === 'muted') {
            audio.setMuted(Boolean(value));
            syncMuteUI();
          } else if (key === 'sense' && (value === 'touch' || value === 'hear' || value === 'see')) {
            ensureActPhase();
            syncUI();
            triggerStep2(value);
          } else if (key === 'move' && (value === 'arm' || value === 'leg')) {
            ensureActPhase();
            syncUI();
            triggerStep1(value);
          }
          render();
        },
        run() {
          ensureActPhase();
          syncUI();
          runDemo();
          render();
        },
        state: getPublicState
      };

      const registry = (window.__labs ||= {});
      registry['A3_nerves'] = api;

      function reset() {
        setStep(1);
        render();
      }

      function destroy() {
        if (ro) ro.disconnect();
        if (typeof unsubTick === 'function') unsubTick();
        if (window.__labs && window.__labs['A3_nerves'] === api) {
          delete window.__labs['A3_nerves'];
        }
        audio.dispose();
      }

      return { reset, destroy };
    }
