export const css = ".lab{--card:#ffffff;--bg:#f4f8f8;--line:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--brand:#1f555c;--brand-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;--font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;padding:12px;background:var(--bg);color:var(--ink);font-family:var(--font);border:1px solid var(--line);border-radius:var(--radius);display:flex;flex-direction:column;gap:12px;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;gap:8px;width:100%;min-width:0}.ck-ui-tabs{display:flex;flex:1 1 auto;flex-wrap:nowrap;gap:6px;min-width:0}.ck-ui-tab{flex:1 1 0;min-height:44px;min-width:0;padding:6px 4px;line-height:1.2;display:inline-flex;align-items:center;justify-content:center;text-align:center;white-space:nowrap}.ck-ui-icon{flex:0 0 44px;width:44px;min-height:44px;padding:0;display:inline-flex;align-items:center;justify-content:center}.lab-stage{width:100%;border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;background:#e9f1ef;line-height:0}.lab-canvas{display:block;width:100%;height:300px;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab}.lab-canvas.is-dragging{cursor:grabbing}.lab-canvas.is-locked{cursor:default}.lab-panel{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;width:100%}.lab.is-wide .lab-panel{grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);align-items:stretch}.lab-msg,.lab-ctrl{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:14px 16px;display:flex;flex-direction:column;gap:10px;min-width:0}.lab-msg{justify-content:center}.lab-ctrl{justify-content:flex-start}.lab-kicker{font-size:13px;font-weight:700;color:var(--brand);letter-spacing:0.04em;margin:0}.lab-q{font-size:18px;font-weight:700;line-height:1.45;color:var(--ink);margin:0}.lab-note{font-size:16px;line-height:1.5;color:var(--ink);margin:0}.lab-sub{font-size:15px;line-height:1.45;color:var(--muted);margin:0}.lab-quote{font-size:15px;line-height:1.45;color:var(--brand);background:var(--brand-soft);border-left:4px solid var(--brand);padding:8px 10px;border-radius:8px;margin:0}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{flex:1 1 120px;min-height:48px;padding:8px 12px;display:inline-flex;align-items:center;justify-content:center;text-align:center}.lab-ops{display:flex;flex-wrap:wrap;gap:8px}.lab-ops[hidden],.lab-sec[hidden],.lab-choices[hidden],.lab-quote[hidden],.lab-sub[hidden]{display:none}.ck-ui-op{flex:1 1 108px;min-height:46px;padding:8px 10px;display:inline-flex;align-items:center;justify-content:center;text-align:center}.lab-sec{display:flex}.ck-ui-sec{width:100%;min-height:44px;padding:8px 10px;display:inline-flex;align-items:center;justify-content:center}.ck-ui-nav{display:flex;gap:8px;margin-top:auto;justify-content:flex-end}.ck-ui-prev,.ck-ui-next{flex:1 1 0;min-height:44px;padding:8px 10px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.lab-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}";
export const html = "<div class=\"lab\" tabindex=\"-1\" aria-label=\"讓石頭變閃亮互動實驗\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" data-step=\"1\" aria-selected=\"true\">① 放石頭</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"2\" aria-selected=\"false\">② 研磨砂</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"3\" aria-selected=\"false\">③ 比一比</button></div><button type=\"button\" class=\"ck-ui-icon\" data-role=\"mute\" aria-label=\"切換靜音\" aria-pressed=\"false\">🔊</button></div><div class=\"lab-stage\" data-role=\"stage\"><canvas class=\"lab-canvas\" data-role=\"canvas\" role=\"img\" aria-label=\"車庫工作桌上的滾石拋光機與石頭\"></canvas></div><div class=\"lab-panel\"><section class=\"lab-msg\" aria-live=\"polite\"><p class=\"lab-kicker\" data-role=\"kicker\">步驟 1・先猜</p><p class=\"lab-q\" data-role=\"title\"></p><p class=\"lab-note\" data-role=\"note\" hidden></p><p class=\"lab-sub\" data-role=\"sub\" hidden></p><p class=\"lab-quote\" data-role=\"quote\" hidden></p><div class=\"lab-choices\" data-role=\"choices\"></div></section><section class=\"lab-ctrl\" aria-label=\"操作控制\"><div class=\"lab-ops\" data-role=\"ops\" hidden></div><div class=\"lab-sec\" data-role=\"sec\" hidden><button type=\"button\" class=\"ck-ui-sec\" data-role=\"retry\">再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-role=\"prev\" disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-role=\"next\">下一步 →</button></div></section></div></div>";
const LAB_ID = 'A1_rock_tumbler';
    const FONT_STACK = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
    const INK = '#3c312a';

    // Five stones: dull gray-brown at shine 0 -> vibrant gem hues at shine 4
    const STONE_SPECS = [
      {
        name: 'red',
        dull: [148, 137, 132],
        bright: [228, 76, 86],
        pts: [[-0.95, -0.1], [-0.72, -0.78], [0.08, -0.92], [0.82, -0.62], [0.96, 0.14], [0.64, 0.78], [-0.15, 0.88], [-0.78, 0.62]],
        specks: [[-0.45, -0.35, 0.15], [0.28, -0.45, 0.13], [-0.12, 0.15, 0.17], [0.48, 0.25, 0.14], [-0.52, 0.4, 0.12], [0.05, 0.56, 0.11], [0.58, -0.12, 0.11], [-0.22, -0.58, 0.1]]
      },
      {
        name: 'green',
        dull: [132, 141, 132],
        bright: [46, 174, 118],
        pts: [[-0.9, 0.05], [-0.65, -0.72], [0.02, -0.84], [0.76, -0.7], [0.98, -0.05], [0.72, 0.68], [0.08, 0.9], [-0.68, 0.7]],
        specks: [[-0.36, -0.3, 0.14], [0.32, -0.36, 0.16], [0.1, 0.2, 0.13], [-0.42, 0.34, 0.15], [0.46, 0.38, 0.11], [-0.08, -0.52, 0.11], [0.54, -0.05, 0.1], [-0.2, 0.58, 0.12]]
      },
      {
        name: 'purple',
        dull: [138, 132, 142],
        bright: [142, 86, 206],
        pts: [[-0.86, -0.18], [-0.55, -0.82], [0.18, -0.9], [0.78, -0.54], [0.92, 0.22], [0.5, 0.85], [-0.24, 0.82], [-0.8, 0.48]],
        specks: [[-0.4, -0.42, 0.13], [0.22, -0.4, 0.15], [-0.15, 0.08, 0.16], [0.45, 0.16, 0.12], [-0.36, 0.46, 0.14], [0.18, 0.55, 0.11], [0.56, -0.22, 0.12], [-0.55, 0.12, 0.1]]
      },
      {
        name: 'orange',
        dull: [146, 138, 126],
        bright: [242, 140, 48],
        pts: [[-0.94, 0.1], [-0.74, -0.62], [-0.06, -0.88], [0.68, -0.74], [0.96, -0.12], [0.78, 0.64], [0.02, 0.88], [-0.72, 0.68]],
        specks: [[-0.44, -0.22, 0.15], [0.18, -0.48, 0.12], [0.46, -0.18, 0.14], [-0.06, 0.18, 0.16], [0.36, 0.42, 0.13], [-0.46, 0.42, 0.11], [0.04, 0.58, 0.12], [-0.26, -0.52, 0.1]]
      },
      {
        name: 'blue',
        dull: [130, 138, 146],
        bright: [52, 136, 224],
        pts: [[-0.92, -0.04], [-0.62, -0.78], [0.12, -0.84], [0.8, -0.56], [0.94, 0.18], [0.58, 0.82], [-0.14, 0.9], [-0.78, 0.56]],
        specks: [[-0.38, -0.34, 0.14], [0.28, -0.38, 0.14], [-0.08, -0.1, 0.13], [0.48, 0.18, 0.15], [-0.46, 0.3, 0.14], [0.1, 0.52, 0.13], [-0.18, 0.6, 0.1], [0.52, -0.24, 0.11]]
      }
    ];

    const GRIT_SPECS = [
      { id: 1, label: '1 號', tint: '#e7d0b8', stripe: '#a66d3f', grainColor: '#5c524a', grainR: 3.1, count: 14 },
      { id: 2, label: '2 號', tint: '#e4e2be', stripe: '#8e8a43', grainColor: '#696658', grainR: 2.3, count: 19 },
      { id: 3, label: '3 號', tint: '#d5e4e2', stripe: '#467d7b', grainColor: '#5a6d6c', grainR: 1.6, count: 24 },
      { id: 4, label: '4 號', tint: '#e7ddf0', stripe: '#7c5fa1', grainColor: '#988ca6', grainR: 1.05, count: 28 }
    ];

    const STEP_META = {
      1: {
        tab: '① 放石頭',
        question: '只放石頭和水、不加研磨砂，石頭會變亮嗎？',
        choices: [
          { value: 'shiny', label: '✨ 會變亮' },
          { value: 'same', label: '🪨 幾乎不變' }
        ],
        correct: 'same',
        quote: '課本說：「加入水和研磨砂。」'
      },
      2: {
        tab: '② 研磨砂',
        question: '要先用哪一包研磨砂？',
        choices: [
          { value: '1', label: '1 號（粗）' },
          { value: '4', label: '4 號（細）' }
        ],
        correct: '1',
        quote: '課本說：「它們需要更多時間和更多研磨砂。」'
      },
      3: {
        tab: '③ 比一比',
        question: '哪一排摸起來比較光滑？',
        choices: [
          { value: 'left', label: '👈 左邊' },
          { value: 'right', label: '👉 右邊' }
        ],
        correct: 'right',
        quote: '課本說：「石頭改變了好多，現在變得色彩繽紛又閃閃發亮呢！」'
      }
    };

    function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
    function lerp(a, b, t) { return a + (b - a) * t; }
    function easeOut(t) { return 1 - Math.pow(1 - clamp(t, 0, 1), 3); }
    function mixColor(c0, c1, t) {
      return `rgb(${Math.round(lerp(c0[0], c1[0], t))},${Math.round(lerp(c0[1], c1[1], t))},${Math.round(lerp(c0[2], c1[2], t))})`;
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
    function drawStar(c, x, y, r, rot, alpha) {
      c.save();
      c.translate(x, y);
      c.rotate(rot);
      c.globalAlpha = clamp(alpha, 0, 1);
      c.beginPath();
      for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4;
        const rad = i % 2 === 0 ? r : r * 0.28;
        if (i === 0) c.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        else c.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      }
      c.closePath();
      c.fill();
      c.restore();
    }

    function drawStoneShape(c, x, y, rx, ry, spec, shine, rot = 0, shakeX = 0, shakeY = 0) {
      const level = clamp(shine, 0, 4);
      const t = level / 4;
      const base = mixColor(spec.dull, spec.bright, t);
      const hiC = mixColor([185, 178, 174], [255, 245, 245], t * 0.85);
      const shC = mixColor([98, 92, 89], [spec.bright[0] * 0.45, spec.bright[1] * 0.45, spec.bright[2] * 0.5], t);

      c.save();
      c.translate(x + shakeX, y + shakeY);
      c.rotate(rot);

      const pts = spec.pts;
      c.beginPath();
      for (let i = 0; i < pts.length; i++) {
        const p0 = pts[i];
        const p1 = pts[(i + 1) % pts.length];
        const mx = (p0[0] + p1[0]) * 0.5 * rx;
        const my = (p0[1] + p1[1]) * 0.5 * ry;
        if (i === 0) {
          const prev = pts[pts.length - 1];
          c.moveTo((prev[0] + p0[0]) * 0.5 * rx, (prev[1] + p0[1]) * 0.5 * ry);
        }
        c.quadraticCurveTo(p0[0] * rx, p0[1] * ry, mx, my);
      }
      c.closePath();

      const grad = c.createRadialGradient(-rx * 0.3, -ry * 0.32, rx * 0.1, 0, 0, Math.max(rx, ry) * 1.15);
      grad.addColorStop(0, level >= 3 ? '#ffffff' : hiC);
      grad.addColorStop(level >= 3 ? 0.28 : 0.45, base);
      grad.addColorStop(1, shC);
      c.fillStyle = grad;
      c.fill();

      // Rough speckles fade away as shine increases
      const speckCount = Math.max(0, Math.round(spec.specks.length * (1 - level / 4)));
      if (speckCount > 0) {
        c.save();
        c.clip();
        for (let i = 0; i < speckCount; i++) {
          const sp = spec.specks[i];
          c.fillStyle = i % 2 === 0 ? 'rgba(65,58,54,0.45)' : 'rgba(220,214,205,0.42)';
          c.beginPath();
          c.arc(sp[0] * rx, sp[1] * ry, sp[2] * Math.min(rx, ry), 0, Math.PI * 2);
          c.fill();
        }
        c.restore();
      }

      // Glossy specular arcs scale with shine level
      if (level >= 1) {
        c.save();
        c.fillStyle = `rgba(255,255,255,${0.18 + level * 0.17})`;
        c.beginPath();
        c.ellipse(-rx * 0.26, -ry * 0.3, rx * (0.22 + level * 0.045), ry * (0.11 + level * 0.025), -0.45, 0, Math.PI * 2);
        c.fill();
        if (level >= 3) {
          c.fillStyle = `rgba(255,255,255,${0.32 + (level - 3) * 0.28})`;
          c.beginPath();
          c.arc(rx * 0.22, -ry * 0.18, Math.min(rx, ry) * 0.12, 0, Math.PI * 2);
          c.fill();
        }
        if (level === 4) {
          c.strokeStyle = 'rgba(255,255,255,0.72)';
          c.lineWidth = Math.max(1.2, rx * 0.08);
          c.lineCap = 'round';
          c.beginPath();
          c.arc(0, 0, Math.min(rx, ry) * 0.62, Math.PI * 0.12, Math.PI * 0.42);
          c.stroke();
        }
        c.restore();
      }

      c.strokeStyle = level >= 3 ? 'rgba(55,44,48,0.65)' : 'rgba(62,53,46,0.75)';
      c.lineWidth = Math.max(1.2, Math.min(rx, ry) * 0.085);
      c.stroke();
      c.restore();
    }

    function wrapText(c, text, maxW) {
      const lines = [];
      let cur = '';
      for (const ch of text) {
        if (c.measureText(cur + ch).width > maxW && cur.length > 0) {
          lines.push(cur);
          cur = ch;
        } else {
          cur += ch;
        }
      }
      if (cur) lines.push(cur);
      return lines;
    }

    export function mount(root, ctx) {
      const labEl = root.querySelector('.lab') || root;
      const stageEl = root.querySelector('[data-role="stage"]');
      const canvas = root.querySelector('[data-role="canvas"]');
      const g = canvas.getContext('2d');

      const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
      const muteBtn = root.querySelector('[data-role="mute"]');
      const kickerEl = root.querySelector('[data-role="kicker"]');
      const titleEl = root.querySelector('[data-role="title"]');
      const noteEl = root.querySelector('[data-role="note"]');
      const subEl = root.querySelector('[data-role="sub"]');
      const quoteEl = root.querySelector('[data-role="quote"]');
      const choicesEl = root.querySelector('[data-role="choices"]');
      const opsEl = root.querySelector('[data-role="ops"]');
      const secEl = root.querySelector('[data-role="sec"]');
      const retryBtn = root.querySelector('[data-role="retry"]');
      const prevBtn = root.querySelector('[data-role="prev"]');
      const nextBtn = root.querySelector('[data-role="next"]');

      const motionQuery = typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
      let reduceMotion = !!(motionQuery && motionQuery.matches);
      let destroyed = false;
      let isPoster = !!(ctx && ctx.shot === 'poster');

      // Audio wrapper compatible with ctx.audio or local Web Audio fallback
      let localAudioCtx = null;
      let localMuted = !!(ctx && ctx.audio && ctx.audio.muted);
      let noiseBuf = null;
      let lastScrapeAt = -1;
      let lastWhooshAt = -1;

      function isMuted() {
        if (ctx && ctx.audio && typeof ctx.audio.muted === 'boolean') return ctx.audio.muted;
        return localMuted;
      }

      function toggleMute() {
        if (ctx && ctx.audio && typeof ctx.audio.toggleMute === 'function') {
          ctx.audio.toggleMute();
          localMuted = isMuted();
        } else if (ctx && ctx.audio && typeof ctx.audio.setMuted === 'function') {
          localMuted = !isMuted();
          ctx.audio.setMuted(localMuted);
        } else if (ctx && ctx.audio && typeof ctx.audio.toggle === 'function') {
          ctx.audio.toggle();
          localMuted = isMuted();
        } else {
          localMuted = !localMuted;
          if (ctx && ctx.audio && 'muted' in ctx.audio) {
            try { ctx.audio.muted = localMuted; } catch {}
          }
        }
        syncMuteBtn();
      }

      function syncMuteBtn() {
        const m = isMuted();
        muteBtn.textContent = m ? '🔇' : '🔊';
        muteBtn.setAttribute('aria-pressed', m ? 'true' : 'false');
        muteBtn.setAttribute('aria-label', m ? '取消靜音' : '切換靜音');
      }

      function getAC() {
        if (isMuted() || isPoster) return null;
        try {
          if (ctx && ctx.audio) {
            if (typeof ctx.audio.getContext === 'function') {
              const ac = ctx.audio.getContext();
              if (ac) return ac;
            }
            if (ctx.audio.ctx) return ctx.audio.ctx;
            if (ctx.audio.context) return ctx.audio.context;
          }
          if (!localAudioCtx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC) localAudioCtx = new AC();
          }
          if (localAudioCtx && localAudioCtx.state === 'suspended') {
            localAudioCtx.resume().catch(() => {});
          }
          return localAudioCtx;
        } catch {
          return null;
        }
      }

      function sfxTone(freq, freqEnd, dur, type = 'sine', gainPeak = 0.08, delay = 0) {
        const ac = getAC();
        if (!ac) return;
        try {
          const t0 = ac.currentTime + delay;
          const osc = ac.createOscillator();
          const gn = ac.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(freq, t0);
          if (freqEnd && freqEnd !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + dur);
          gn.gain.setValueAtTime(0.0001, t0);
          gn.gain.linearRampToValueAtTime(gainPeak, t0 + 0.015);
          gn.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
          osc.connect(gn);
          gn.connect(ac.destination);
          osc.start(t0);
          osc.stop(t0 + dur + 0.02);
        } catch {}
      }

      function sfxNoise(dur, filterFreq, gainPeak = 0.05) {
        const ac = getAC();
        if (!ac) return;
        try {
          if (!noiseBuf) {
            noiseBuf = ac.createBuffer(1, Math.floor(ac.sampleRate * 0.4), ac.sampleRate);
            const data = noiseBuf.getChannelData(0);
            for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
          }
          const src = ac.createBufferSource();
          src.buffer = noiseBuf;
          const filt = ac.createBiquadFilter();
          filt.type = 'bandpass';
          filt.frequency.value = filterFreq;
          filt.Q.value = 1.6;
          const gn = ac.createGain();
          const t0 = ac.currentTime;
          gn.gain.setValueAtTime(0.0001, t0);
          gn.gain.linearRampToValueAtTime(gainPeak, t0 + 0.015);
          gn.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
          src.connect(filt);
          filt.connect(gn);
          gn.connect(ac.destination);
          src.start(t0);
          src.stop(t0 + dur + 0.02);
        } catch {}
      }

      const sfx = {
        pop: () => sfxTone(290, 560, 0.11, 'sine', 0.11),
        click: () => sfxTone(620, 420, 0.055, 'triangle', 0.06),
        ding: () => {
          sfxTone(784, 784, 0.18, 'sine', 0.08, 0);
          sfxTone(1046, 1046, 0.28, 'sine', 0.09, 0.08);
          sfxTone(1318, 1318, 0.36, 'sine', 0.07, 0.17);
        },
        water: () => {
          sfxNoise(0.32, 1350, 0.05);
          sfxTone(380, 720, 0.2, 'sine', 0.04, 0.05);
        },
        tick: () => sfxTone(880, 660, 0.04, 'triangle', 0.04),
        rumble: () => sfxNoise(0.11, 280, 0.04),
        wrong: () => {
          sfxTone(260, 210, 0.14, 'triangle', 0.08, 0);
          sfxTone(200, 160, 0.18, 'triangle', 0.07, 0.11);
        },
        scrape: () => {
          if (simTime - lastScrapeAt < 0.085) return;
          lastScrapeAt = simTime;
          sfxNoise(0.09, 2400 + Math.random() * 600, 0.055);
        },
        whoosh: () => {
          if (simTime - lastWhooshAt < 0.13) return;
          lastWhooshAt = simTime;
          sfxTone(920, 1520, 0.14, 'sine', 0.055);
        }
      };

      // Lab state
      let step = 1;
      let phase = 'guess';
      let guesses = { 1: null, 2: null, 3: null };

      // Step 1 state
      let s1Stones = [0, 1, 2, 3, 4].map(() => ({ inDrum: false, animT: 1, sx: 0, sy: 0 }));
      let s1Water = false;
      let s1Days = 0;

      // Step 2 state
      let s2GritUsed = [];
      let s2LoadedGrit = 0;
      let s2Shine = [0, 0, 0, 0, 0];
      let s2Days = 0;
      let s2InStrainer = false;
      let s2Mood = 'happy'; // 'happy' | 'disappointed' | 'surprised'
      let s2AutoSpinAfterPour = false;

      // Step 3 state
      let s3RubRough = 0;
      let s3RubSmooth = 0;
      let s3WaitResult = -1;
      let s3NecklaceT = 0;
      let s3StoneShake = [0, 0, 0, 0, 0];
      let s3SmoothGlow = [0, 0, 0, 0, 0];

      // Shared animation state
      let simTime = 0;
      let prevTickTs = 0;
      let lidOpen = 1; // 1 open, 0 closed
      let waterPourT = -1;
      let gritPour = null; // { id, t, dur }
      let gritReject = null; // { id, t, dur }
      let spin = null; // { mode: 1|2, t, dur, startDays, lastTick, lastRumble }
      let rinse = null; // { t, dur, applied }
      let s1Demo = null; // { active, stage, timer }
      let s3Demo = null; // { t, dur }
      let speech = { text: '', timer: 0, persist: false };
      let particles = [];
      let clouds = [
        { x: 0.15, y: 0.36, s: 0.85, spd: 0.018 },
        { x: 0.68, y: 0.25, s: 1.0, spd: 0.013 },
        { x: 0.42, y: 0.62, s: 0.72, spd: 0.02 }
      ];

      // Pointer drag state
      let drag = null; // { kind: 'stone'|'grit'|'rub', index, id, x, y, startX, startY, moved }

      // Canvas layout state
      let W = 640;
      let H = 400;
      let narrow = false;
      let geo = {};

      function computeGeo() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(290, Math.floor(stageEl.clientWidth || 640));
        narrow = w < 560;
        const ratio = narrow ? 1.1 : 1.6;
        const h = clamp(Math.round(w / ratio), 240, 480);
        W = w;
        H = h;
        if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
          canvas.width = Math.round(W * dpr);
          canvas.height = Math.round(H * dpr);
        }
        canvas.style.height = `${H}px`;
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        labEl.classList.toggle('is-wide', !narrow);

        if (narrow) {
          const benchY = H * 0.43;
          const cal = { x: W * 0.032, y: H * 0.028, w: Math.min(148, W * 0.39), h: Math.min(98, H * 0.275) };
          const win = { x: cal.x + cal.w + W * 0.03, y: H * 0.03, w: W * 0.24, h: H * 0.22 };
          const girl = { cx: W * 0.825, cy: H * 0.255, r: clamp(W * 0.068, 20, 28) };
          const drum = {
            cx: W * 0.26, cy: benchY + H * 0.12,
            rx: W * 0.18, ry: H * 0.075,
            baseX: W * 0.06, baseY: benchY + H * 0.165, baseW: W * 0.40, baseH: H * 0.095
          };
          const sink = {
            x: W * 0.55, y: benchY + H * 0.04, w: W * 0.41, h: H * 0.22,
            cx: W * 0.74, cy: benchY + H * 0.13, sw: W * 0.31, sh: H * 0.115,
            faucetX: W * 0.91, faucetY: benchY + H * 0.055
          };
          // 5 stones row in Step 1
          const trayY = benchY + H * 0.42;
          const pad = W * 0.09;
          const sGap = (W - pad * 2) / 4;
          const sr = clamp(W * 0.052, 16, 22);
          const s1Pos = [0, 1, 2, 3, 4].map(i => ({ x: pad + i * sGap, y: trayY + (i % 2 === 0 ? -3 : 4), rx: sr * 1.06, ry: sr * 0.94 }));
          // 4 grit bags in Step 2
          const gMargin = 10;
          const gGap = 7;
          const gw = (W - gMargin * 2 - gGap * 3) / 4;
          const gh = clamp(H * 0.265, 76, 98);
          const gy = H - gh - 10;
          const gritRects = [0, 1, 2, 3].map(i => ({ id: i + 1, x: gMargin + i * (gw + gGap), y: gy, w: gw, h: gh }));
          // Step 3 comparison (dice-5 on left and right, clear gap at all widths >=320)
          const cTop = benchY + 14;
          const cH = H - cTop - 16;
          const cR = clamp(W * 0.048, 15, 21);
          const leftCx = W * 0.26;
          const rightCx = W * 0.74;
          const offX = clamp(W * 0.115, 34, 48);
          const offY = clamp(cH * 0.25, 28, 42);
          const midY = cTop + cH * 0.54;
          const dice = (cx) => [
            { x: cx - offX, y: midY - offY, rx: cR * 1.05, ry: cR * 0.94 },
            { x: cx + offX, y: midY - offY, rx: cR * 1.05, ry: cR * 0.94 },
            { x: cx, y: midY, rx: cR * 1.05, ry: cR * 0.94 },
            { x: cx - offX, y: midY + offY, rx: cR * 1.05, ry: cR * 0.94 },
            { x: cx + offX, y: midY + offY, rx: cR * 1.05, ry: cR * 0.94 }
          ];
          geo = { benchY, cal, win, girl, drum, sink, s1Pos, gritRects, s3Left: dice(leftCx), s3Right: dice(rightCx), s3LabelY: cTop - 2, s3LeftCx: leftCx, s3RightCx: rightCx, s3BadgeY: H - 14 };
        } else {
          const benchY = H * 0.54;
          const cal = { x: W * 0.035, y: H * 0.05, w: W * 0.24, h: H * 0.36 };
          const win = { x: W * 0.33, y: H * 0.06, w: W * 0.24, h: H * 0.30 };
          const girl = { cx: W * 0.655, cy: H * 0.335, r: clamp(H * 0.088, 28, 38) };
          const drum = {
            cx: W * 0.195, cy: benchY + H * 0.075,
            rx: W * 0.125, ry: H * 0.095,
            baseX: W * 0.045, baseY: benchY + H * 0.135, baseW: W * 0.30, baseH: H * 0.12
          };
          const sink = {
            x: W * 0.68, y: benchY + H * 0.025, w: W * 0.285, h: H * 0.265,
            cx: W * 0.805, cy: benchY + H * 0.135, sw: W * 0.215, sh: H * 0.135,
            faucetX: W * 0.925, faucetY: benchY + H * 0.04
          };
          // 5 stones tray in Step 1 (center-front of bench)
          const padL = W * 0.37;
          const sSpan = W * 0.54;
          const sGap = sSpan / 4;
          const sr = clamp(H * 0.068, 20, 28);
          const s1Pos = [0, 1, 2, 3, 4].map(i => ({ x: padL + i * sGap * 0.64, y: benchY + H * 0.33 + (i % 2 === 0 ? -5 : 6), rx: sr * 1.06, ry: sr * 0.93 }));
          // Adjust Step 1 row so it spans cleanly across lower-front of bench
          const s1Start = W * 0.20;
          const s1Step = W * 0.15;
          for (let i = 0; i < 5; i++) {
            s1Pos[i].x = s1Start + i * s1Step;
            s1Pos[i].y = H * 0.895 + (i % 2 === 0 ? -4 : 4);
          }
          // 4 grit bags in Step 2
          const gAreaX = W * 0.36;
          const gAreaW = W * 0.305;
          const gGap = 9;
          const gw = (gAreaW - gGap * 3) / 4;
          // Give grit packets slightly more breathing room across lower front
          const gFullX = W * 0.355;
          const gFullW = W * 0.44;
          const gw2 = clamp((gFullW - gGap * 3) / 4, 62, 86);
          const gh = clamp(H * 0.24, 86, 110);
          const gy = H - gh - 14;
          const gStartX = (W - (gw2 * 4 + gGap * 3)) * 0.52;
          const gritRects = [0, 1, 2, 3].map(i => ({ id: i + 1, x: gStartX + i * (gw2 + gGap), y: gy, w: gw2, h: gh }));

          // Step 3 comparison
          const cTop = benchY + H * 0.04;
          const cR = clamp(H * 0.068, 21, 28);
          const rowFn = (cx) => [
            { x: cx - W * 0.145, y: cTop + H * 0.16, rx: cR * 1.06, ry: cR * 0.92 },
            { x: cx - W * 0.048, y: cTop + H * 0.23, rx: cR * 1.06, ry: cR * 0.92 },
            { x: cx + W * 0.048, y: cTop + H * 0.15, rx: cR * 1.06, ry: cR * 0.92 },
            { x: cx + W * 0.145, y: cTop + H * 0.22, rx: cR * 1.06, ry: cR * 0.92 },
            { x: cx, y: cTop + H * 0.08, rx: cR * 1.06, ry: cR * 0.92 }
          ];
          const lx = W * 0.26;
          const rx = W * 0.74;
          // Make clean horizontal wave so left and right rows never collide with edge
          const wave = (cx) => {
            const dx = W * 0.072;
            return [
              { x: cx - dx * 2, y: cTop + H * 0.19, rx: cR * 1.05, ry: cR * 0.92 },
              { x: cx - dx, y: cTop + H * 0.11, rx: cR * 1.05, ry: cR * 0.92 },
              { x: cx, y: cTop + H * 0.21, rx: cR * 1.05, ry: cR * 0.92 },
              { x: cx + dx, y: cTop + H * 0.12, rx: cR * 1.05, ry: cR * 0.92 },
              { x: cx + dx * 2, y: cTop + H * 0.20, rx: cR * 1.05, ry: cR * 0.92 }
            ];
          };
          geo = { benchY, cal, win, girl, drum, sink, s1Pos, gritRects, s3Left: wave(lx), s3Right: wave(rx), s3LabelY: cTop - 2, s3LeftCx: lx, s3RightCx: rx, s3BadgeY: H - 16 };
        }
      }

      function spawnParticles(x, y, kind, count = 8) {
        for (let i = 0; i < count; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = kind === 'star' ? 28 + Math.random() * 52 : (kind === 'dust' ? 22 + Math.random() * 44 : 40 + Math.random() * 68);
          particles.push({
            kind,
            x, y,
            vx: Math.cos(ang) * spd,
            vy: kind === 'water' ? -55 - Math.random() * 65 : Math.sin(ang) * spd - (kind === 'star' ? 18 : 6),
            life: 0,
            max: kind === 'star' ? 0.55 + Math.random() * 0.35 : 0.4 + Math.random() * 0.3,
            r: kind === 'star' ? 5 + Math.random() * 5 : (kind === 'dust' ? 2 + Math.random() * 2.5 : 2.5 + Math.random() * 2.8),
            color: kind === 'star'
              ? ['#ffd966', '#fff8d4', '#f2a28a', '#93e5eb'][i % 4]
              : (kind === 'dust' ? ['#8d8278', '#b5aa9f', '#6b625a'][i % 3] : ['#7ed0eb', '#c6f0ff', '#4cb4d8'][i % 3]),
            rot: Math.random() * Math.PI
          });
        }
      }

      function setSpeech(text, persist = false, dur = 2.6) {
        speech = { text, timer: dur, persist };
      }

      function getStonesInDrumCount() {
        if (step === 1) return s1Stones.filter(s => s.inDrum).length;
        if (step === 2) return s2InStrainer ? 0 : 5;
        return 0;
      }

      function isBusy() {
        return !!(spin || rinse || gritPour || s1Demo || s3Demo);
      }

      function getState() {
        return {
          step,
          phase,
          guess: guesses[step] ?? null,
          stonesInDrum: getStonesInDrumCount(),
          water: step === 1 ? s1Water : (step === 2 ? true : false),
          gritUsed: step === 2 ? s2GritUsed.slice() : (step === 3 ? [1, 2, 3, 4] : []),
          shine: step === 1 ? [0, 0, 0, 0, 0] : (step === 2 ? s2Shine.slice() : [4, 4, 4, 4, 4]),
          days: step === 1 ? s1Days : (step === 2 ? s2Days : 24)
        };
      }

      // --- UI sync ---
      function syncUI() {
        const meta = STEP_META[step];
        tabBtns.forEach(btn => {
          const s = Number(btn.dataset.step);
          const active = s === step;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        prevBtn.disabled = step <= 1;
        nextBtn.disabled = step >= 3;
        canvas.classList.toggle('is-locked', phase === 'guess');

        const phaseLabel = phase === 'guess' ? '先猜' : (phase === 'act' ? '動手' : '看結果');
        kickerEl.textContent = `步驟 ${step}・${phaseLabel}`;

        noteEl.hidden = true;
        subEl.hidden = true;
        quoteEl.hidden = true;
        choicesEl.hidden = true;
        opsEl.hidden = true;
        secEl.hidden = phase === 'guess';

        if (phase === 'guess') {
          titleEl.textContent = meta.question;
          choicesEl.hidden = false;
          choicesEl.innerHTML = '';
          meta.choices.forEach(ch => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'ck-ui-choice' + (guesses[step] === ch.value ? ' is-selected' : '');
            b.textContent = ch.label;
            b.addEventListener('click', () => {
              sfx.click();
              guesses[step] = ch.value;
              phase = 'act';
              if (step === 1) s2Mood = 'happy';
              if (step === 2) setSpeech('從哪一包開始呢？', false, 2.2);
              syncUI();
            }, { signal: ctx?.signal });
            choicesEl.appendChild(b);
          });
          return;
        }

        if (phase === 'act') {
          opsEl.hidden = false;
          opsEl.innerHTML = '';

          if (step === 1) {
            const inDrum = getStonesInDrumCount();
            if (spin) {
              titleEl.textContent = '滾筒正在翻滾，數一數過了幾天！';
            } else if (inDrum < 5) {
              titleEl.textContent = `把石頭放進滾筒裡（還差 ${5 - inDrum} 顆）。`;
              subEl.hidden = false;
              subEl.textContent = '拖一拖或點石頭，也可以按「示範」。';
            } else if (!s1Water) {
              titleEl.textContent = '石頭放好了！點「加水」。';
            } else {
              titleEl.textContent = '水也加好了！按「開機轉六天」。';
            }

            const waterBtn = document.createElement('button');
            waterBtn.type = 'button';
            waterBtn.className = 'ck-ui-op' + (s1Water ? ' is-on' : '');
            waterBtn.textContent = '加水';
            waterBtn.disabled = s1Water || isBusy();
            waterBtn.addEventListener('click', () => {
              if (!s1Water && !isBusy()) addWater();
            }, { signal: ctx?.signal });

            const spinBtn = document.createElement('button');
            spinBtn.type = 'button';
            spinBtn.className = 'ck-ui-op';
            spinBtn.textContent = '開機轉六天';
            spinBtn.disabled = inDrum < 5 || !s1Water || isBusy();
            spinBtn.addEventListener('click', () => startSpin(1), { signal: ctx?.signal });

            const demoBtn = document.createElement('button');
            demoBtn.type = 'button';
            demoBtn.className = 'ck-ui-op';
            demoBtn.textContent = '示範';
            demoBtn.disabled = isBusy();
            demoBtn.addEventListener('click', runDemo, { signal: ctx?.signal });

            opsEl.append(waterBtn, spinBtn, demoBtn);
          } else if (step === 2) {
            const nextGrit = s2GritUsed.length + 1;
            if (spin || rinse) {
              titleEl.textContent = spin ? '石頭翻滾六天，等一下倒進濾網！' : '沖沖水，看看石頭亮了一點沒？';
            } else if (gritPour) {
              titleEl.textContent = `倒進 ${gritPour.id} 號研磨砂！`;
            } else if (s2LoadedGrit > 0) {
              titleEl.textContent = `放好 ${s2LoadedGrit} 號了！按「開機轉六天」。`;
            } else if (s2GritUsed.length === 1) {
              titleEl.textContent = '好像還沒有太大的改變呢！';
              subEl.hidden = false;
              subEl.textContent = '拖 2 號研磨砂進滾筒，或按「示範」。';
            } else if (s2GritUsed.length === 2 || s2GritUsed.length === 3) {
              titleEl.textContent = '現在看起來比較光滑了！';
              subEl.hidden = false;
              subEl.textContent = `換 ${nextGrit} 號研磨砂，再轉一次。`;
            } else {
              titleEl.textContent = '把研磨砂拖進滾筒裡，試試看！';
              subEl.hidden = false;
              subEl.textContent = '也可以點袋子或按「示範」。';
            }

            const spinBtn = document.createElement('button');
            spinBtn.type = 'button';
            spinBtn.className = 'ck-ui-op';
            spinBtn.textContent = '開機轉六天';
            spinBtn.disabled = s2LoadedGrit !== nextGrit || isBusy();
            spinBtn.addEventListener('click', () => startSpin(2), { signal: ctx?.signal });

            const demoBtn = document.createElement('button');
            demoBtn.type = 'button';
            demoBtn.className = 'ck-ui-op';
            demoBtn.textContent = '示範';
            demoBtn.disabled = isBusy() || s2GritUsed.length >= 4;
            demoBtn.addEventListener('click', runDemo, { signal: ctx?.signal });

            opsEl.append(spinBtn, demoBtn);
          } else {
            const doneL = s3RubRough >= 1;
            const doneR = s3RubSmooth >= 1;
            if (!doneL && !doneR) {
              titleEl.textContent = '用手指在兩排石頭上來回滑一滑！';
            } else if (doneL && !doneR) {
              titleEl.textContent = '左邊好粗糙！再滑滑看右邊。';
            } else if (!doneL && doneR) {
              titleEl.textContent = '右邊好光滑！再滑滑看左邊。';
            } else {
              titleEl.textContent = '兩排都摸過了，看看結果！';
            }
            const demoBtn = document.createElement('button');
            demoBtn.type = 'button';
            demoBtn.className = 'ck-ui-op';
            demoBtn.textContent = '示範';
            demoBtn.disabled = isBusy();
            demoBtn.addEventListener('click', runDemo, { signal: ctx?.signal });
            opsEl.append(demoBtn);
          }
          return;
        }

        // Result phase
        const correct = guesses[step] === meta.correct;
        noteEl.hidden = false;
        quoteEl.hidden = false;
        quoteEl.textContent = meta.quote;

        if (step === 1) {
          titleEl.textContent = correct ? '猜對了！石頭幾乎沒變。' : '不一樣喔！石頭幾乎沒變。';
          noteEl.textContent = '要加研磨砂才會磨。';
        } else if (step === 2) {
          titleEl.textContent = correct ? '猜對了！從粗換到細，一次比一次亮。' : '要先用 1 號粗的！一次比一次亮。';
          noteEl.textContent = '一共轉了 4 次、每次六天。';
        } else {
          titleEl.textContent = correct ? '猜對了！右邊又光滑又閃亮。' : '其實是右邊！右邊又光滑又閃亮。';
          noteEl.textContent = '粗糙灰暗的石頭，慢慢變漂亮了。';
        }
      }

      // --- Step actions ---
      function dropStoneInDrum(i) {
        if (step !== 1 || phase !== 'act' || isBusy()) return;
        const st = s1Stones[i];
        if (!st || st.inDrum) return;
        const pos = geo.s1Pos[i];
        st.inDrum = true;
        st.sx = pos.x;
        st.sy = pos.y;
        st.animT = 0;
        sfx.pop();
        spawnParticles(geo.drum.cx, geo.drum.cy - geo.drum.ry * 0.2, s1Water ? 'water' : 'star', s1Water ? 10 : 5);
        syncUI();
      }

      function addWater() {
        if (step !== 1 || phase !== 'act' || s1Water || isBusy()) return;
        s1Water = true;
        waterPourT = 0;
        sfx.water();
        spawnParticles(geo.drum.cx, geo.drum.cy, 'water', 14);
        syncUI();
      }

      function tryLoadGrit(id, autoSpin = false) {
        if (step !== 2 || phase !== 'act' || isBusy()) return false;
        if (s2GritUsed.includes(id)) return false;
        if (s2LoadedGrit > 0) {
          setSpeech('先按「開機轉六天」喔！', false, 2.0);
          return false;
        }
        const expected = s2GritUsed.length + 1;
        if (id !== expected) {
          gritReject = { id, t: 0, dur: 0.45 };
          s2Mood = 'happy';
          setSpeech('先用粗的，再用細的。', false, 2.4);
          sfx.wrong();
          return false;
        }
        s2InStrainer = false;
        s2AutoSpinAfterPour = autoSpin;
        gritPour = { id, t: 0, dur: 0.85 };
        sfx.pop();
        syncUI();
        return true;
      }

      function startSpin(mode) {
        if (isBusy() || phase !== 'act') return;
        if (mode === 1) {
          if (getStonesInDrumCount() < 5 || !s1Water) return;
          spin = { mode: 1, t: 0, dur: 2.35, startDays: 0, lastTick: 0, lastRumble: 0 };
        } else if (mode === 2) {
          const expected = s2GritUsed.length + 1;
          if (s2LoadedGrit !== expected) return;
          spin = { mode: 2, t: 0, dur: 2.35, startDays: s2Days, lastTick: 0, lastRumble: 0 };
        } else {
          return;
        }
        sfx.click();
        syncUI();
      }

      function runDemo() {
        if (phase === 'guess') {
          guesses[step] = STEP_META[step].correct;
          phase = 'act';
          syncUI();
        }
        if (phase !== 'act' || isBusy()) return;
        if (step === 1) {
          s1Demo = { timer: 0 };
          syncUI();
        } else if (step === 2) {
          const expected = s2GritUsed.length + 1;
          if (expected > 4) return;
          if (s2LoadedGrit === expected) {
            startSpin(2);
          } else {
            tryLoadGrit(expected, true);
          }
        } else if (step === 3) {
          s3Demo = { t: 0, dur: 2.8 };
          syncUI();
        }
      }

      function resetStep(targetStep) {
        spin = null;
        rinse = null;
        gritPour = null;
        gritReject = null;
        waterPourT = -1;
        s1Demo = null;
        s3Demo = null;
        drag = null;
        particles = [];
        lidOpen = 1;
        speech = { text: '', timer: 0, persist: false };
        if (targetStep === 1) {
          s1Stones = [0, 1, 2, 3, 4].map(() => ({ inDrum: false, animT: 1, sx: 0, sy: 0 }));
          s1Water = false;
          s1Days = 0;
        } else if (targetStep === 2) {
          s2GritUsed = [];
          s2LoadedGrit = 0;
          s2Shine = [0, 0, 0, 0, 0];
          s2Days = 0;
          s2InStrainer = false;
          s2Mood = 'happy';
          s2AutoSpinAfterPour = false;
        } else if (targetStep === 3) {
          s3RubRough = 0;
          s3RubSmooth = 0;
          s3WaitResult = -1;
          s3NecklaceT = 0;
          s3StoneShake = [0, 0, 0, 0, 0];
          s3SmoothGlow = [0, 0, 0, 0, 0];
        }
        guesses[targetStep] = null;
        phase = 'guess';
        syncUI();
      }

      function setStep(n) {
        const next = clamp(Math.round(Number(n) || 1), 1, 3);
        spin = null;
        rinse = null;
        gritPour = null;
        gritReject = null;
        waterPourT = -1;
        s1Demo = null;
        s3Demo = null;
        drag = null;
        lidOpen = 1;
        step = next;
        phase = guesses[step] ? (
          (step === 1 && s1Days === 6) || (step === 2 && s2GritUsed.length === 4) || (step === 3 && s3RubRough >= 1 && s3RubSmooth >= 1)
            ? 'result' : 'act'
        ) : 'guess';
        if (step === 2) {
          s2Mood = s2GritUsed.length === 1 ? 'disappointed' : (s2GritUsed.length >= 4 ? 'surprised' : 'happy');
          if (s2GritUsed.length === 1) setSpeech('好像還沒有太大的改變呢', true);
          else if (s2GritUsed.length === 2 || s2GritUsed.length === 3) setSpeech('現在看起來比較光滑了', true);
          else setSpeech('', false, 0);
        } else {
          setSpeech('', false, 0);
        }
        syncUI();
      }

      function fullReset() {
        isPoster = false;
        resetStep(1);
        resetStep(2);
        resetStep(3);
        step = 1;
        phase = 'guess';
        syncUI();
      }

      // --- Step 3 rubbing check ---
      function checkRubAt(x, y, movedDist) {
        if (step !== 3 || phase !== 'act') return;
        const hitPad = narrow ? 18 : 24;
        for (let i = 0; i < 5; i++) {
          const sl = geo.s3Left[i];
          if (Math.hypot(x - sl.x, y - sl.y) < Math.max(sl.rx, sl.ry) + hitPad) {
            s3RubRough = Math.min(1, s3RubRough + Math.max(0.08, movedDist / 90));
            if (!reduceMotion) s3StoneShake[i] = 1;
            sfx.scrape();
            if (Math.random() < 0.72) spawnParticles(x, y, 'dust', 3);
            if (s3RubRough >= 1 && s3RubSmooth >= 1 && s3WaitResult < 0) s3WaitResult = 0.55;
            syncUI();
            return;
          }
          const sr = geo.s3Right[i];
          if (Math.hypot(x - sr.x, y - sr.y) < Math.max(sr.rx, sr.ry) + hitPad) {
            s3RubSmooth = Math.min(1, s3RubSmooth + Math.max(0.08, movedDist / 90));
            s3SmoothGlow[i] = 1;
            sfx.whoosh();
            if (Math.random() < 0.8) spawnParticles(x, y, 'star', 3);
            if (s3RubRough >= 1 && s3RubSmooth >= 1 && s3WaitResult < 0) s3WaitResult = 0.55;
            syncUI();
            return;
          }
        }
      }

      // --- Drawing functions ---
      function drawBackground() {
        // Wall
        const wallGrad = g.createLinearGradient(0, 0, 0, geo.benchY);
        wallGrad.addColorStop(0, '#eef5f3');
        wallGrad.addColorStop(1, '#dce9e6');
        g.fillStyle = wallGrad;
        g.fillRect(0, 0, W, geo.benchY);

        // Soft vertical plank lines on garage wall
        g.strokeStyle = 'rgba(130, 160, 156, 0.14)';
        g.lineWidth = 1;
        for (let x = 28; x < W; x += 44) {
          g.beginPath();
          g.moveTo(x, 0);
          g.lineTo(x, geo.benchY);
          g.stroke();
        }

        // Window with sky, drifting clouds & swaying leaf
        const { x, y, w, h } = geo.win;
        g.save();
        roundRectPath(g, x, y, w, h, 8);
        g.fillStyle = '#c5e8f3';
        g.fill();
        g.save();
        g.clip();
        const sky = g.createLinearGradient(x, y, x, y + h);
        sky.addColorStop(0, '#9bd8ec');
        sky.addColorStop(1, '#def4fa');
        g.fillStyle = sky;
        g.fillRect(x, y, w, h);

        // Clouds
        g.fillStyle = 'rgba(255,255,255,0.88)';
        for (const cl of clouds) {
          const cx = x + cl.x * w;
          const cy = y + cl.y * h;
          const r = Math.min(w, h) * 0.13 * cl.s;
          g.beginPath();
          g.arc(cx, cy, r, 0, Math.PI * 2);
          g.arc(cx + r * 0.9, cy + r * 0.1, r * 0.78, 0, Math.PI * 2);
          g.arc(cx - r * 0.85, cy + r * 0.15, r * 0.72, 0, Math.PI * 2);
          g.fill();
        }
        // Swaying little branch outside window
        const sway = Math.sin(simTime * 1.6) * 0.08;
        g.save();
        g.translate(x + w * 0.08, y + h);
        g.rotate(sway);
        g.strokeStyle = '#629368';
        g.lineWidth = 2.4;
        g.beginPath();
        g.moveTo(0, 0);
        g.quadraticCurveTo(w * 0.1, -h * 0.25, w * 0.24, -h * 0.3);
        g.stroke();
        g.fillStyle = '#75b578';
        [[0.12, -0.2, -0.5], [0.22, -0.28, 0.2], [0.16, -0.14, 0.7]].forEach(([lx, ly, lr]) => {
          g.save();
          g.translate(w * lx, h * ly);
          g.rotate(lr);
          g.beginPath();
          g.ellipse(0, 0, 8, 4.5, 0, 0, Math.PI * 2);
          g.fill();
          g.restore();
        });
        g.restore();
        g.restore();

        // Window frame
        roundRectPath(g, x, y, w, h, 8);
        g.strokeStyle = '#c2a482';
        g.lineWidth = 4;
        g.stroke();
        g.beginPath();
        g.moveTo(x + w / 2, y);
        g.lineTo(x + w / 2, y + h);
        g.moveTo(x, y + h * 0.56);
        g.lineTo(x + w, y + h * 0.56);
        g.lineWidth = 2.5;
        g.stroke();
        g.restore();

        // Subtle warm diagonal sunbeam
        g.save();
        g.fillStyle = 'rgba(255, 250, 224, 0.20)';
        g.beginPath();
        g.moveTo(x, y + h);
        g.lineTo(x + w, y + h);
        g.lineTo(x + w + W * 0.18, geo.benchY + 12);
        g.lineTo(x + W * 0.04, geo.benchY + 12);
        g.closePath();
        g.fill();
        g.restore();

        // Wall shelf on wide view
        if (!narrow) {
          g.fillStyle = '#c9a682';
          roundRectPath(g, W * 0.78, H * 0.19, W * 0.16, 8, 3);
          g.fill();
          // Tiny terracotta plant pot
          g.fillStyle = '#d47c5d';
          g.beginPath();
          g.moveTo(W * 0.81, H * 0.19 - 22);
          g.lineTo(W * 0.81 + 26, H * 0.19 - 22);
          g.lineTo(W * 0.81 + 22, H * 0.19);
          g.lineTo(W * 0.81 + 4, H * 0.19);
          g.closePath();
          g.fill();
          g.fillStyle = '#66a86e';
          for (let i = -1; i <= 1; i++) {
            g.save();
            g.translate(W * 0.81 + 13 + i * 7, H * 0.19 - 28 + Math.abs(i) * 3);
            g.rotate(i * 0.4 + Math.sin(simTime * 1.9 + i) * 0.07);
            g.beginPath();
            g.ellipse(0, 0, 6, 10, 0, 0, Math.PI * 2);
            g.fill();
            g.restore();
          }
          // Little glass jar
          g.fillStyle = 'rgba(206, 236, 240, 0.8)';
          roundRectPath(g, W * 0.88, H * 0.19 - 26, 22, 26, 5);
          g.fill();
          g.strokeStyle = 'rgba(72,102,108,0.45)';
          g.lineWidth = 1.5;
          g.stroke();
          g.fillStyle = '#a88766';
          g.fillRect(W * 0.88 + 2, H * 0.19 - 30, 18, 5);
        }

        // Workbench surface
        const bench = g.createLinearGradient(0, geo.benchY, 0, H);
        bench.addColorStop(0, '#e3be92');
        bench.addColorStop(0.55, '#d5a874');
        bench.addColorStop(1, '#c2905a');
        g.fillStyle = bench;
        g.fillRect(0, geo.benchY, W, H - geo.benchY);

        // Edge bevel line
        g.fillStyle = '#b4804a';
        g.fillRect(0, geo.benchY, W, 5);

        // Wood grain lines
        g.strokeStyle = 'rgba(130, 82, 38, 0.16)';
        g.lineWidth = 1.5;
        for (let i = 1; i <= 5; i++) {
          const gy = geo.benchY + ((H - geo.benchY) * i) / 6;
          g.beginPath();
          g.moveTo(0, gy);
          g.bezierCurveTo(W * 0.3, gy - 4, W * 0.7, gy + 5, W, gy - 2);
          g.stroke();
        }
      }

      function drawCalendar() {
        const { x, y, w, h } = geo.cal;
        g.save();
        // Drop shadow
        g.fillStyle = 'rgba(42, 62, 62, 0.14)';
        roundRectPath(g, x + 3, y + 4, w, h, 8);
        g.fill();

        // Paper body
        g.fillStyle = '#fffdf8';
        roundRectPath(g, x, y, w, h, 8);
        g.fill();
        g.strokeStyle = '#d3c5b2';
        g.lineWidth = 1.5;
        g.stroke();

        // Top coral header band
        const hdrH = Math.max(24, h * 0.28);
        roundRectPath(g, x, y, w, hdrH, 8);
        g.fillStyle = '#e7876f';
        g.fill();
        g.fillRect(x, y + hdrH * 0.55, w, hdrH * 0.45);

        // Rings
        g.fillStyle = '#ffffff';
        g.strokeStyle = '#6c5a52';
        g.lineWidth = 1.5;
        for (const rx of [x + w * 0.22, x + w * 0.78]) {
          g.beginPath();
          g.arc(rx, y + 2, 4.5, 0, Math.PI * 2);
          g.fill();
          g.stroke();
        }

        // Compute displayed checked days
        let totalCells = step === 1 ? 6 : 24;
        let checked = step === 1 ? s1Days : (step === 2 ? s2Days : 24);
        if (spin) {
          const prog = clamp(spin.t / (spin.dur * 0.92), 0, 1);
          const extra = Math.min(6, Math.ceil(prog * 6));
          checked = spin.mode === 1 ? extra : spin.startDays + extra;
        }
        checked = clamp(checked, 0, totalCells);

        // Header text (>= 15px!)
        g.fillStyle = '#ffffff';
        g.font = `700 15px ${FONT_STACK}`;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(`${checked} 天`, x + w / 2, y + hdrH * 0.56);

        // Checkboxes grid
        const padX = Math.max(6, w * 0.06);
        const padY = Math.max(5, h * 0.07);
        const cols = 6;
        const rows = totalCells / 6;
        const gridW = w - padX * 2;
        const gridH = h - hdrH - padY * 2;
        const gap = Math.max(2.5, Math.min(4.5, w * 0.02));
        const cw = (gridW - gap * (cols - 1)) / cols;
        const ch = rows === 1 ? Math.min(gridH * 0.68, cw * 1.15) : (gridH - gap * (rows - 1)) / rows;
        const startY = y + hdrH + padY + (gridH - (rows * ch + (rows - 1) * gap)) / 2;

        for (let i = 0; i < totalCells; i++) {
          const r = Math.floor(i / cols);
          const col = i % cols;
          const bx = x + padX + col * (cw + gap);
          const by = startY + r * (ch + gap);
          const done = i < checked;
          g.fillStyle = done ? '#dff4eb' : '#f2ede5';
          roundRectPath(g, bx, by, cw, ch, 3);
          g.fill();
          g.strokeStyle = done ? '#3fa078' : '#d6cab8';
          g.lineWidth = 1.2;
          g.stroke();

          if (done) {
            g.strokeStyle = '#2b8a63';
            g.lineWidth = Math.max(1.8, Math.min(cw, ch) * 0.16);
            g.lineCap = 'round';
            g.lineJoin = 'round';
            g.beginPath();
            g.moveTo(bx + cw * 0.22, by + ch * 0.52);
            g.lineTo(bx + cw * 0.44, by + ch * 0.74);
            g.lineTo(bx + cw * 0.80, by + ch * 0.28);
            g.stroke();
          }
        }
        g.restore();
      }

      function drawXiaoShan() {
        const { cx, cy, r } = geo.girl;
        const bob = Math.sin(simTime * 2.3) * 1.8;
        const mood = step === 2 ? s2Mood : (step === 3 && phase === 'result' ? 'surprised' : (step === 1 && phase === 'result' ? 'disappointed' : 'happy'));
        const bounce = mood === 'surprised' && !reduceMotion ? -Math.abs(Math.sin(simTime * 5.2)) * 5 : 0;
        const yOff = bob + bounce;

        g.save();
        g.translate(cx, cy + yOff);

        // Clip lower body neatly behind workbench edge
        g.save();
        g.beginPath();
        g.rect(-r * 3, -r * 3, r * 6, (geo.benchY - cy) - yOff + 4);
        g.clip();

        // Back curly hair volume (reddish brown)
        g.fillStyle = '#9c432d';
        const curlsBack = [[-0.85, -0.05, 0.52], [0.85, -0.05, 0.52], [-0.72, 0.48, 0.46], [0.72, 0.48, 0.46], [0, -0.78, 0.56]];
        curlsBack.forEach(([ox, oy, or]) => {
          g.beginPath();
          g.arc(ox * r, oy * r, or * r, 0, Math.PI * 2);
          g.fill();
        });

        // Torso & purple overalls
        const bodyY = r * 0.78;
        // Cream t-shirt sleeves
        g.fillStyle = '#fff0d8';
        roundRectPath(g, -r * 0.88, bodyY, r * 1.76, r * 1.5, r * 0.55);
        g.fill();
        g.strokeStyle = INK;
        g.lineWidth = 1.6;
        g.stroke();

        // Purple denim overalls
        g.fillStyle = '#7e62aa';
        roundRectPath(g, -r * 0.58, bodyY + r * 0.25, r * 1.16, r * 1.4, r * 0.2);
        g.fill();
        // Straps
        g.fillRect(-r * 0.52, bodyY - r * 0.04, r * 0.22, r * 0.5);
        g.fillRect(r * 0.30, bodyY - r * 0.04, r * 0.22, r * 0.5);
        // Brass buttons
        g.fillStyle = '#f4c763';
        g.beginPath();
        g.arc(-r * 0.41, bodyY + r * 0.32, r * 0.08, 0, Math.PI * 2);
        g.arc(r * 0.41, bodyY + r * 0.32, r * 0.08, 0, Math.PI * 2);
        g.fill();
        g.restore();

        // Neck
        g.fillStyle = '#f7cfad';
        g.fillRect(-r * 0.22, r * 0.58, r * 0.44, r * 0.36);

        // Head
        g.fillStyle = '#fcdcc0';
        g.beginPath();
        g.arc(0, 0, r * 0.92, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = INK;
        g.lineWidth = 1.8;
        g.stroke();

        // Front reddish-brown short curls & bangs
        g.fillStyle = '#b45238';
        const curls = [
          [-0.78, -0.45, 0.36], [-0.46, -0.78, 0.40], [0.02, -0.88, 0.42],
          [0.50, -0.75, 0.40], [0.80, -0.40, 0.36],
          [-0.58, -0.58, 0.26], [0.22, -0.68, 0.24], [-0.18, -0.66, 0.22]
        ];
        curls.forEach(([ox, oy, or]) => {
          g.beginPath();
          g.arc(ox * r, oy * r, or * r, 0, Math.PI * 2);
          g.fill();
        });
        // Warm hair highlight arc
        g.strokeStyle = '#d47c5d';
        g.lineWidth = Math.max(2, r * 0.08);
        g.lineCap = 'round';
        g.beginPath();
        g.arc(0, -r * 0.2, r * 0.72, -Math.PI * 0.78, -Math.PI * 0.42);
        g.stroke();

        // Pink cheeks & freckles
        g.fillStyle = 'rgba(242, 136, 122, 0.42)';
        g.beginPath();
        g.ellipse(-r * 0.46, r * 0.22, r * 0.19, r * 0.11, 0, 0, Math.PI * 2);
        g.ellipse(r * 0.46, r * 0.22, r * 0.19, r * 0.11, 0, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#b46244';
        [[-0.44, 0.18], [-0.54, 0.24], [-0.36, 0.26], [0.44, 0.18], [0.54, 0.24], [0.36, 0.26]].forEach(([fx, fy]) => {
          g.beginPath();
          g.arc(fx * r, fy * r, Math.max(1.2, r * 0.042), 0, Math.PI * 2);
          g.fill();
        });

        // Blinking eyes
        const blinkPhase = simTime % 4.1;
        const blinking = !isPoster && blinkPhase > 3.92;
        g.strokeStyle = INK;
        g.fillStyle = INK;
        g.lineWidth = Math.max(1.8, r * 0.075);
        g.lineCap = 'round';
        for (const side of [-1, 1]) {
          const ex = side * r * 0.34;
          const ey = r * 0.02;
          if (blinking) {
            g.beginPath();
            g.moveTo(ex - r * 0.12, ey);
            g.lineTo(ex + r * 0.12, ey);
            g.stroke();
          } else {
            const er = mood === 'surprised' ? r * 0.145 : r * 0.125;
            g.beginPath();
            g.arc(ex, ey, er, 0, Math.PI * 2);
            g.fill();
            g.fillStyle = '#ffffff';
            g.beginPath();
            g.arc(ex - er * 0.3, ey - er * 0.32, er * 0.38, 0, Math.PI * 2);
            g.fill();
            if (mood === 'surprised') {
              g.fillStyle = '#ffd966';
              drawStar(g, ex + er * 0.28, ey + er * 0.24, er * 0.38, 0, 0.95);
            }
            g.fillStyle = INK;
          }
        }

        // Eyebrows & mouth based on mood
        g.strokeStyle = '#7e3a28';
        g.lineWidth = Math.max(1.5, r * 0.06);
        if (mood === 'disappointed') {
          g.beginPath();
          g.moveTo(-r * 0.48, -r * 0.16);
          g.lineTo(-r * 0.22, -r * 0.24);
          g.moveTo(r * 0.48, -r * 0.16);
          g.lineTo(r * 0.22, -r * 0.24);
          g.stroke();
          g.strokeStyle = INK;
          g.beginPath();
          g.arc(0, r * 0.56, r * 0.2, -Math.PI * 0.78, -Math.PI * 0.22);
          g.stroke();
        } else if (mood === 'surprised') {
          g.beginPath();
          g.arc(-r * 0.34, -r * 0.22, r * 0.15, Math.PI * 1.15, Math.PI * 1.85);
          g.stroke();
          g.beginPath();
          g.arc(r * 0.34, -r * 0.22, r * 0.15, Math.PI * 1.15, Math.PI * 1.85);
          g.stroke();
          g.fillStyle = '#df6f64';
          g.beginPath();
          g.ellipse(0, r * 0.44, r * 0.16, r * 0.19, 0, 0, Math.PI * 2);
          g.fill();
          g.strokeStyle = INK;
          g.lineWidth = 1.5;
          g.stroke();
        } else {
          g.strokeStyle = INK;
          g.beginPath();
          g.arc(0, r * 0.32, r * 0.22, Math.PI * 0.15, Math.PI * 0.85);
          g.stroke();
        }

        // Reaction speech bubble
        if (speech.text && (speech.persist || speech.timer > 0)) {
          g.restore();
          g.save();
          g.font = `700 15px ${FONT_STACK}`;
          const maxBW = narrow ? W * 0.56 : W * 0.28;
          const lines = wrapText(g, speech.text, maxBW - 20);
          const textW = Math.max(...lines.map(l => g.measureText(l).width));
          const bw = Math.min(maxBW, textW + 22);
          const lineH = 20;
          const bh = lines.length * lineH + 14;
          const bx = narrow ? Math.max(8, cx - r * 0.9 - bw) : clamp(cx + r * 0.95, 10, W - bw - 10);
          const by = narrow ? clamp(cy - bh * 0.5, 8, geo.benchY - bh - 4) : clamp(cy - r * 1.35, 10, geo.benchY - bh - 12);

          g.fillStyle = 'rgba(40,60,60,0.12)';
          roundRectPath(g, bx + 2, by + 3, bw, bh, 12);
          g.fill();
          g.fillStyle = '#ffffff';
          roundRectPath(g, bx, by, bw, bh, 12);
          g.fill();
          g.strokeStyle = '#1f555c';
          g.lineWidth = 1.8;
          g.stroke();

          // Tail
          g.beginPath();
          if (narrow) {
            g.moveTo(bx + bw, by + bh * 0.52);
            g.lineTo(bx + bw + 9, by + bh * 0.62);
            g.lineTo(bx + bw, by + bh * 0.72);
          } else {
            g.moveTo(bx + 1, by + bh * 0.52);
            g.lineTo(bx - 10, by + bh * 0.68);
            g.lineTo(bx + 6, by + bh * 0.74);
          }
          g.closePath();
          g.fillStyle = '#ffffff';
          g.fill();
          g.strokeStyle = '#1f555c';
          g.lineWidth = 1.8;
          g.stroke();
          // Mask seam
          g.fillStyle = '#ffffff';
          g.fillRect(narrow ? bx + bw - 2 : bx + 1, by + bh * 0.53, 3, bh * 0.2);

          g.fillStyle = '#1f3436';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          lines.forEach((ln, idx) => {
            g.fillText(ln, bx + bw / 2, by + 17 + idx * lineH);
          });
          g.restore();
          return;
        }
        g.restore();
      }

      function drawTumbler() {
        const d = geo.drum;
        const spinning = !!spin;
        const shakeX = spinning && !reduceMotion ? Math.sin(simTime * 46) * 2.1 : 0;
        const shakeY = spinning && !reduceMotion ? Math.cos(simTime * 53) * 1.3 : 0;

        g.save();
        // Contact shadow
        g.fillStyle = 'rgba(55, 36, 18, 0.24)';
        g.beginPath();
        g.ellipse(d.baseX + d.baseW * 0.5, d.baseY + d.baseH + 4, d.baseW * 0.54, 9, 0, 0, Math.PI * 2);
        g.fill();

        // Rubber machine base
        const baseGrad = g.createLinearGradient(d.baseX, d.baseY, d.baseX, d.baseY + d.baseH);
        baseGrad.addColorStop(0, '#3a7079');
        baseGrad.addColorStop(1, '#23474d');
        g.fillStyle = baseGrad;
        roundRectPath(g, d.baseX, d.baseY, d.baseW, d.baseH, 10);
        g.fill();
        g.strokeStyle = '#19353a';
        g.lineWidth = 2;
        g.stroke();

        // Power LED & switch
        g.fillStyle = '#1c3236';
        roundRectPath(g, d.baseX + 14, d.baseY + d.baseH * 0.34, 18, 12, 4);
        g.fill();
        g.fillStyle = spinning ? '#ffbf47' : '#6f9c9d';
        g.beginPath();
        g.arc(d.baseX + d.baseW - 22, d.baseY + d.baseH * 0.5, 5.5, 0, Math.PI * 2);
        g.fill();
        if (spinning) {
          g.fillStyle = 'rgba(255, 200, 75, 0.35)';
          g.beginPath();
          g.arc(d.baseX + d.baseW - 22, d.baseY + d.baseH * 0.5, 11, 0, Math.PI * 2);
          g.fill();
        }

        // Drive rollers
        const rollAngle = spinning ? simTime * 11 : 0;
        for (const rOff of [-d.rx * 0.48, d.rx * 0.48]) {
          g.save();
          g.translate(d.cx + rOff, d.baseY + 2);
          g.rotate(rollAngle);
          g.fillStyle = '#2d3739';
          g.beginPath();
          g.arc(0, 0, 9, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = '#8fa4a7';
          g.fillRect(-2, -6, 4, 4);
          g.restore();
        }

        // Drum cylinder body (lying horizontally!)
        g.save();
        g.translate(d.cx + shakeX, d.cy + shakeY);

        const drumW = d.rx * 1.92;
        const drumH = d.ry * 1.85;
        const dx = -drumW / 2;
        const dy = -drumH / 2;
        const bodyGrad = g.createLinearGradient(0, dy, 0, dy + drumH);
        bodyGrad.addColorStop(0, '#5a6e74');
        bodyGrad.addColorStop(0.28, '#81979d');
        bodyGrad.addColorStop(0.65, '#47595f');
        bodyGrad.addColorStop(1, '#2b393e');
        roundRectPath(g, dx, dy, drumW, drumH, 16);
        g.fillStyle = bodyGrad;
        g.fill();
        g.strokeStyle = '#212e33';
        g.lineWidth = 2;
        g.stroke();

        // Rotating grip ribs on cylinder
        g.save();
        roundRectPath(g, dx + 2, dy + 2, drumW - 4, drumH - 4, 14);
        g.clip();
        const phaseScroll = spinning ? (simTime * 3.8) % 1 : 0;
        g.fillStyle = 'rgba(25, 38, 42, 0.25)';
        for (let k = -1; k < 5; k++) {
          const sy = dy + ((k + phaseScroll) / 4) * drumH;
          g.fillRect(dx, sy, drumW, 5);
        }
        // Cutaway interior window so kids can see stones + water + tumbling!
        const winW = drumW * 0.78;
        const winH = drumH * 0.74;
        roundRectPath(g, -winW / 2, -winH / 2, winW, winH, 10);
        g.fillStyle = '#27383d';
        g.fill();

        g.save();
        roundRectPath(g, -winW / 2, -winH / 2, winW, winH, 10);
        g.clip();

        const hasWater = step === 1 ? s1Water : true;
        const gritIn = step === 2 ? (s2LoadedGrit || (spin ? s2GritUsed.length + 1 : 0)) : 0;
        if (hasWater) {
          const wCol = gritIn > 0 ? mixColor([92, 188, 224], [150, 144, 134], 0.45) : '#6fc4e4';
          g.fillStyle = wCol;
          g.globalAlpha = 0.76;
          const waveAmp = spinning ? 5 : 2;
          g.beginPath();
          g.moveTo(-winW / 2, winH / 2);
          for (let px = -winW / 2; px <= winW / 2; px += 8) {
            const wy = winH * 0.04 + Math.sin(px * 0.09 + simTime * (spinning ? 12 : 2.6)) * waveAmp;
            g.lineTo(px, wy);
          }
          g.lineTo(winW / 2, winH / 2);
          g.closePath();
          g.fill();
          g.globalAlpha = 1;
        }

        // Draw stones inside drum
        const drawDrumStones = step === 1 ? s1Stones.map((s, i) => ({ show: s.inDrum && s.animT >= 1, i, shine: 0 }))
          : (step === 2 && !s2InStrainer ? [0, 1, 2, 3, 4].map(i => ({ show: true, i, shine: s2Shine[i] })) : []);
        const sr = clamp(Math.min(winW, winH) * 0.19, 8.5, 14.5);
        for (const item of drawDrumStones) {
          if (!item.show) continue;
          let sx, sy, rot = 0;
          if (spinning) {
            const ang = simTime * 6.5 + item.i * 1.28;
            sx = Math.cos(ang) * winW * 0.30;
            sy = Math.sin(ang * 1.15) * winH * 0.24 + winH * 0.04;
            rot = ang * 1.2;
          } else {
            sx = (item.i - 2) * (winW * 0.165);
            sy = winH * 0.20 + (item.i % 2 === 0 ? -3 : 3);
            rot = (item.i - 2) * 0.25;
          }
          drawStoneShape(g, sx, sy, sr * 1.04, sr * 0.9, STONE_SPECS[item.i], item.shine, rot);
        }

        // Grit specks swirling inside
        if (gritIn > 0) {
          const gs = GRIT_SPECS[gritIn - 1];
          g.fillStyle = gs.grainColor;
          for (let i = 0; i < 16; i++) {
            const ga = simTime * (spinning ? 8 : 0.7) + i * 2.1;
            const gx = Math.cos(ga * 1.3 + i) * winW * 0.38;
            const gy = spinning ? Math.sin(ga) * winH * 0.32 : winH * 0.16 + (i % 4) * 4;
            g.beginPath();
            g.arc(gx, gy, Math.max(1.2, gs.grainR * 0.65), 0, Math.PI * 2);
            g.fill();
          }
        }
        g.restore();

        // Glass sheen rim on peep window
        roundRectPath(g, -winW / 2, -winH / 2, winW, winH, 10);
        g.strokeStyle = 'rgba(220, 240, 244, 0.52)';
        g.lineWidth = 2;
        g.stroke();
        g.restore();

        // Hinged orange lid on top
        const lidW = drumW * 0.66;
        const lidH = 12;
        g.save();
        g.translate(-lidW / 2, dy + 2);
        g.rotate(-lidOpen * 0.58);
        g.fillStyle = '#eb8c6d';
        roundRectPath(g, 0, -lidH, lidW, lidH, 6);
        g.fill();
        g.strokeStyle = '#733827';
        g.lineWidth = 1.6;
        g.stroke();
        // Lid knob
        g.fillStyle = '#d46d51';
        roundRectPath(g, lidW * 0.36, -lidH - 7, lidW * 0.28, 8, 3);
        g.fill();
        g.stroke();
        g.restore();

        // Label on drum left/right band when idle
        g.restore();
        g.restore();
      }

      function drawSinkAndStrainer() {
        const sk = geo.sink;
        g.save();
        // Sink basin rim recessed on bench
        g.fillStyle = '#9aaeb3';
        roundRectPath(g, sk.x, sk.y + sk.h * 0.42, sk.w, sk.h * 0.58, 12);
        g.fill();
        g.strokeStyle = '#4c6268';
        g.lineWidth = 2;
        g.stroke();

        // Inner water pool
        g.fillStyle = '#536c73';
        roundRectPath(g, sk.x + 8, sk.y + sk.h * 0.49, sk.w - 16, sk.h * 0.44, 9);
        g.fill();
        g.fillStyle = 'rgba(130, 212, 236, 0.42)';
        roundRectPath(g, sk.x + 12, sk.y + sk.h * 0.62, sk.w - 24, sk.h * 0.27, 7);
        g.fill();

        // Curved goose-neck faucet
        g.strokeStyle = '#b4c5c9';
        g.lineWidth = narrow ? 8 : 10;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(sk.faucetX, sk.y + sk.h * 0.48);
        g.lineTo(sk.faucetX, sk.faucetY + 18);
        g.quadraticCurveTo(sk.faucetX, sk.faucetY - 10, sk.cx + sk.sw * 0.14, sk.faucetY + 4);
        g.stroke();
        g.strokeStyle = '#5f767c';
        g.lineWidth = 2;
        g.stroke();

        // Blue handle
        g.fillStyle = '#4b9ec2';
        roundRectPath(g, sk.faucetX - 10, sk.y + sk.h * 0.31, 14, 7, 3);
        g.fill();

        // Mesh strainer basket resting over basin
        const bx = sk.cx - sk.sw / 2;
        const by = sk.cy;
        const bw = sk.sw;
        const bh = sk.sh;
        g.fillStyle = '#eef2f3';
        g.beginPath();
        g.moveTo(bx, by);
        g.lineTo(bx + bw, by);
        g.lineTo(bx + bw * 0.86, by + bh);
        g.lineTo(bx + bw * 0.14, by + bh);
        g.closePath();
        g.fill();
        g.strokeStyle = '#5f747a';
        g.lineWidth = 2;
        g.stroke();

        // Mesh pattern
        g.strokeStyle = 'rgba(95, 116, 122, 0.32)';
        g.lineWidth = 1;
        for (let i = 1; i <= 4; i++) {
          const lx = bx + (bw * i) / 5;
          g.beginPath();
          g.moveTo(lx, by + 3);
          g.lineTo(lerp(bx + bw * 0.14, bx + bw * 0.86, i / 5), by + bh - 3);
          g.stroke();
        }
        g.beginPath();
        g.moveTo(bx + 6, by + bh * 0.42);
        g.lineTo(bx + bw - 6, by + bh * 0.42);
        g.moveTo(bx + 12, by + bh * 0.74);
        g.lineTo(bx + bw - 12, by + bh * 0.74);
        g.stroke();

        // Strainer handle
        g.fillStyle = '#eb8c6d';
        roundRectPath(g, bx + bw - 4, by - 4, narrow ? 16 : 24, 9, 4);
        g.fill();
        g.strokeStyle = '#733827';
        g.lineWidth = 1.4;
        g.stroke();

        // Water stream during rinse animation
        if (rinse) {
          const streamX = sk.cx + sk.sw * 0.12;
          g.fillStyle = 'rgba(110, 210, 240, 0.78)';
          const sw = 7 + Math.sin(simTime * 28) * 1.8;
          g.fillRect(streamX - sw / 2, sk.faucetY + 5, sw, by + bh * 0.55 - sk.faucetY);
          // Splash rings
          g.strokeStyle = 'rgba(255,255,255,0.85)';
          g.lineWidth = 2;
          const rRing = 8 + ((simTime * 42) % 16);
          g.beginPath();
          g.ellipse(streamX, by + bh * 0.42, rRing, rRing * 0.35, 0, 0, Math.PI * 2);
          g.stroke();
        }

        // Draw stones resting in strainer (Step 2)
        if (step === 2 && (s2InStrainer || rinse)) {
          const sr = clamp(bw * 0.135, 9, 14);
          const slots = [
            [-0.28, 0.34], [0, 0.28], [0.28, 0.34],
            [-0.15, 0.64], [0.16, 0.64]
          ];
          slots.forEach(([ox, oy], i) => {
            const p = rinse ? easeOut(clamp(rinse.t / 0.35, 0, 1)) : 1;
            const startX = geo.drum.cx;
            const startY = geo.drum.cy;
            const tx = sk.cx + ox * bw;
            const ty = by + oy * bh;
            const x = lerp(startX, tx, p);
            const y = lerp(startY, ty, p) - Math.sin(p * Math.PI) * 55;
            drawStoneShape(g, x, y, sr * 1.08, sr * 0.9, STONE_SPECS[i], s2Shine[i], (i - 2) * 0.22);
            if (s2Shine[i] >= 3) {
              const tw = (Math.sin(simTime * 4.5 + i * 1.4) + 1) * 0.5;
              g.fillStyle = '#fff5bd';
              drawStar(g, x + sr * 0.55, y - sr * 0.55, 5 + tw * 3.5, simTime * 0.8, 0.55 + tw * 0.45);
            }
          });
        }

        // Strainer rim highlight
        g.strokeStyle = '#3c4e54';
        g.lineWidth = 2.6;
        g.beginPath();
        g.moveTo(bx - 2, by);
        g.lineTo(bx + bw + 2, by);
        g.stroke();
        g.restore();
      }

      function drawWaterPour() {
        if (waterPourT < 0) return;
        const p = clamp(waterPourT / 0.85, 0, 1);
        const cx = geo.drum.cx;
        const cy = geo.drum.cy - geo.drum.ry * 0.6;
        g.save();
        g.globalAlpha = Math.sin(p * Math.PI);
        // Cute pitcher
        g.save();
        g.translate(cx + 38, cy - 38);
        g.rotate(-0.75);
        g.fillStyle = '#6ec2e0';
        roundRectPath(g, -18, -16, 36, 32, 6);
        g.fill();
        g.strokeStyle = '#1f555c';
        g.lineWidth = 2;
        g.stroke();
        g.restore();
        // Water arc
        g.strokeStyle = 'rgba(110, 212, 244, 0.88)';
        g.lineWidth = 9;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(cx + 22, cy - 30);
        g.quadraticCurveTo(cx + 4, cy - 8, cx, cy + 28);
        g.stroke();
        g.restore();
      }

      function drawGritPacket(rect, spec, used, loaded, isDragging, tilt = 0) {
        const { x, y, w, h } = rect;
        g.save();
        g.translate(x + w / 2, y + h / 2);
        g.rotate(tilt);

        const hw = w / 2;
        const hh = h / 2;

        // Shadow
        if (!used) {
          g.fillStyle = 'rgba(55, 36, 18, 0.22)';
          roundRectPath(g, -hw + 2, -hh + 4, w, h, 8);
          g.fill();
        }

        g.globalAlpha = used ? 0.42 : 1;
        // Packet body
        roundRectPath(g, -hw, -hh, w, h, 8);
        g.fillStyle = used ? '#dedad3' : spec.tint;
        g.fill();
        g.strokeStyle = used ? '#8c867e' : spec.stripe;
        g.lineWidth = isDragging || loaded ? 3 : 2;
        g.stroke();

        // Top stripe band
        roundRectPath(g, -hw, -hh, w, Math.max(24, h * 0.34), 8);
        g.fillStyle = used ? '#aaa39b' : spec.stripe;
        g.fill();
        g.fillRect(-hw, -hh + Math.max(12, h * 0.18), w, Math.max(12, h * 0.16));

        // Torn top crease when empty
        if (used) {
          g.strokeStyle = '#6f6962';
          g.lineWidth = 1.6;
          g.beginPath();
          g.moveTo(-hw + 5, -hh + 5);
          g.lineTo(-hw + w * 0.28, -hh + 10);
          g.lineTo(-hw + w * 0.55, -hh + 4);
          g.lineTo(-hw + w * 0.82, -hh + 10);
          g.lineTo(hw - 5, -hh + 5);
          g.stroke();
        }

        // Big legible label (>= 15px guaranteed even at 320px!)
        g.fillStyle = '#ffffff';
        g.font = `800 ${narrow ? 16 : 18}px ${FONT_STACK}`;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(spec.label, 0, -hh + Math.max(13, h * 0.18));

        // Granule preview window
        const winW = w * 0.72;
        const winH = h * 0.42;
        const winY = -hh + h * 0.45;
        roundRectPath(g, -winW / 2, winY, winW, winH, 6);
        g.fillStyle = used ? '#f0ece6' : '#ffffff';
        g.fill();
        g.strokeStyle = 'rgba(70,60,55,0.25)';
        g.lineWidth = 1.2;
        g.stroke();

        if (!used) {
          g.fillStyle = spec.grainColor;
          for (let i = 0; i < spec.count; i++) {
            const px = ((i * 37) % 100) / 100 - 0.5;
            const py = ((i * 53) % 100) / 100 - 0.5;
            g.beginPath();
            g.arc(px * winW * 0.78, winY + winH / 2 + py * winH * 0.68, spec.grainR, 0, Math.PI * 2);
            g.fill();
          }
        } else {
          // Small checkmark inside empty bag
          g.strokeStyle = '#5e7376';
          g.lineWidth = 2.6;
          g.lineCap = 'round';
          g.lineJoin = 'round';
          g.beginPath();
          g.moveTo(-9, winY + winH * 0.52);
          g.lineTo(-2, winY + winH * 0.72);
          g.lineTo(10, winY + winH * 0.30);
          g.stroke();
        }
        g.restore();
      }

      function drawStep1Scene() {
        drawTumbler();
        drawSinkAndStrainer();
        drawWaterPour();

        // Subtle wooden tray under bench stones
        const p0 = geo.s1Pos[0];
        const p4 = geo.s1Pos[4];
        const trayX = p0.x - p0.rx - 14;
        const trayW = p4.x - p0.x + p0.rx * 2 + 28;
        const trayY = p0.y - p0.ry - 8;
        const trayH = p0.ry * 2 + 22;
        g.fillStyle = 'rgba(65, 42, 20, 0.16)';
        roundRectPath(g, trayX, trayY, trayW, trayH, 12);
        g.fill();
        g.strokeStyle = 'rgba(110, 72, 38, 0.25)';
        g.lineWidth = 1.5;
        g.stroke();

        // Stones outside drum (plus animating flying stones)
        for (let i = 0; i < 5; i++) {
          const st = s1Stones[i];
          if (st.inDrum && st.animT >= 1) continue;
          if (drag && drag.kind === 'stone' && drag.index === i) continue;
          let x = geo.s1Pos[i].x;
          let y = geo.s1Pos[i].y;
          if (st.inDrum && st.animT < 1) {
            const p = easeOut(st.animT);
            x = lerp(st.sx, geo.drum.cx, p);
            y = lerp(st.sy, geo.drum.cy - 4, p) - Math.sin(p * Math.PI) * 56;
          }
          g.fillStyle = 'rgba(55, 36, 18, 0.22)';
          g.beginPath();
          g.ellipse(x, y + geo.s1Pos[i].ry * 0.88, geo.s1Pos[i].rx * 0.85, 5, 0, 0, Math.PI * 2);
          g.fill();
          drawStoneShape(g, x, y, geo.s1Pos[i].rx, geo.s1Pos[i].ry, STONE_SPECS[i], 0, (i - 2) * 0.12);
        }

        // Highlight drop target around drum when dragging stone
        if (drag && drag.kind === 'stone') {
          g.save();
          g.strokeStyle = '#1f555c';
          g.setLineDash([7, 5]);
          g.lineWidth = 2.5;
          roundRectPath(g, geo.drum.cx - geo.drum.rx * 1.08, geo.drum.cy - geo.drum.ry * 1.08, geo.drum.rx * 2.16, geo.drum.ry * 2.16, 18);
          g.stroke();
          g.restore();

          const sp = geo.s1Pos[drag.index];
          drawStoneShape(g, drag.x, drag.y, sp.rx * 1.08, sp.ry * 1.08, STONE_SPECS[drag.index], 0, -0.1);
        }

        // Show subtle stone count when in act phase and stones remain
        if (phase === 'act' && !spin && getStonesInDrumCount() < 5) {
          g.fillStyle = 'rgba(255,255,255,0.88)';
          roundRectPath(g, geo.drum.cx - 32, geo.drum.cy + geo.drum.ry * 1.1 + 2, 64, 24, 10);
          g.fill();
          g.fillStyle = '#1f555c';
          g.font = `700 15px ${FONT_STACK}`;
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText(`${getStonesInDrumCount()} / 5`, geo.drum.cx, geo.drum.cy + geo.drum.ry * 1.1 + 14);
        }
      }

      function drawStep2Scene() {
        drawTumbler();
        drawSinkAndStrainer();

        // Draw highlight ring around drum when dragging grit
        if (drag && drag.kind === 'grit') {
          g.save();
          g.strokeStyle = '#1f555c';
          g.setLineDash([7, 5]);
          g.lineWidth = 2.5;
          roundRectPath(g, geo.drum.cx - geo.drum.rx * 1.08, geo.drum.cy - geo.drum.ry * 1.08, geo.drum.rx * 2.16, geo.drum.ry * 2.16, 18);
          g.stroke();
          g.restore();
        }

        // Draw 4 grit packets on workbench
        geo.gritRects.forEach((rect, idx) => {
          const id = idx + 1;
          if (drag && drag.kind === 'grit' && drag.id === id) return;
          if (gritPour && gritPour.id === id) return;
          const used = s2GritUsed.includes(id);
          const loaded = s2LoadedGrit === id;
          let drawRect = rect;
          let tilt = 0;
          if (gritReject && gritReject.id === id) {
            const p = gritReject.t / gritReject.dur;
            const wob = Math.sin(p * Math.PI * 5) * (1 - p) * (reduceMotion ? 0.04 : 0.2);
            const hop = -Math.sin(p * Math.PI) * 28;
            drawRect = { ...rect, y: rect.y + hop };
            tilt = wob;
          }
          // Subtle glow cue on the next correct bag during act phase
          if (phase === 'act' && !isBusy() && s2LoadedGrit === 0 && id === s2GritUsed.length + 1) {
            g.save();
            g.strokeStyle = `rgba(31, 85, 92, ${0.28 + Math.sin(simTime * 4) * 0.16})`;
            g.lineWidth = 3;
            roundRectPath(g, drawRect.x - 4, drawRect.y - 4, drawRect.w + 8, drawRect.h + 8, 11);
            g.stroke();
            g.restore();
          }
          drawGritPacket(drawRect, GRIT_SPECS[idx], used, loaded, false, tilt);
        });

        // Pouring grit packet animation
        if (gritPour) {
          const p = clamp(gritPour.t / gritPour.dur, 0, 1);
          const idx = gritPour.id - 1;
          const base = geo.gritRects[idx];
          const px = lerp(base.x, geo.drum.cx + 12, easeOut(clamp(p * 2.2, 0, 1)));
          const py = lerp(base.y, geo.drum.cy - geo.drum.ry - base.h * 0.45, easeOut(clamp(p * 2.2, 0, 1)));
          const tilt = -Math.sin(clamp((p - 0.15) / 0.7, 0, 1) * Math.PI) * 1.15;
          drawGritPacket({ x: px, y: py, w: base.w * 0.9, h: base.h * 0.9 }, GRIT_SPECS[idx], false, true, true, tilt);

          if (p > 0.2 && p < 0.85) {
            g.fillStyle = GRIT_SPECS[idx].grainColor;
            for (let k = 0; k < 14; k++) {
              const dropT = ((p * 6 + k * 0.21) % 1);
              const gx = geo.drum.cx + (Math.sin(k * 9) * 12);
              const gy = geo.drum.cy - geo.drum.ry * 0.72 + dropT * geo.drum.ry * 0.9;
              g.beginPath();
              g.arc(gx, gy, Math.max(1.8, GRIT_SPECS[idx].grainR), 0, Math.PI * 2);
              g.fill();
            }
          }
        }

        // Dragging grit packet on top
        if (drag && drag.kind === 'grit') {
          const rect = geo.gritRects[drag.id - 1];
          drawGritPacket({ x: drag.x - rect.w / 2, y: drag.y - rect.h / 2, w: rect.w, h: rect.h }, GRIT_SPECS[drag.id - 1], false, false, true, -0.08);
        }
      }

      function drawStep3Scene() {
        // Comparison linen cloth across workbench
        const clothX = narrow ? 10 : W * 0.035;
        const clothY = geo.benchY + 6;
        const clothW = narrow ? W - 20 : W * 0.93;
        const clothH = H - clothY - 10;

        g.save();
        g.fillStyle = 'rgba(255, 252, 245, 0.88)';
        roundRectPath(g, clothX, clothY, clothW, clothH, 14);
        g.fill();
        g.strokeStyle = '#d8cbb8';
        g.lineWidth = 2;
        g.stroke();

        // Center divider
        g.strokeStyle = '#c4d2d3';
        g.setLineDash([6, 6]);
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(W / 2, clothY + 12);
        g.lineTo(W / 2, clothY + clothH - 12);
        g.stroke();
        g.setLineDash([]);

        // Labels (>= 15px!)
        const labelFont = `800 ${narrow ? 16 : 18}px ${FONT_STACK}`;
        g.font = labelFont;
        g.textAlign = 'center';
        g.textBaseline = 'top';
        g.fillStyle = '#6c625a';
        g.fillText('還沒磨', geo.s3LeftCx, clothY + 8);
        g.fillStyle = '#1f555c';
        g.fillText('磨好了', geo.s3RightCx, clothY + 8);

        // Soft sparkle bed on right side
        if (!reduceMotion) {
          g.fillStyle = 'rgba(255, 232, 150, 0.16)';
          g.beginPath();
          g.ellipse(geo.s3RightCx, clothY + clothH * 0.56, clothW * 0.22, clothH * 0.34, 0, 0, Math.PI * 2);
          g.fill();
        }

        // Left rough stones (shine 0)
        for (let i = 0; i < 5; i++) {
          const s = geo.s3Left[i];
          const sk = s3StoneShake[i] > 0 && !reduceMotion ? Math.sin(simTime * 68 + i) * 3.5 * s3StoneShake[i] : 0;
          g.fillStyle = 'rgba(55, 36, 18, 0.2)';
          g.beginPath();
          g.ellipse(s.x, s.y + s.ry * 0.88, s.rx * 0.85, 5, 0, 0, Math.PI * 2);
          g.fill();
          drawStoneShape(g, s.x, s.y, s.rx, s.ry, STONE_SPECS[i], 0, (i - 2) * 0.15, sk, 0);
        }

        // Right polished stones (shine 4)
        for (let i = 0; i < 5; i++) {
          const s = geo.s3Right[i];
          const glow = s3SmoothGlow[i];
          if (glow > 0.05) {
            g.fillStyle = `rgba(255, 244, 178, ${glow * 0.55})`;
            g.beginPath();
            g.arc(s.x, s.y, Math.max(s.rx, s.ry) * 1.45, 0, Math.PI * 2);
            g.fill();
          }
          g.fillStyle = 'rgba(55, 36, 18, 0.18)';
          g.beginPath();
          g.ellipse(s.x, s.y + s.ry * 0.88, s.rx * 0.82, 5, 0, 0, Math.PI * 2);
          g.fill();
          drawStoneShape(g, s.x, s.y, s.rx, s.ry, STONE_SPECS[i], 4, (i - 2) * -0.14);
          const tw = (Math.sin(simTime * 3.8 + i * 1.3) + 1) * 0.5;
          g.fillStyle = '#fff5bd';
          drawStar(g, s.x + s.rx * 0.62, s.y - s.ry * 0.58, 4.5 + tw * 3.5, simTime * 0.6, 0.5 + tw * 0.5);
        }

        // Bottom badges once rubbed
        g.font = `700 15px ${FONT_STACK}`;
        g.textBaseline = 'middle';
        if (s3RubRough >= 1 || phase === 'result') {
          g.fillStyle = '#6c625a';
          g.fillText('✓ 粗糙', geo.s3LeftCx, clothY + clothH - 14);
        }
        if (s3RubSmooth >= 1 || phase === 'result') {
          g.fillStyle = '#1f555c';
          g.fillText('✓ 光滑', geo.s3RightCx, clothY + clothH - 14);
        }

        // Demo rubbing finger icon
        if (s3Demo) {
          const p = clamp(s3Demo.t / s3Demo.dur, 0, 1);
          let fx, fy;
          if (p < 0.5) {
            const q = p * 2;
            const idx = Math.min(4, Math.floor(q * 5));
            const next = Math.min(4, idx + 1);
            const t = (q * 5) - idx;
            fx = lerp(geo.s3Left[idx].x, geo.s3Left[next].x, t);
            fy = lerp(geo.s3Left[idx].y, geo.s3Left[next].y, t);
          } else {
            const q = (p - 0.5) * 2;
            const idx = Math.min(4, Math.floor(q * 5));
            const next = Math.min(4, idx + 1);
            const t = (q * 5) - idx;
            fx = lerp(geo.s3Right[idx].x, geo.s3Right[next].x, t);
            fy = lerp(geo.s3Right[idx].y, geo.s3Right[next].y, t);
          }
          g.font = `30px ${FONT_STACK}`;
          g.textAlign = 'center';
          g.textBaseline = 'top';
          g.fillText('👆', fx, fy + 4);
        }

        // Necklace finale animation in Result phase!
        if (phase === 'result') {
          const nt = easeOut(clamp(s3NecklaceT / 1.15, 0, 1));
          const swing = Math.sin(simTime * 2.1) * (reduceMotion ? 0 : 0.08 * nt);
          const nx = W * 0.5;
          const topY = lerp(geo.benchY - 30, H * 0.12, nt);
          const pendantY = topY + (narrow ? 120 : 148) * nt;
          const glowR = (narrow ? 56 : 74) * nt;

          g.save();
          // Soft celebratory aura
          const aura = g.createRadialGradient(nx, pendantY, 6, nx, pendantY, glowR);
          aura.addColorStop(0, 'rgba(255, 240, 180, 0.85)');
          aura.addColorStop(0.5, 'rgba(242, 162, 138, 0.35)');
          aura.addColorStop(1, 'rgba(255, 240, 180, 0)');
          g.fillStyle = aura;
          g.beginPath();
          g.arc(nx, pendantY, glowR, 0, Math.PI * 2);
          g.fill();

          // Swinging braided cord + gem pendant
          g.translate(nx, topY);
          g.rotate(swing);
          g.strokeStyle = '#7e4f2d';
          g.lineWidth = 4;
          g.beginPath();
          g.moveTo(-42 * nt, 0);
          g.quadraticCurveTo(-24 * nt, (pendantY - topY) * 0.9, 0, pendantY - topY - 18);
          g.quadraticCurveTo(24 * nt, (pendantY - topY) * 0.9, 42 * nt, 0);
          g.stroke();

          // Little golden cord clasp/bail
          g.fillStyle = '#f2c14e';
          g.strokeStyle = '#8a6212';
          g.lineWidth = 1.6;
          roundRectPath(g, -6, pendantY - topY - 24, 12, 12, 4);
          g.fill();
          g.stroke();

          // Hero shiny red stone pendant
          const pr = (narrow ? 22 : 29) * lerp(0.7, 1.05, nt);
          drawStoneShape(g, 0, pendantY - topY + pr * 0.15, pr * 1.02, pr * 1.08, STONE_SPECS[0], 4, 0);

          // Twinkling stars around necklace
          for (let k = 0; k < 5; k++) {
            const ang = k * 1.25 + simTime * 0.8;
            const sr = pr * 1.55;
            const alpha = 0.55 + 0.45 * Math.sin(simTime * 4 + k);
            g.fillStyle = k % 2 === 0 ? '#ffe57f' : '#ffffff';
            drawStar(g, Math.cos(ang) * sr, pendantY - topY + Math.sin(ang) * sr * 0.85, 7 + (k % 2) * 3, simTime, alpha * nt);
          }
          g.restore();
        }
        g.restore();
      }

      function drawParticles() {
        for (const p of particles) {
          const alpha = clamp(1 - p.life / p.max, 0, 1);
          if (p.kind === 'star') {
            g.fillStyle = p.color;
            drawStar(g, p.x, p.y, p.r, p.rot + p.life * 2, alpha);
          } else {
            g.save();
            g.globalAlpha = alpha;
            g.fillStyle = p.color;
            g.beginPath();
            g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            g.fill();
            g.restore();
          }
        }
      }

      function render() {
        g.clearRect(0, 0, W, H);
        drawBackground();
        drawCalendar();
        drawXiaoShan();
        if (step === 1) drawStep1Scene();
        else if (step === 2) drawStep2Scene();
        else drawStep3Scene();
        drawParticles();
      }

      // --- Fixed tick loop via ctx.onTick ---
      function computeDt(arg) {
        if (typeof arg === 'number' && arg > 0) {
          if (arg < 1) return Math.min(0.05, arg);
          if (arg < 200) return Math.min(0.05, arg / 1000);
          if (prevTickTs) {
            const d = (arg - prevTickTs) / 1000;
            prevTickTs = arg;
            return Math.min(0.05, Math.max(0, d));
          }
          prevTickTs = arg;
          return 0.016;
        }
        const now = performance.now();
        const d = prevTickTs ? (now - prevTickTs) / 1000 : 0.016;
        prevTickTs = now;
        return Math.min(0.05, Math.max(0, d));
      }

      function tick(arg) {
        if (destroyed) return;
        const dt = computeDt(arg);
        if (!isPoster) simTime += dt;

        // Ambient clouds
        if (!isPoster) {
          for (const cl of clouds) {
            cl.x += cl.spd * dt;
            if (cl.x > 1.25) cl.x = -0.25;
          }
        }

        // Speech timer
        if (speech.timer > 0 && !speech.persist) {
          speech.timer = Math.max(0, speech.timer - dt);
          if (speech.timer === 0) speech.text = '';
        }

        // Particles update
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.life += dt;
          if (p.life >= p.max) {
            particles.splice(i, 1);
            continue;
          }
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.kind === 'water' || p.kind === 'dust') p.vy += 150 * dt;
        }

        // Stone fly animations (Step 1)
        for (const st of s1Stones) {
          if (st.inDrum && st.animT < 1) st.animT = Math.min(1, st.animT + dt * 2.4);
        }

        // Lid open/close target
        const wantLid = spin ? 0 : 1;
        lidOpen = lerp(lidOpen, wantLid, clamp(dt * 8, 0, 1));

        // Water pour
        if (waterPourT >= 0) {
          waterPourT += dt;
          if (waterPourT > 0.85) waterPourT = -1;
        }

        // Grit reject spring
        if (gritReject) {
          gritReject.t += dt;
          if (gritReject.t >= gritReject.dur) gritReject = null;
        }

        // Grit pour animation
        if (gritPour) {
          gritPour.t += dt;
          if (gritPour.t >= gritPour.dur) {
            s2LoadedGrit = gritPour.id;
            gritPour = null;
            spawnParticles(geo.drum.cx, geo.drum.cy - 4, 'star', 7);
            syncUI();
            if (s2AutoSpinAfterPour) {
              s2AutoSpinAfterPour = false;
              startSpin(2);
            }
          }
        }

        // Step 1 Demo sequence
        if (s1Demo && step === 1) {
          s1Demo.timer += dt;
          const nextIdx = s1Stones.findIndex(s => !s.inDrum);
          if (nextIdx >= 0 && s1Demo.timer > 0.24) {
            s1Demo.timer = 0;
            const prev = s1Demo;
            s1Demo = null;
            dropStoneInDrum(nextIdx);
            s1Demo = prev;
          } else if (nextIdx < 0 && !s1Water && s1Demo.timer > 0.45) {
            s1Demo.timer = 0;
            const prev = s1Demo;
            s1Demo = null;
            addWater();
            s1Demo = prev;
          } else if (nextIdx < 0 && s1Water && s1Demo.timer > 0.95) {
            s1Demo = null;
            startSpin(1);
          }
        }

        // Spin tumbler simulation
        if (spin) {
          spin.t += dt;
          const prog = clamp(spin.t / (spin.dur * 0.92), 0, 1);
          const ticked = Math.min(6, Math.ceil(prog * 6));
          if (ticked > spin.lastTick) {
            spin.lastTick = ticked;
            sfx.tick();
          }
          if (spin.t - spin.lastRumble > 0.24) {
            spin.lastRumble = spin.t;
            sfx.rumble();
          }
          if (spin.t >= spin.dur) {
            const doneMode = spin.mode;
            spin = null;
            if (doneMode === 1) {
              s1Days = 6;
              phase = 'result';
              sfx.ding();
              syncUI();
            } else {
              s2Days = Math.min(24, s2Days + 6);
              s2InStrainer = true;
              rinse = { t: 0, dur: 1.25, applied: false };
              sfx.water();
              syncUI();
            }
          }
        }

        // Strainer rinse animation (Step 2)
        if (rinse) {
          rinse.t += dt;
          if (!rinse.applied && rinse.t >= 0.42) {
            rinse.applied = true;
            const usedId = s2LoadedGrit || (s2GritUsed.length + 1);
            if (!s2GritUsed.includes(usedId)) s2GritUsed.push(usedId);
            s2LoadedGrit = 0;
            s2Shine = s2Shine.map(v => Math.min(4, v + 1));
            spawnParticles(geo.sink.cx, geo.sink.cy + geo.sink.sh * 0.35, 'star', 12);
            if (s2GritUsed.length === 1) {
              s2Mood = 'disappointed';
              setSpeech('好像還沒有太大的改變呢', true);
            } else if (s2GritUsed.length === 2 || s2GritUsed.length === 3) {
              s2Mood = 'happy';
              setSpeech('現在看起來比較光滑了', true);
              sfx.ding();
            } else {
              s2Mood = 'surprised';
              setSpeech('哇！閃閃發亮呢！', true);
              sfx.ding();
            }
          }
          if (rinse.t >= rinse.dur) {
            rinse = null;
            if (s2GritUsed.length >= 4) {
              phase = 'result';
              spawnParticles(geo.sink.cx, geo.sink.cy, 'star', 18);
            }
            syncUI();
          }
        }

        // Step 3 smoothing glows / shakes
        for (let i = 0; i < 5; i++) {
          s3StoneShake[i] = Math.max(0, s3StoneShake[i] - dt * 3.2);
          s3SmoothGlow[i] = Math.max(0, s3SmoothGlow[i] - dt * 2.2);
        }

        // Step 3 Demo rub
        if (s3Demo && step === 3) {
          s3Demo.t += dt;
          const p = clamp(s3Demo.t / s3Demo.dur, 0, 1);
          let fx, fy;
          if (p < 0.5) {
            const q = p * 2;
            const idx = Math.min(4, Math.floor(q * 5));
            const next = Math.min(4, idx + 1);
            const t = (q * 5) - idx;
            fx = lerp(geo.s3Left[idx].x, geo.s3Left[next].x, t);
            fy = lerp(geo.s3Left[idx].y, geo.s3Left[next].y, t);
          } else {
            const q = (p - 0.5) * 2;
            const idx = Math.min(4, Math.floor(q * 5));
            const next = Math.min(4, idx + 1);
            const t = (q * 5) - idx;
            fx = lerp(geo.s3Right[idx].x, geo.s3Right[next].x, t);
            fy = lerp(geo.s3Right[idx].y, geo.s3Right[next].y, t);
          }
          checkRubAt(fx, fy, 16);
          if (s3Demo.t >= s3Demo.dur) {
            s3Demo = null;
            s3RubRough = 1;
            s3RubSmooth = 1;
            s3WaitResult = 0.08;
          }
        }

        if (s3WaitResult >= 0 && step === 3 && phase === 'act') {
          s3WaitResult -= dt;
          if (s3WaitResult <= 0) {
            s3WaitResult = -1;
            phase = 'result';
            s3NecklaceT = 0;
            sfx.ding();
            spawnParticles(W * 0.5, H * 0.45, 'star', 20);
            syncUI();
          }
        }

        if (step === 3 && phase === 'result') {
          s3NecklaceT += dt;
        }

        render();
      }

      // --- Pointer interaction ---
      function canvasPos(e) {
        const rect = canvas.getBoundingClientRect();
        return { x: e.clientX - rect.left, y: e.clientY - rect.top };
      }

      function hitDrum(x, y) {
        const d = geo.drum;
        return x >= d.cx - d.rx * 1.15 && x <= d.cx + d.rx * 1.15 && y >= d.cy - d.ry * 1.25 && y <= d.cy + d.ry * 1.25;
      }

      const evOpts = ctx?.signal ? { signal: ctx.signal } : undefined;

      canvas.addEventListener('pointerdown', (e) => {
        if (phase !== 'act' || isBusy()) return;
        const { x, y } = canvasPos(e);
        if (step === 1) {
          for (let i = 0; i < 5; i++) {
            if (s1Stones[i].inDrum) continue;
            const p = geo.s1Pos[i];
            if (Math.hypot(x - p.x, y - p.y) < Math.max(p.rx, p.ry) + 12) {
              drag = { kind: 'stone', index: i, x, y, startX: x, startY: y, moved: false };
              canvas.classList.add('is-dragging');
              try { canvas.setPointerCapture(e.pointerId); } catch {}
              e.preventDefault();
              return;
            }
          }
        } else if (step === 2) {
          for (let i = 0; i < 4; i++) {
            const id = i + 1;
            if (s2GritUsed.includes(id)) continue;
            const r = geo.gritRects[i];
            if (x >= r.x - 4 && x <= r.x + r.w + 4 && y >= r.y - 4 && y <= r.y + r.h + 4) {
              drag = { kind: 'grit', id, x, y, startX: x, startY: y, moved: false };
              canvas.classList.add('is-dragging');
              try { canvas.setPointerCapture(e.pointerId); } catch {}
              e.preventDefault();
              return;
            }
          }
        } else if (step === 3) {
          drag = { kind: 'rub', x, y, startX: x, startY: y, moved: false };
          canvas.classList.add('is-dragging');
          checkRubAt(x, y, 12);
          try { canvas.setPointerCapture(e.pointerId); } catch {}
          e.preventDefault();
        }
      }, evOpts);

      canvas.addEventListener('pointermove', (e) => {
        if (!drag) return;
        const { x, y } = canvasPos(e);
        const dist = Math.hypot(x - drag.x, y - drag.y);
        if (Math.hypot(x - drag.startX, y - drag.startY) > 10) drag.moved = true;
        drag.x = x;
        drag.y = y;
        if (drag.kind === 'rub') checkRubAt(x, y, dist);
        e.preventDefault();
      }, evOpts);

      function endDrag(e) {
        if (!drag) return;
        const cur = drag;
        drag = null;
        canvas.classList.remove('is-dragging');
        if (e && e.pointerId !== undefined) {
          try { canvas.releasePointerCapture(e.pointerId); } catch {}
        }
        if (cur.kind === 'stone') {
          if (hitDrum(cur.x, cur.y) || !cur.moved) dropStoneInDrum(cur.index);
        } else if (cur.kind === 'grit') {
          if (hitDrum(cur.x, cur.y) || !cur.moved) tryLoadGrit(cur.id, false);
        }
      }

      canvas.addEventListener('pointerup', endDrag, evOpts);
      canvas.addEventListener('pointercancel', endDrag, evOpts);

      // --- Controls & Keyboard ---
      tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          sfx.click();
          isPoster = false;
          setStep(Number(btn.dataset.step));
        }, evOpts);
      });

      prevBtn.addEventListener('click', () => {
        if (step > 1) {
          sfx.click();
          isPoster = false;
          setStep(step - 1);
        }
      }, evOpts);

      nextBtn.addEventListener('click', () => {
        if (step < 3) {
          sfx.click();
          isPoster = false;
          setStep(step + 1);
        }
      }, evOpts);

      retryBtn.addEventListener('click', () => {
        sfx.click();
        isPoster = false;
        resetStep(step);
      }, evOpts);

      muteBtn.addEventListener('click', () => {
        toggleMute();
        sfx.click();
      }, evOpts);

      window.addEventListener('keydown', (e) => {
        const tag = e.target && e.target.tagName ? e.target.tagName : '';
        if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag)) return;
        if (e.key === ' ' && tag !== 'BUTTON') {
          if (phase === 'act') {
            e.preventDefault();
            runDemo();
          }
        } else if (e.key === 'Enter' && tag !== 'BUTTON') {
          if (phase === 'act' && !isBusy()) {
            if (step === 1 && getStonesInDrumCount() === 5 && s1Water) {
              e.preventDefault();
              startSpin(1);
            } else if (step === 2 && s2LoadedGrit === s2GritUsed.length + 1) {
              e.preventDefault();
              startSpin(2);
            }
          }
        } else if (step === 2 && phase === 'act' && ['1', '2', '3', '4'].includes(e.key)) {
          e.preventDefault();
          tryLoadGrit(Number(e.key), false);
        }
      }, evOpts);

      if (motionQuery && motionQuery.addEventListener) {
        motionQuery.addEventListener('change', (ev) => { reduceMotion = !!ev.matches; }, evOpts);
      }

      // Poster shot initialization: Step 2 showcase with 24 checked days and sparkling stones
      if (isPoster) {
        step = 2;
        phase = 'result';
        guesses[2] = '1';
        s2GritUsed = [1, 2, 3, 4];
        s2LoadedGrit = 0;
        s2Shine = [4, 4, 4, 4, 4];
        s2Days = 24;
        s2InStrainer = true;
        s2Mood = 'surprised';
        simTime = 1.6;
        setSpeech('哇！閃閃發亮呢！', true);
      }

      // Resize observer
      const ro = new ResizeObserver(() => {
        computeGeo();
        render();
      });
      ro.observe(stageEl);

      computeGeo();
      syncMuteBtn();
      syncUI();
      render();

      const unsubTick = ctx && typeof ctx.onTick === 'function' ? ctx.onTick(tick) : null;

      // Test hook
      const hook = {
        setStep(n) {
          isPoster = false;
          setStep(n);
          render();
          return getState();
        },
        setParam(key, value) {
          isPoster = false;
          if (key === 'step') setStep(value);
          else if (key === 'phase') {
            phase = value;
            if (step === 2 && value === 'result') {
              s2GritUsed = [1, 2, 3, 4];
              s2Shine = [4, 4, 4, 4, 4];
              s2Days = 24;
              s2InStrainer = true;
              s2Mood = 'surprised';
            }
            if (step === 3 && value === 'result') {
              s3RubRough = 1;
              s3RubSmooth = 1;
              s3NecklaceT = 1.2;
            }
          } else if (key === 'guess') {
            guesses[step] = value;
          } else if (key === 'stonesInDrum') {
            const c = clamp(Number(value) || 0, 0, 5);
            if (step === 1) s1Stones.forEach((s, i) => { s.inDrum = i < c; s.animT = 1; });
            else if (step === 2) s2InStrainer = c === 0;
          } else if (key === 'water') {
            s1Water = !!value;
          } else if (key === 'gritUsed' && Array.isArray(value)) {
            s2GritUsed = value.map(Number);
            s2Days = Math.min(24, s2GritUsed.length * 6);
            if (s2GritUsed.length > 0) s2InStrainer = true;
          } else if (key === 'loadedGrit') {
            s2LoadedGrit = clamp(Number(value) || 0, 0, 4);
            if (s2LoadedGrit > 0) s2InStrainer = false;
          } else if (key === 'shine' && Array.isArray(value)) {
            s2Shine = value.slice(0, 5).map(v => clamp(Number(v) || 0, 0, 4));
          } else if (key === 'days') {
            const d = clamp(Number(value) || 0, 0, 24);
            if (step === 1) s1Days = d;
            else s2Days = d;
          } else if (key === 'muted') {
            localMuted = !!value;
            if (ctx && ctx.audio && typeof ctx.audio.setMuted === 'function') ctx.audio.setMuted(localMuted);
            syncMuteBtn();
          }
          syncUI();
          render();
          return getState();
        },
        run() {
          isPoster = false;
          runDemo();
          return getState();
        },
        state: getState
      };
      (window.__labs ||= {})[LAB_ID] = hook;

      return {
        reset: fullReset,
        destroy() {
          destroyed = true;
          ro.disconnect();
          if (typeof unsubTick === 'function') unsubTick();
          if (localAudioCtx) {
            try { localAudioCtx.close(); } catch {}
            localAudioCtx = null;
          }
          if (window.__labs && window.__labs[LAB_ID] === hook) {
            delete window.__labs[LAB_ID];
          }
        }
      };
    }
