export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;--font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;padding:12px;background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);color:var(--ink);font-family:var(--font);font-size:16px;line-height:1.45;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex:1 1 auto;flex-wrap:wrap;gap:6px;min-width:0}.ck-ui-tab{display:inline-flex;align-items:center;justify-content:center;flex:1 1 0;min-width:68px;min-height:44px;text-align:center;white-space:nowrap}.ck-ui-icon{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;min-width:44px;min-height:44px}.lab-stage{width:100%;margin-bottom:10px;background:#dff3fa;border:1px solid var(--border);border-radius:var(--radius);overflow:hidden}.lab-canvas{display:block;width:100%;height:100%;touch-action:none;user-select:none;-webkit-user-select:none}.lab-panel{display:flex;flex-direction:column;gap:10px}.lab.is-wide .lab-panel{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);align-items:stretch;gap:12px}.lab-msg,.lab-ctrl{display:flex;flex-direction:column;gap:10px;min-width:0;padding:14px;background:var(--card);border:1px solid var(--border);border-radius:var(--radius)}.lab-ctrl{justify-content:space-between}.lab-q{margin:0;color:var(--ink);font-size:18px;font-weight:700;line-height:1.4}.lab-choices{display:flex;flex-direction:column;gap:8px}.lab.is-wide .lab-choices{flex-direction:row;flex-wrap:wrap}.ck-ui-choice{display:inline-flex;align-items:center;justify-content:center;flex:1 1 130px;width:100%;min-height:48px;gap:6px;text-align:center}.lab.is-wide .ck-ui-choice{width:auto}.lab-note{margin:0;color:var(--ink);font-size:16px;font-weight:500;line-height:1.5}.lab-note-sub{margin:0;color:var(--muted);font-size:15px;line-height:1.45}.lab-verdict{margin:0;padding:8px 12px;background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:8px;color:var(--primary);font-size:18px;font-weight:700;line-height:1.35}.lab-finding{margin:0;color:var(--ink);font-size:17px;font-weight:600;line-height:1.4}.lab-quote{margin:0;padding:8px 12px;background:#fdf6f2;border-left:4px solid var(--accent);border-radius:8px;color:var(--ink);font-size:15px;line-height:1.45}.lab-ctrl-top{display:flex;flex-direction:column;gap:8px}.lab-ops{display:flex;flex-wrap:wrap;gap:8px}.lab-ops[hidden],.lab-sec-wrap[hidden],.lab-choices[hidden],.lab-result[hidden],.lab-try[hidden],.lab-guess-wrap[hidden]{display:none}.ck-ui-op{display:inline-flex;align-items:center;justify-content:center;flex:1 1 112px;min-height:46px;gap:4px;text-align:center}.lab-sec-wrap{display:flex}.ck-ui-sec{display:inline-flex;align-items:center;justify-content:center;width:100%;min-height:44px}.ck-ui-nav{display:flex;gap:8px;margin-top:auto;padding-top:4px}.ck-ui-prev,.ck-ui-next{display:inline-flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;min-height:46px;white-space:nowrap}.lab-result,.lab-try,.lab-guess-wrap{display:flex;flex-direction:column;gap:8px}.lab-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}";
export const html = "<div class=\"lab\" role=\"region\" aria-label=\"斜坡讓工作變輕鬆互動實驗\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" data-step=\"1\" aria-selected=\"true\">① 抬或推</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"2\" aria-selected=\"false\">② 長與短</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"3\" aria-selected=\"false\">③ 滾上去</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"靜音切換\" aria-pressed=\"false\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" aria-label=\"農場穀倉與斜坡互動畫面\"></canvas></div><div class=\"lab-panel\"><div class=\"lab-msg\" aria-live=\"polite\"><div class=\"lab-guess-wrap\" data-view=\"guess\"><p class=\"lab-q\" data-question></p><div class=\"lab-choices\" data-choices></div></div><div class=\"lab-try\" data-view=\"try\" hidden><p class=\"lab-q\" data-try-line1></p><p class=\"lab-note-sub\" data-try-line2></p></div><div class=\"lab-result\" data-view=\"result\" hidden><p class=\"lab-verdict\" data-verdict></p><p class=\"lab-finding\" data-finding></p><p class=\"lab-quote\" data-quote></p></div></div><div class=\"lab-ctrl\"><div class=\"lab-ctrl-top\"><div class=\"lab-ops\" data-ops hidden></div><div class=\"lab-sec-wrap\" data-sec-wrap hidden><button type=\"button\" class=\"ck-ui-sec\" data-retry>再試一次</button></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
const LAB_ID = 'A1_ramp';

    // Normalized barn/ramp geometry used both for physics derivation and rendering.
    // All slopes share the same loft door height H = 1.0 (dimensionless units).
    const WORLD_RISE = 1.0;
    const PATH_GEOM = {
      lift: { dx: 0.0, dy: WORLD_RISE },
      step1: { dx: 2.3, dy: WORLD_RISE },
      short: { dx: 1.12, dy: WORLD_RISE },
      long: { dx: 2.83, dy: WORLD_RISE }
    };

    // Relative weight constant calibrated so a direct vertical lift needs 5 hands.
    const LOAD_WEIGHT = 5.0;
    // Footstep scale maps geometric path length to counting steps (lift=2, short=3, step1=5, long=6).
    const STEPS_PER_LEN = 2.0;
    // Surface resistance coefficients (dimensionless) for pushing/dragging/rolling.
    const FRICTION_MU = {
      hay: 0.08,
      box: 0.25,
      barrel: 0.02
    };

    function computeMetrics(step, method, rampType, load) {
      const effectiveMethod = step === 1 ? method : 'ramp';
      const effectiveRamp = step === 1 ? 'step1' : (step === 3 ? 'long' : rampType);
      const effectiveLoad = step === 3 ? load : 'hay';
      const seg = effectiveMethod === 'lift' ? PATH_GEOM.lift : (PATH_GEOM[effectiveRamp] || PATH_GEOM.long);

      const length = Math.hypot(seg.dx, seg.dy);
      const sinTheta = seg.dy / length;
      const cosTheta = seg.dx / length;
      const mu = effectiveMethod === 'lift' ? 0 : (FRICTION_MU[effectiveLoad] ?? FRICTION_MU.hay);

      // Force component along the path normalized to 1..5 hands.
      const force = LOAD_WEIGHT * (sinTheta + mu * cosTheta);
      const effortHands = Math.max(1, Math.min(5, Math.round(force)));
      const footsteps = Math.max(1, Math.round(length * STEPS_PER_LEN));

      return { effortHands, footsteps, length, sinTheta, cosTheta };
    }

    const STEP_COPY = {
      1: {
        question: '要把乾草捆送到高門，哪一種比較省力？',
        choices: [
          { value: 'ramp', label: '⛰️ 推上斜坡' },
          { value: 'lift', label: '🪜 直接抬上去' }
        ],
        correct: 'ramp',
        winTitle: '猜對了！推上斜坡比較省力！',
        loseTitle: '原來是推上斜坡比較省力！',
        finding: '走的路變長，但用的力氣變小。',
        quote: '課本說：沿著斜坡往上移動，比直接抱起來輕鬆多了。'
      },
      2: {
        question: '哪一道斜坡推起來比較省力？',
        choices: [
          { value: 'long', label: '📏 長又平的' },
          { value: 'short', label: '📐 短又陡的' }
        ],
        correct: 'long',
        winTitle: '猜對了！長又平的比較省力！',
        loseTitle: '原來是長又平的比較省力！',
        finding: '斜坡越長越平，力氣越小，路越長。',
        quote: '課本說：距離變長了，但推或拉的力氣變小了。'
      },
      3: {
        question: '木箱和木桶一樣重，哪一個比較輕鬆？',
        choices: [
          { value: 'barrel', label: '🛢️ 滾木桶' },
          { value: 'box', label: '📦 拖木箱' }
        ],
        correct: 'barrel',
        winTitle: '猜對了！滾上去比較輕鬆！',
        loseTitle: '原來是滾上去比較輕鬆！',
        finding: '圓圓的東西可以滾上斜坡。',
        quote: '課本說：你可以把又大又重的東西，順著斜坡往上推或滾上去。'
      }
    };

    const HAND_COLORS = {
      1: '#2ea376',
      2: '#2ea376',
      3: '#e5a028',
      4: '#e87032',
      5: '#d9483b'
    };

    function clamp(v, lo, hi) {
      return Math.max(lo, Math.min(hi, v));
    }

    function easeInOut(t) {
      return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    }

    function fontPx(px) {
      return Math.max(15, Math.round(px));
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
      const labEl = root.querySelector('.lab');
      const stageEl = root.querySelector('.lab-stage');
      const canvas = root.querySelector('.lab-canvas');
      const g = canvas.getContext('2d');

      const tabButtons = Array.from(root.querySelectorAll('.ck-ui-tab'));
      const muteBtn = root.querySelector('[data-mute]');
      const guessWrap = root.querySelector('[data-view="guess"]');
      const tryWrap = root.querySelector('[data-view="try"]');
      const resultWrap = root.querySelector('[data-view="result"]');
      const qEl = root.querySelector('[data-question]');
      const choicesEl = root.querySelector('[data-choices]');
      const tryLine1El = root.querySelector('[data-try-line1]');
      const tryLine2El = root.querySelector('[data-try-line2]');
      const verdictEl = root.querySelector('[data-verdict]');
      const findingEl = root.querySelector('[data-finding]');
      const quoteEl = root.querySelector('[data-quote]');
      const opsEl = root.querySelector('[data-ops]');
      const secWrap = root.querySelector('[data-sec-wrap]');
      const retryBtn = root.querySelector('[data-retry]');
      const prevBtn = root.querySelector('[data-prev]');
      const nextBtn = root.querySelector('[data-next]');

      const signal = ctx.signal;
      const isPoster = ctx.shot === 'poster';
      const motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
      let reducedMotion = motionQuery ? motionQuery.matches : false;

      if (motionQuery && motionQuery.addEventListener) {
        motionQuery.addEventListener('change', (ev) => {
          reducedMotion = ev.matches;
        }, { signal });
      }

      // ---- Audio synthesizer adapter ----
      let localAudioCtx = null;
      let localMuted = Boolean(ctx.audio && (ctx.audio.muted || ctx.audio.isMuted));

      function isMuted() {
        if (ctx.audio && typeof ctx.audio.isMuted === 'boolean') return ctx.audio.isMuted;
        if (ctx.audio && typeof ctx.audio.muted === 'boolean') return ctx.audio.muted;
        return localMuted;
      }

      function syncMuteIcon() {
        const m = isMuted();
        muteBtn.textContent = m ? '🔇' : '🔊';
        muteBtn.setAttribute('aria-pressed', m ? 'true' : 'false');
        muteBtn.setAttribute('aria-label', m ? '開啟聲音' : '靜音');
      }

      function getAudioContext() {
        if (isMuted() || isPoster) return null;
        if (ctx.audio && ctx.audio.ctx && typeof ctx.audio.ctx.createOscillator === 'function') {
          if (ctx.audio.ctx.state === 'suspended') {
            ctx.audio.ctx.resume?.().catch(() => {});
          }
          return ctx.audio.ctx;
        }
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!localAudioCtx) {
          try {
            localAudioCtx = new AC();
          } catch {
            return null;
          }
        }
        if (localAudioCtx.state === 'suspended') {
          localAudioCtx.resume?.().catch(() => {});
        }
        return localAudioCtx;
      }

      function playSound(kind) {
        const ac = getAudioContext();
        if (!ac) return;
        const now = ac.currentTime;

        const playTone = (freqStart, freqEnd, dur, type = 'sine', gainPeak = 0.08, delay = 0) => {
          const osc = ac.createOscillator();
          const gain = ac.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(freqStart, now + delay);
          osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), now + delay + dur);
          gain.gain.setValueAtTime(0.0001, now + delay);
          gain.gain.linearRampToValueAtTime(gainPeak, now + delay + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
          osc.connect(gain);
          gain.connect(ac.destination);
          osc.start(now + delay);
          osc.stop(now + delay + dur + 0.02);
        };

        const playNoise = (dur, freq, gainPeak = 0.045) => {
          const len = Math.max(1, Math.floor(ac.sampleRate * dur));
          const buf = ac.createBuffer(1, len, ac.sampleRate);
          const data = buf.getChannelData(0);
          for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
          const src = ac.createBufferSource();
          src.buffer = buf;
          const filter = ac.createBiquadFilter();
          filter.type = 'bandpass';
          filter.frequency.value = freq;
          filter.Q.value = 1.4;
          const gain = ac.createGain();
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(gainPeak, now + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
          src.connect(filter);
          filter.connect(gain);
          gain.connect(ac.destination);
          src.start(now);
          src.stop(now + dur + 0.02);
        };

        if (kind === 'pop') {
          playTone(360, 620, 0.09, 'sine', 0.075);
        } else if (kind === 'thud') {
          playTone(155, 58, 0.16, 'triangle', 0.16);
          playNoise(0.09, 280, 0.04);
        } else if (kind === 'scrape') {
          playNoise(0.16, 980, 0.045);
        } else if (kind === 'rumble') {
          playTone(190, 125, 0.085, 'triangle', 0.075);
        } else if (kind === 'strain') {
          playTone(230, 190, 0.14, 'sawtooth', 0.032);
        } else if (kind === 'step') {
          playTone(260, 190, 0.055, 'sine', 0.035);
        } else if (kind === 'sparkle') {
          playTone(523, 523, 0.14, 'sine', 0.07, 0);
          playTone(659, 659, 0.16, 'sine', 0.07, 0.08);
          playTone(784, 784, 0.24, 'sine', 0.08, 0.16);
        }
      }

      // ---- Lab state ----
      const stateData = {
        step: 1,
        phase: 'guess', // 'guess' | 'try' | 'result'
        guess: { 1: null, 2: null, 3: null },
        method: 'ramp', // 'lift' | 'ramp' (step 1)
        rampType: 'step1', // 'step1' | 'short' | 'long'
        load: 'hay', // 'hay' | 'box' | 'barrel'
        progress: 0, // 0..1 along active path
        delivered: false,
        animating: false,
        animSpeed: 0.55,
        showMeterActive: false,
        tried1: { lift: false, ramp: false },
        tried2: { short: null, long: null },
        tried3: { box: false, barrel: false },
        demoQueue: [],
        demoPause: 0,
        demoActive: false,
        time: 0,
        settleBounce: 0,
        sparkleTime: 0,
        soundAccum: 0,
        dragMode: null, // null | 'load' | 'rampFoot'
        dragFootX: null,
        dragStartPx: null,
        dragMoved: false,
        dust: [],
        sparkles: []
      };

      let viewW = 640;
      let viewH = 400;
      let dpr = 1;
      let destroyed = false;

      function currentMetrics() {
        const effectiveRamp = stateData.step === 1 ? 'step1' : (stateData.step === 3 ? 'long' : stateData.rampType);
        const effectiveMethod = stateData.step === 1 ? stateData.method : 'ramp';
        const effectiveLoad = stateData.step === 3 ? stateData.load : 'hay';
        return computeMetrics(stateData.step, effectiveMethod, effectiveRamp, effectiveLoad);
      }

      function publicState() {
        const m = currentMetrics();
        const effectiveMethod = stateData.step === 1 ? stateData.method : 'ramp';
        const effectiveRamp = stateData.step === 1 ? 'step1' : (stateData.step === 3 ? 'long' : stateData.rampType);
        const effectiveLoad = stateData.step === 3 ? stateData.load : 'hay';
        return {
          step: stateData.step,
          phase: stateData.phase,
          method: effectiveMethod,
          rampType: effectiveRamp,
          load: effectiveLoad,
          effortHands: m.effortHands,
          footsteps: m.footsteps,
          delivered: stateData.delivered
        };
      }

      // ---- Layout & geometry ----
      function getGeom() {
        const w = viewW;
        const h = viewH;
        const groundY = Math.round(h * 0.80);
        const platformY = Math.round(h * 0.45);
        const rise = groundY - platformY;

        const barnLeft = Math.round(Math.max(8, w * 0.024));
        const barnWidth = Math.round(Math.min(w * 0.31, rise * 1.12));
        const barnRight = barnLeft + barnWidth;
        const platformLeft = barnLeft + Math.round(barnWidth * 0.13);
        const platformRight = barnRight + Math.round(barnWidth * 0.08);

        const doorW = Math.round(barnWidth * 0.42);
        const doorH = Math.round(rise * 0.48);
        const doorRight = barnRight - Math.round(barnWidth * 0.05);
        const doorLeft = doorRight - doorW;
        const doorTop = platformY - doorH;
        const eaveY = Math.max(26, doorTop - Math.round(rise * 0.16));
        const roofPeakY = Math.max(10, eaveY - Math.round(barnWidth * 0.34));

        const ladderW = Math.max(22, Math.round(barnWidth * 0.23));
        const ladderX = platformLeft + Math.max(3, Math.round(barnWidth * 0.04));

        const topX = platformRight;
        const topY = platformY;
        const ryanMargin = Math.max(36, Math.round(w * 0.08));
        const maxFootX = w - ryanMargin;
        const avail = Math.max(120, maxFootX - topX);

        const footXMap = {
          short: Math.round(topX + avail * 0.40),
          step1: Math.round(topX + avail * 0.86),
          long: Math.round(topX + avail * 0.96)
        };

        const activeRampKey = stateData.step === 1 ? 'step1' : (stateData.step === 3 ? 'long' : stateData.rampType);
        const footX = (stateData.dragMode === 'rampFoot' && stateData.dragFootX !== null)
          ? clamp(stateData.dragFootX, footXMap.short, footXMap.long)
          : footXMap[activeRampKey];

        const rampLen = Math.hypot(topX - footX, topY - groundY);
        const ux = (topX - footX) / rampLen; // unit tangent pointing uphill (left-up)
        const uy = (topY - groundY) / rampLen;
        const nx = -uy; // outward normal above ramp surface (right-up)
        const ny = ux;
        const slopeAngle = Math.atan2(groundY - topY, footX - topX);

        const loadSize = Math.round(clamp(rise * 0.30, 26, 46));
        const ryanScale = clamp(rise / 150, 0.72, 1.08);

        return {
          w, h, groundY, platformY, rise,
          barnLeft, barnRight, barnWidth, eaveY, roofPeakY,
          platformLeft, platformRight,
          doorLeft, doorRight, doorTop, doorW, doorH,
          ladderX, ladderW,
          topX, topY, footX, footXMap,
          rampLen, ux, uy, nx, ny, slopeAngle,
          loadSize, ryanScale,
          activeRampKey
        };
      }

      // Compute exact surface position (cx, cy) and center (ox, oy) of load for s in [0,1].
      function getLoadTransform(geom, s) {
        const useLift = stateData.step === 1 && stateData.method === 'lift';
        if (useLift) {
          const ladderMidX = geom.ladderX + geom.ladderW / 2;
          const startY = geom.groundY - geom.loadSize * 0.52;
          const endY = geom.platformY - geom.loadSize * 0.52;
          const y = startY + (endY - startY) * easeInOut(s);
          const xTarget = s > 0.88 ? ladderMidX + (geom.doorLeft + geom.doorW * 0.45 - ladderMidX) * ((s - 0.88) / 0.12) : ladderMidX;
          return {
            lift: true,
            cx: xTarget,
            cy: y + geom.loadSize * 0.5,
            ox: xTarget,
            oy: y,
            angle: 0,
            sOnRamp: s
          };
        }

        // Keep load footprint fully on the ramp surface between bottom & top edges.
        const startDist = geom.loadSize * 0.56;
        const endDist = Math.max(startDist + 10, geom.rampLen - geom.loadSize * 0.44);
        const d = startDist + (endDist - startDist) * s;
        const cx = geom.footX + geom.ux * d;
        const cy = geom.groundY + geom.uy * d;
        const hh = geom.loadSize * 0.5;
        let ox = cx + geom.nx * hh;
        let oy = cy + geom.ny * hh;
        let angle = geom.slopeAngle;

        // Smooth settle onto horizontal loft platform on delivery.
        if (s > 0.90) {
          const u = (s - 0.90) / 0.10;
          const eu = easeInOut(u);
          const targetX = geom.doorLeft + geom.doorW * 0.52;
          const targetY = geom.platformY - hh;
          ox = ox + (targetX - ox) * eu;
          oy = oy + (targetY - oy) * eu;
          angle = angle * (1 - eu);
        }

        return { lift: false, cx, cy, ox, oy, angle, dist: d, sOnRamp: s };
      }

      // ---- Resize handling ----
      function resize() {
        const rect = stageEl.getBoundingClientRect();
        const outerRect = labEl.getBoundingClientRect();
        const containerW = Math.round(outerRect.width || rect.width || 640);
        const isWide = containerW >= 560;
        labEl.classList.toggle('is-wide', isWide);

        const stageW = Math.max(280, Math.round(stageEl.getBoundingClientRect().width || (containerW - 24)));
        const aspect = isWide ? 1.6 : 1.1;
        const stageH = Math.round(clamp(stageW / aspect, 240, 480));

        viewW = stageW;
        viewH = stageH;
        dpr = Math.min(window.devicePixelRatio || 1, 2);

        stageEl.style.height = `${stageH}px`;
        canvas.width = Math.round(stageW * dpr);
        canvas.height = Math.round(stageH * dpr);
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        draw();
      }

      const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(() => resize()) : null;
      if (ro) ro.observe(labEl);

      // ---- UI synchronization ----
      function spawnSparkles(geom) {
        if (reducedMotion) return;
        stateData.sparkles = [];
        for (let i = 0; i < 12; i++) {
          const ang = (Math.PI * 2 * i) / 12 + Math.random() * 0.3;
          const spd = 28 + Math.random() * 52;
          stateData.sparkles.push({
            x: geom.doorLeft + geom.doorW * 0.5,
            y: geom.platformY - geom.loadSize * 0.6,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 20,
            life: 0.9 + Math.random() * 0.5,
            age: 0,
            size: 5 + Math.random() * 5,
            color: i % 2 === 0 ? '#ffd84d' : '#ff9f68'
          });
        }
      }

      function spawnDust(x, y) {
        if (reducedMotion) return;
        stateData.dust.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 4,
          vx: 14 + Math.random() * 18,
          vy: -8 - Math.random() * 16,
          r: 3 + Math.random() * 4,
          age: 0,
          life: 0.45 + Math.random() * 0.25
        });
      }

      function renderControls() {
        const s = stateData.step;
        const copy = STEP_COPY[s];

        tabButtons.forEach((btn) => {
          const n = Number(btn.dataset.step);
          const active = n === s;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        prevBtn.disabled = s === 1;
        nextBtn.disabled = s === 3;

        guessWrap.hidden = stateData.phase !== 'guess';
        tryWrap.hidden = stateData.phase !== 'try';
        resultWrap.hidden = stateData.phase !== 'result';

        // Hide action buttons and retry before the student guesses.
        const showControls = stateData.phase !== 'guess';
        opsEl.hidden = !showControls;
        secWrap.hidden = !showControls;

        // Guess view
        qEl.textContent = copy.question;
        choicesEl.innerHTML = '';
        copy.choices.forEach((ch) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'ck-ui-choice' + (stateData.guess[s] === ch.value ? ' is-selected' : '');
          b.textContent = ch.label;
          b.dataset.choice = ch.value;
          b.addEventListener('click', () => handleGuess(ch.value), { signal });
          choicesEl.appendChild(b);
        });

        // Try prompts
        if (stateData.phase === 'try') {
          let l1 = '';
          let l2 = '';
          if (s === 1) {
            if (stateData.animating && stateData.method === 'lift') {
              l1 = '抱著乾草捆往上爬，好費力！';
              l2 = '看看右上角的力氣條亮幾隻手。';
            } else if (stateData.animating && stateData.method === 'ramp') {
              l1 = '順著斜坡往上推，變輕鬆了！';
              l2 = '走的路變長，力氣卻變小了。';
            } else if (stateData.tried1.lift && !stateData.tried1.ramp) {
              l1 = '直接抬用了 5 隻手，好費力！';
              l2 = '再點「⛰️ 推上斜坡」比比看！';
            } else {
              l1 = '點按鈕，或把乾草捆拖上斜坡！';
              l2 = '也可以點「示範」一起看。';
            }
          } else if (s === 2) {
            if (stateData.tried2.short && !stateData.tried2.long) {
              l1 = '短又陡推完囉，再試長又平！';
              l2 = '換另一道斜坡比比看。';
            } else if (stateData.tried2.long && !stateData.tried2.short) {
              l1 = '長又平推完囉，再試短又陡！';
              l2 = '換另一道斜坡比比看。';
            } else {
              l1 = '選好斜坡，或拖動斜坡底端切換。';
              l2 = '再按「推上去」試試看！';
            }
          } else if (s === 3) {
            if (stateData.tried3.box && !stateData.tried3.barrel) {
              l1 = '拖木箱沙沙響，再試滾木桶！';
              l2 = '換成圓木桶比比看。';
            } else if (stateData.tried3.barrel && !stateData.tried3.box) {
              l1 = '滾木桶咕嚕響，再試拖木箱！';
              l2 = '換成方木箱比比看。';
            } else {
              l1 = '選木箱或木桶，按「推上去」！';
              l2 = '也可以直接拖上斜坡。';
            }
          }
          tryLine1El.textContent = l1;
          tryLine2El.textContent = l2;
        }

        // Result view
        if (stateData.phase === 'result') {
          const gVal = stateData.guess[s];
          const isRight = gVal === copy.correct;
          verdictEl.textContent = isRight ? copy.winTitle : copy.loseTitle;
          findingEl.textContent = copy.finding;
          quoteEl.textContent = copy.quote;
        }

        // Control operation buttons
        opsEl.innerHTML = '';
        if (showControls) {
          const addOp = (label, isOn, onClick) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'ck-ui-op' + (isOn ? ' is-on' : '');
            b.textContent = label;
            b.addEventListener('click', onClick, { signal });
            opsEl.appendChild(b);
          };

          if (s === 1) {
            addOp('🪜 直接抬', stateData.method === 'lift', () => triggerStep1('lift'));
            addOp('⛰️ 推上斜坡', stateData.method === 'ramp', () => triggerStep1('ramp'));
            addOp('示範', stateData.demoActive, () => startDemo());
          } else if (s === 2) {
            addOp('📐 短又陡', stateData.rampType === 'short', () => selectRampType('short'));
            addOp('📏 長又平', stateData.rampType === 'long', () => selectRampType('long'));
            addOp('推上去', stateData.animating && !stateData.demoActive, () => startPush());
            addOp('示範', stateData.demoActive, () => startDemo());
          } else if (s === 3) {
            addOp('📦 拖木箱', stateData.load === 'box', () => selectLoad('box'));
            addOp('🛢️ 滾木桶', stateData.load === 'barrel', () => selectLoad('barrel'));
            addOp('推上去', stateData.animating && !stateData.demoActive, () => startPush());
            addOp('示範', stateData.demoActive, () => startDemo());
          }
        }
      }

      // ---- Actions ----
      function stopMotion() {
        stateData.animating = false;
        stateData.demoActive = false;
        stateData.demoQueue = [];
        stateData.demoPause = 0;
        stateData.dragMode = null;
        stateData.dragFootX = null;
      }

      function enterStep(n) {
        const target = clamp(Math.round(Number(n) || 1), 1, 3);
        stopMotion();
        stateData.step = target;
        stateData.phase = 'guess';
        stateData.guess[target] = null;
        stateData.progress = 0;
        stateData.delivered = false;
        stateData.showMeterActive = false;
        stateData.settleBounce = 0;
        stateData.sparkleTime = 0;
        stateData.dust = [];
        stateData.sparkles = [];

        if (target === 1) {
          stateData.method = 'ramp';
          stateData.rampType = 'step1';
          stateData.load = 'hay';
          stateData.tried1 = { lift: false, ramp: false };
        } else if (target === 2) {
          stateData.method = 'ramp';
          stateData.rampType = 'short';
          stateData.load = 'hay';
          stateData.tried2 = { short: null, long: null };
        } else {
          stateData.method = 'ramp';
          stateData.rampType = 'long';
          stateData.load = 'box';
          stateData.tried3 = { box: false, barrel: false };
        }
        renderControls();
        draw();
      }

      function retryStep() {
        enterStep(stateData.step);
        playSound('pop');
      }

      function handleGuess(value) {
        playSound('pop');
        stateData.guess[stateData.step] = value;
        stateData.phase = 'try';
        // Pre-align visual selection to match kid's mental model without running yet.
        if (stateData.step === 1) stateData.method = value;
        if (stateData.step === 2) stateData.rampType = value;
        if (stateData.step === 3) stateData.load = value;
        stateData.progress = 0;
        stateData.delivered = false;
        stateData.showMeterActive = false;
        renderControls();
        draw();
      }

      function triggerStep1(method) {
        if (stateData.phase === 'guess') stateData.phase = 'try';
        stateData.demoActive = false;
        stateData.demoQueue = [];
        stateData.method = method;
        startPush();
      }

      function selectRampType(type) {
        if (stateData.step !== 2) return;
        playSound('pop');
        stateData.demoActive = false;
        stateData.demoQueue = [];
        stateData.animating = false;
        stateData.rampType = type === 'long' ? 'long' : 'short';
        stateData.progress = 0;
        stateData.delivered = false;
        stateData.showMeterActive = false;
        renderControls();
        draw();
      }

      function selectLoad(load) {
        if (stateData.step !== 3) return;
        playSound('pop');
        stateData.demoActive = false;
        stateData.demoQueue = [];
        stateData.animating = false;
        stateData.load = load === 'barrel' ? 'barrel' : 'box';
        stateData.progress = 0;
        stateData.delivered = false;
        stateData.showMeterActive = false;
        renderControls();
        draw();
      }

      function startPush() {
        if (stateData.phase === 'guess') stateData.phase = 'try';
        stateData.progress = 0;
        stateData.delivered = false;
        stateData.animating = true;
        stateData.showMeterActive = true;
        stateData.settleBounce = 0;
        stateData.soundAccum = 0;

        if (stateData.step === 1) {
          stateData.animSpeed = stateData.method === 'lift' ? 0.56 : 0.62;
        } else if (stateData.step === 2) {
          stateData.animSpeed = stateData.rampType === 'short' ? 0.72 : 0.52;
        } else {
          stateData.animSpeed = stateData.load === 'box' ? 0.44 : 0.72;
        }
        renderControls();
        draw();
      }

      function startDemo() {
        if (stateData.phase === 'guess') stateData.phase = 'try';
        stopMotion();
        stateData.demoActive = true;
        if (stateData.step === 1) {
          stateData.tried1 = { lift: false, ramp: false };
          stateData.method = 'lift';
          stateData.demoQueue = ['ramp'];
        } else if (stateData.step === 2) {
          stateData.tried2 = { short: null, long: null };
          stateData.rampType = 'short';
          stateData.demoQueue = ['long'];
        } else {
          stateData.tried3 = { box: false, barrel: false };
          stateData.load = 'box';
          stateData.demoQueue = ['barrel'];
        }
        stateData.progress = 0;
        stateData.delivered = false;
        stateData.animating = true;
        stateData.showMeterActive = true;
        stateData.soundAccum = 0;
        stateData.animSpeed = stateData.step === 3 ? 0.52 : 0.68;
        renderControls();
        draw();
      }

      function finishDelivery() {
        stateData.progress = 1;
        stateData.delivered = true;
        stateData.animating = false;
        stateData.showMeterActive = true;
        stateData.settleBounce = 1;
        playSound('thud');

        const m = currentMetrics();
        const geom = getGeom();

        if (stateData.step === 1) {
          stateData.tried1[stateData.method] = true;
          const bothDone = stateData.tried1.lift && stateData.tried1.ramp;
          const reveal = (stateData.method === 'ramp' && !stateData.demoActive) || bothDone;
          if (reveal && stateData.demoQueue.length === 0) {
            stateData.phase = 'result';
            stateData.sparkleTime = 1.6;
            spawnSparkles(geom);
            playSound('sparkle');
          }
        } else if (stateData.step === 2) {
          stateData.tried2[stateData.rampType] = { effortHands: m.effortHands, footsteps: m.footsteps };
          if (stateData.tried2.short && stateData.tried2.long && stateData.demoQueue.length === 0) {
            stateData.phase = 'result';
            stateData.sparkleTime = 1.6;
            spawnSparkles(geom);
            playSound('sparkle');
          }
        } else if (stateData.step === 3) {
          stateData.tried3[stateData.load] = true;
          if (stateData.tried3.box && stateData.tried3.barrel && stateData.demoQueue.length === 0) {
            stateData.phase = 'result';
            stateData.sparkleTime = 1.6;
            spawnSparkles(geom);
            playSound('sparkle');
          }
        }

        if (stateData.demoActive && stateData.demoQueue.length > 0) {
          stateData.demoPause = 0.9;
        } else {
          stateData.demoActive = false;
        }

        renderControls();
        draw();
      }

      // ---- Pointer interaction ----
      function canvasPos(ev) {
        const rect = canvas.getBoundingClientRect();
        return {
          x: ev.clientX - rect.left,
          y: ev.clientY - rect.top
        };
      }

      function hitLoad(px, py, geom) {
        const lt = getLoadTransform(geom, stateData.progress);
        return Math.hypot(px - lt.ox, py - lt.oy) <= Math.max(30, geom.loadSize * 0.95);
      }

      function hitRampFoot(px, py, geom) {
        if (stateData.step !== 2) return false;
        return Math.hypot(px - geom.footX, py - geom.groundY) <= 34;
      }

      function projectToRampS(px, py, geom) {
        const dx = px - geom.footX;
        const dy = py - geom.groundY;
        const dot = dx * geom.ux + dy * geom.uy;
        const startDist = geom.loadSize * 0.56;
        const endDist = Math.max(startDist + 10, geom.rampLen - geom.loadSize * 0.44);
        return clamp((dot - startDist) / (endDist - startDist), 0, 1);
      }

      function onPointerDown(ev) {
        if (stateData.phase === 'guess') return; // Locked before guessing.
        const p = canvasPos(ev);
        const geom = getGeom();

        if (stateData.step === 2 && hitRampFoot(p.x, p.y, geom)) {
          stopMotion();
          stateData.dragMode = 'rampFoot';
          stateData.dragFootX = geom.footX;
          stateData.dragStartPx = p;
          stateData.dragMoved = false;
          try { canvas.setPointerCapture(ev.pointerId); } catch {}
          canvas.style.cursor = 'grabbing';
          draw();
          return;
        }

        if (hitLoad(p.x, p.y, geom)) {
          stateData.demoActive = false;
          stateData.demoQueue = [];
          stateData.animating = false;
          stateData.dragMode = 'load';
          stateData.dragStartPx = p;
          stateData.dragMoved = false;
          stateData.showMeterActive = true;
          try { canvas.setPointerCapture(ev.pointerId); } catch {}
          canvas.style.cursor = 'grabbing';
          draw();
          return;
        }

        // Direct tap on ladder or ramp in Step 1 triggers that action cleanly.
        if (stateData.step === 1) {
          const onLadder = p.x >= geom.ladderX - 18 && p.x <= geom.ladderX + geom.ladderW + 18 &&
            p.y >= geom.platformY - 12 && p.y <= geom.groundY + 12;
          if (onLadder) {
            triggerStep1('lift');
            return;
          }
          const nearRamp = p.x >= geom.topX - 10 && p.x <= geom.footX + 20 &&
            p.y >= geom.topY - 24 && p.y <= geom.groundY + 16;
          if (nearRamp) {
            triggerStep1('ramp');
          }
        }
      }

      function onPointerMove(ev) {
        if (stateData.phase === 'guess') {
          canvas.style.cursor = 'default';
          return;
        }
        const p = canvasPos(ev);
        const geom = getGeom();

        if (!stateData.dragMode) {
          if (hitRampFoot(p.x, p.y, geom)) canvas.style.cursor = 'ew-resize';
          else if (hitLoad(p.x, p.y, geom)) canvas.style.cursor = 'grab';
          else canvas.style.cursor = 'default';
          return;
        }

        if (Math.hypot(p.x - stateData.dragStartPx.x, p.y - stateData.dragStartPx.y) > 5) {
          stateData.dragMoved = true;
        }

        if (stateData.dragMode === 'rampFoot') {
          stateData.dragFootX = clamp(p.x, geom.footXMap.short, geom.footXMap.long);
          stateData.progress = 0;
          stateData.delivered = false;
          draw();
          return;
        }

        if (stateData.dragMode === 'load') {
          if (stateData.step === 1 && stateData.method === 'lift') {
            const sLift = clamp((geom.groundY - p.y) / Math.max(40, geom.rise), 0, 1);
            stateData.progress = sLift;
          } else {
            stateData.progress = projectToRampS(p.x, p.y, geom);
            if (stateData.step === 3 && stateData.dragMoved) {
              stateData.soundAccum += 0.04;
              if (stateData.soundAccum >= 0.35) {
                stateData.soundAccum = 0;
                playSound(stateData.load === 'box' ? 'scrape' : 'rumble');
              }
            }
          }
          stateData.delivered = false;
          draw();
        }
      }

      function onPointerUp() {
        if (!stateData.dragMode) return;
        const geom = getGeom();
        const mode = stateData.dragMode;
        const moved = stateData.dragMoved;
        stateData.dragMode = null;
        canvas.style.cursor = 'default';

        if (mode === 'rampFoot') {
          const mid = (geom.footXMap.short + geom.footXMap.long) * 0.5;
          const nextType = moved
            ? (stateData.dragFootX < mid ? 'short' : 'long')
            : (stateData.rampType === 'short' ? 'long' : 'short');
          stateData.dragFootX = null;
          selectRampType(nextType);
          return;
        }

        if (mode === 'load') {
          if (stateData.progress >= 0.92) {
            finishDelivery();
          } else if (stateData.progress >= 0.32 || !moved) {
            // Friendly assist for 1st graders: finish sliding uphill on meaningful drag or tap.
            if (!moved) {
              startPush();
            } else {
              stateData.animating = true;
              stateData.animSpeed = stateData.step === 3 && stateData.load === 'box' ? 0.55 : 0.78;
            }
          } else {
            stateData.progress = 0;
            stateData.showMeterActive = false;
            draw();
          }
        }
      }

      // ---- Keyboard controls ----
      function onKeyDown(ev) {
        if (destroyed || !labEl.isConnected) return;
        const tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : '';
        if (tag === 'input' || tag === 'textarea' || tag === 'select' || tag === 'button') return;

        if (stateData.phase === 'guess') return;

        if (ev.code === 'Space') {
          ev.preventDefault();
          startDemo();
        } else if (ev.key === 'Enter') {
          ev.preventDefault();
          startPush();
        } else if (ev.key === '1') {
          if (stateData.step === 1) triggerStep1('lift');
          else if (stateData.step === 2) selectRampType('short');
          else if (stateData.step === 3) selectLoad('box');
        } else if (ev.key === '2') {
          if (stateData.step === 1) triggerStep1('ramp');
          else if (stateData.step === 2) selectRampType('long');
          else if (stateData.step === 3) selectLoad('barrel');
        }
      }

      // ---- Drawing helpers ----
      function drawCloud(ctx2, x, y, s) {
        ctx2.save();
        ctx2.translate(x, y);
        ctx2.scale(s, s);
        ctx2.fillStyle = 'rgba(255, 255, 255, 0.88)';
        ctx2.beginPath();
        ctx2.arc(-22, 4, 15, 0, Math.PI * 2);
        ctx2.arc(-4, -5, 20, 0, Math.PI * 2);
        ctx2.arc(18, 2, 16, 0, Math.PI * 2);
        ctx2.arc(0, 8, 16, 0, Math.PI * 2);
        ctx2.fill();
        ctx2.restore();
      }

      function drawHandIcon(ctx2, cx, cy, size, fillColor, active) {
        ctx2.save();
        ctx2.translate(cx, cy);
        const s = size / 24;
        ctx2.scale(s, s);
        ctx2.fillStyle = active ? fillColor : '#e5eef0';
        ctx2.strokeStyle = active ? '#1f3436' : '#a9bcc0';
        ctx2.lineWidth = active ? 1.8 : 1.4;
        ctx2.lineJoin = 'round';
        ctx2.lineCap = 'round';

        ctx2.beginPath();
        // Compact palm + 5 fingers silhouette
        ctx2.moveTo(-7, 9);
        ctx2.lineTo(-9, 1);
        ctx2.arc(-9, -1, 2.2, Math.PI * 0.7, Math.PI * 1.9); // thumb
        ctx2.lineTo(-5.5, 1.5);
        ctx2.lineTo(-5.5, -6.5);
        ctx2.arc(-3.6, -6.5, 1.9, Math.PI, 0); // index
        ctx2.lineTo(-1.7, -9.2);
        ctx2.arc(0.2, -9.2, 1.9, Math.PI, 0); // middle
        ctx2.lineTo(2.1, -8);
        ctx2.arc(4.0, -8, 1.9, Math.PI, 0); // ring
        ctx2.lineTo(5.9, -4.5);
        ctx2.arc(7.6, -4.5, 1.7, Math.PI, 0); // pinky
        ctx2.lineTo(9.3, 4.5);
        ctx2.quadraticCurveTo(8.5, 10, 1.5, 10.5);
        ctx2.quadraticCurveTo(-5, 10.5, -7, 9);
        ctx2.closePath();
        ctx2.fill();
        ctx2.stroke();
        ctx2.restore();
      }

      function drawFootIcon(ctx2, cx, cy, size, fillColor, active, tilt = 0) {
        ctx2.save();
        ctx2.translate(cx, cy);
        ctx2.rotate(tilt);
        const s = size / 22;
        ctx2.scale(s, s);
        ctx2.fillStyle = active ? fillColor : '#e5eef0';
        ctx2.strokeStyle = active ? '#1f3436' : '#a9bcc0';
        ctx2.lineWidth = active ? 1.5 : 1.2;

        // Sole oval
        ctx2.beginPath();
        ctx2.ellipse(0, 3.5, 4.5, 5.8, 0, 0, Math.PI * 2);
        ctx2.fill();
        ctx2.stroke();
        // Heel oval
        ctx2.beginPath();
        ctx2.ellipse(0, -5.2, 3.2, 3.2, 0, 0, Math.PI * 2);
        ctx2.fill();
        ctx2.stroke();
        ctx2.restore();
      }

      function drawMeters(ctx2, geom) {
        const m = currentMetrics();
        const showActive = stateData.showMeterActive || stateData.delivered || stateData.phase === 'result';
        const litHands = showActive ? m.effortHands : 0;
        const litSteps = showActive
          ? (stateData.delivered || stateData.phase === 'result'
            ? m.footsteps
            : Math.min(m.footsteps, Math.max(1, Math.ceil(stateData.progress * m.footsteps))))
          : 0;

        const isWide = geom.w >= 560;
        const handColor = HAND_COLORS[m.effortHands] || '#2ea376';
        const stepColor = '#e07b55';
        const pad = isWide ? 10 : 7;

        const cardW1 = isWide ? 174 : 162;
        const cardW2 = isWide ? 196 : 162;
        const cardH = isWide ? 52 : 42;
        const x2 = geom.w - pad - cardW2;
        const y2 = isWide ? pad : pad + cardH + 5;
        const x1 = isWide ? x2 - 8 - cardW1 : geom.w - pad - cardW1;
        const y1 = pad;

        const drawBadge = (x, y, bw, bh, title) => {
          ctx2.save();
          ctx2.fillStyle = 'rgba(255,255,255,0.92)';
          ctx2.strokeStyle = '#c8dce0';
          ctx2.lineWidth = 1.5;
          roundRectPath(ctx2, x, y, bw, bh, 11);
          ctx2.fill();
          ctx2.stroke();
          ctx2.fillStyle = '#1f3436';
          ctx2.font = `700 ${fontPx(isWide ? 15 : 15)}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
          ctx2.textBaseline = 'middle';
          ctx2.textAlign = 'left';
          ctx2.fillText(title, x + 8, y + bh * 0.52);
          ctx2.restore();
        };

        // Effort hands card
        drawBadge(x1, y1, cardW1, cardH, '力氣');
        const hStart = x1 + (isWide ? 49 : 46);
        const hStep = isWide ? 24 : 22;
        for (let i = 0; i < 5; i++) {
          drawHandIcon(ctx2, hStart + i * hStep, y1 + cardH * 0.52, isWide ? 22 : 20, handColor, i < litHands);
        }

        // Footsteps card
        drawBadge(x2, y2, cardW2, cardH, '走的路');
        const fStart = x2 + (isWide ? 66 : 62);
        const fStep = isWide ? 21 : 16;
        for (let i = 0; i < 6; i++) {
          const offsetY = (i % 2 === 0 ? -3 : 3);
          const tilt = (i % 2 === 0 ? -0.18 : 0.18);
          drawFootIcon(ctx2, fStart + i * fStep, y2 + cardH * 0.52 + offsetY, isWide ? 17 : 15, stepColor, i < litSteps, tilt);
        }
      }

      function drawStep2Comparison(ctx2, geom) {
        if (stateData.step !== 2 || !stateData.tried2.short || !stateData.tried2.long) return;
        const spaceBelow = geom.h - geom.groundY;
        const pillH = Math.min(38, Math.max(30, spaceBelow - 14));
        const pillY = geom.groundY + Math.round((spaceBelow - pillH) * 0.5);
        const gap = geom.w < 400 ? 8 : 16;
        const maxPillW = geom.w < 400 ? (geom.w - 24 - gap) / 2 : 210;
        const totalW = maxPillW * 2 + gap;
        const startX = Math.round((geom.w - totalW) * 0.5);

        const drawPill = (x, label, data, tint) => {
          ctx2.save();
          ctx2.fillStyle = 'rgba(255,255,255,0.95)';
          ctx2.strokeStyle = tint;
          ctx2.lineWidth = 2;
          roundRectPath(ctx2, x, pillY, maxPillW, pillH, 10);
          ctx2.fill();
          ctx2.stroke();

          const cy = pillY + pillH * 0.52;
          ctx2.fillStyle = '#1f3436';
          ctx2.font = `700 ${fontPx(15)}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
          ctx2.textBaseline = 'middle';
          ctx2.textAlign = 'left';
          ctx2.fillText(label, x + 8, cy);

          const baseX = x + (maxPillW < 165 ? 56 : 74);
          drawHandIcon(ctx2, baseX, cy, 18, HAND_COLORS[data.effortHands], true);
          ctx2.fillText(`${data.effortHands}`, baseX + 13, cy + 1);

          const footX = baseX + (maxPillW < 165 ? 46 : 60);
          drawFootIcon(ctx2, footX, cy, 15, '#e07b55', true, 0.1);
          ctx2.fillText(`${data.footsteps}`, footX + 12, cy + 1);
          ctx2.restore();
        };

        drawPill(startX, '短陡', stateData.tried2.short, '#e87032');
        drawPill(startX + maxPillW + gap, '長平', stateData.tried2.long, '#2ea376');
      }

      function drawBackground(ctx2, geom) {
        const { w, h, groundY } = geom;
        // Sky gradient
        const sky = ctx2.createLinearGradient(0, 0, 0, groundY);
        sky.addColorStop(0, '#b2dff2');
        sky.addColorStop(0.65, '#ddf2f9');
        sky.addColorStop(1, '#fcf5e3');
        ctx2.fillStyle = sky;
        ctx2.fillRect(0, 0, w, groundY);

        // Warm soft sun
        const sunX = w * 0.43;
        const sunY = h * 0.18;
        const sunGlow = ctx2.createRadialGradient(sunX, sunY, 8, sunX, sunY, 72);
        sunGlow.addColorStop(0, 'rgba(255, 241, 168, 0.92)');
        sunGlow.addColorStop(0.45, 'rgba(255, 232, 145, 0.35)');
        sunGlow.addColorStop(1, 'rgba(255, 232, 145, 0)');
        ctx2.fillStyle = sunGlow;
        ctx2.beginPath();
        ctx2.arc(sunX, sunY, 72, 0, Math.PI * 2);
        ctx2.fill();

        // Drifting clouds
        const drift = reducedMotion ? 0 : stateData.time * 8;
        drawCloud(ctx2, ((w * 0.32 + drift) % (w + 130)) - 65, h * 0.17, w < 420 ? 0.65 : 0.85);
        drawCloud(ctx2, ((w * 0.72 + drift * 0.72) % (w + 130)) - 65, h * 0.25, w < 420 ? 0.56 : 0.72);
        drawCloud(ctx2, ((w * 0.12 + drift * 0.5) % (w + 130)) - 65, h * 0.29, w < 420 ? 0.45 : 0.55);

        // Rolling distant hills
        ctx2.fillStyle = '#c4e1b1';
        ctx2.beginPath();
        ctx2.moveTo(0, groundY);
        ctx2.quadraticCurveTo(w * 0.28, groundY - h * 0.22, w * 0.62, groundY - h * 0.11);
        ctx2.quadraticCurveTo(w * 0.85, groundY - h * 0.19, w, groundY - h * 0.08);
        ctx2.lineTo(w, groundY);
        ctx2.closePath();
        ctx2.fill();

        ctx2.fillStyle = '#a4cf8b';
        ctx2.beginPath();
        ctx2.moveTo(0, groundY);
        ctx2.quadraticCurveTo(w * 0.45, groundY - h * 0.10, w * 0.78, groundY - h * 0.06);
        ctx2.quadraticCurveTo(w * 0.92, groundY - h * 0.11, w, groundY - h * 0.04);
        ctx2.lineTo(w, groundY);
        ctx2.closePath();
        ctx2.fill();

        // Storybook wooden farm fence behind meadow
        const fenceY = groundY - 22;
        ctx2.fillStyle = '#c9a67d';
        ctx2.strokeStyle = '#9c7852';
        ctx2.lineWidth = 1;
        ctx2.fillRect(geom.barnRight - 4, fenceY + 4, w - geom.barnRight + 8, 5);
        ctx2.fillRect(geom.barnRight - 4, fenceY + 13, w - geom.barnRight + 8, 5);
        for (let fx = geom.barnRight + 16; fx < w - 8; fx += 34) {
          ctx2.fillRect(fx, fenceY, 6, 26);
        }

        // Foreground grass & soil
        const grassGrad = ctx2.createLinearGradient(0, groundY - 4, 0, h);
        grassGrad.addColorStop(0, '#7cc05d');
        grassGrad.addColorStop(0.24, '#5fa145');
        grassGrad.addColorStop(0.26, '#8b6848');
        grassGrad.addColorStop(1, '#6f5035');
        ctx2.fillStyle = grassGrad;
        ctx2.fillRect(0, groundY, w, h - groundY);

        // Wavy green turf cap
        ctx2.fillStyle = '#79bd5a';
        ctx2.fillRect(0, groundY - 2, w, 10);

        // Tiny gently swaying grass tufts
        ctx2.strokeStyle = '#4e8936';
        ctx2.lineWidth = 1.6;
        ctx2.lineCap = 'round';
        for (let gx = 16; gx < w - 12; gx += 32) {
          const sway = reducedMotion ? 0 : Math.sin(stateData.time * 2.1 + gx * 0.08) * 2.2;
          ctx2.beginPath();
          ctx2.moveTo(gx, groundY + 1);
          ctx2.quadraticCurveTo(gx + sway, groundY - 5, gx + sway * 1.4, groundY - 9);
          ctx2.moveTo(gx + 5, groundY + 1);
          ctx2.quadraticCurveTo(gx + 6 + sway, groundY - 4, gx + 8 + sway * 1.2, groundY - 7);
          ctx2.stroke();
        }
      }

      function drawBarn(ctx2, geom) {
        const {
          barnLeft, barnRight, barnWidth, eaveY, roofPeakY, groundY,
          platformLeft, platformRight, platformY, doorLeft, doorRight, doorTop, doorW, doorH
        } = geom;
        const midX = (barnLeft + barnRight) * 0.5;

        // Soft cast ground shadow under barn
        ctx2.fillStyle = 'rgba(42, 68, 30, 0.25)';
        ctx2.fillRect(barnLeft + 4, groundY - 2, barnWidth + 10, 6);

        // Red vertical barn body + gable triangle
        const wallGrad = ctx2.createLinearGradient(barnLeft, eaveY, barnRight, groundY);
        wallGrad.addColorStop(0, '#c74c3e');
        wallGrad.addColorStop(0.55, '#b23d30');
        wallGrad.addColorStop(1, '#922c21');
        ctx2.fillStyle = wallGrad;
        ctx2.beginPath();
        ctx2.moveTo(barnLeft, groundY);
        ctx2.lineTo(barnLeft, eaveY);
        ctx2.lineTo(midX, roofPeakY);
        ctx2.lineTo(barnRight, eaveY);
        ctx2.lineTo(barnRight, groundY);
        ctx2.closePath();
        ctx2.fill();

        // Subtle plank grooves
        ctx2.strokeStyle = 'rgba(65, 16, 12, 0.20)';
        ctx2.lineWidth = 1;
        for (let px = barnLeft + 10; px < barnRight; px += 11) {
          const topAtX = px < midX
            ? eaveY - ((px - barnLeft) / (midX - barnLeft)) * (eaveY - roofPeakY)
            : eaveY - ((barnRight - px) / (barnRight - midX)) * (eaveY - roofPeakY);
          ctx2.beginPath();
          ctx2.moveTo(px, topAtX + 4);
          ctx2.lineTo(px, groundY);
          ctx2.stroke();
        }

        // White corner trim boards
        ctx2.fillStyle = '#f6f0e6';
        ctx2.fillRect(barnLeft, eaveY, 5, groundY - eaveY);
        ctx2.fillRect(barnRight - 5, eaveY, 5, groundY - eaveY);

        // Roof shingles & white fascia overhang
        ctx2.strokeStyle = '#654032';
        ctx2.lineWidth = 10;
        ctx2.lineJoin = 'round';
        ctx2.lineCap = 'round';
        ctx2.beginPath();
        ctx2.moveTo(barnLeft - 8, eaveY + 4);
        ctx2.lineTo(midX, roofPeakY - 2);
        ctx2.lineTo(barnRight + 8, eaveY + 4);
        ctx2.stroke();

        ctx2.strokeStyle = '#f6f0e6';
        ctx2.lineWidth = 3;
        ctx2.beginPath();
        ctx2.moveTo(barnLeft - 8, eaveY + 7);
        ctx2.lineTo(midX, roofPeakY + 2);
        ctx2.lineTo(barnRight + 8, eaveY + 7);
        ctx2.stroke();

        // Decorative lower barn door (white X-brace)
        const lowerTop = platformY + 22;
        const lowerH = groundY - lowerTop;
        const lowerW = Math.round(barnWidth * 0.44);
        const lowerX = doorRight - lowerW;
        if (lowerH > 32) {
          ctx2.fillStyle = '#993025';
          ctx2.fillRect(lowerX, lowerTop, lowerW, lowerH);
          ctx2.strokeStyle = '#f6f0e6';
          ctx2.lineWidth = 3;
          ctx2.strokeRect(lowerX, lowerTop, lowerW, lowerH);
          ctx2.beginPath();
          ctx2.moveTo(lowerX, lowerTop);
          ctx2.lineTo(lowerX + lowerW, groundY);
          ctx2.moveTo(lowerX + lowerW, lowerTop);
          ctx2.lineTo(lowerX, groundY);
          ctx2.stroke();
        }

        // High loft door opening (dark interior with stacked hay hint)
        ctx2.fillStyle = '#472a1c';
        ctx2.fillRect(doorLeft, doorTop, doorW, doorH);
        ctx2.fillStyle = '#e5b83b';
        ctx2.fillRect(doorLeft + 4, platformY - 12, doorW * 0.56, 12);
        ctx2.strokeStyle = '#f6f0e6';
        ctx2.lineWidth = 3;
        ctx2.strokeRect(doorLeft, doorTop, doorW, doorH);

        // Open shutter on right side of loft door
        ctx2.fillStyle = '#b94133';
        ctx2.fillRect(doorRight + 2, doorTop + 1, Math.min(10, barnRight - doorRight + 3), doorH - 2);

        // Wooden high door platform ledge + diagonal support brace
        ctx2.fillStyle = '#8b5e34';
        ctx2.beginPath();
        ctx2.moveTo(barnRight, platformY + 8);
        ctx2.lineTo(platformRight - 4, platformY + 8);
        ctx2.lineTo(barnRight, platformY + 26);
        ctx2.closePath();
        ctx2.fill();

        const ledgeGrad = ctx2.createLinearGradient(0, platformY, 0, platformY + 11);
        ledgeGrad.addColorStop(0, '#deb27a');
        ledgeGrad.addColorStop(1, '#9d6d3b');
        ctx2.fillStyle = ledgeGrad;
        ctx2.fillRect(platformLeft - 4, platformY, platformRight - platformLeft + 6, 10);
        ctx2.strokeStyle = '#6f4824';
        ctx2.lineWidth = 1.5;
        ctx2.strokeRect(platformLeft - 4, platformY, platformRight - platformLeft + 6, 10);

        // High door label badge (at least 15px)
        const tagText = '高門';
        ctx2.font = `700 ${fontPx(15)}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
        const tw = ctx2.measureText(tagText).width + 12;
        const tx = Math.max(barnLeft + 4, Math.min(barnRight - tw, (doorLeft + doorRight - tw) * 0.5));
        const ty = Math.max(roofPeakY + 8, doorTop - 25);
        ctx2.fillStyle = 'rgba(255,255,255,0.92)';
        ctx2.strokeStyle = '#d7e6e8';
        ctx2.lineWidth = 1.2;
        roundRectPath(ctx2, tx, ty, tw, 21, 6);
        ctx2.fill();
        ctx2.stroke();
        ctx2.fillStyle = '#1f3436';
        ctx2.textAlign = 'center';
        ctx2.textBaseline = 'middle';
        ctx2.fillText(tagText, tx + tw * 0.5, ty + 11);
      }

      function drawLadder(ctx2, geom) {
        if (stateData.step !== 1) return;
        const { ladderX, ladderW, platformY, groundY } = geom;
        const active = stateData.method === 'lift' && stateData.phase !== 'guess';

        ctx2.save();
        if (active) {
          ctx2.shadowColor = 'rgba(242, 162, 138, 0.7)';
          ctx2.shadowBlur = 10;
        }
        // Cast shadow behind ladder
        ctx2.fillStyle = 'rgba(55, 22, 16, 0.25)';
        ctx2.fillRect(ladderX + 4, platformY - 4, 6, groundY - platformY + 6);
        ctx2.fillRect(ladderX + ladderW - 2, platformY - 4, 6, groundY - platformY + 6);

        // Wooden rails
        ctx2.fillStyle = '#c89254';
        ctx2.strokeStyle = '#6c451f';
        ctx2.lineWidth = 1.5;
        ctx2.fillRect(ladderX, platformY - 6, 6, groundY - platformY + 8);
        ctx2.strokeRect(ladderX, platformY - 6, 6, groundY - platformY + 8);
        ctx2.fillRect(ladderX + ladderW - 6, platformY - 6, 6, groundY - platformY + 8);
        ctx2.strokeRect(ladderX + ladderW - 6, platformY - 6, 6, groundY - platformY + 8);

        // 6 wooden rungs
        for (let i = 1; i <= 6; i++) {
          const ry = platformY + (groundY - platformY) * (i / 6.6);
          ctx2.fillStyle = '#e0b072';
          ctx2.fillRect(ladderX + 3, ry, ladderW - 6, 6);
          ctx2.strokeRect(ladderX + 3, ry, ladderW - 6, 6);
        }
        ctx2.restore();
      }

      function drawRamp(ctx2, geom) {
        const { topX, topY, footX, groundY, activeRampKey, footXMap } = geom;

        // Ghost guide showing the inactive snap position while dragging Step 2 ramp foot
        if (stateData.step === 2 && stateData.dragMode === 'rampFoot') {
          const ghostXs = [footXMap.short, footXMap.long];
          ghostXs.forEach((gx) => {
            ctx2.save();
            ctx2.setLineDash([6, 6]);
            ctx2.strokeStyle = 'rgba(31, 85, 92, 0.45)';
            ctx2.lineWidth = 2.5;
            ctx2.beginPath();
            ctx2.moveTo(topX, topY);
            ctx2.lineTo(gx, groundY);
            ctx2.stroke();
            ctx2.setLineDash([]);
            ctx2.fillStyle = 'rgba(230, 245, 247, 0.85)';
            ctx2.strokeStyle = '#1f555c';
            ctx2.lineWidth = 2;
            ctx2.beginPath();
            ctx2.arc(gx, groundY, 9, 0, Math.PI * 2);
            ctx2.fill();
            ctx2.stroke();
            ctx2.restore();
          });
        }

        // Ramp triangle body
        ctx2.save();
        ctx2.beginPath();
        ctx2.moveTo(topX, topY);
        ctx2.lineTo(footX, groundY);
        ctx2.lineTo(topX, groundY);
        ctx2.closePath();

        if (stateData.step === 1) {
          // Stone masonry ramp for Step 1
          const sg = ctx2.createLinearGradient(topX, topY, footX, groundY);
          sg.addColorStop(0, '#c8c3b8');
          sg.addColorStop(1, '#9d978c');
          ctx2.fillStyle = sg;
          ctx2.fill();

          ctx2.save();
          ctx2.clip();
          ctx2.strokeStyle = 'rgba(72, 68, 60, 0.35)';
          ctx2.lineWidth = 1.4;
          const rowH = 18;
          for (let row = 0, ry = topY; ry < groundY + rowH; row++, ry += rowH) {
            ctx2.beginPath();
            ctx2.moveTo(topX - 4, ry);
            ctx2.lineTo(footX + 4, ry);
            ctx2.stroke();
            const offset = (row % 2) * 16;
            for (let bx = topX + offset; bx < footX + 20; bx += 32) {
              ctx2.beginPath();
              ctx2.moveTo(bx, ry);
              ctx2.lineTo(bx, ry + rowH);
              ctx2.stroke();
            }
          }
          ctx2.restore();
        } else {
          // Warm wooden ramp structure for Steps 2 & 3
          const wg = ctx2.createLinearGradient(topX, topY, topX, groundY);
          wg.addColorStop(0, '#d8aa72');
          wg.addColorStop(1, '#a97441');
          ctx2.fillStyle = wg;
          ctx2.fill();

          ctx2.save();
          ctx2.clip();
          ctx2.strokeStyle = 'rgba(92, 54, 24, 0.25)';
          ctx2.lineWidth = 2;
          const midX = (topX + footX) * 0.5;
          ctx2.beginPath();
          ctx2.moveTo(topX + (footX - topX) * 0.28, topY);
          ctx2.lineTo(topX + (footX - topX) * 0.28, groundY);
          ctx2.moveTo(midX, topY);
          ctx2.lineTo(midX, groundY);
          ctx2.stroke();
          ctx2.restore();
        }

        // Crisp dark outline
        ctx2.strokeStyle = stateData.step === 1 ? '#6e695f' : '#704923';
        ctx2.lineWidth = 2;
        ctx2.beginPath();
        ctx2.moveTo(topX, topY);
        ctx2.lineTo(footX, groundY);
        ctx2.lineTo(topX, groundY);
        ctx2.closePath();
        ctx2.stroke();

        // Top walking surface slab (exact line where loads rest!)
        ctx2.strokeStyle = stateData.step === 1 ? '#e6e1d7' : '#f0ca96';
        ctx2.lineWidth = 7;
        ctx2.lineCap = 'round';
        ctx2.beginPath();
        ctx2.moveTo(topX, topY + 2);
        ctx2.lineTo(footX, groundY + 2);
        ctx2.stroke();

        ctx2.strokeStyle = stateData.step === 1 ? '#68635a' : '#6c451f';
        ctx2.lineWidth = 2;
        ctx2.beginPath();
        ctx2.moveTo(topX, topY);
        ctx2.lineTo(footX, groundY);
        ctx2.stroke();
        ctx2.restore();

        // Footprint breadcrumbs along the active path
        if (stateData.showMeterActive || stateData.delivered || stateData.phase === 'result') {
          const m = currentMetrics();
          const useLift = stateData.step === 1 && stateData.method === 'lift';
          const count = stateData.delivered || stateData.phase === 'result'
            ? m.footsteps
            : Math.min(m.footsteps, Math.ceil(stateData.progress * m.footsteps));

          for (let i = 0; i < count; i++) {
            const frac = (i + 0.5) / m.footsteps;
            let fx, fy, tilt;
            if (useLift) {
              fx = geom.ladderX + geom.ladderW * 0.5 + (i % 2 === 0 ? -5 : 5);
              fy = geom.groundY - 10 - frac * (geom.rise - 20);
              tilt = i % 2 === 0 ? -0.1 : 0.1;
            } else {
              const d = geom.rampLen * (0.08 + frac * 0.84);
              fx = footX + geom.ux * d + geom.nx * 5;
              fy = groundY + geom.uy * d + geom.ny * 5;
              tilt = geom.slopeAngle - Math.PI * 0.5;
            }
            drawFootIcon(ctx2, fx, fy, 11, '#1f555c', true, tilt);
          }
        }

        // Tactile draggable foot handle in Step 2 (only after guess)
        if (stateData.step === 2 && stateData.phase !== 'guess') {
          const pulse = reducedMotion ? 0 : Math.sin(stateData.time * 4) * 1.5;
          ctx2.save();
          ctx2.translate(footX, groundY);
          ctx2.fillStyle = stateData.dragMode === 'rampFoot' ? '#1f555c' : '#f2a28a';
          ctx2.strokeStyle = '#ffffff';
          ctx2.lineWidth = 3;
          ctx2.beginPath();
          ctx2.arc(0, 0, 14 + pulse, 0, Math.PI * 2);
          ctx2.fill();
          ctx2.stroke();

          ctx2.strokeStyle = '#ffffff';
          ctx2.lineWidth = 2.2;
          ctx2.lineCap = 'round';
          ctx2.beginPath();
          ctx2.moveTo(-6, 0);
          ctx2.lineTo(6, 0);
          ctx2.moveTo(-3, -3.5);
          ctx2.lineTo(-6.5, 0);
          ctx2.lineTo(-3, 3.5);
          ctx2.moveTo(3, -3.5);
          ctx2.lineTo(6.5, 0);
          ctx2.lineTo(3, 3.5);
          ctx2.stroke();
          ctx2.restore();
        }

        // Quiet ramp length label in Step 2 near foot
        if (stateData.step === 2 && stateData.dragMode !== 'rampFoot') {
          const label = activeRampKey === 'short' ? '短又陡' : '長又平';
          const lx = clamp(footX - 30, geom.topX + 26, geom.w - 60);
          const ly = groundY - 18;
          ctx2.font = `700 ${fontPx(15)}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
          ctx2.textAlign = 'center';
          ctx2.textBaseline = 'middle';
          ctx2.fillStyle = 'rgba(255,255,255,0.88)';
          roundRectPath(ctx2, lx - 30, ly - 12, 60, 22, 7);
          ctx2.fill();
          ctx2.fillStyle = '#1f3436';
          ctx2.fillText(label, lx, ly - 1);
        }
      }

      function drawHayBale(ctx2, size) {
        const w = size * 1.12;
        const h = size;
        ctx2.fillStyle = 'rgba(0,0,0,0.16)';
        ctx2.fillRect(-w * 0.48, -3, w * 0.96, 5);

        const gFill = ctx2.createLinearGradient(0, -h, 0, 0);
        gFill.addColorStop(0, '#ffe072');
        gFill.addColorStop(0.5, '#f2c13e');
        gFill.addColorStop(1, '#d89d22');
        ctx2.fillStyle = gFill;
        ctx2.strokeStyle = '#996d12';
        ctx2.lineWidth = 2;
        roundRectPath(ctx2, -w / 2, -h, w, h, 6);
        ctx2.fill();
        ctx2.stroke();

        // Straw texture lines
        ctx2.strokeStyle = 'rgba(155, 108, 18, 0.36)';
        ctx2.lineWidth = 1.4;
        for (let sy = -h + 7; sy < -4; sy += 7) {
          ctx2.beginPath();
          ctx2.moveTo(-w * 0.42, sy);
          ctx2.lineTo(w * 0.38, sy + ((sy % 2) ? 1.5 : -1));
          ctx2.stroke();
        }

        // Tied twine ropes
        ctx2.strokeStyle = '#8b5723';
        ctx2.lineWidth = 3.2;
        ctx2.beginPath();
        ctx2.moveTo(-w * 0.24, -h + 1);
        ctx2.lineTo(-w * 0.24, -1);
        ctx2.moveTo(w * 0.24, -h + 1);
        ctx2.lineTo(w * 0.24, -1);
        ctx2.stroke();
      }

      function drawWoodBox(ctx2, size) {
        const w = size * 1.1;
        const h = size;
        ctx2.fillStyle = 'rgba(0,0,0,0.18)';
        ctx2.fillRect(-w * 0.5, -3, w, 5);

        ctx2.fillStyle = '#cf9658';
        ctx2.strokeStyle = '#754b20';
        ctx2.lineWidth = 2.2;
        ctx2.fillRect(-w / 2, -h, w, h);
        ctx2.strokeRect(-w / 2, -h, w, h);

        // Inner wood slats
        ctx2.strokeStyle = 'rgba(110, 68, 28, 0.42)';
        ctx2.lineWidth = 1.5;
        ctx2.beginPath();
        ctx2.moveTo(-w / 2 + 5, -h * 0.66);
        ctx2.lineTo(w / 2 - 5, -h * 0.66);
        ctx2.moveTo(-w / 2 + 5, -h * 0.33);
        ctx2.lineTo(w / 2 - 5, -h * 0.33);
        ctx2.stroke();

        // Diagonal cross brace
        ctx2.strokeStyle = '#e0b177';
        ctx2.lineWidth = 5;
        ctx2.beginPath();
        ctx2.moveTo(-w / 2 + 6, -h + 6);
        ctx2.lineTo(w / 2 - 6, -6);
        ctx2.stroke();

        ctx2.strokeStyle = '#754b20';
        ctx2.lineWidth = 2;
        ctx2.strokeRect(-w / 2 + 4, -h + 4, w - 8, h - 8);
      }

      function drawBarrel(ctx2, size, rollDist) {
        const r = size * 0.52;
        const rot = -rollDist / r; // Counter-clockwise when rolling up leftwards.

        ctx2.save();
        ctx2.translate(0, -r);
        ctx2.rotate(rot);

        // Outer oak barrel silhouette
        const bg = ctx2.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r);
        bg.addColorStop(0, '#dba062');
        bg.addColorStop(0.7, '#ba793d');
        bg.addColorStop(1, '#854e1f');
        ctx2.fillStyle = bg;
        ctx2.strokeStyle = '#5c3312';
        ctx2.lineWidth = 2.4;
        ctx2.beginPath();
        ctx2.arc(0, 0, r, 0, Math.PI * 2);
        ctx2.fill();
        ctx2.stroke();

        // Inner wood lid circle
        ctx2.strokeStyle = '#6f401a';
        ctx2.lineWidth = 1.6;
        ctx2.beginPath();
        ctx2.arc(0, 0, r * 0.72, 0, Math.PI * 2);
        ctx2.stroke();

        // Plank spokes so rotation is clearly visible
        ctx2.beginPath();
        for (let i = 0; i < 4; i++) {
          const ang = (Math.PI * i) / 4;
          ctx2.moveTo(Math.cos(ang) * -r * 0.72, Math.sin(ang) * -r * 0.72);
          ctx2.lineTo(Math.cos(ang) * r * 0.72, Math.sin(ang) * r * 0.72);
        }
        ctx2.stroke();

        // Steel hoop band mark & bung dot
        ctx2.fillStyle = '#4f3a2a';
        ctx2.beginPath();
        ctx2.arc(r * 0.42, 0, 3.2, 0, Math.PI * 2);
        ctx2.fill();

        ctx2.restore();
      }

      function drawLoad(ctx2, geom, lt) {
        const bounceOffset = stateData.settleBounce > 0
          ? -Math.abs(Math.sin(stateData.settleBounce * Math.PI * 2)) * 8 * stateData.settleBounce
          : 0;
        ctx2.save();
        ctx2.translate(lt.ox, lt.oy + bounceOffset);
        ctx2.rotate(lt.angle);
        ctx2.translate(0, geom.loadSize * 0.5);

        if (stateData.step === 3 && stateData.load === 'box') {
          drawWoodBox(ctx2, geom.loadSize);
        } else if (stateData.step === 3 && stateData.load === 'barrel') {
          drawBarrel(ctx2, geom.loadSize, lt.dist || 0);
        } else {
          drawHayBale(ctx2, geom.loadSize);
        }
        ctx2.restore();
      }

      function drawRyan(ctx2, geom, lt) {
        const sc = geom.ryanScale;
        const m = currentMetrics();
        const isLifting = stateData.step === 1 && stateData.method === 'lift';
        const isStraining = isLifting && (stateData.animating || (stateData.progress > 0 && stateData.progress < 0.99));
        const shakeX = (isStraining && !reducedMotion) ? Math.sin(stateData.time * 42) * 2.4 : 0;
        const walkPhase = stateData.animating ? Math.sin(stateData.time * (isLifting ? 14 : 11)) : 0;
        const blinking = Math.sin(stateData.time * 1.15) > 0.96;

        let rx, ry, lean = 0, facing = -1;
        if (isLifting) {
          rx = lt.ox + shakeX;
          ry = lt.oy + geom.loadSize * 0.58;
          facing = 0;
        } else {
          // Place Ryan right behind the load on the ramp surface or grass
          const gap = geom.loadSize * 0.62 + 16 * sc;
          const rDist = (lt.dist || 0) - gap;
          if (rDist < 0) {
            rx = Math.min(geom.w - 18 * sc, geom.footX + Math.abs(rDist) * 0.85);
            ry = geom.groundY;
          } else {
            rx = geom.footX + geom.ux * rDist;
            ry = geom.groundY + geom.uy * rDist;
          }
          lean = stateData.animating ? -0.18 : -0.06;
        }

        ctx2.save();
        ctx2.translate(rx, ry);
        ctx2.scale(sc, sc);
        if (!isLifting) ctx2.rotate(lean);

        // Ground shadow
        ctx2.fillStyle = 'rgba(0,0,0,0.16)';
        ctx2.beginPath();
        ctx2.ellipse(0, 0, 14, 4, 0, 0, Math.PI * 2);
        ctx2.fill();

        // Legs (sneakers + denim pants)
        const legSwing = walkPhase * 6;
        ctx2.strokeStyle = '#335d8a';
        ctx2.lineWidth = 7;
        ctx2.lineCap = 'round';
        ctx2.beginPath();
        ctx2.moveTo(-5, -20);
        ctx2.lineTo(-5 + legSwing, -4);
        ctx2.moveTo(5, -20);
        ctx2.lineTo(5 - legSwing, -4);
        ctx2.stroke();

        ctx2.fillStyle = '#734a2c';
        ctx2.beginPath();
        ctx2.ellipse(-5 + legSwing, -2, 6, 3.5, 0, 0, Math.PI * 2);
        ctx2.ellipse(5 - legSwing, -2, 6, 3.5, 0, 0, Math.PI * 2);
        ctx2.fill();

        // Green T-shirt torso
        ctx2.fillStyle = '#4ea662';
        roundRectPath(ctx2, -12, -41, 24, 24, 7);
        ctx2.fill();
        ctx2.strokeStyle = '#2d683b';
        ctx2.lineWidth = 1.6;
        ctx2.stroke();

        // Blue denim overalls front + straps + brass buttons
        ctx2.fillStyle = '#3a6ba1';
        roundRectPath(ctx2, -10, -32, 20, 16, 4);
        ctx2.fill();
        ctx2.fillRect(-9, -41, 4, 11);
        ctx2.fillRect(5, -41, 4, 11);
        ctx2.fillStyle = '#f2c94c';
        ctx2.beginPath();
        ctx2.arc(-7, -31, 1.8, 0, Math.PI * 2);
        ctx2.arc(7, -31, 1.8, 0, Math.PI * 2);
        ctx2.fill();

        // Arms reaching forward/up to push or lift
        ctx2.strokeStyle = '#f8d2b2';
        ctx2.lineWidth = 6;
        ctx2.lineCap = 'round';
        ctx2.beginPath();
        if (isLifting) {
          ctx2.moveTo(-10, -36);
          ctx2.lineTo(-14, -52);
          ctx2.moveTo(10, -36);
          ctx2.lineTo(14, -52);
        } else {
          ctx2.moveTo(-8, -36);
          ctx2.lineTo(-22, -32 + walkPhase * 1.5);
          ctx2.moveTo(-4, -34);
          ctx2.lineTo(-20, -27 - walkPhase * 1.5);
        }
        ctx2.stroke();

        // Q-style rounded head
        const headY = -56;
        ctx2.fillStyle = '#fbd6b5';
        ctx2.strokeStyle = '#9c6c49';
        ctx2.lineWidth = 1.6;
        ctx2.beginPath();
        ctx2.arc(0, headY, 16, 0, Math.PI * 2);
        ctx2.fill();
        ctx2.stroke();

        // Warm brown short hair
        ctx2.fillStyle = '#6b442a';
        ctx2.beginPath();
        ctx2.arc(0, headY - 3, 16.5, Math.PI * 0.92, Math.PI * 2.08);
        ctx2.quadraticCurveTo(8, headY - 12, 0, headY - 8);
        ctx2.quadraticCurveTo(-8, headY - 12, -16, headY - 2);
        ctx2.closePath();
        ctx2.fill();

        // Playful tuft
        ctx2.beginPath();
        ctx2.moveTo(-4, headY - 18);
        ctx2.quadraticCurveTo(0, headY - 25, 5, headY - 18);
        ctx2.fill();

        // Eyes
        const eyeShift = facing < 0 ? -3 : 0;
        if (blinking) {
          ctx2.strokeStyle = '#2c221b';
          ctx2.lineWidth = 2;
          ctx2.beginPath();
          ctx2.moveTo(-7 + eyeShift, headY + 1);
          ctx2.lineTo(-3 + eyeShift, headY + 1);
          ctx2.moveTo(3 + eyeShift, headY + 1);
          ctx2.lineTo(7 + eyeShift, headY + 1);
          ctx2.stroke();
        } else {
          ctx2.fillStyle = '#2c221b';
          ctx2.beginPath();
          ctx2.arc(-5 + eyeShift, headY + 1, 2.3, 0, Math.PI * 2);
          ctx2.arc(5 + eyeShift, headY + 1, 2.3, 0, Math.PI * 2);
          ctx2.fill();
          ctx2.fillStyle = '#ffffff';
          ctx2.beginPath();
          ctx2.arc(-5.6 + eyeShift, headY + 0.2, 0.9, 0, Math.PI * 2);
          ctx2.arc(4.4 + eyeShift, headY + 0.2, 0.9, 0, Math.PI * 2);
          ctx2.fill();
        }

        // Rosy cheeks
        ctx2.fillStyle = isStraining ? 'rgba(235, 88, 72, 0.55)' : 'rgba(242, 152, 134, 0.45)';
        ctx2.beginPath();
        ctx2.ellipse(-9 + eyeShift * 0.7, headY + 5, 3.3, 2, 0, 0, Math.PI * 2);
        ctx2.ellipse(9 + eyeShift * 0.7, headY + 5, 3.3, 2, 0, 0, Math.PI * 2);
        ctx2.fill();

        // Mouth
        ctx2.strokeStyle = '#6c3e2c';
        ctx2.lineWidth = 1.8;
        ctx2.lineCap = 'round';
        ctx2.beginPath();
        if (isStraining) {
          ctx2.moveTo(-4 + eyeShift, headY + 9);
          ctx2.quadraticCurveTo(-1 + eyeShift, headY + 6, 1 + eyeShift, headY + 9);
          ctx2.quadraticCurveTo(3 + eyeShift, headY + 11, 5 + eyeShift, headY + 8);
        } else {
          ctx2.arc(eyeShift, headY + 6, 4.5, 0.15 * Math.PI, 0.85 * Math.PI);
        }
        ctx2.stroke();

        // Sweat drops when straining (5 hands!)
        if (isStraining && m.effortHands >= 5) {
          const dropBob = reducedMotion ? 0 : (stateData.time * 18) % 8;
          ctx2.fillStyle = '#5bbce6';
          const drawDrop = (dx, dy) => {
            ctx2.beginPath();
            ctx2.moveTo(dx, dy - 6);
            ctx2.quadraticCurveTo(dx + 4, dy + 2, dx, dy + 4);
            ctx2.quadraticCurveTo(dx - 4, dy + 2, dx, dy - 6);
            ctx2.fill();
          };
          drawDrop(-18, headY - 8 + dropBob);
          drawDrop(18, headY - 2 + dropBob * 0.7);
        }

        ctx2.restore();
      }

      function drawParticles(ctx2) {
        // Dust puffs
        stateData.dust.forEach((p) => {
          const alpha = 1 - p.age / p.life;
          ctx2.fillStyle = `rgba(218, 198, 165, ${alpha * 0.7})`;
          ctx2.beginPath();
          ctx2.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx2.fill();
        });

        // Celebratory sparkles on correct discovery
        stateData.sparkles.forEach((p) => {
          const alpha = Math.max(0, 1 - p.age / p.life);
          ctx2.save();
          ctx2.translate(p.x, p.y);
          ctx2.fillStyle = p.color;
          ctx2.globalAlpha = alpha;
          const s = p.size;
          ctx2.beginPath();
          ctx2.moveTo(0, -s);
          ctx2.lineTo(s * 0.3, -s * 0.3);
          ctx2.lineTo(s, 0);
          ctx2.lineTo(s * 0.3, s * 0.3);
          ctx2.lineTo(0, s);
          ctx2.lineTo(-s * 0.3, s * 0.3);
          ctx2.lineTo(-s, 0);
          ctx2.lineTo(-s * 0.3, -s * 0.3);
          ctx2.closePath();
          ctx2.fill();
          ctx2.restore();
        });
      }

      function draw() {
        const geom = getGeom();
        g.clearRect(0, 0, geom.w, geom.h);

        drawBackground(g, geom);
        drawBarn(g, geom);
        drawLadder(g, geom);
        drawRamp(g, geom);

        const lt = getLoadTransform(geom, stateData.progress);
        drawLoad(g, geom, lt);
        drawRyan(g, geom, lt);
        drawParticles(g);
        drawMeters(g, geom);
        drawStep2Comparison(g, geom);
      }

      // ---- Simulation loop via ctx.onTick ONLY ----
      let lastTs = null;
      function onTick(arg) {
        if (destroyed) return;
        let dt = 0.016;
        if (typeof arg === 'number' && Number.isFinite(arg)) {
          if (arg === 0) dt = 0;
          else if (arg > 0 && arg < 0.25) dt = arg;
          else if (arg >= 0.25 && arg < 200) dt = arg / 1000;
          else {
            if (lastTs !== null) {
              dt = clamp((arg - lastTs) / 1000, 0.001, 0.05);
            }
            lastTs = arg;
          }
        }

        if (!isPoster) stateData.time += dt;

        // Bounce settle decay
        if (stateData.settleBounce > 0) {
          stateData.settleBounce = Math.max(0, stateData.settleBounce - dt * 2.4);
        }

        // Particles update
        for (let i = stateData.dust.length - 1; i >= 0; i--) {
          const p = stateData.dust[i];
          p.age += dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.age >= p.life) stateData.dust.splice(i, 1);
        }
        for (let i = stateData.sparkles.length - 1; i >= 0; i--) {
          const p = stateData.sparkles[i];
          p.age += dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += 65 * dt;
          if (p.age >= p.life) stateData.sparkles.splice(i, 1);
        }

        // Demo pause between two sequential demonstrations
        if (stateData.demoActive && !stateData.animating && stateData.demoPause > 0) {
          stateData.demoPause -= dt;
          if (stateData.demoPause <= 0 && stateData.demoQueue.length > 0) {
            const nextItem = stateData.demoQueue.shift();
            if (stateData.step === 1) stateData.method = nextItem;
            else if (stateData.step === 2) stateData.rampType = nextItem;
            else if (stateData.step === 3) stateData.load = nextItem;

            stateData.progress = 0;
            stateData.delivered = false;
            stateData.animating = true;
            stateData.showMeterActive = true;
            stateData.soundAccum = 0;
            stateData.animSpeed = stateData.step === 3 && nextItem === 'barrel' ? 0.78 : 0.65;
            renderControls();
          }
        }

        // Active motion progress
        if (stateData.animating) {
          stateData.progress = Math.min(1, stateData.progress + dt * stateData.animSpeed);
          stateData.soundAccum += dt;

          const geom = getGeom();
          if (stateData.step === 1 && stateData.method === 'lift' && stateData.soundAccum >= 0.42) {
            stateData.soundAccum = 0;
            playSound('strain');
          } else if (stateData.step === 3 && stateData.load === 'box' && stateData.soundAccum >= 0.22) {
            stateData.soundAccum = 0;
            playSound('scrape');
            const lt = getLoadTransform(geom, stateData.progress);
            spawnDust(lt.cx + 10, lt.cy + 2);
          } else if (stateData.step === 3 && stateData.load === 'barrel' && stateData.soundAccum >= 0.20) {
            stateData.soundAccum = 0;
            playSound('rumble');
          } else if (stateData.soundAccum >= 0.30 && !(stateData.step === 3)) {
            stateData.soundAccum = 0;
            playSound('step');
          }

          if (stateData.progress >= 1) {
            finishDelivery();
          }
        }

        draw();
      }

      // ---- Event bindings ----
      tabButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          playSound('pop');
          enterStep(Number(btn.dataset.step));
        }, { signal });
      });

      prevBtn.addEventListener('click', () => {
        if (stateData.step > 1) {
          playSound('pop');
          enterStep(stateData.step - 1);
        }
      }, { signal });

      nextBtn.addEventListener('click', () => {
        if (stateData.step < 3) {
          playSound('pop');
          enterStep(stateData.step + 1);
        }
      }, { signal });

      retryBtn.addEventListener('click', retryStep, { signal });

      muteBtn.addEventListener('click', () => {
        if (ctx.audio && typeof ctx.audio.toggle === 'function') {
          ctx.audio.toggle();
        } else if (ctx.audio && typeof ctx.audio.setMuted === 'function') {
          ctx.audio.setMuted(!isMuted());
        } else {
          localMuted = !localMuted;
          if (ctx.audio && 'muted' in ctx.audio) ctx.audio.muted = localMuted;
        }
        syncMuteIcon();
      }, { signal });

      canvas.addEventListener('pointerdown', onPointerDown, { signal });
      canvas.addEventListener('pointermove', onPointerMove, { signal });
      canvas.addEventListener('pointerup', onPointerUp, { signal });
      canvas.addEventListener('pointercancel', onPointerUp, { signal });
      window.addEventListener('keydown', onKeyDown, { signal });

      // ---- Test & inspection hooks ----
      const api = {
        setStep(n) {
          enterStep(n);
          return publicState();
        },
        setParam(key, value) {
          if (key === 'phase' && ['guess', 'try', 'result'].includes(value)) {
            stateData.phase = value;
            if (value !== 'guess') stateData.showMeterActive = true;
          } else if (key === 'guess') {
            stateData.guess[stateData.step] = value;
            if (stateData.phase === 'guess') stateData.phase = 'try';
          } else if (key === 'method' && (value === 'lift' || value === 'ramp')) {
            stateData.method = value;
            stateData.progress = 0;
            stateData.delivered = false;
            stateData.animating = false;
          } else if (key === 'rampType' && ['step1', 'short', 'long'].includes(value)) {
            stateData.rampType = value;
            stateData.progress = 0;
            stateData.delivered = false;
            stateData.animating = false;
          } else if (key === 'load' && ['hay', 'box', 'barrel'].includes(value)) {
            stateData.load = value;
            stateData.progress = 0;
            stateData.delivered = false;
            stateData.animating = false;
          } else if (key === 'delivered') {
            stateData.delivered = Boolean(value);
            stateData.progress = value ? 1 : 0;
            stateData.showMeterActive = Boolean(value);
          }
          renderControls();
          draw();
          return publicState();
        },
        run() {
          startPush();
          return publicState();
        },
        state: publicState
      };

      (window.__labs ||= {})[LAB_ID] = api;

      // ---- Initial state / poster mode ----
      syncMuteIcon();
      if (isPoster) {
        stateData.step = 1;
        stateData.phase = 'try';
        stateData.guess[1] = 'ramp';
        stateData.method = 'ramp';
        stateData.rampType = 'step1';
        stateData.load = 'hay';
        stateData.progress = 0.52;
        stateData.showMeterActive = true;
        renderControls();
      } else {
        enterStep(1);
      }
      resize();

      const unsubTick = typeof ctx.onTick === 'function' ? ctx.onTick(onTick) : null;

      return {
        reset() {
          enterStep(1);
        },
        destroy() {
          destroyed = true;
          if (ro) ro.disconnect();
          if (typeof unsubTick === 'function') unsubTick();
          if (localAudioCtx && typeof localAudioCtx.close === 'function') {
            localAudioCtx.close().catch(() => {});
            localAudioCtx = null;
          }
          if (window.__labs && window.__labs[LAB_ID] === api) {
            delete window.__labs[LAB_ID];
          }
        }
      };
    }
