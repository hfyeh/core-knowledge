export const css = ".lab{--lab-bg:#f4f8f8;--lab-card:#ffffff;--lab-border:#d7e6e8;--lab-ink:#1f3436;--lab-muted:#5e7376;--lab-main:#1f555c;--lab-main-soft:#e6f5f7;--lab-accent:#f2a28a;--lab-radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--lab-ink);background:var(--lab-bg);border:1px solid var(--lab-border);border-radius:var(--lab-radius);padding:12px;width:100%;max-width:800px;min-width:0;margin:0 auto;overflow-x:hidden;display:flex;flex-direction:column;gap:10px}.lab,.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0}.lab .ck-ui-tabs{display:flex;flex:1 1 auto;flex-wrap:wrap;gap:6px;min-width:0}.lab .ck-ui-tab{flex:1 1 0;min-width:74px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;text-align:center}.lab .ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;background:var(--lab-card);border:1px solid var(--lab-border);border-radius:var(--lab-radius);overflow:hidden;line-height:0}.lab-canvas{display:block;width:100%;height:300px;touch-action:none;user-select:none;-webkit-user-select:none;cursor:default}.lab-canvas.is-grabbable{cursor:grab}.lab-canvas.is-dragging{cursor:grabbing}.lab-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.lab-bottom{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:10px;align-items:stretch}.lab.is-narrow .lab-bottom{grid-template-columns:minmax(0,1fr)}.lab-msg,.lab-ctrl{background:var(--lab-card);border:1px solid var(--lab-border);border-radius:var(--lab-radius);padding:12px;display:flex;flex-direction:column;gap:10px;min-width:0}.lab-ctrl{justify-content:space-between}.lab-prompt{margin:0;font-size:18px;font-weight:700;line-height:1.45;color:var(--lab-ink)}.lab-sub{margin:0;font-size:16px;line-height:1.5;color:var(--lab-muted)}.lab-quote{margin:0;font-size:15px;line-height:1.5;color:var(--lab-main);background:var(--lab-main-soft);border-left:4px solid var(--lab-main);border-radius:8px;padding:8px 10px}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-choice{flex:1 1 120px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;text-align:center;gap:6px}.lab-ops{display:flex;flex-direction:column;gap:8px}.lab .ck-ui-op{width:100%;min-height:44px;display:inline-flex;align-items:center;justify-content:center;text-align:center;touch-action:none;user-select:none;-webkit-user-select:none}.lab-sec{display:flex;flex-direction:column;gap:8px}.lab .ck-ui-sec{width:100%;min-height:44px;display:inline-flex;align-items:center;justify-content:center;text-align:center}.lab-ctrl-spacer{flex:1 1 auto;min-height:0}.lab .ck-ui-nav{display:flex;gap:8px;width:100%;justify-content:space-between;align-items:stretch}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1 1 0;min-height:44px;display:inline-flex;align-items:center;justify-content:center;text-align:center}.lab-ops[hidden],.lab-sec[hidden],.lab-sub[hidden],.lab-quote[hidden],.lab-choices[hidden]{display:none}.lab .ck-ui-tabs{flex-wrap:nowrap}.lab .ck-ui-tab{white-space:nowrap}.lab.is-narrow .ck-ui-tab{padding-left:4px;padding-right:4px;font-size:14px;min-width:0}";
export const html = "<div class=\"lab\" data-lab-id=\"A1_muscles\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" data-step=\"1\" aria-selected=\"true\">① 在哪裡彎</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"2\" aria-selected=\"false\">② 彎起來</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"3\" aria-selected=\"false\">③ 伸直</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\" aria-pressed=\"false\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" aria-label=\"葛蕾絲和手臂的骨頭與肌肉放大圖\"></canvas><div class=\"lab-sr\" aria-live=\"polite\" data-live></div></div><div class=\"lab-bottom\"><section class=\"lab-msg\" aria-label=\"問題與發現\"><p class=\"lab-prompt\" data-prompt></p><p class=\"lab-sub\" data-sub hidden></p><div class=\"lab-choices\" data-choices></div><p class=\"lab-quote\" data-quote hidden></p></section><aside class=\"lab-ctrl\" aria-label=\"操作控制\"><div class=\"lab-ops\" data-ops hidden></div><div class=\"lab-sec\" data-sec hidden><button type=\"button\" class=\"ck-ui-sec\" data-reset-step>再試一次</button></div><div class=\"lab-ctrl-spacer\"></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></aside></div></div>";
const LAB_ID = 'A1_muscles';
    const FONT_STACK = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
    const ANGLE_MIN = 42;
    const ANGLE_MAX = 172;
    const UPPER_ARM_TILT = 0.08;
    const FOREARM_RATIO = 0.86;

    const STEP_DATA = {
      1: {
        startAngle: 150,
        guessPrompt: '手臂會在哪裡彎？',
        choices: [
          { id: 'bone', label: '🦴 骨頭中間' },
          { id: 'joint', label: '⚪ 關節', correct: true },
          { id: 'anywhere', label: '🤷 哪裡都可以' }
        ],
        actPrompt: '拖動手掌轉轉看！',
        actSub: '也摸摸骨頭中間試試看。',
        resultRight: '猜對了！手臂在關節彎曲！',
        resultWrong: '手臂在關節彎曲！',
        resultSub: '骨頭是直直的，不會彎。',
        quote: '課本說：你的身體只能在關節處彎曲。'
      },
      2: {
        startAngle: 166,
        guessPrompt: '前面的肌肉變短，手臂會怎樣？',
        choices: [
          { id: 'bend', label: '💪 彎起來', correct: true },
          { id: 'straight', label: '✋ 伸直' },
          { id: 'still', label: '😐 不會動' }
        ],
        actPrompt: '按住「前面的肌肉收縮」！',
        actSub: '也可以直接按住紅粉色肌肉。',
        resultRight: '猜對了！手臂彎起來了！',
        resultWrong: '手臂彎起來了！',
        resultSub: '肌肉變短，把骨頭拉起來。',
        quote: '課本說：肌肉藉由收縮和舒張來運作。'
      },
      3: {
        startAngle: 46,
        guessPrompt: '要把手臂伸直，要讓哪一塊肌肉收縮？',
        choices: [
          { id: 'front', label: '⬆️ 前面的肌肉' },
          { id: 'back', label: '⬇️ 後面的肌肉', correct: true }
        ],
        actPrompt: '點點看兩塊肌肉的按鈕！',
        actSub: '讓手臂伸直，再彎回來試試。',
        resultRight: '猜對了！後面的肌肉把手臂拉直了！',
        resultWrong: '後面的肌肉把手臂拉直了！',
        resultSub: '彎和直，要靠不同的肌肉。',
        quote: '課本說：其他肌肉會收縮讓你的腿再次伸直。'
      }
    };

    function clamp(v, lo, hi) {
      return v < lo ? lo : v > hi ? hi : v;
    }

    function dist(a, b) {
      return Math.hypot(b.x - a.x, b.y - a.y);
    }

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    function easeInOut(t) {
      const c = clamp(t, 0, 1);
      return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
    }

    function normalizeAngleRad(a) {
      let r = a;
      while (r > Math.PI) r -= Math.PI * 2;
      while (r < -Math.PI) r += Math.PI * 2;
      return r;
    }

    function pointToSegmentDist(p, a, b) {
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len2 = dx * dx + dy * dy;
      if (len2 < 0.0001) return { d: dist(p, a), t: 0, nx: 0, ny: -1 };
      const t = clamp(((p.x - a.x) * dx + (p.y - a.y) * dy) / len2, 0, 1);
      const px = a.x + dx * t;
      const py = a.y + dy * t;
      const len = Math.sqrt(len2);
      return { d: Math.hypot(p.x - px, p.y - py), t, nx: -dy / len, ny: dx / len };
    }

    // Normalized muscle attachment geometry (upper arm length = 1.0)
    function computeMuscleGeometry(elbowDeg) {
      const alpha = clamp(elbowDeg, ANGLE_MIN, ANGLE_MAX) * Math.PI / 180;
      const ux = Math.cos(UPPER_ARM_TILT);
      const uy = Math.sin(UPPER_ARM_TILT);
      const nfx = uy;
      const nfy = -ux;
      const nbx = -uy;
      const nby = ux;

      const fAngle = UPPER_ARM_TILT - (Math.PI - alpha);
      const fx = Math.cos(fAngle);
      const fy = Math.sin(fAngle);
      const nffx = fy;
      const nffy = -fx;

      const S = { x: 0, y: 0 };
      const E = { x: ux, y: uy };
      const W = { x: E.x + FOREARM_RATIO * fx, y: E.y + FOREARM_RATIO * fy };

      // Front muscle (biceps): upper arm front to forearm bone past elbow
      const F1 = { x: S.x + 0.14 * ux + 0.068 * nfx, y: S.y + 0.14 * uy + 0.068 * nfy };
      const F2 = { x: E.x + 0.23 * FOREARM_RATIO * fx + 0.048 * nffx, y: E.y + 0.23 * FOREARM_RATIO * fy + 0.048 * nffy };

      // Back muscle (triceps): upper arm back to olecranon process past elbow
      const T1 = { x: S.x + 0.16 * ux + 0.068 * nbx, y: S.y + 0.16 * uy + 0.068 * nby };
      const T2 = { x: E.x - 0.145 * fx, y: E.y - 0.145 * fy };
      const elbowBack = { x: E.x + 0.105 * nbx, y: E.y + 0.105 * nby };

      const frontLen = dist(F1, F2);
      const backLen = dist(T1, T2);

      return { S, E, W, F1, F2, T1, T2, elbowBack, ux, uy, fx, fy, nfx, nfy, nbx, nby, fAngle, frontLen, backLen };
    }

    function roundRectPath(ctx, x, y, w, h, r) {
      const rad = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + rad, y);
      ctx.lineTo(x + w - rad, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
      ctx.lineTo(x + w, y + h - rad);
      ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
      ctx.lineTo(x + rad, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
      ctx.lineTo(x, y + rad);
      ctx.quadraticCurveTo(x, y, x + rad, y);
      ctx.closePath();
    }

    function drawBoneShape(ctx, p1, p2, shaftW, endR, fillStart, fillEnd, strokeCol, hasOlecranon) {
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const len = Math.hypot(dx, dy);
      const ang = Math.atan2(dy, dx);

      ctx.save();
      ctx.translate(p1.x, p1.y);
      ctx.rotate(ang);

      const g = ctx.createLinearGradient(0, -endR, 0, endR);
      g.addColorStop(0, fillStart);
      g.addColorStop(0.55, '#f6eedc');
      g.addColorStop(1, fillEnd);

      const extL = hasOlecranon ? endR * 1.15 : 0;

      ctx.beginPath();
      ctx.moveTo(-extL, -shaftW * 0.56);
      if (hasOlecranon) {
        ctx.arc(-extL * 0.85, 0, endR * 0.72, -Math.PI * 0.55, Math.PI * 0.55, true);
      } else {
        ctx.arc(0, -endR * 0.42, endR * 0.62, Math.PI * 1.1, Math.PI * 0.05, false);
        ctx.quadraticCurveTo(endR * 0.4, -shaftW * 0.55, endR * 0.9, -shaftW * 0.5);
      }
      ctx.lineTo(len - endR * 0.9, -shaftW * 0.48);
      ctx.quadraticCurveTo(len - endR * 0.35, -shaftW * 0.54, len - endR * 0.12, -endR * 0.72);
      ctx.arc(len, -endR * 0.38, endR * 0.60, -Math.PI * 0.95, Math.PI * 0.15, false);
      ctx.arc(len, endR * 0.38, endR * 0.60, -Math.PI * 0.15, Math.PI * 0.95, false);
      ctx.quadraticCurveTo(len - endR * 0.35, shaftW * 0.54, len - endR * 0.9, shaftW * 0.48);
      ctx.lineTo(hasOlecranon ? -extL * 0.15 : endR * 0.9, shaftW * 0.5);
      if (!hasOlecranon) {
        ctx.quadraticCurveTo(endR * 0.4, shaftW * 0.55, 0, endR * 0.76);
        ctx.arc(0, endR * 0.42, endR * 0.62, -Math.PI * 0.05, -Math.PI * 1.1, false);
      }
      ctx.closePath();

      // Soft contact shadow
      ctx.save();
      ctx.translate(0, 3);
      ctx.fillStyle = 'rgba(72, 62, 50, 0.12)';
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = g;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = strokeCol;
      ctx.lineJoin = 'round';
      ctx.stroke();

      // Top shine highlight
      ctx.beginPath();
      ctx.moveTo(endR * 0.55, -shaftW * 0.18);
      ctx.lineTo(len - endR * 0.75, -shaftW * 0.18);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
      ctx.lineWidth = Math.max(2, shaftW * 0.18);
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.restore();
    }

    function drawApple(ctx, x, y, r, sway) {
      ctx.save();
      ctx.translate(x, y);

      // Stem
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.72);
      ctx.quadraticCurveTo(r * 0.12, -r * 1.25, r * 0.25, -r * 1.32);
      ctx.strokeStyle = '#6f4e37';
      ctx.lineWidth = Math.max(2, r * 0.18);
      ctx.lineCap = 'round';
      ctx.stroke();

      // Swaying leaf
      ctx.save();
      ctx.translate(r * 0.16, -r * 1.05);
      ctx.rotate(-0.45 + sway);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(r * 0.45, -r * 0.36, r * 0.78, -r * 0.05);
      ctx.quadraticCurveTo(r * 0.38, r * 0.26, 0, 0);
      ctx.fillStyle = '#6ab066';
      ctx.fill();
      ctx.strokeStyle = '#478244';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      // Plump apple body
      const ag = ctx.createRadialGradient(-r * 0.32, -r * 0.28, r * 0.12, 0, 0, r * 1.15);
      ag.addColorStop(0, '#ff8e7e');
      ag.addColorStop(0.5, '#e85148');
      ag.addColorStop(1, '#bd312c');

      ctx.beginPath();
      ctx.moveTo(0, -r * 0.65);
      ctx.bezierCurveTo(r * 0.55, -r * 1.05, r * 1.18, -r * 0.42, r * 0.92, r * 0.38);
      ctx.bezierCurveTo(r * 0.75, r * 0.98, r * 0.22, r * 1.02, 0, r * 0.80);
      ctx.bezierCurveTo(-r * 0.22, r * 1.02, -r * 0.75, r * 0.98, -r * 0.92, r * 0.38);
      ctx.bezierCurveTo(-r * 1.18, -r * 0.42, -r * 0.55, -r * 1.05, 0, -r * 0.65);
      ctx.closePath();
      ctx.fillStyle = ag;
      ctx.fill();
      ctx.strokeStyle = '#8d2521';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Glossy spot
      ctx.beginPath();
      ctx.ellipse(-r * 0.36, -r * 0.22, r * 0.18, r * 0.30, -0.35, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.58)';
      ctx.fill();

      ctx.restore();
    }

    function createAudioController(ctx) {
      let localCtx = null;
      let muted = false;

      if (ctx && ctx.audio) {
        if (typeof ctx.audio.muted === 'boolean') muted = ctx.audio.muted;
        else if (typeof ctx.audio.isMuted === 'function') muted = !!ctx.audio.isMuted();
      }

      function getWebAudio() {
        const ext = ctx && ctx.audio;
        if (ext && ext.ctx && typeof ext.ctx.createOscillator === 'function') return ext.ctx;
        if (ext && ext.context && typeof ext.context.createOscillator === 'function') return ext.context;
        if (localCtx) return localCtx;
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        try {
          localCtx = new AC();
        } catch {
          return null;
        }
        return localCtx;
      }

      function isMuted() {
        if (ctx && ctx.audio && typeof ctx.audio.muted === 'boolean') {
          muted = ctx.audio.muted;
        }
        return muted;
      }

      function setMuted(next) {
        muted = !!next;
        if (ctx && ctx.audio) {
          if (typeof ctx.audio.setMuted === 'function') ctx.audio.setMuted(muted);
          else if (typeof ctx.audio.muted === 'boolean') ctx.audio.muted = muted;
        }
      }

      function toggleMute() {
        if (ctx && ctx.audio && typeof ctx.audio.toggleMute === 'function') {
          const r = ctx.audio.toggleMute();
          muted = typeof r === 'boolean' ? r : !muted;
          return muted;
        }
        setMuted(!isMuted());
        return muted;
      }

      function unlock() {
        if (ctx && ctx.audio && typeof ctx.audio.unlock === 'function') {
          try { ctx.audio.unlock(); } catch {}
        }
        const ac = getWebAudio();
        if (ac && ac.state === 'suspended') {
          ac.resume().catch(() => {});
        }
      }

      function tone(freqStart, freqEnd, dur, type, gainPeak, delay) {
        if (isMuted()) return;
        const ac = getWebAudio();
        if (!ac || ac.state === 'closed') return;
        try {
          const t0 = ac.currentTime + (delay || 0);
          const osc = ac.createOscillator();
          const gain = ac.createGain();
          osc.type = type || 'sine';
          osc.frequency.setValueAtTime(freqStart, t0);
          if (freqEnd !== freqStart) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + dur);
          }
          gain.gain.setValueAtTime(0.0001, t0);
          gain.gain.linearRampToValueAtTime(gainPeak || 0.09, t0 + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
          osc.connect(gain);
          gain.connect(ac.destination);
          osc.start(t0);
          osc.stop(t0 + dur + 0.02);
        } catch {}
      }

      return {
        isMuted,
        setMuted,
        toggleMute,
        unlock,
        pop() {
          tone(300, 580, 0.09, 'sine', 0.08, 0);
        },
        knock() {
          tone(215, 130, 0.11, 'triangle', 0.11, 0);
        },
        pullTick(high) {
          tone(high ? 310 : 240, high ? 410 : 190, 0.10, 'sine', 0.055, 0);
        },
        ding() {
          tone(660, 660, 0.28, 'sine', 0.075, 0);
          tone(990, 990, 0.24, 'triangle', 0.045, 0.05);
        },
        sparkle() {
          tone(523.25, 523.25, 0.14, 'sine', 0.06, 0);
          tone(659.25, 659.25, 0.14, 'sine', 0.06, 0.07);
          tone(783.99, 783.99, 0.22, 'sine', 0.07, 0.14);
        },
        close() {
          if (localCtx && localCtx.state !== 'closed') {
            localCtx.close().catch(() => {});
          }
        }
      };
    }

    export function mount(root, ctx) {
      const labEl = root.querySelector('.lab') || root;
      const canvas = root.querySelector('.lab-canvas');
      const g = canvas.getContext('2d');
      const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
      const muteBtn = root.querySelector('[data-mute]');
      const promptEl = root.querySelector('[data-prompt]');
      const subEl = root.querySelector('[data-sub]');
      const choicesEl = root.querySelector('[data-choices]');
      const quoteEl = root.querySelector('[data-quote]');
      const opsEl = root.querySelector('[data-ops]');
      const secEl = root.querySelector('[data-sec]');
      const resetStepBtn = root.querySelector('[data-reset-step]');
      const prevBtn = root.querySelector('[data-prev]');
      const nextBtn = root.querySelector('[data-next]');
      const liveEl = root.querySelector('[data-live]');

      const signal = ctx && ctx.signal ? ctx.signal : new AbortController().signal;
      const audio = createAudioController(ctx);
      const isPoster = !!(ctx && ctx.shot === 'poster');

      const reducedMotionMQ = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
      let reducedMotion = reducedMotionMQ ? reducedMotionMQ.matches : false;

      // Lab state
      const state = {
        step: 1,
        phase: 'guess',
        selectedChoice: null,
        elbowAngle: STEP_DATA[1].startAngle,
        frontState: 'neutral',
        backState: 'neutral',
        boneBent: false,
        activeMuscle: null,
        demoActive: false,
        demoTimer: 0,
        targetAngle: null,
        holdFront: false,
        holdFrontStart: 0,
        keyHoldFront: false,
        keyHoldBack: false,
        keyHoldLeft: false,
        keyHoldRight: false,
        dragMode: null,
        dragAccum: 0,
        lastDragAngle: 0,
        stepDoneMove: false,
        boneShakeTimer: 0,
        boneShakeWhich: null,
        boneTipTimer: 0,
        stillBentTimer: 0,
        pullSoundCooldown: 0,
        musclePulse: 0,
        jointGlow: 0,
        time: 0,
        sparkles: [],
        pointerId: null,
        viewW: 640,
        viewH: 400,
        dpr: 1,
        lastLayout: null,
        handledBtnPointer: false,
        lastPointerDownTs: 0,
        destroyed: false
      };

      let unsubTick = null;
      let resizeObserver = null;
      let frontBtn = null;
      let backBtn = null;
      let demoBtn = null;

      function announce(msg) {
        if (!liveEl) return;
        liveEl.textContent = msg || '';
      }

      function syncMuteIcon() {
        const m = audio.isMuted();
        muteBtn.textContent = m ? '🔇' : '🔊';
        muteBtn.setAttribute('aria-pressed', m ? 'true' : 'false');
        muteBtn.setAttribute('aria-label', m ? '開啟聲音' : '靜音');
      }

      function spawnSparkles(x, y, count) {
        if (isPoster) {
          state.sparkles = [
            { x: x - 24, y: y - 16, vx: 0, vy: 0, life: 1, maxLife: 1, r: 7 },
            { x: x + 22, y: y - 22, vx: 0, vy: 0, life: 1, maxLife: 1, r: 8 },
            { x: x + 30, y: y + 8, vx: 0, vy: 0, life: 1, maxLife: 1, r: 6 },
            { x: x - 28, y: y + 12, vx: 0, vy: 0, life: 1, maxLife: 1, r: 5 }
          ];
          return;
        }
        if (reducedMotion) return;
        for (let i = 0; i < count; i++) {
          const ang = (Math.PI * 2 * i) / count + (i % 2) * 0.3;
          const spd = 28 + (i % 3) * 18;
          state.sparkles.push({
            x,
            y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 12,
            life: 0.78 + (i % 3) * 0.14,
            maxLife: 0.92,
            r: 5 + (i % 3) * 2
          });
        }
      }

      function computeLayout() {
        const w = state.viewW;
        const h = state.viewH;
        const isNarrow = w < 560;
        const graceW = isNarrow ? Math.round(w * 0.215) : Math.round(w * 0.275);
        const magX = graceW + (isNarrow ? 3 : 10);
        const magY = isNarrow ? 10 : 18;
        const magW = Math.max(180, w - magX - (isNarrow ? 8 : 16));
        const magH = Math.max(180, h - magY - (isNarrow ? 10 : 18));

        const topBand = isNarrow ? 54 : 74;
        const botBand = isNarrow ? 56 : 74;
        const midH = Math.max(100, magH - topBand - botBand);

        const maxLuByW = (magW - (isNarrow ? 42 : 76)) / 2.24;
        const maxLuByH = midH / 1.18;
        const Lu = clamp(Math.min(maxLuByW, maxLuByH), 66, 200);
        const Lf = Lu * FOREARM_RATIO;

        const shoulderX = magX + Math.round((magW - (2.18 * Lu)) * 0.42) + Math.round(0.16 * Lu);
        const shoulderY = magY + topBand + Math.round(midH * 0.72);

        const mg = computeMuscleGeometry(state.elbowAngle);
        const toPx = (pt) => ({ x: shoulderX + pt.x * Lu, y: shoulderY + pt.y * Lu });

        // Slight rigid shake only on the tapped bone middle (never bends!)
        const shakeAmp = (!reducedMotion && state.boneShakeTimer > 0)
          ? Math.sin(state.boneShakeTimer * 44) * Math.min(1, state.boneShakeTimer * 3.2) * (isNarrow ? 3.5 : 5)
          : 0;
        const uShakeX = state.boneShakeWhich === 'upper' ? mg.nfx * shakeAmp : 0;
        const uShakeY = state.boneShakeWhich === 'upper' ? mg.nfy * shakeAmp : 0;
        const fShakeX = state.boneShakeWhich === 'fore' ? Math.sin(mg.fAngle) * shakeAmp : 0;
        const fShakeY = state.boneShakeWhich === 'fore' ? -Math.cos(mg.fAngle) * shakeAmp : 0;

        const S = toPx(mg.S);
        const E = toPx(mg.E);
        const W = toPx(mg.W);
        const F1 = toPx(mg.F1);
        const F2 = toPx(mg.F2);
        const T1 = toPx(mg.T1);
        const T2 = toPx(mg.T2);
        const elbowBack = toPx(mg.elbowBack);

        const handOffset = Math.max(12, Lu * 0.16);
        const handCenter = {
          x: W.x + mg.fx * handOffset,
          y: W.y + mg.fy * handOffset
        };
        const appleR = clamp(Lu * 0.155, 11, 24);
        const appleCenter = {
          x: handCenter.x + mg.fx * (appleR * 0.35),
          y: handCenter.y - appleR * 0.65
        };

        // Muscle belly geometry in px
        const fVec = { x: F2.x - F1.x, y: F2.y - F1.y };
        const fLenPx = Math.hypot(fVec.x, fVec.y) || 1;
        const fDir = { x: fVec.x / fLenPx, y: fVec.y / fLenPx };
        const fOut = { x: fDir.y, y: -fDir.x };
        const frontRatio = clamp(mg.frontLen / 1.02, 0.62, 1.05);
        const frontBulge = clamp(0.115 * Lu / Math.pow(frontRatio, 1.25), 0.088 * Lu, 0.215 * Lu);
        const fBellyStart = { x: F1.x + fVec.x * 0.14, y: F1.y + fVec.y * 0.14 };
        const fBellyEnd = { x: F2.x - fVec.x * 0.16, y: F2.y - fVec.y * 0.16 };
        const fMid = {
          x: (fBellyStart.x + fBellyEnd.x) * 0.5 + fOut.x * frontBulge * 0.52,
          y: (fBellyStart.y + fBellyEnd.y) * 0.5 + fOut.y * frontBulge * 0.52
        };

        const backRatio = clamp(mg.backLen / 0.93, 0.70, 1.05);
        const backBulge = clamp(0.085 * Lu / Math.pow(backRatio, 1.65), 0.072 * Lu, 0.165 * Lu);
        const tBellyStart = { x: T1.x + mg.ux * (0.09 * Lu), y: T1.y + mg.uy * (0.09 * Lu) };
        const tBellyEnd = {
          x: elbowBack.x - mg.ux * (0.13 * Lu),
          y: elbowBack.y - mg.uy * (0.02 * Lu)
        };
        const tMid = {
          x: (tBellyStart.x + tBellyEnd.x) * 0.5 + mg.nbx * backBulge * 0.55,
          y: (tBellyStart.y + tBellyEnd.y) * 0.5 + mg.nby * backBulge * 0.55
        };

        return {
          w, h, isNarrow, graceW,
          mag: { x: magX, y: magY, w: magW, h: magH },
          topBand, botBand, Lu, Lf,
          mg, S, E, W, F1, F2, T1, T2, elbowBack,
          uShakeX, uShakeY, fShakeX, fShakeY,
          handCenter, appleCenter, appleR,
          front: { start: F1, end: F2, bStart: fBellyStart, bEnd: fBellyEnd, mid: fMid, out: fOut, dir: fDir, bulge: frontBulge, ratio: frontRatio },
          back: { start: T1, end: T2, elbowPt: elbowBack, bStart: tBellyStart, bEnd: tBellyEnd, mid: tMid, bulge: backBulge, ratio: backRatio }
        };
      }

      function setAngle(deg) {
        state.elbowAngle = clamp(deg, ANGLE_MIN, ANGLE_MAX);
      }

      function checkStepResultTransition(source) {
        if (state.phase !== 'act') return;
        let solved = false;
        if (state.step === 1 && (state.dragAccum >= 38 || source === 'demo')) {
          solved = true;
        } else if (state.step === 2 && (state.elbowAngle <= 78 || (source === 'release' && state.elbowAngle <= 122) || source === 'demo')) {
          solved = true;
        } else if (state.step === 3 && (state.elbowAngle >= 148 || source === 'demo')) {
          solved = true;
        }
        if (solved) {
          state.phase = 'result';
          const lay = state.lastLayout || computeLayout();
          const sparkPt = state.step === 1 ? lay.E : state.step === 2 ? lay.front.mid : lay.back.mid;
          spawnSparkles(sparkPt.x, sparkPt.y, 10);
          audio.ding();
          if (isChoiceCorrect()) audio.sparkle();
          renderUI();
          announce(getResultHeading() + ' ' + STEP_DATA[state.step].resultSub);
        }
      }

      function isChoiceCorrect() {
        const sd = STEP_DATA[state.step];
        const ch = sd.choices.find(c => c.id === state.selectedChoice);
        return !!(ch && ch.correct);
      }

      function getResultHeading() {
        const sd = STEP_DATA[state.step];
        return isChoiceCorrect() ? sd.resultRight : sd.resultWrong;
      }

      function triggerBoneShake(which) {
        state.boneShakeWhich = which;
        state.boneShakeTimer = reducedMotion ? 0.01 : 0.48;
        state.boneTipTimer = 1.9;
        state.boneBent = false;
        audio.knock();
        announce('骨頭不會彎');
      }

      function startFrontContract(mode) {
        state.demoActive = false;
        if (state.step === 2) {
          state.activeMuscle = 'front';
          state.frontState = 'contracted';
          state.backState = 'relaxed';
          state.musclePulse = 1;
          if (mode === 'hold') {
            state.holdFront = true;
            state.holdFrontStart = state.time;
            state.targetAngle = null;
          } else {
            state.targetAngle = Math.max(ANGLE_MIN, state.elbowAngle - 36);
          }
          renderOpsActive();
        } else if (state.step === 3) {
          state.activeMuscle = 'front';
          state.frontState = 'contracted';
          state.backState = 'relaxed';
          state.musclePulse = 1;
          if (state.elbowAngle <= 52) {
            state.stillBentTimer = 1.9;
            state.targetAngle = null;
            audio.knock();
            announce('還是彎的喔');
          } else {
            state.targetAngle = 44;
            audio.pullTick(true);
            announce('前面的肌肉收縮，手臂彎起來了');
          }
          renderOpsActive();
        }
      }

      function startBackContract() {
        state.demoActive = false;
        state.holdFront = false;
        state.activeMuscle = 'back';
        state.backState = 'contracted';
        state.frontState = 'relaxed';
        state.stillBentTimer = 0;
        state.musclePulse = 1;
        state.targetAngle = 168;
        audio.pullTick(false);
        renderOpsActive();
        if (state.step === 3) {
          announce('後面的肌肉收縮，把手臂拉直了');
        }
      }

      function startDemo() {
        if (state.phase === 'guess') return;
        state.holdFront = false;
        state.keyHoldFront = false;
        state.keyHoldBack = false;
        state.targetAngle = null;
        state.demoActive = true;
        state.demoTimer = 0;
        state.stillBentTimer = 0;
        if (state.step === 1) {
          state.jointGlow = 1;
          audio.pop();
        } else if (state.step === 2) {
          state.elbowAngle = 166;
          state.activeMuscle = 'front';
          state.frontState = 'contracted';
          state.backState = 'relaxed';
          audio.pullTick(true);
        } else if (state.step === 3) {
          state.elbowAngle = 46;
          state.activeMuscle = 'back';
          state.backState = 'contracted';
          state.frontState = 'relaxed';
          audio.pullTick(false);
        }
        renderOpsActive();
      }

      function goStep(stepNum) {
        const nextStep = clamp(Number(stepNum) || 1, 1, 3);
        state.step = nextStep;
        state.phase = 'guess';
        state.selectedChoice = null;
        state.elbowAngle = STEP_DATA[nextStep].startAngle;
        state.frontState = nextStep === 3 ? 'contracted' : 'neutral';
        state.backState = nextStep === 3 ? 'relaxed' : 'neutral';
        state.boneBent = false;
        state.activeMuscle = nextStep === 3 ? 'front' : null;
        state.demoActive = false;
        state.demoTimer = 0;
        state.targetAngle = null;
        state.holdFront = false;
        state.keyHoldFront = false;
        state.keyHoldBack = false;
        state.keyHoldLeft = false;
        state.keyHoldRight = false;
        state.dragMode = null;
        state.dragAccum = 0;
        state.stepDoneMove = false;
        state.boneShakeTimer = 0;
        state.boneTipTimer = 0;
        state.stillBentTimer = 0;
        state.sparkles = [];
        renderUI();
        draw();
      }

      function resetCurrentStep() {
        const s = state.step;
        state.phase = 'act';
        state.elbowAngle = STEP_DATA[s].startAngle;
        state.frontState = s === 3 ? 'contracted' : 'neutral';
        state.backState = s === 3 ? 'relaxed' : 'neutral';
        state.activeMuscle = s === 3 ? 'front' : null;
        state.demoActive = false;
        state.demoTimer = 0;
        state.targetAngle = null;
        state.holdFront = false;
        state.dragMode = null;
        state.dragAccum = 0;
        state.boneShakeTimer = 0;
        state.boneTipTimer = 0;
        state.stillBentTimer = 0;
        state.sparkles = [];
        audio.pop();
        renderUI();
        draw();
      }

      function renderOpsActive() {
        if (demoBtn) {
          demoBtn.classList.toggle('is-on', state.demoActive);
        }
        if (frontBtn) {
          const on = !state.demoActive && (state.holdFront || state.keyHoldFront || state.activeMuscle === 'front');
          frontBtn.classList.toggle('is-on', on);
        }
        if (backBtn) {
          const on = !state.demoActive && (state.keyHoldBack || state.activeMuscle === 'back');
          backBtn.classList.toggle('is-on', on);
        }
      }

      function buildOpsButtons() {
        opsEl.innerHTML = '';
        frontBtn = null;
        backBtn = null;
        demoBtn = null;

        if (state.step === 2) {
          frontBtn = document.createElement('button');
          frontBtn.type = 'button';
          frontBtn.className = 'ck-ui-op';
          frontBtn.textContent = '前面的肌肉收縮';
          frontBtn.addEventListener('pointerdown', (e) => {
            if (state.phase === 'guess') return;
            audio.unlock();
            state.handledBtnPointer = true;
            state.lastPointerDownTs = state.time;
            try { frontBtn.setPointerCapture(e.pointerId); } catch {}
            startFrontContract('hold');
            audio.pullTick(true);
          }, { signal });
          const endFrontHold = () => {
            if (!state.holdFront) return;
            state.holdFront = false;
            const heldDur = state.time - state.holdFrontStart;
            if (heldDur < 0.22) {
              // Short tap still pulls noticeably so single taps work well
              state.targetAngle = Math.max(ANGLE_MIN, state.elbowAngle - 36);
            } else {
              checkStepResultTransition('release');
            }
            renderOpsActive();
          };
          frontBtn.addEventListener('pointerup', endFrontHold, { signal });
          frontBtn.addEventListener('pointercancel', endFrontHold, { signal });
          frontBtn.addEventListener('lostpointercapture', endFrontHold, { signal });
          frontBtn.addEventListener('click', () => {
            if (state.handledBtnPointer) {
              state.handledBtnPointer = false;
              return;
            }
            if (state.phase === 'guess') return;
            audio.unlock();
            startFrontContract('tap');
            audio.pullTick(true);
          }, { signal });
          opsEl.appendChild(frontBtn);
        } else if (state.step === 3) {
          frontBtn = document.createElement('button');
          frontBtn.type = 'button';
          frontBtn.className = 'ck-ui-op';
          frontBtn.textContent = '前面的肌肉收縮';
          frontBtn.addEventListener('click', () => {
            if (state.phase === 'guess') return;
            audio.unlock();
            startFrontContract('toggle');
          }, { signal });
          opsEl.appendChild(frontBtn);

          backBtn = document.createElement('button');
          backBtn.type = 'button';
          backBtn.className = 'ck-ui-op';
          backBtn.textContent = '後面的肌肉收縮';
          backBtn.addEventListener('click', () => {
            if (state.phase === 'guess') return;
            audio.unlock();
            startBackContract();
          }, { signal });
          opsEl.appendChild(backBtn);
        }

        demoBtn = document.createElement('button');
        demoBtn.type = 'button';
        demoBtn.className = 'ck-ui-op';
        demoBtn.textContent = '示範';
        demoBtn.addEventListener('click', () => {
          if (state.phase === 'guess') return;
          audio.unlock();
          startDemo();
        }, { signal });
        opsEl.appendChild(demoBtn);

        renderOpsActive();
      }

      function renderUI() {
        const sd = STEP_DATA[state.step];

        // Tabs
        tabBtns.forEach(btn => {
          const s = Number(btn.dataset.step);
          const active = s === state.step;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        // Navigation buttons
        prevBtn.disabled = state.step <= 1;
        nextBtn.disabled = state.step >= 3;

        // Message card
        if (state.phase === 'guess') {
          promptEl.textContent = sd.guessPrompt;
          subEl.hidden = true;
          quoteEl.hidden = true;
          choicesEl.hidden = false;
          choicesEl.innerHTML = '';
          sd.choices.forEach(ch => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ck-ui-choice' + (state.selectedChoice === ch.id ? ' is-selected' : '');
            btn.textContent = ch.label;
            btn.addEventListener('click', () => {
              audio.unlock();
              audio.pop();
              state.selectedChoice = ch.id;
              state.phase = 'act';
              renderUI();
              announce(sd.actPrompt);
            }, { signal });
            choicesEl.appendChild(btn);
          });
          opsEl.hidden = true;
          secEl.hidden = true;
        } else if (state.phase === 'act') {
          promptEl.textContent = sd.actPrompt;
          subEl.textContent = sd.actSub;
          subEl.hidden = false;
          quoteEl.hidden = true;
          choicesEl.hidden = false;
          choicesEl.innerHTML = '';
          sd.choices.forEach(ch => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ck-ui-choice' + (state.selectedChoice === ch.id ? ' is-selected' : '');
            btn.textContent = ch.label;
            btn.disabled = true;
            choicesEl.appendChild(btn);
          });
          opsEl.hidden = false;
          secEl.hidden = false;
          buildOpsButtons();
        } else {
          promptEl.textContent = getResultHeading();
          subEl.textContent = sd.resultSub;
          subEl.hidden = false;
          quoteEl.textContent = sd.quote;
          quoteEl.hidden = false;
          choicesEl.hidden = false;
          choicesEl.innerHTML = '';
          sd.choices.forEach(ch => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ck-ui-choice' + (state.selectedChoice === ch.id ? ' is-selected' : '');
            btn.textContent = ch.label;
            btn.disabled = true;
            choicesEl.appendChild(btn);
          });
          opsEl.hidden = false;
          secEl.hidden = false;
          buildOpsButtons();
        }

        canvas.classList.toggle('is-grabbable', state.phase !== 'guess');
        syncMuteIcon();
      }

      function drawBackground(w, h, t) {
        // Warm soft gymnastics room wall
        const wg = g.createLinearGradient(0, 0, 0, h);
        wg.addColorStop(0, '#fcf7ef');
        wg.addColorStop(0.68, '#f0f5f5');
        wg.addColorStop(1, '#e4eeef');
        g.fillStyle = wg;
        g.fillRect(0, 0, w, h);

        // Sunny window on upper left wall with drifting clouds
        const winW = Math.max(46, Math.min(120, w * 0.16));
        const winH = Math.max(40, Math.min(92, h * 0.24));
        const winX = Math.max(10, w * 0.03);
        const winY = Math.max(14, h * 0.06);

        g.save();
        roundRectPath(g, winX, winY, winW, winH, 10);
        g.clip();
        const sky = g.createLinearGradient(winX, winY, winX, winY + winH);
        sky.addColorStop(0, '#cdeaf4');
        sky.addColorStop(1, '#eaf7fb');
        g.fillStyle = sky;
        g.fillRect(winX, winY, winW, winH);

        // Drifting cloud
        const cloudDrift = ((t * 6) % (winW + 46)) - 23;
        g.fillStyle = 'rgba(255, 255, 255, 0.92)';
        g.beginPath();
        g.arc(winX + cloudDrift, winY + winH * 0.36, 10, 0, Math.PI * 2);
        g.arc(winX + cloudDrift + 10, winY + winH * 0.31, 12, 0, Math.PI * 2);
        g.arc(winX + cloudDrift + 21, winY + winH * 0.38, 9, 0, Math.PI * 2);
        g.fill();
        g.restore();

        roundRectPath(g, winX, winY, winW, winH, 10);
        g.strokeStyle = '#d3e1e3';
        g.lineWidth = 3;
        g.stroke();

        // Cross window mullions
        g.beginPath();
        g.moveTo(winX + winW * 0.5, winY);
        g.lineTo(winX + winW * 0.5, winY + winH);
        g.moveTo(winX, winY + winH * 0.55);
        g.lineTo(winX + winW, winY + winH * 0.55);
        g.strokeStyle = '#d3e1e3';
        g.lineWidth = 2;
        g.stroke();

        // Gymnastics barre on back wall
        const barreY = h * 0.58;
        g.fillStyle = 'rgba(182, 152, 120, 0.34)';
        g.fillRect(0, barreY, w * 0.34, 7);
        g.fillStyle = 'rgba(145, 165, 168, 0.4)';
        g.fillRect(w * 0.06, barreY + 5, 5, 14);
        g.fillRect(w * 0.22, barreY + 5, 5, 14);

        // Soft wooden floor strip
        const floorY = h * 0.78;
        const fg = g.createLinearGradient(0, floorY, 0, h);
        fg.addColorStop(0, '#ead9c4');
        fg.addColorStop(1, '#dfc8ae');
        g.fillStyle = fg;
        g.fillRect(0, floorY, w, h - floorY);

        g.strokeStyle = 'rgba(160, 128, 96, 0.22)';
        g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(0, floorY);
        g.lineTo(w, floorY);
        g.moveTo(0, floorY + (h - floorY) * 0.48);
        g.lineTo(w, floorY + (h - floorY) * 0.48);
        g.stroke();
      }

      function drawGrace(lay, t) {
        const isNarrow = lay.isNarrow;
        const s = isNarrow ? clamp(lay.graceW / 76, 0.68, 1.05) : clamp(lay.graceW / 185, 0.78, 1.25);
        const baseX = lay.graceW * 0.50;
        const floorY = lay.h * 0.87;
        const breathe = Math.sin(t * 2.2) * 1.4;
        const blink = !isPoster && ((t % 3.8) > 3.63);

        // Gymnastics soft mat under Grace
        const matW = isNarrow ? lay.graceW * 0.90 : lay.graceW * 0.82;
        const matH = 14 * s;
        const matX = baseX - matW * 0.5;
        const matY = floorY - matH * 0.45;
        roundRectPath(g, matX, matY + 5, matW, matH, 8 * s);
        g.fillStyle = '#c88c7b';
        g.fill();
        roundRectPath(g, matX, matY, matW, matH, 8 * s);
        g.fillStyle = '#f3b7a4';
        g.fill();
        g.strokeStyle = '#d99582';
        g.lineWidth = 1.5;
        g.stroke();

        g.save();
        g.translate(baseX, floorY - 3 * s);

        // Legs
        const legW = 9 * s;
        const legH = 38 * s;
        g.fillStyle = '#f7d2b5';
        roundRectPath(g, -13 * s, -legH, legW, legH, 5 * s);
        g.fill();
        roundRectPath(g, 4 * s, -legH, legW, legH, 5 * s);
        g.fill();
        // Socks/shoes
        g.fillStyle = '#7e60bf';
        roundRectPath(g, -15 * s, -8 * s, 12 * s, 8 * s, 4 * s);
        g.fill();
        roundRectPath(g, 3 * s, -8 * s, 13 * s, 8 * s, 4 * s);
        g.fill();

        // Back arm (resting gently)
        g.save();
        g.translate(-15 * s, -72 * s + breathe * 0.5);
        g.rotate(0.28);
        roundRectPath(g, -4 * s, 0, 8 * s, 30 * s, 4 * s);
        g.fillStyle = '#ebbf9e';
        g.fill();
        g.restore();

        // Torso (purple gymnastics leotard)
        const lg = g.createLinearGradient(-18 * s, -82 * s, 18 * s, -34 * s);
        lg.addColorStop(0, '#9a7fd4');
        lg.addColorStop(1, '#6f51b0');
        g.beginPath();
        g.moveTo(-14 * s, -78 * s + breathe * 0.5);
        g.lineTo(14 * s, -78 * s + breathe * 0.5);
        g.quadraticCurveTo(18 * s, -54 * s, 15 * s, -36 * s);
        g.quadraticCurveTo(0, -28 * s, -15 * s, -36 * s);
        g.quadraticCurveTo(-18 * s, -54 * s, -14 * s, -78 * s + breathe * 0.5);
        g.closePath();
        g.fillStyle = lg;
        g.fill();
        g.strokeStyle = '#583d91';
        g.lineWidth = 1.5;
        g.stroke();

        // Cute trim on leotard
        g.beginPath();
        g.arc(0, -78 * s + breathe * 0.5, 9 * s, 0, Math.PI, false);
        g.strokeStyle = '#cbb6f2';
        g.lineWidth = 2.5 * s;
        g.stroke();

        // Ponytail behind head
        const sway = Math.sin(t * 2.4) * 0.08;
        g.save();
        g.translate(-18 * s, -108 * s + breathe);
        g.rotate(sway);
        g.beginPath();
        g.moveTo(0, -4 * s);
        g.bezierCurveTo(-24 * s, -10 * s, -32 * s, 26 * s, -18 * s, 40 * s);
        g.bezierCurveTo(-10 * s, 32 * s, -8 * s, 10 * s, 0, 4 * s);
        g.closePath();
        g.fillStyle = '#2a2c38';
        g.fill();
        // Hair tie
        g.beginPath();
        g.ellipse(-2 * s, 0, 4.5 * s, 6.5 * s, 0.25, 0, Math.PI * 2);
        g.fillStyle = '#f2a28a';
        g.fill();
        g.restore();

        // Neck & Chibi Head
        g.fillStyle = '#f7d2b5';
        roundRectPath(g, -6 * s, -86 * s + breathe * 0.6, 12 * s, 11 * s, 4 * s);
        g.fill();

        const headY = -105 * s + breathe;
        const headR = 24 * s;
        g.beginPath();
        g.arc(2 * s, headY, headR, 0, Math.PI * 2);
        g.fillStyle = '#fae0c8';
        g.fill();
        g.strokeStyle = '#d9ae8d';
        g.lineWidth = 1.4;
        g.stroke();

        // Front hair bangs
        g.beginPath();
        g.arc(0, headY - 3 * s, headR + 1.5 * s, Math.PI * 0.85, Math.PI * 2.05, false);
        g.quadraticCurveTo(16 * s, headY - 12 * s, 6 * s, headY - 10 * s);
        g.quadraticCurveTo(0, headY - 16 * s, -10 * s, headY - 8 * s);
        g.quadraticCurveTo(-18 * s, headY - 6 * s, -22 * s, headY + 6 * s);
        g.closePath();
        g.fillStyle = '#2a2c38';
        g.fill();

        // Hair shine
        g.beginPath();
        g.arc(0, headY - 11 * s, headR * 0.65, Math.PI * 1.15, Math.PI * 1.55);
        g.strokeStyle = 'rgba(255,255,255,0.22)';
        g.lineWidth = 3 * s;
        g.lineCap = 'round';
        g.stroke();

        // Eyes
        const eyeY = headY + 2 * s;
        if (blink) {
          g.strokeStyle = '#2a2c38';
          g.lineWidth = 2 * s;
          g.beginPath();
          g.moveTo(-4 * s, eyeY);
          g.lineTo(2 * s, eyeY);
          g.moveTo(10 * s, eyeY);
          g.lineTo(16 * s, eyeY);
          g.stroke();
        } else {
          g.fillStyle = '#2a2c38';
          g.beginPath();
          g.ellipse(-1 * s, eyeY, 2.7 * s, 3.6 * s, 0, 0, Math.PI * 2);
          g.ellipse(13 * s, eyeY, 2.7 * s, 3.6 * s, 0, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = '#ffffff';
          g.beginPath();
          g.arc(0, eyeY - 1.2 * s, 1 * s, 0, Math.PI * 2);
          g.arc(14 * s, eyeY - 1.2 * s, 1 * s, 0, Math.PI * 2);
          g.fill();
        }

        // Rosy cheeks & smile
        g.fillStyle = 'rgba(242, 138, 128, 0.45)';
        g.beginPath();
        g.ellipse(-6 * s, eyeY + 6 * s, 4 * s, 2.5 * s, 0, 0, Math.PI * 2);
        g.ellipse(17 * s, eyeY + 6 * s, 3.6 * s, 2.2 * s, 0, 0, Math.PI * 2);
        g.fill();

        g.beginPath();
        g.arc(7 * s, eyeY + 7 * s, 4.2 * s, 0.15, Math.PI - 0.15);
        g.strokeStyle = '#a85a4d';
        g.lineWidth = 1.6 * s;
        g.lineCap = 'round';
        g.stroke();

        // Foreground raised arm mirroring elbowAngle!
        const shX = 11 * s;
        const shY = -72 * s + breathe * 0.5;
        const uLen = 19 * s;
        const fLen = 17 * s;
        const elX = shX + lay.mg.ux * uLen;
        const elY = shY + lay.mg.uy * uLen;
        const wrX = elX + lay.mg.fx * fLen;
        const wrY = elY + lay.mg.fy * fLen;

        g.lineCap = 'round';
        g.lineJoin = 'round';
        g.strokeStyle = '#d9ae8d';
        g.lineWidth = 9.5 * s;
        g.beginPath();
        g.moveTo(shX, shY);
        g.lineTo(elX, elY);
        g.lineTo(wrX, wrY);
        g.stroke();

        g.strokeStyle = '#fae0c8';
        g.lineWidth = 7 * s;
        g.beginPath();
        g.moveTo(shX, shY);
        g.lineTo(elX, elY);
        g.lineTo(wrX, wrY);
        g.stroke();

        // Tiny apple in Grace's hand
        drawApple(g, wrX + lay.mg.fx * 3 * s, wrY - 4 * s, 5.2 * s, Math.sin(t * 2.5) * 0.08);

        // Save world position of Grace's arm midpoint for zoom cone
        const graceFocus = {
          x: baseX + elX,
          y: (floorY - 3 * s) + elY,
          r: 18 * s
        };

        g.restore();

        // Subtle zoom connector cone to magnified panel
        g.save();
        g.beginPath();
        g.arc(graceFocus.x, graceFocus.y, graceFocus.r, 0, Math.PI * 2);
        g.strokeStyle = 'rgba(31, 85, 92, 0.32)';
        g.lineWidth = 2;
        g.setLineDash([5, 4]);
        g.stroke();

        g.beginPath();
        g.moveTo(graceFocus.x + graceFocus.r * 0.65, graceFocus.y - graceFocus.r * 0.72);
        g.lineTo(lay.mag.x + 2, lay.mag.y + 24);
        g.moveTo(graceFocus.x + graceFocus.r * 0.65, graceFocus.y + graceFocus.r * 0.72);
        g.lineTo(lay.mag.x + 2, lay.mag.y + lay.mag.h - 24);
        g.strokeStyle = 'rgba(31, 85, 92, 0.16)';
        g.lineWidth = 2;
        g.setLineDash([6, 6]);
        g.stroke();
        g.restore();
      }

      function drawFrontMuscle(lay, isContracting, t) {
        const f = lay.front;
        const active = state.activeMuscle === 'front' || state.frontState === 'contracted';
        const relax = state.frontState === 'relaxed';
        const pulse = (isContracting && !reducedMotion) ? (0.5 + 0.5 * Math.sin(t * 9)) * 0.14 : 0;

        // Tendon 1 (shoulder side)
        g.save();
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(f.start.x, f.start.y);
        g.lineTo(f.bStart.x, f.bStart.y);
        g.strokeStyle = '#d3c5b2';
        g.lineWidth = Math.max(8, lay.Lu * 0.068);
        g.stroke();
        g.strokeStyle = '#fcf6ea';
        g.lineWidth = Math.max(5, lay.Lu * 0.046);
        g.stroke();

        // Tendon 2 (forearm bone side past elbow)
        g.beginPath();
        g.moveTo(f.bEnd.x, f.bEnd.y);
        g.lineTo(f.end.x, f.end.y);
        g.strokeStyle = '#d3c5b2';
        g.lineWidth = Math.max(8, lay.Lu * 0.062);
        g.stroke();
        g.strokeStyle = '#fcf6ea';
        g.lineWidth = Math.max(5, lay.Lu * 0.042);
        g.stroke();

        // Muscle belly
        const topCtrl = {
          x: (f.bStart.x + f.bEnd.x) * 0.5 + f.out.x * (f.bulge * (1.28 + pulse)),
          y: (f.bStart.y + f.bEnd.y) * 0.5 + f.out.y * (f.bulge * (1.28 + pulse))
        };
        const botCtrl = {
          x: (f.bStart.x + f.bEnd.x) * 0.5 - f.out.x * (lay.Lu * 0.04),
          y: (f.bStart.y + f.bEnd.y) * 0.5 - f.out.y * (lay.Lu * 0.04)
        };

        const grad = g.createLinearGradient(topCtrl.x, topCtrl.y, botCtrl.x, botCtrl.y);
        if (active && !relax) {
          grad.addColorStop(0, '#f2786a');
          grad.addColorStop(0.55, '#dc4f43');
          grad.addColorStop(1, '#b8372e');
        } else if (relax) {
          grad.addColorStop(0, '#f9c8c0');
          grad.addColorStop(1, '#eb978b');
        } else {
          grad.addColorStop(0, '#f7a194');
          grad.addColorStop(1, '#e16f62');
        }

        if (active && !relax) {
          g.save();
          g.shadowColor = 'rgba(220, 79, 67, 0.35)';
          g.shadowBlur = 12;
          g.beginPath();
          g.moveTo(f.bStart.x, f.bStart.y);
          g.quadraticCurveTo(topCtrl.x, topCtrl.y, f.bEnd.x, f.bEnd.y);
          g.quadraticCurveTo(botCtrl.x, botCtrl.y, f.bStart.x, f.bStart.y);
          g.closePath();
          g.fillStyle = grad;
          g.fill();
          g.restore();
        }

        g.beginPath();
        g.moveTo(f.bStart.x, f.bStart.y);
        g.quadraticCurveTo(topCtrl.x, topCtrl.y, f.bEnd.x, f.bEnd.y);
        g.quadraticCurveTo(botCtrl.x, botCtrl.y, f.bStart.x, f.bStart.y);
        g.closePath();
        g.fillStyle = grad;
        g.fill();
        g.strokeStyle = active && !relax ? '#9c2d25' : '#bf6459';
        g.lineWidth = active && !relax ? 2.4 : 1.7;
        g.stroke();

        // Friendly muscle fiber striations
        g.strokeStyle = 'rgba(255, 240, 236, 0.45)';
        g.lineWidth = 1.6;
        for (const frac of [0.22, 0.48, 0.74]) {
          const cx = lerp(botCtrl.x, topCtrl.x, frac);
          const cy = lerp(botCtrl.y, topCtrl.y, frac);
          g.beginPath();
          g.moveTo(lerp(f.bStart.x, cx, 0.2), lerp(f.bStart.y, cy, 0.2));
          g.quadraticCurveTo(cx, cy, lerp(f.bEnd.x, cx, 0.2), lerp(f.bEnd.y, cy, 0.2));
          g.stroke();
        }

        // Attachment pins on bone
        for (const pt of [f.start, f.end]) {
          g.beginPath();
          g.arc(pt.x, pt.y, Math.max(4, lay.Lu * 0.032), 0, Math.PI * 2);
          g.fillStyle = '#fcf6ea';
          g.fill();
          g.strokeStyle = '#9c8c78';
          g.lineWidth = 1.5;
          g.stroke();
        }

        // Contraction arrows pulling inward
        if (active && !relax && state.phase !== 'guess') {
          drawPullArrows(f.mid, f.dir, f.bulge * 0.42, '#ffffff');
        }
        g.restore();
      }

      function drawBackMuscle(lay, isContracting, t) {
        const b = lay.back;
        const active = state.activeMuscle === 'back' || state.backState === 'contracted';
        const relax = state.backState === 'relaxed';
        const pulse = (isContracting && !reducedMotion) ? (0.5 + 0.5 * Math.sin(t * 9)) * 0.14 : 0;

        g.save();
        g.lineCap = 'round';
        g.lineJoin = 'round';

        // Shoulder tendon
        g.beginPath();
        g.moveTo(b.start.x, b.start.y);
        g.lineTo(b.bStart.x, b.bStart.y);
        g.strokeStyle = '#d3c5b2';
        g.lineWidth = Math.max(8, lay.Lu * 0.064);
        g.stroke();
        g.strokeStyle = '#fcf6ea';
        g.lineWidth = Math.max(5, lay.Lu * 0.042);
        g.stroke();

        // Distal tendon wrapping smoothly around elbow tip to olecranon
        const ctrlElbow = {
          x: lay.E.x + lay.mg.nbx * (lay.Lu * 0.14),
          y: lay.E.y + lay.mg.nby * (lay.Lu * 0.14)
        };
        g.beginPath();
        g.moveTo(b.bEnd.x, b.bEnd.y);
        g.quadraticCurveTo(ctrlElbow.x, ctrlElbow.y, b.end.x, b.end.y);
        g.strokeStyle = '#d3c5b2';
        g.lineWidth = Math.max(8, lay.Lu * 0.060);
        g.stroke();
        g.strokeStyle = '#fcf6ea';
        g.lineWidth = Math.max(5, lay.Lu * 0.040);
        g.stroke();

        // Muscle belly
        const botCtrl = {
          x: (b.bStart.x + b.bEnd.x) * 0.5 + lay.mg.nbx * (b.bulge * (1.28 + pulse)),
          y: (b.bStart.y + b.bEnd.y) * 0.5 + lay.mg.nby * (b.bulge * (1.28 + pulse))
        };
        const topCtrl = {
          x: (b.bStart.x + b.bEnd.x) * 0.5 - lay.mg.nbx * (lay.Lu * 0.03),
          y: (b.bStart.y + b.bEnd.y) * 0.5 - lay.mg.nby * (lay.Lu * 0.03)
        };

        const grad = g.createLinearGradient(topCtrl.x, topCtrl.y, botCtrl.x, botCtrl.y);
        if (active && !relax) {
          grad.addColorStop(0, '#c8587a');
          grad.addColorStop(0.55, '#d96c8e');
          grad.addColorStop(1, '#b54669');
        } else if (relax) {
          grad.addColorStop(0, '#efd0da');
          grad.addColorStop(1, '#dea2b5');
        } else {
          grad.addColorStop(0, '#e39cb2');
          grad.addColorStop(1, '#cb728e');
        }

        if (active && !relax) {
          g.save();
          g.shadowColor = 'rgba(200, 88, 122, 0.35)';
          g.shadowBlur = 12;
          g.beginPath();
          g.moveTo(b.bStart.x, b.bStart.y);
          g.quadraticCurveTo(botCtrl.x, botCtrl.y, b.bEnd.x, b.bEnd.y);
          g.quadraticCurveTo(topCtrl.x, topCtrl.y, b.bStart.x, b.bStart.y);
          g.closePath();
          g.fillStyle = grad;
          g.fill();
          g.restore();
        }

        g.beginPath();
        g.moveTo(b.bStart.x, b.bStart.y);
        g.quadraticCurveTo(botCtrl.x, botCtrl.y, b.bEnd.x, b.bEnd.y);
        g.quadraticCurveTo(topCtrl.x, topCtrl.y, b.bStart.x, b.bStart.y);
        g.closePath();
        g.fillStyle = grad;
        g.fill();
        g.strokeStyle = active && !relax ? '#8f304f' : '#a85f77';
        g.lineWidth = active && !relax ? 2.4 : 1.7;
        g.stroke();

        // Stripes
        g.strokeStyle = 'rgba(255, 240, 245, 0.45)';
        g.lineWidth = 1.6;
        for (const frac of [0.25, 0.55, 0.78]) {
          const cx = lerp(topCtrl.x, botCtrl.x, frac);
          const cy = lerp(topCtrl.y, botCtrl.y, frac);
          g.beginPath();
          g.moveTo(lerp(b.bStart.x, cx, 0.2), lerp(b.bStart.y, cy, 0.2));
          g.quadraticCurveTo(cx, cy, lerp(b.bEnd.x, cx, 0.2), lerp(b.bEnd.y, cy, 0.2));
          g.stroke();
        }

        // Attachment pins
        for (const pt of [b.start, b.end]) {
          g.beginPath();
          g.arc(pt.x, pt.y, Math.max(4, lay.Lu * 0.032), 0, Math.PI * 2);
          g.fillStyle = '#fcf6ea';
          g.fill();
          g.strokeStyle = '#9c8c78';
          g.lineWidth = 1.5;
          g.stroke();
        }

        // Contraction arrows pulling inward
        if (active && !relax && state.phase !== 'guess') {
          drawPullArrows(b.mid, { x: lay.mg.ux, y: lay.mg.uy }, Math.min(26, b.bulge * 0.45 + 10), '#ffffff');
        }
        g.restore();
      }

      function drawPullArrows(center, dir, span, color) {
        const s = Math.max(10, span);
        g.save();
        g.strokeStyle = color;
        g.fillStyle = color;
        g.lineWidth = 2.2;
        g.lineCap = 'round';
        g.lineJoin = 'round';

        for (const sign of [-1, 1]) {
          const tipX = center.x + dir.x * (sign * 4);
          const tipY = center.y + dir.y * (sign * 4);
          const tailX = center.x + dir.x * (sign * (s + 4));
          const tailY = center.y + dir.y * (sign * (s + 4));
          g.beginPath();
          g.moveTo(tailX, tailY);
          g.lineTo(tipX, tipY);
          g.stroke();

          const perpX = -dir.y;
          const perpY = dir.x;
          g.beginPath();
          g.moveTo(tipX, tipY);
          g.lineTo(tipX + dir.x * sign * 5 + perpX * 4, tipY + dir.y * sign * 5 + perpY * 4);
          g.lineTo(tipX + dir.x * sign * 5 - perpX * 4, tipY + dir.y * sign * 5 - perpY * 4);
          g.closePath();
          g.fill();
        }
        g.restore();
      }

      function drawLabelPill(textLines, cx, cy, mag, opts) {
        const fontSize = opts && opts.fontSize ? opts.fontSize : 15;
        const lineH = fontSize + 4;
        g.save();
        g.font = '700 ' + fontSize + 'px ' + FONT_STACK;
        let maxW = 0;
        for (const line of textLines) {
          maxW = Math.max(maxW, g.measureText(line).width);
        }
        const padX = opts && opts.padX ? opts.padX : 10;
        const padY = opts && opts.padY ? opts.padY : 6;
        const pw = maxW + padX * 2;
        const ph = textLines.length * lineH + padY * 2 - 3;

        const rx = clamp(cx - pw * 0.5, mag.x + 6, mag.x + mag.w - pw - 6);
        const ry = clamp(cy - ph * 0.5, mag.y + 6, mag.y + mag.h - ph - 6);

        // Optional leader line to target point
        if (opts && opts.target) {
          const anchorX = clamp(opts.target.x, rx + 10, rx + pw - 10);
          const anchorY = opts.target.y < ry ? ry : ry + ph;
          g.beginPath();
          g.moveTo(anchorX, anchorY);
          g.lineTo(opts.target.x, opts.target.y);
          g.strokeStyle = opts.stroke || '#b6c9cc';
          g.lineWidth = 2;
          g.setLineDash([4, 3]);
          g.stroke();
          g.setLineDash([]);
          g.beginPath();
          g.arc(opts.target.x, opts.target.y, 4, 0, Math.PI * 2);
          g.fillStyle = opts.dot || opts.stroke || '#1f555c';
          g.fill();
        }

        // Pill body
        g.save();
        g.shadowColor = 'rgba(31, 52, 54, 0.08)';
        g.shadowBlur = 6;
        g.shadowOffsetY = 2;
        roundRectPath(g, rx, ry, pw, ph, 11);
        g.fillStyle = opts && opts.bg ? opts.bg : '#ffffff';
        g.fill();
        g.restore();

        roundRectPath(g, rx, ry, pw, ph, 11);
        g.strokeStyle = opts && opts.stroke ? opts.stroke : '#d7e6e8';
        g.lineWidth = opts && opts.lineW ? opts.lineW : 1.8;
        g.stroke();

        g.textAlign = 'center';
        g.textBaseline = 'middle';
        textLines.forEach((line, i) => {
          g.fillStyle = (opts && opts.colors && opts.colors[i]) ? opts.colors[i] : (opts && opts.fg ? opts.fg : '#1f3436');
          g.fillText(line, rx + pw * 0.5, ry + padY + lineH * i + lineH * 0.45);
        });
        g.restore();

        return { x: rx, y: ry, w: pw, h: ph };
      }

      function drawMagnifierScene(lay, t) {
        const m = lay.mag;

        // Storybook card background
        g.save();
        g.shadowColor = 'rgba(31, 85, 92, 0.09)';
        g.shadowBlur = 14;
        g.shadowOffsetY = 4;
        roundRectPath(g, m.x, m.y, m.w, m.h, 18);
        const cg = g.createRadialGradient(m.x + m.w * 0.48, m.y + m.h * 0.48, 12, m.x + m.w * 0.5, m.y + m.h * 0.5, Math.max(m.w, m.h) * 0.72);
        cg.addColorStop(0, '#fffefb');
        cg.addColorStop(1, '#f4f9f9');
        g.fillStyle = cg;
        g.fill();
        g.restore();

        roundRectPath(g, m.x, m.y, m.w, m.h, 18);
        g.strokeStyle = '#cbe0e3';
        g.lineWidth = 2.5;
        g.stroke();

        // Clip interior lightly for arm skin silhouette
        g.save();
        roundRectPath(g, m.x + 2, m.y + 2, m.w - 4, m.h - 4, 16);
        g.clip();

        // Soft translucent skin outline behind bones & muscles
        const skinW = Math.max(38, lay.Lu * 0.40);
        g.save();
        g.lineCap = 'round';
        g.lineJoin = 'round';
        g.beginPath();
        g.moveTo(lay.S.x - lay.Lu * 0.08, lay.S.y);
        g.lineTo(lay.E.x, lay.E.y);
        g.lineTo(lay.W.x, lay.W.y);
        g.strokeStyle = 'rgba(248, 214, 188, 0.48)';
        g.lineWidth = skinW * 1.12;
        g.stroke();
        g.strokeStyle = 'rgba(255, 236, 220, 0.72)';
        g.lineWidth = skinW;
        g.stroke();
        g.restore();

        // Back muscle (drawn behind elbow bones slightly or front — steps 2 & 3 only)
        if (state.step >= 2) {
          drawBackMuscle(lay, state.backState === 'contracted', t);
        }

        // Bones (strictly rigid straight segments, optional perpendicular shake when poking bone middle)
        const shaftW = clamp(lay.Lu * 0.105, 9, 20);
        const endR = shaftW * 0.96;

        const uP1 = { x: lay.S.x + lay.uShakeX, y: lay.S.y + lay.uShakeY };
        const uP2 = { x: lay.E.x + lay.uShakeX, y: lay.E.y + lay.uShakeY };
        const fP1 = { x: lay.E.x + lay.fShakeX, y: lay.E.y + lay.fShakeY };
        const fP2 = { x: lay.W.x + lay.fShakeX, y: lay.W.y + lay.fShakeY };

        drawBoneShape(g, uP1, uP2, shaftW, endR, '#fffef8', '#e6d8be', '#8f7e69', false);
        drawBoneShape(g, fP1, fP2, shaftW * 0.92, endR * 0.92, '#fffef8', '#e6d8be', '#8f7e69', true);

        // Front muscle (biceps — steps 2 & 3 only)
        if (state.step >= 2) {
          drawFrontMuscle(lay, state.frontState === 'contracted', t);
        }

        // Elbow Joint circular cartilage cap
        const jointR = clamp(lay.Lu * 0.108, 10, 21);
        if (state.step === 1 && (state.dragMode === 'hand' || state.demoActive || state.jointGlow > 0)) {
          g.save();
          const pulse = 0.5 + 0.5 * Math.sin(t * 6);
          g.beginPath();
          g.arc(lay.E.x, lay.E.y, jointR + 7 + pulse * 4, 0, Math.PI * 2);
          g.fillStyle = 'rgba(31, 85, 92, 0.14)';
          g.fill();
          g.restore();
        }

        const jg = g.createRadialGradient(lay.E.x - jointR * 0.3, lay.E.y - jointR * 0.3, 2, lay.E.x, lay.E.y, jointR);
        jg.addColorStop(0, '#ffffff');
        jg.addColorStop(0.55, '#d5eef2');
        jg.addColorStop(1, '#8bc2cb');
        g.beginPath();
        g.arc(lay.E.x, lay.E.y, jointR, 0, Math.PI * 2);
        g.fillStyle = jg;
        g.fill();
        g.strokeStyle = '#1f555c';
        g.lineWidth = 2.4;
        g.stroke();

        // Inner joint ring accent
        g.beginPath();
        g.arc(lay.E.x, lay.E.y, jointR * 0.42, 0, Math.PI * 2);
        g.fillStyle = 'rgba(255, 255, 255, 0.72)';
        g.fill();

        // Step 1 subtle curved motion arrow near elbow
        if (state.step === 1 && state.phase !== 'guess') {
          g.save();
          g.beginPath();
          g.arc(lay.E.x, lay.E.y, jointR + Math.max(12, lay.Lu * 0.18), -1.45, -0.35);
          g.strokeStyle = 'rgba(31, 85, 92, 0.38)';
          g.lineWidth = 2.5;
          g.setLineDash([5, 4]);
          g.stroke();
          g.restore();
        }

        // Shoulder socket visual cap
        g.beginPath();
        g.arc(lay.S.x, lay.S.y, jointR * 0.78, 0, Math.PI * 2);
        g.fillStyle = '#e6f5f7';
        g.fill();
        g.strokeStyle = '#9cc1c7';
        g.lineWidth = 2;
        g.stroke();

        // Hand (cute fist holding the apple)
        const handR = clamp(lay.Lu * 0.14, 12, 23);
        const hCenter = { x: lay.handCenter.x + lay.fShakeX, y: lay.handCenter.y + lay.fShakeY };
        const aCenter = { x: lay.appleCenter.x + lay.fShakeX, y: lay.appleCenter.y + lay.fShakeY };

        drawApple(g, aCenter.x, aCenter.y, lay.appleR, Math.sin(t * 2.5) * 0.09);

        g.beginPath();
        g.arc(hCenter.x, hCenter.y, handR, 0, Math.PI * 2);
        g.fillStyle = '#fae0c8';
        g.fill();
        g.strokeStyle = '#c49674';
        g.lineWidth = 1.8;
        g.stroke();
        // Little finger creases
        g.beginPath();
        g.arc(hCenter.x, hCenter.y, handR * 0.55, 0.2, 1.8);
        g.strokeStyle = '#d1a483';
        g.lineWidth = 1.6;
        g.stroke();

        // Step 1 drag hint ring on hand
        if (state.step === 1 && state.phase === 'act' && !state.demoActive) {
          const pulse = (!reducedMotion ? Math.sin(t * 5) * 3 : 0);
          g.save();
          g.beginPath();
          g.arc(hCenter.x, hCenter.y, handR + 7 + pulse, 0, Math.PI * 2);
          g.strokeStyle = 'rgba(242, 162, 138, 0.9)';
          g.lineWidth = 2.6;
          g.setLineDash([5, 4]);
          g.stroke();
          g.restore();
        }

        // Labels (strictly non-overlapping fixed zones + leader lines)
        if (state.step === 1) {
          const boneUpperLabel = lay.isNarrow ? '上臂骨' : '上臂骨頭';
          const boneForeLabel = lay.isNarrow ? '前臂骨' : '前臂骨頭';
          const uMid = { x: (uP1.x + uP2.x) * 0.5, y: (uP1.y + uP2.y) * 0.5 };
          const fMid = { x: (fP1.x + fP2.x) * 0.5, y: (fP1.y + fP2.y) * 0.5 };

          drawLabelPill([boneUpperLabel], m.x + m.w * 0.28, m.y + m.h - (lay.isNarrow ? 30 : 38), m, {
            bg: '#fffdf8',
            stroke: '#c9b89f',
            dot: '#9b876c',
            target: { x: uMid.x, y: uMid.y + shaftW * 0.5 }
          });

          drawLabelPill(['關節'], m.x + m.w * 0.50, m.y + (lay.isNarrow ? 30 : 38), m, {
            bg: '#e6f5f7',
            stroke: '#1f555c',
            fg: '#1f555c',
            dot: '#1f555c',
            target: { x: lay.E.x, y: lay.E.y - jointR }
          });

          const fTargetX = clamp(m.x + m.w * 0.78, m.x + 70, m.x + m.w - 45);
          drawLabelPill([boneForeLabel], fTargetX, m.y + m.h - (lay.isNarrow ? 30 : 38), m, {
            bg: '#fffdf8',
            stroke: '#c9b89f',
            dot: '#9b876c',
            target: { x: fMid.x, y: fMid.y + shaftW * 0.5 }
          });
        } else {
          // Steps 2 & 3: Front & Back muscle labels with dynamic status
          const fActive = state.frontState === 'contracted';
          const fRelax = state.frontState === 'relaxed';
          const fLine2 = fActive ? '收縮（變短）' : fRelax ? '舒張（變長）' : '';
          const fLines = fLine2 ? ['前面的肌肉', fLine2] : ['前面的肌肉'];

          drawLabelPill(fLines, m.x + m.w * 0.50, m.y + (lay.isNarrow ? 30 : 38), m, {
            bg: fActive ? '#fff1ef' : '#ffffff',
            stroke: fActive ? '#d94d42' : '#e6b8b2',
            lineW: fActive ? 2.4 : 1.7,
            colors: ['#8c2b23', fActive ? '#c9382e' : '#5e7376'],
            dot: fActive ? '#d94d42' : '#d89c94',
            target: { x: lay.front.mid.x, y: lay.front.mid.y - lay.front.bulge * 0.45 }
          });

          const bActive = state.backState === 'contracted';
          const bRelax = state.backState === 'relaxed';
          const bLine2 = bActive ? '收縮（變短）' : bRelax ? '舒張（變長）' : '';
          const bLines = bLine2 ? ['後面的肌肉', bLine2] : ['後面的肌肉'];

          drawLabelPill(bLines, m.x + m.w * 0.46, m.y + m.h - (lay.isNarrow ? 30 : 38), m, {
            bg: bActive ? '#fcf0f4' : '#ffffff',
            stroke: bActive ? '#c44a72' : '#dfc1cb',
            lineW: bActive ? 2.4 : 1.7,
            colors: ['#7a2642', bActive ? '#ad385e' : '#5e7376'],
            dot: bActive ? '#c44a72' : '#c993a5',
            target: { x: lay.back.mid.x, y: lay.back.mid.y + lay.back.bulge * 0.4 }
          });
        }

        // Dynamic popups
        if (state.boneTipTimer > 0 && state.step === 1) {
          const tipTarget = state.boneShakeWhich === 'fore'
            ? { x: (fP1.x + fP2.x) * 0.5, y: Math.min(fP1.y, fP2.y) - 24 }
            : { x: (uP1.x + uP2.x) * 0.5, y: uP1.y - 34 };
          drawLabelPill(['骨頭不會彎'], tipTarget.x, tipTarget.y, m, {
            fontSize: 16,
            bg: '#fff4d6',
            stroke: '#d69e2e',
            fg: '#6b4700',
            lineW: 2.2
          });
        }

        if (state.stillBentTimer > 0 && state.step === 3) {
          drawLabelPill(['還是彎的喔'], lay.front.mid.x, lay.front.mid.y - lay.front.bulge * 0.7 - 16, m, {
            fontSize: 16,
            bg: '#fff4d6',
            stroke: '#d69e2e',
            fg: '#6b4700',
            lineW: 2.2
          });
        }

        // Celebratory sparkles
        for (const sp of state.sparkles) {
          const a = clamp(sp.life / sp.maxLife, 0, 1);
          g.save();
          g.translate(sp.x, sp.y);
          g.globalAlpha = a;
          g.fillStyle = sp.r >= 7 ? '#f7b731' : '#f2846f';
          g.beginPath();
          for (let i = 0; i < 8; i++) {
            const rad = i % 2 === 0 ? sp.r : sp.r * 0.36;
            const ang = (Math.PI * i) / 4;
            if (i === 0) g.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
            else g.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          }
          g.closePath();
          g.fill();
          g.restore();
        }

        g.restore(); // clip
      }

      function draw() {
        const lay = computeLayout();
        state.lastLayout = lay;
        g.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
        g.clearRect(0, 0, lay.w, lay.h);

        drawBackground(lay.w, lay.h, state.time);
        drawGrace(lay, state.time);
        drawMagnifierScene(lay, state.time);
      }

      function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const w = Math.max(290, Math.round(labEl.clientWidth || rect.width || 600));
        const isNarrow = w < 560;
        labEl.classList.toggle('is-narrow', isNarrow);

        const stageW = Math.max(260, Math.round(canvas.parentElement.clientWidth || (w - 24)));
        const aspect = isNarrow ? 1.1 : 1.6;
        const h = clamp(Math.round(stageW / aspect), 240, 480);
        const dpr = Math.min(2, window.devicePixelRatio || 1);

        state.viewW = stageW;
        state.viewH = h;
        state.dpr = dpr;

        canvas.style.height = h + 'px';
        canvas.width = Math.round(stageW * dpr);
        canvas.height = Math.round(h * dpr);
        draw();
      }

      function normalizeDt(arg) {
        if (typeof arg === 'number' && Number.isFinite(arg) && arg > 0) {
          const sec = arg > 0.5 ? arg / 1000 : arg;
          return clamp(sec, 0.001, 0.05);
        }
        if (arg && typeof arg.dt === 'number' && Number.isFinite(arg.dt) && arg.dt > 0) {
          const sec = arg.dt > 0.5 ? arg.dt / 1000 : arg.dt;
          return clamp(sec, 0.001, 0.05);
        }
        return 0.016;
      }

      function onTick(rawDt) {
        if (state.destroyed || isPoster) return;
        const dt = normalizeDt(rawDt);
        state.time += dt;

        if (state.boneShakeTimer > 0) state.boneShakeTimer = Math.max(0, state.boneShakeTimer - dt);
        if (state.boneTipTimer > 0) state.boneTipTimer = Math.max(0, state.boneTipTimer - dt);
        if (state.stillBentTimer > 0) state.stillBentTimer = Math.max(0, state.stillBentTimer - dt);
        if (state.jointGlow > 0) state.jointGlow = Math.max(0, state.jointGlow - dt * 1.4);
        if (state.pullSoundCooldown > 0) state.pullSoundCooldown = Math.max(0, state.pullSoundCooldown - dt);

        // Update sparkles
        for (let i = state.sparkles.length - 1; i >= 0; i--) {
          const sp = state.sparkles[i];
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          sp.vy += 45 * dt;
          sp.life -= dt;
          if (sp.life <= 0) state.sparkles.splice(i, 1);
        }

        // Demo choreography
        if (state.demoActive) {
          state.demoTimer += dt;
          if (state.step === 1) {
            const d = state.demoTimer;
            if (d < 0.95) {
              setAngle(lerp(150, 48, easeInOut(d / 0.95)));
            } else if (d < 2.05) {
              setAngle(lerp(48, 168, easeInOut((d - 0.95) / 1.1)));
            } else if (d < 2.75) {
              setAngle(lerp(168, 118, easeInOut((d - 2.05) / 0.7)));
            } else {
              state.demoActive = false;
              setAngle(118);
              renderOpsActive();
              checkStepResultTransition('demo');
            }
          } else if (state.step === 2) {
            const d = state.demoTimer;
            if (d < 1.3) {
              setAngle(lerp(166, 46, easeInOut(d / 1.3)));
              state.frontState = 'contracted';
              state.backState = 'relaxed';
            } else {
              state.demoActive = false;
              setAngle(46);
              renderOpsActive();
              checkStepResultTransition('demo');
            }
          } else if (state.step === 3) {
            const d = state.demoTimer;
            if (d < 1.3) {
              setAngle(lerp(46, 168, easeInOut(d / 1.3)));
              state.backState = 'contracted';
              state.frontState = 'relaxed';
            } else {
              state.demoActive = false;
              setAngle(168);
              renderOpsActive();
              checkStepResultTransition('demo');
            }
          }
        } else {
          // Hold-to-contract (Step 2 button / canvas / key)
          if (state.step === 2 && (state.holdFront || state.keyHoldFront)) {
            const prev = state.elbowAngle;
            setAngle(state.elbowAngle - 105 * dt);
            state.activeMuscle = 'front';
            state.frontState = 'contracted';
            state.backState = 'relaxed';
            if (state.elbowAngle < prev && state.pullSoundCooldown <= 0) {
              audio.pullTick(true);
              state.pullSoundCooldown = 0.28;
            }
            if (state.elbowAngle <= 46) {
              checkStepResultTransition('hold');
            }
          }
          if (state.step === 2 && state.keyHoldBack) {
            setAngle(state.elbowAngle + 105 * dt);
            state.activeMuscle = 'back';
            state.backState = 'contracted';
            state.frontState = 'relaxed';
          }
          if (state.step === 1 && state.keyHoldLeft) {
            const prev = state.elbowAngle;
            setAngle(state.elbowAngle - 110 * dt);
            state.dragAccum += Math.abs(state.elbowAngle - prev);
            state.jointGlow = 1;
            checkStepResultTransition('key');
          }
          if (state.step === 1 && state.keyHoldRight) {
            const prev = state.elbowAngle;
            setAngle(state.elbowAngle + 110 * dt);
            state.dragAccum += Math.abs(state.elbowAngle - prev);
            state.jointGlow = 1;
            checkStepResultTransition('key');
          }

          // Smooth target transition (tap impulse & Step 3 toggle)
          if (state.targetAngle !== null) {
            const diff = state.targetAngle - state.elbowAngle;
            const stepMove = 128 * dt;
            if (Math.abs(diff) <= stepMove) {
              setAngle(state.targetAngle);
              state.targetAngle = null;
              checkStepResultTransition('release');
            } else {
              setAngle(state.elbowAngle + Math.sign(diff) * stepMove);
              if (state.step === 3 && state.backState === 'contracted' && state.elbowAngle >= 150) {
                checkStepResultTransition('release');
              } else if (state.step === 2 && state.frontState === 'contracted' && state.elbowAngle <= 78) {
                checkStepResultTransition('release');
              }
            }
          }
        }

        draw();
      }

      function getCanvasPointer(e) {
        const rect = canvas.getBoundingClientRect();
        return { x: e.clientX - rect.left, y: e.clientY - rect.top };
      }

      function onCanvasPointerDown(e) {
        if (state.phase === 'guess') return;
        audio.unlock();
        const p = getCanvasPointer(e);
        const lay = state.lastLayout || computeLayout();

        if (state.step === 1) {
          const handHitR = Math.max(42, lay.Lf * 0.44);
          if (dist(p, lay.handCenter) <= handHitR || dist(p, lay.appleCenter) <= handHitR) {
            state.demoActive = false;
            state.dragMode = 'hand';
            state.pointerId = e.pointerId;
            state.lastDragAngle = state.elbowAngle;
            canvas.classList.add('is-dragging');
            try { canvas.setPointerCapture(e.pointerId); } catch {}
            renderOpsActive();
            return;
          }

          // Check middle of upper arm bone & forearm bone
          const uHit = pointToSegmentDist(p, lay.S, lay.E);
          if (uHit.t >= 0.16 && uHit.t <= 0.84 && uHit.d <= Math.max(28, lay.Lu * 0.2)) {
            triggerBoneShake('upper');
            return;
          }
          const fHit = pointToSegmentDist(p, lay.E, lay.W);
          if (fHit.t >= 0.16 && fHit.t <= 0.84 && fHit.d <= Math.max(28, lay.Lu * 0.2)) {
            triggerBoneShake('fore');
            return;
          }
          // Slightly forgiving hand drag near forearm end
          if (fHit.t > 0.84 && fHit.d <= 44) {
            state.demoActive = false;
            state.dragMode = 'hand';
            state.pointerId = e.pointerId;
            state.lastDragAngle = state.elbowAngle;
            canvas.classList.add('is-dragging');
            try { canvas.setPointerCapture(e.pointerId); } catch {}
            renderOpsActive();
          }
        } else if (state.step === 2) {
          const fHit = pointToSegmentDist(p, lay.front.start, lay.front.end);
          if (fHit.d <= Math.max(32, lay.front.bulge * 1.1 + 14)) {
            state.pointerId = e.pointerId;
            try { canvas.setPointerCapture(e.pointerId); } catch {}
            startFrontContract('hold');
            audio.pullTick(true);
          }
        } else if (state.step === 3) {
          const fHit = pointToSegmentDist(p, lay.front.start, lay.front.end);
          const bHit = pointToSegmentDist(p, lay.back.start, lay.back.end);
          const fDist = Math.min(fHit.d, dist(p, lay.front.mid));
          const bDist = Math.min(bHit.d, dist(p, lay.back.mid));
          const hitTol = Math.max(34, lay.Lu * 0.28);
          if (fDist <= hitTol && fDist <= bDist) {
            startFrontContract('toggle');
          } else if (bDist <= hitTol) {
            startBackContract();
          }
        }
      }

      function onCanvasPointerMove(e) {
        if (state.phase === 'guess') return;
        if (state.dragMode !== 'hand' || (state.pointerId !== null && e.pointerId !== state.pointerId)) return;
        const p = getCanvasPointer(e);
        const lay = state.lastLayout || computeLayout();
        const rawAng = Math.atan2(p.y - lay.E.y, p.x - lay.E.x);
        const rel = normalizeAngleRad(rawAng - UPPER_ARM_TILT);
        const relDeg = rel * 180 / Math.PI;
        const elbow = clamp(180 + relDeg, ANGLE_MIN, ANGLE_MAX);
        // Handle wrapping below horizontal gracefully
        const snapped = relDeg > 18 ? ANGLE_MAX : elbow;
        const delta = Math.abs(snapped - state.elbowAngle);
        setAngle(snapped);
        state.dragAccum += delta;
        state.jointGlow = 1;
        draw();
        if (state.dragAccum >= 38) {
          checkStepResultTransition('drag');
        }
      }

      function onCanvasPointerUp(e) {
        if (state.dragMode === 'hand') {
          state.dragMode = null;
          state.pointerId = null;
          canvas.classList.remove('is-dragging');
          if (state.dragAccum >= 26) checkStepResultTransition('drag');
        }
        if (state.step === 2 && state.holdFront) {
          state.holdFront = false;
          state.pointerId = null;
          const heldDur = state.time - state.holdFrontStart;
          if (heldDur < 0.22) {
            state.targetAngle = Math.max(ANGLE_MIN, state.elbowAngle - 36);
          } else {
            checkStepResultTransition('release');
          }
          renderOpsActive();
        }
      }

      function onKeyDown(e) {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        const tag = e.target && e.target.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

        if (state.phase === 'guess') return;

        if (e.code === 'Space' && tag !== 'BUTTON') {
          e.preventDefault();
          audio.unlock();
          startDemo();
          return;
        }

        if (state.step === 1) {
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            audio.unlock();
            state.demoActive = false;
            state.keyHoldLeft = true;
            setAngle(state.elbowAngle - 12);
            state.dragAccum += 12;
            state.jointGlow = 1;
            checkStepResultTransition('key');
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            audio.unlock();
            state.demoActive = false;
            state.keyHoldRight = true;
            setAngle(state.elbowAngle + 12);
            state.dragAccum += 12;
            state.jointGlow = 1;
            checkStepResultTransition('key');
          }
        } else if (state.step === 2) {
          if (e.key === '1') {
            e.preventDefault();
            audio.unlock();
            if (!state.keyHoldFront) {
              state.keyHoldFront = true;
              startFrontContract('hold');
              audio.pullTick(true);
            }
          } else if (e.key === '2') {
            e.preventDefault();
            audio.unlock();
            state.keyHoldBack = true;
            state.demoActive = false;
            state.activeMuscle = 'back';
            state.backState = 'contracted';
            state.frontState = 'relaxed';
            state.targetAngle = null;
            renderOpsActive();
          }
        } else if (state.step === 3) {
          if (e.key === '1') {
            e.preventDefault();
            audio.unlock();
            startFrontContract('toggle');
          } else if (e.key === '2') {
            e.preventDefault();
            audio.unlock();
            startBackContract();
          }
        }
      }

      function onKeyUp(e) {
        if (e.key === 'ArrowLeft') state.keyHoldLeft = false;
        if (e.key === 'ArrowRight') state.keyHoldRight = false;
        if (e.key === '1' && state.keyHoldFront) {
          state.keyHoldFront = false;
          state.holdFront = false;
          renderOpsActive();
          checkStepResultTransition('release');
        }
        if (e.key === '2' && state.keyHoldBack) {
          state.keyHoldBack = false;
          renderOpsActive();
        }
      }

      // Wire static controls
      tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          audio.unlock();
          audio.pop();
          goStep(Number(btn.dataset.step));
        }, { signal });
      });

      muteBtn.addEventListener('click', () => {
        audio.unlock();
        audio.toggleMute();
        syncMuteIcon();
        if (!audio.isMuted()) audio.pop();
      }, { signal });

      prevBtn.addEventListener('click', () => {
        if (state.step > 1) {
          audio.unlock();
          audio.pop();
          goStep(state.step - 1);
        }
      }, { signal });

      nextBtn.addEventListener('click', () => {
        if (state.step < 3) {
          audio.unlock();
          audio.pop();
          goStep(state.step + 1);
        }
      }, { signal });

      resetStepBtn.addEventListener('click', () => {
        audio.unlock();
        resetCurrentStep();
      }, { signal });

      canvas.addEventListener('pointerdown', onCanvasPointerDown, { signal });
      canvas.addEventListener('pointermove', onCanvasPointerMove, { signal });
      canvas.addEventListener('pointerup', onCanvasPointerUp, { signal });
      canvas.addEventListener('pointercancel', onCanvasPointerUp, { signal });
      window.addEventListener('keydown', onKeyDown, { signal });
      window.addEventListener('keyup', onKeyUp, { signal });

      if (reducedMotionMQ && typeof reducedMotionMQ.addEventListener === 'function') {
        reducedMotionMQ.addEventListener('change', (ev) => {
          reducedMotion = !!ev.matches;
        }, { signal });
      }

      if (typeof ResizeObserver === 'function') {
        resizeObserver = new ResizeObserver(() => resizeCanvas());
        resizeObserver.observe(labEl);
      }
      window.addEventListener('resize', () => resizeCanvas(), { signal });

      // Apply poster hero moment or normal initial state
      if (isPoster) {
        state.step = 2;
        state.phase = 'result';
        state.selectedChoice = 'bend';
        state.elbowAngle = 54;
        state.frontState = 'contracted';
        state.backState = 'relaxed';
        state.activeMuscle = 'front';
        renderUI();
        resizeCanvas();
        const lay = state.lastLayout || computeLayout();
        spawnSparkles(lay.front.mid.x, lay.front.mid.y - 8, 4);
        draw();
      } else {
        renderUI();
        resizeCanvas();
      }

      if (ctx && typeof ctx.onTick === 'function') {
        unsubTick = ctx.onTick(onTick);
      }

      // Public test hook
      const hook = {
        setStep(n) {
          goStep(n);
        },
        setParam(key, value) {
          if (key === 'phase' && (value === 'guess' || value === 'act' || value === 'result')) {
            state.phase = value;
            if (value !== 'guess' && !state.selectedChoice) {
              const c = STEP_DATA[state.step].choices.find(ch => ch.correct);
              if (c) state.selectedChoice = c.id;
            }
            renderUI();
          } else if (key === 'choice') {
            state.selectedChoice = value;
            renderUI();
          } else if (key === 'elbowAngle' || key === 'angle') {
            state.demoActive = false;
            state.targetAngle = null;
            setAngle(Number(value));
          } else if (key === 'contract' || key === 'muscle' || key === 'activeMuscle') {
            if (value === 'front') {
              state.activeMuscle = 'front';
              state.frontState = 'contracted';
              state.backState = 'relaxed';
            } else if (value === 'back') {
              state.activeMuscle = 'back';
              state.backState = 'contracted';
              state.frontState = 'relaxed';
            } else {
              state.activeMuscle = null;
              state.frontState = 'neutral';
              state.backState = 'neutral';
            }
            renderOpsActive();
          } else if (key === 'tryBone') {
            triggerBoneShake(value === 'fore' ? 'fore' : 'upper');
          } else if (key === 'muted') {
            audio.setMuted(!!value);
            syncMuteIcon();
          }
          draw();
        },
        run() {
          if (state.phase === 'guess') {
            const c = STEP_DATA[state.step].choices.find(ch => ch.correct);
            state.selectedChoice = c ? c.id : STEP_DATA[state.step].choices[0].id;
            state.phase = 'act';
            renderUI();
          }
          startDemo();
          draw();
        },
        state() {
          const mg = computeMuscleGeometry(state.elbowAngle);
          return {
            step: state.step,
            phase: state.phase,
            elbowAngle: Math.round(state.elbowAngle * 10) / 10,
            frontLen: Math.round(mg.frontLen * 1000) / 1000,
            backLen: Math.round(mg.backLen * 1000) / 1000,
            frontState: state.frontState,
            backState: state.backState,
            boneBent: false
          };
        }
      };

      (window.__labs ||= {})[LAB_ID] = hook;

      function reset() {
        goStep(1);
      }

      function destroy() {
        state.destroyed = true;
        if (typeof unsubTick === 'function') {
          try { unsubTick(); } catch {}
        }
        if (resizeObserver) {
          resizeObserver.disconnect();
          resizeObserver = null;
        }
        audio.close();
        if (window.__labs && window.__labs[LAB_ID] === hook) {
          delete window.__labs[LAB_ID];
        }
      }

      signal.addEventListener('abort', destroy, { once: true });

      return { reset, destroy };
    }
