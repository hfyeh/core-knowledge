export const css = ".lab{--ck-bg:#f4f8f8;--ck-card:#ffffff;--ck-border:#d7e6e8;--ck-text:#1f3436;--ck-muted:#5e7376;--ck-primary:#1f555c;--ck-primary-soft:#e6f5f7;--ck-accent:#f2a28a;--ck-radius:14px;--ck-font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;padding:12px;background:var(--ck-bg);border:1px solid var(--ck-border);border-radius:var(--ck-radius);color:var(--ck-text);font-family:var(--ck-font);display:flex;flex-direction:column;gap:10px;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab [hidden]{display:none !important}.lab-header{display:flex;flex-direction:column;gap:8px}.lab-title-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.lab-title{margin:0;font-size:18px;line-height:1.3;font-weight:700;color:var(--ck-primary)}.lab-bar{display:flex;align-items:stretch;gap:8px;width:100%;min-width:0}.lab .ck-ui-tabs{display:flex;flex:1 1 auto;gap:6px;min-width:0}.lab .ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;display:inline-flex;align-items:center;justify-content:center;text-align:center;line-height:1.2;white-space:nowrap}.lab.is-narrow .ck-ui-tab{padding-left:4px;padding-right:4px;font-size:14px}.lab .ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{width:100%;min-width:0;background:var(--ck-card);border:1px solid var(--ck-border);border-radius:var(--ck-radius);overflow:hidden;line-height:0}.lab-canvas{display:block;width:100%;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab}.lab-canvas.is-dragging{cursor:grabbing}.lab-canvas.is-idle{cursor:default}.lab-canvas.is-pointer{cursor:pointer}.lab-lower{display:grid;grid-template-columns:minmax(0,1.38fr) minmax(0,1fr);gap:10px;align-items:stretch;width:100%;min-width:0}.lab.is-narrow .lab-lower{grid-template-columns:minmax(0,1fr)}.lab-card{background:var(--ck-card);border:1px solid var(--ck-border);border-radius:var(--ck-radius);padding:12px 14px;display:flex;flex-direction:column;gap:8px;min-width:0}.lab-badge{align-self:flex-start;display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:999px;background:var(--ck-primary-soft);color:var(--ck-primary);font-size:13px;font-weight:700;line-height:1.3}.lab-badge.is-result{background:#fdece6;color:#9e432c}.lab-prompt{margin:0;font-size:17px;font-weight:700;line-height:1.45;color:var(--ck-text)}.lab-sub{margin:0;font-size:15px;line-height:1.45;color:var(--ck-muted)}.lab-quote{margin:2px 0 0;padding:8px 10px;border-left:4px solid var(--ck-accent);background:#fff9f6;border-radius:6px;font-size:15px;line-height:1.45;color:var(--ck-text)}.lab-picked{margin:0;font-size:14px;line-height:1.35;color:var(--ck-muted)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px;margin-top:2px}.lab .ck-ui-choice{flex:1 1 130px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:6px;text-align:center}.lab.is-narrow .ck-ui-choice{flex:1 1 100%}.lab-ctrl{justify-content:space-between}.lab-ops{display:flex;flex-direction:column;gap:8px;width:100%}.lab .ck-ui-op,.lab .ck-ui-sec{width:100%;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab .ck-ui-nav{display:flex;gap:8px;margin-top:auto;width:100%}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1 1 0;min-width:0;min-height:44px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.lab-keyhint{margin:0;font-size:13px;line-height:1.35;color:var(--ck-muted)}";
export const html = "<div class=\"lab\" data-lab-id=\"A1_vibration\"><div class=\"lab-header\"><div class=\"lab-title-row\"><h2 class=\"lab-title\">聲音是振動</h2><button type=\"button\" class=\"ck-ui-icon\" data-role=\"mute\" aria-label=\"靜音\" aria-pressed=\"false\">🔊</button></div><div class=\"lab-bar\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" data-step=\"1\" aria-selected=\"true\">① 吉他弦</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"2\" aria-selected=\"false\">② 噴射機</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"3\" aria-selected=\"false\">③ 最後一排</button></div></div></div><div class=\"lab-stage\" data-role=\"stage\"><canvas class=\"lab-canvas\" data-role=\"canvas\" role=\"img\" aria-label=\"聲音是振動互動實驗畫面\"></canvas></div><div class=\"lab-lower\"><div class=\"lab-card lab-msg\" data-role=\"msg\"><span class=\"lab-badge\" data-role=\"badge\">先猜一猜</span><p class=\"lab-prompt\" data-role=\"prompt\"></p><p class=\"lab-sub\" data-role=\"sub\" hidden></p><p class=\"lab-quote\" data-role=\"quote\" hidden></p><p class=\"lab-picked\" data-role=\"picked\" hidden></p><div class=\"lab-choices\" data-role=\"choices\"></div></div><div class=\"lab-card lab-ctrl\" data-role=\"ctrl\"><div class=\"lab-ops\" data-role=\"ops\" hidden><button type=\"button\" class=\"ck-ui-op\" data-role=\"demo\">示範</button><button type=\"button\" class=\"ck-ui-sec\" data-role=\"retry\">再試一次</button></div><p class=\"lab-keyhint\" data-role=\"keyhint\" hidden></p><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-role=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-role=\"next\">下一步 →</button></div></div></div></div>";
const LAB_ID = 'A1_vibration';
const FONT_STACK = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
const INK = 'rgba(31, 52, 54, 0.86)';
const TAU = Math.PI * 2;

const STEPS = {
  1: {
    question: '撥一下琴弦，琴弦會怎樣？',
    choices: [
      { id: 'fast', label: '〰️ 快速來回動', correct: true },
      { id: 'still', label: '😐 不會動', correct: false },
      { id: 'fly', label: '⬆️ 飛起來', correct: false }
    ],
    actText: '往上拉琴弦再放開，或按「示範」。',
    keyHint: '鍵盤：空白鍵示範、Enter 撥弦。',
    rightTitle: '猜對了！琴弦快速來回動喔！',
    wrongTitle: '再看看喔！琴弦快速來回動喔！',
    discovery: '振動的琴弦讓空氣振動，傳到耳朵。',
    quote: '課本說：振動的琴弦產生了你能用耳朵聽見的聲音。',
    aria: '橫放的大吉他和小朋友大耳朵，展示琴弦振動傳到耳膜。'
  },
  2: {
    question: '噴射機飛過頭頂，窗戶會怎樣？',
    choices: [
      { id: 'rattle', label: '🪟 喀啦喀啦作響', correct: true },
      { id: 'still', label: '😐 一動也不動', correct: false },
      { id: 'bright', label: '💡 變亮', correct: false }
    ],
    actText: '把噴射機從左拖到右，或按「示範」。',
    keyHint: '鍵盤：空白鍵示範、左右鍵移動飛機。',
    rightTitle: '猜對了！窗戶喀啦喀啦作響！',
    wrongTitle: '再看看喔！窗戶喀啦喀啦作響！',
    discovery: '引擎振動空氣，空氣讓窗戶振動。',
    quote: '課本說：振動的空氣使得窗戶喀啦作響。',
    aria: '藍天下噴射機飛過房子，空氣振動讓窗戶喀啦作響。'
  },
  3: {
    question: '坐在最後一排，聽得見鼓聲嗎？',
    choices: [
      { id: 'hear', label: '👂 聽得見', correct: true },
      { id: 'deaf', label: '🙉 聽不見', correct: false }
    ],
    actText: '點舞台上的樂器，或按「示範」。',
    keyHint: '鍵盤：空白鍵示範，1 鼓、2 鈸、3 號角。',
    rightTitle: '猜對了！最後一排也聽得見！',
    wrongTitle: '再看看喔！最後一排也聽得見！',
    discovery: '空氣把振動一路傳到最後一排。',
    quote: '課本說：每一種聲音都是由振動的物體所產生的。',
    aria: '劇院剖面圖，舞台上有鼓、鈸、號角，右邊三排觀眾依序聽見聲音。'
  }
};

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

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

function angleDiff(a, b) {
  let d = a - b;
  while (d > Math.PI) d -= TAU;
  while (d < -Math.PI) d += TAU;
  return d;
}

function drawLabelPill(ctx, text, x, y, opts = {}) {
  const size = Math.max(15, opts.size || 15);
  ctx.save();
  ctx.font = `${opts.weight || 700} ${size}px ${FONT_STACK}`;
  const padX = opts.padX ?? 8;
  const padY = opts.padY ?? 4;
  const tw = ctx.measureText(text).width;
  const bw = tw + padX * 2;
  const bh = size + padY * 2;
  const cx = clamp(x, bw / 2 + 4, (opts.maxW || 9999) - bw / 2 - 4);
  const cy = clamp(y, bh / 2 + 4, (opts.maxH || 9999) - bh / 2 - 4);
  if (opts.bg !== false) {
    roundRectPath(ctx, cx - bw / 2, cy - bh / 2, bw, bh, bh / 2);
    ctx.fillStyle = opts.bg || 'rgba(255, 255, 255, 0.9)';
    ctx.fill();
    if (opts.stroke) {
      ctx.strokeStyle = opts.stroke;
      ctx.lineWidth = opts.lineWidth || 1.6;
      ctx.stroke();
    }
  }
  ctx.fillStyle = opts.color || '#1f3436';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, cy + 0.5);
  ctx.restore();
}

function drawNote(ctx, x, y, size, color, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, size * 0.14);
  ctx.lineCap = 'round';
  // Note head
  ctx.beginPath();
  ctx.ellipse(x, y, size * 0.34, size * 0.25, -0.35, 0, TAU);
  ctx.fill();
  // Stem
  ctx.beginPath();
  ctx.moveTo(x + size * 0.28, y - size * 0.04);
  ctx.lineTo(x + size * 0.28, y - size * 0.96);
  ctx.stroke();
  // Flag
  ctx.beginPath();
  ctx.moveTo(x + size * 0.28, y - size * 0.96);
  ctx.quadraticCurveTo(x + size * 0.78, y - size * 0.72, x + size * 0.62, y - size * 0.36);
  ctx.stroke();
  ctx.restore();
}

function drawSparkle(ctx, x, y, r, alpha) {
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.translate(x, y);
  ctx.fillStyle = '#ffcf5c';
  ctx.strokeStyle = '#f29a4b';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? r : r * 0.38;
    const a = (i * Math.PI) / 4;
    if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
    else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawCloud(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
  ctx.beginPath();
  ctx.arc(-20, 4, 15, 0, TAU);
  ctx.arc(0, -6, 20, 0, TAU);
  ctx.arc(22, 3, 15, 0, TAU);
  ctx.arc(4, 9, 16, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function createAudio(ctxAudio) {
  let localMuted = false;
  let ownCtx = null;

  function isMuted() {
    if (localMuted) return true;
    if (ctxAudio && typeof ctxAudio.muted === 'boolean' && ctxAudio.muted) return true;
    if (ctxAudio && typeof ctxAudio.isMuted === 'function' && ctxAudio.isMuted()) return true;
    return false;
  }

  function setMuted(val) {
    localMuted = Boolean(val);
    if (!ctxAudio) return;
    try {
      if (typeof ctxAudio.setMuted === 'function') ctxAudio.setMuted(localMuted);
      else if (typeof ctxAudio.toggleMute === 'function' && Boolean(ctxAudio.muted) !== localMuted) {
        ctxAudio.toggleMute();
      } else if ('muted' in ctxAudio) {
        ctxAudio.muted = localMuted;
      }
    } catch {}
  }

  function getAc() {
    if (isMuted()) return null;
    try {
      if (ctxAudio && typeof ctxAudio.unlock === 'function') ctxAudio.unlock();
      if (ctxAudio && typeof ctxAudio.resume === 'function') ctxAudio.resume();
      let ac = (ctxAudio && (ctxAudio.context || ctxAudio.ctx)) || ownCtx;
      if (!ac) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ac = new AC();
        ownCtx = ac;
      }
      if (ac.state === 'suspended' && typeof ac.resume === 'function') {
        ac.resume().catch(() => {});
      }
      return ac;
    } catch {
      return null;
    }
  }

  function makeNoiseBuffer(ac, dur) {
    const len = Math.max(1, Math.floor(ac.sampleRate * dur));
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  function playPluck() {
    const ac = getAc();
    if (!ac) return;
    const now = ac.currentTime;
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(280, now + 1.8);
    const gain = ac.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 2.0);
    filter.connect(gain).connect(ac.destination);

    [164.8, 329.6, 493.9].forEach((freq, i) => {
      const osc = ac.createOscillator();
      osc.type = i === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.996, now + 1.9);
      const sub = ac.createGain();
      sub.gain.value = i === 0 ? 0.55 : i === 1 ? 0.3 : 0.14;
      osc.connect(sub).connect(filter);
      osc.start(now);
      osc.stop(now + 2.05);
    });
  }

  function playJet(dur = 0.75) {
    const ac = getAc();
    if (!ac) return;
    const now = ac.currentTime;
    const src = ac.createBufferSource();
    src.buffer = makeNoiseBuffer(ac, dur + 0.1);
    const bp = ac.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(260, now);
    bp.frequency.linearRampToValueAtTime(420, now + dur * 0.45);
    bp.frequency.linearRampToValueAtTime(210, now + dur);
    bp.Q.value = 1.6;
    const g = ac.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.11, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(bp).connect(g).connect(ac.destination);
    src.start(now);
    src.stop(now + dur + 0.05);
  }

  function playRattle() {
    const ac = getAc();
    if (!ac) return;
    const now = ac.currentTime;
    const src = ac.createBufferSource();
    src.buffer = makeNoiseBuffer(ac, 0.1);
    const bp = ac.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1850;
    bp.Q.value = 3.5;
    const g = ac.createGain();
    g.gain.setValueAtTime(0.055, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    src.connect(bp).connect(g).connect(ac.destination);
    src.start(now);
    src.stop(now + 0.08);
  }

  function playDrum() {
    const ac = getAc();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.22);
    const g = ac.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.32, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    osc.connect(g).connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.5);

    const th = ac.createBufferSource();
    th.buffer = makeNoiseBuffer(ac, 0.07);
    const lp = ac.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 600;
    const tg = ac.createGain();
    tg.gain.setValueAtTime(0.16, now);
    tg.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    th.connect(lp).connect(tg).connect(ac.destination);
    th.start(now);
    th.stop(now + 0.07);
  }

  function playCymbal() {
    const ac = getAc();
    if (!ac) return;
    const now = ac.currentTime;
    const src = ac.createBufferSource();
    src.buffer = makeNoiseBuffer(ac, 0.85);
    const hp = ac.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 3400;
    const g = ac.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.12, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
    src.connect(hp).connect(g).connect(ac.destination);
    src.start(now);
    src.stop(now + 0.85);

    [840, 1295, 1780, 2320].forEach((f) => {
      const o = ac.createOscillator();
      o.type = 'square';
      o.frequency.value = f;
      const og = ac.createGain();
      og.gain.setValueAtTime(0.016, now);
      og.gain.exponentialRampToValueAtTime(0.0005, now + 0.55);
      o.connect(og).connect(hp);
      o.start(now);
      o.stop(now + 0.6);
    });
  }

  function playHorn() {
    const ac = getAc();
    if (!ac) return;
    const now = ac.currentTime;
    const lp = ac.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(650, now);
    lp.frequency.linearRampToValueAtTime(1650, now + 0.08);
    lp.frequency.exponentialRampToValueAtTime(750, now + 0.58);
    const g = ac.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.18, now + 0.045);
    g.gain.setValueAtTime(0.15, now + 0.35);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.62);
    lp.connect(g).connect(ac.destination);

    [349.2, 351.0].forEach((f, idx) => {
      const o = ac.createOscillator();
      o.type = idx === 0 ? 'sawtooth' : 'triangle';
      o.frequency.value = f;
      o.connect(lp);
      o.start(now);
      o.stop(now + 0.65);
    });
  }

  function playPop() {
    const ac = getAc();
    if (!ac) return;
    const now = ac.currentTime;
    const o = ac.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(420, now);
    o.frequency.exponentialRampToValueAtTime(660, now + 0.075);
    const g = ac.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.12, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    o.connect(g).connect(ac.destination);
    o.start(now);
    o.stop(now + 0.1);
  }

  function playChime() {
    const ac = getAc();
    if (!ac) return;
    const now = ac.currentTime;
    [523.25, 659.25, 783.99].forEach((f, i) => {
      const t = now + i * 0.075;
      const o = ac.createOscillator();
      o.type = 'sine';
      o.frequency.value = f;
      const g = ac.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.1, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
      o.connect(g).connect(ac.destination);
      o.start(t);
      o.stop(t + 0.36);
    });
  }

  function close() {
    if (ownCtx && typeof ownCtx.close === 'function') {
      ownCtx.close().catch(() => {});
      ownCtx = null;
    }
  }

  return { isMuted, setMuted, playPluck, playJet, playRattle, playDrum, playCymbal, playHorn, playPop, playChime, close };
}

export function mount(root, ctx) {
  const labEl = root.querySelector('.lab');
  const stageEl = root.querySelector('[data-role="stage"]');
  const canvas = root.querySelector('[data-role="canvas"]');
  const g = canvas.getContext('2d');
  const muteBtn = root.querySelector('[data-role="mute"]');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const badgeEl = root.querySelector('[data-role="badge"]');
  const promptEl = root.querySelector('[data-role="prompt"]');
  const subEl = root.querySelector('[data-role="sub"]');
  const quoteEl = root.querySelector('[data-role="quote"]');
  const pickedEl = root.querySelector('[data-role="picked"]');
  const choicesEl = root.querySelector('[data-role="choices"]');
  const opsEl = root.querySelector('[data-role="ops"]');
  const demoBtn = root.querySelector('[data-role="demo"]');
  const retryBtn = root.querySelector('[data-role="retry"]');
  const keyHintEl = root.querySelector('[data-role="keyhint"]');
  const prevBtn = root.querySelector('[data-role="prev"]');
  const nextBtn = root.querySelector('[data-role="next"]');

  const signal = ctx && ctx.signal ? ctx.signal : undefined;
  const listenOpts = signal ? { signal } : undefined;
  const audio = createAudio(ctx && ctx.audio);

  const mqlReduce = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  let reducedMotion = Boolean(mqlReduce && mqlReduce.matches);
  if (mqlReduce && mqlReduce.addEventListener) {
    mqlReduce.addEventListener('change', (e) => {
      reducedMotion = Boolean(e.matches);
    }, listenOpts);
  }

  // Canvas sizing
  let cw = 640;
  let ch = 400;
  let dpr = 1;
  let isNarrow = false;

  // Core lab state
  let destroyed = false;
  let posterFrozen = Boolean(ctx && ctx.shot === 'poster');
  let step = 1;
  let phase = 'guess';
  const guesses = { 1: null, 2: null, 3: null };

  // Global animation clock
  let animTime = 0;
  let lastTickTs = null;
  let waves = [];
  let sparkles = [];

  // Step 1: guitar & ear
  let stringTimer = 0;
  let stringMaxDur = 3.5;
  let stringAmp = 0;
  let stringEmitCd = 0;
  let draggingString = false;
  let dragPull = 0;
  let dragXNorm = 0.5;
  let step1Interacted = false;
  let step1ResultDelay = -1;
  let earVibrating = false;

  // Step 2: jet & house
  let jetX = 0.14;
  let jetFlying = false;
  let jetEngineTimer = 0;
  let jetEmitCd = 0;
  let draggingJet = false;
  let dragJetOffset = 0;
  let step2Interacted = false;
  let step2ResultDelay = -1;
  let windowShaking = false;
  let rattleSoundCd = 0;

  // Step 3: theater
  let instTimers = { drum: 0, cymbal: 0, horn: 0 };
  let instEmitCd = { drum: 0, cymbal: 0, horn: 0 };
  let instBadgeTimers = { drum: 0, cymbal: 0, horn: 0 };
  let playedInstruments = [];
  let demoQueue = [];
  let demoWait = 0;
  let rowHears = [false, false, false];
  let lastRowHears = false;
  let step3ResultDelay = -1;
  let step3Interacted = false;

  // Active pointer tracking
  let activePointerId = null;

  function resize() {
    if (destroyed) return;
    const rawW = stageEl.clientWidth || labEl.clientWidth || 640;
    const w = Math.max(260, Math.round(rawW));
    isNarrow = w < 560;
    labEl.classList.toggle('is-narrow', isNarrow);
    const aspect = isNarrow ? 1.1 : 1.6;
    const h = Math.round(clamp(w / aspect, 240, 480));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = w;
    ch = h;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    draw();
  }

  let ro = null;
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(resize);
    ro.observe(stageEl);
  }
  window.addEventListener('resize', resize, listenOpts);

  // Geometry helpers (computed dynamically in CSS px)
  function getStep1Geo() {
    const sx1 = (isNarrow ? 0.16 : 0.08) * cw;
    const sx2 = (isNarrow ? 0.52 : 0.44) * cw;
    const sy = 0.56 * ch;
    const smx = (sx1 + sx2) / 2;
    const hr = isNarrow ? Math.min(cw * 0.125, ch * 0.17) : Math.min(cw * 0.098, ch * 0.205);
    const hx = (isNarrow ? 0.81 : 0.80) * cw;
    const hy = (isNarrow ? 0.54 : 0.52) * ch;
    const earX = hx - hr * 0.62;
    const earY = hy + hr * 0.05;
    const earR = hr * 0.45;
    const bodyR = isNarrow ? ch * 0.17 : ch * 0.2;
    return { sx1, sx2, sy, smx, hr, hx, hy, earX, earY, earR, bodyR };
  }

  function getStep2Geo() {
    const groundY = ch * 0.84;
    const jetY = ch * 0.21;
    const jetPx = jetX * cw;
    const jetScale = isNarrow ? clamp(cw / 375, 0.78, 1.05) : clamp(cw / 640, 0.85, 1.15);
    const engX = jetPx - 2 * jetScale;
    const engY = jetY + 13 * jetScale;
    const houseW = isNarrow ? cw * 0.56 : cw * 0.36;
    const houseH = ch * 0.32;
    const houseX = (cw - houseW) / 2;
    const houseY = groundY - houseH;
    const winW = houseW * 0.44;
    const winH = houseH * 0.48;
    const winX = houseX + houseW * 0.16;
    const winY = houseY + houseH * 0.24;
    const winCx = winX + winW / 2;
    const winCy = winY + winH / 2;
    return { groundY, jetY, jetPx, jetScale, engX, engY, houseW, houseH, houseX, houseY, winW, winH, winX, winY, winCx, winCy };
  }

  function getStep3Geo() {
    const stageRight = (isNarrow ? 0.43 : 0.39) * cw;
    const stageTop = 0.73 * ch;
    const floorY = 0.88 * ch;
    const instScale = isNarrow ? clamp(cw / 380, 0.78, 1.05) : clamp(cw / 660, 0.85, 1.18);

    const instruments = isNarrow
      ? {
          horn: { id: 'horn', label: '號角', sound: '嘟！', x: cw * 0.15, y: ch * 0.36, r: 26 * instScale, hitR: 34 },
          drum: { id: 'drum', label: '鼓', sound: '咚！', x: cw * 0.14, y: ch * 0.65, r: 25 * instScale, hitR: 34 },
          cymbal: { id: 'cymbal', label: '鈸', sound: '鏗！', x: cw * 0.33, y: ch * 0.50, r: 23 * instScale, hitR: 34 }
        }
      : {
          drum: { id: 'drum', label: '鼓', sound: '咚！', x: cw * 0.15, y: ch * 0.63, r: 27 * instScale, hitR: 40 },
          cymbal: { id: 'cymbal', label: '鈸', sound: '鏗！', x: cw * 0.24, y: ch * 0.47, r: 24 * instScale, hitR: 40 },
          horn: { id: 'horn', label: '號角', sound: '嘟！', x: cw * 0.32, y: ch * 0.62, r: 26 * instScale, hitR: 40 }
        };

    const rowXs = isNarrow ? [0.57, 0.73, 0.88] : [0.56, 0.71, 0.86];
    const seatYs = [0.68, 0.59, 0.50];
    const labels = ['前排', '中排', '最後一排'];
    const kids = [
      { skin: '#f0c4a0', hair: '#3b2b27', shirt: '#76c5b8', style: 'pigtails' },
      { skin: '#9d6b4c', hair: '#231b19', shirt: '#f5cb5c', style: 'curly' },
      { skin: '#f8d7be', hair: '#4a3228', shirt: '#f2a28a', style: 'glasses' }
    ];
    const rows = rowXs.map((rx, i) => {
      const x = rx * cw;
      const y = seatYs[i] * ch;
      const hr = isNarrow ? clamp(cw * 0.046, 13, 19) : clamp(cw * 0.032, 17, 25);
      return { idx: i, x, y, headY: y - hr * 1.4, hr, label: labels[i], kid: kids[i] };
    });
    return { stageRight, stageTop, floorY, instScale, instruments, rows };
  }

  function spawnSparkles(cx, cy, count = 10) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * TAU + Math.random() * 0.35;
      const sp = 36 + Math.random() * 54;
      sparkles.push({
        x: cx + Math.cos(a) * 14,
        y: cy + Math.sin(a) * 14,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 12,
        r: 5 + Math.random() * 4,
        life: 0,
        maxLife: 0.7 + Math.random() * 0.3
      });
    }
  }

  function emitStep1Wave() {
    const g1 = getStep1Geo();
    const dist = Math.hypot(g1.earX - g1.smx, g1.earY - g1.sy);
    const speed = Math.max(90, dist / 0.78);
    waves.push({
      kind: 'guitar',
      cx: g1.smx,
      cy: g1.sy,
      r: 12,
      speed,
      maxR: dist + g1.earR * 2.1,
      a0: -0.68,
      a1: 0.68,
      alpha: 0.92,
      lineW: isNarrow ? 3.2 : 4
    });
  }

  function emitStep2Wave() {
    const g2 = getStep2Geo();
    const distV = Math.max(60, g2.winCy - g2.engY);
    const speed = distV / 0.65;
    waves.push({
      kind: 'jet',
      cx: g2.engX,
      cy: g2.engY,
      r: 10,
      speed,
      maxR: distV * 1.48,
      a0: Math.PI * 0.16,
      a1: Math.PI * 0.84,
      alpha: 0.9,
      lineW: isNarrow ? 3 : 3.8
    });
  }

  function emitStep3Wave(instId) {
    const g3 = getStep3Geo();
    const inst = g3.instruments[instId];
    if (!inst) return;
    const last = g3.rows[2];
    const distToLast = Math.hypot(last.x - inst.x, last.headY - inst.y);
    const speed = Math.max(120, distToLast / (instId === 'cymbal' ? 1.15 : 1.45));
    waves.push({
      kind: 'inst',
      instId,
      cx: inst.x + inst.r * 0.35,
      cy: inst.y,
      r: inst.r * 0.7,
      speed,
      maxR: distToLast + g3.rows[2].hr * 2.8,
      a0: -0.64,
      a1: 0.64,
      alpha: 0.92,
      lineW: isNarrow ? 3 : 3.8
    });
  }

  function computeDerivedSignals() {
    // Step 1 ear vibration strictly from active wave arcs reaching ear
    if (step === 1) {
      const g1 = getStep1Geo();
      const band = Math.max(20, Math.min(34, cw * 0.06));
      earVibrating = waves.some((w) => {
        if (w.kind !== 'guitar' || w.alpha < 0.1) return false;
        const d = Math.hypot(g1.earX - w.cx, g1.earY - w.cy);
        return w.r >= d - band * 0.55 && w.r <= d + band * 0.85;
      });
    } else {
      earVibrating = false;
    }

    // Step 2 window shaking strictly from active downward jet wave arcs reaching window
    if (step === 2) {
      const g2 = getStep2Geo();
      const band = Math.max(20, Math.min(38, ch * 0.1));
      windowShaking = waves.some((w) => {
        if (w.kind !== 'jet' || w.alpha < 0.12) return false;
        const d = Math.hypot(g2.winCx - w.cx, g2.winCy - w.cy);
        if (w.r < d - band * 0.45 || w.r > d + band * 0.95) return false;
        const ang = Math.atan2(g2.winCy - w.cy, g2.winCx - w.cx);
        return Math.abs(angleDiff(ang, Math.PI * 0.5)) <= Math.PI * 0.36;
      });
    } else {
      windowShaking = false;
    }

    // Step 3 sequential arrival strictly from active wave arcs reaching each row
    if (step === 3) {
      const g3 = getStep3Geo();
      const band = Math.max(22, Math.min(38, cw * 0.075));
      rowHears = g3.rows.map((row) => waves.some((w) => {
        if (w.kind !== 'inst' || w.alpha < 0.1) return false;
        const d = Math.hypot(row.x - w.cx, row.headY - w.cy);
        return w.r >= d - band * 0.5 && w.r <= d + band * 0.9;
      }));
      lastRowHears = Boolean(rowHears[2]);
    } else {
      rowHears = [false, false, false];
      lastRowHears = false;
    }
  }

  function clearStepMotion() {
    waves = [];
    sparkles = [];
    stringTimer = 0;
    stringAmp = 0;
    stringEmitCd = 0;
    draggingString = false;
    dragPull = 0;
    step1ResultDelay = -1;
    earVibrating = false;

    jetX = 0.14;
    jetFlying = false;
    jetEngineTimer = 0;
    jetEmitCd = 0;
    draggingJet = false;
    step2ResultDelay = -1;
    windowShaking = false;
    rattleSoundCd = 0;

    instTimers = { drum: 0, cymbal: 0, horn: 0 };
    instEmitCd = { drum: 0, cymbal: 0, horn: 0 };
    instBadgeTimers = { drum: 0, cymbal: 0, horn: 0 };
    playedInstruments = [];
    demoQueue = [];
    demoWait = 0;
    rowHears = [false, false, false];
    lastRowHears = false;
    step3ResultDelay = -1;
  }

  function resetStep(toGuess = true) {
    posterFrozen = false;
    clearStepMotion();
    step1Interacted = false;
    step2Interacted = false;
    step3Interacted = false;
    if (toGuess) {
      guesses[step] = null;
      phase = 'guess';
    } else {
      phase = 'act';
    }
    syncUI();
    draw();
  }

  function setStep(n) {
    const next = clamp(Math.round(Number(n) || 1), 1, 3);
    posterFrozen = false;
    step = next;
    clearStepMotion();
    step1Interacted = false;
    step2Interacted = false;
    step3Interacted = false;
    guesses[step] = null;
    phase = 'guess';
    syncUI();
    draw();
  }

  function pickGuess(choiceId) {
    if (phase !== 'guess') return;
    posterFrozen = false;
    const def = STEPS[step];
    const found = def.choices.find((c) => c.id === choiceId);
    if (!found) return;
    guesses[step] = choiceId;
    audio.playPop();
    phase = 'act';
    syncUI();
    draw();
  }

  function revealResult() {
    if (phase === 'result') return;
    phase = 'result';
    const def = STEPS[step];
    const picked = def.choices.find((c) => c.id === guesses[step]);
    if (picked && picked.correct) {
      audio.playChime();
      if (step === 1) {
        const g1 = getStep1Geo();
        spawnSparkles(g1.earX, g1.earY - g1.earR * 0.6, 10);
      } else if (step === 2) {
        const g2 = getStep2Geo();
        spawnSparkles(g2.winCx, g2.winCy, 10);
      } else {
        const g3 = getStep3Geo();
        spawnSparkles(g3.rows[2].x, g3.rows[2].headY - g3.rows[2].hr * 0.8, 12);
      }
    }
    syncUI();
  }

  function pluckString(strength = 1) {
    if (phase === 'guess') return;
    posterFrozen = false;
    step1Interacted = true;
    const g1 = getStep1Geo();
    const maxPull = Math.min(34, ch * 0.11);
    stringAmp = maxPull * clamp(strength, 0.55, 1.0);
    stringTimer = stringMaxDur;
    stringEmitCd = 0.02;
    emitStep1Wave();
    stringEmitCd = 0.3;
    audio.playPluck();
    if (phase === 'act' && step1ResultDelay < 0) step1ResultDelay = 1.05;
    // keep result visible once ear actually receives wave
    void g1;
  }

  function startJetDemo() {
    if (phase === 'guess') return;
    posterFrozen = false;
    step2Interacted = true;
    jetX = 0.06;
    jetFlying = true;
    jetEngineTimer = 3.5;
    jetEmitCd = 0.04;
    emitStep2Wave();
    audio.playJet(2.8);
  }

  function triggerInstrument(id) {
    if (phase === 'guess') return;
    if (!['drum', 'cymbal', 'horn'].includes(id)) return;
    posterFrozen = false;
    step3Interacted = true;
    if (!playedInstruments.includes(id)) playedInstruments.push(id);
    instTimers[id] = 1.35;
    instBadgeTimers[id] = 1.05;
    instEmitCd[id] = 0.22;
    emitStep3Wave(id);
    if (id === 'drum') audio.playDrum();
    else if (id === 'cymbal') audio.playCymbal();
    else audio.playHorn();
  }

  function runDemo() {
    if (phase === 'guess') return;
    posterFrozen = false;
    if (step === 1) {
      pluckString(1);
    } else if (step === 2) {
      startJetDemo();
    } else {
      demoQueue = ['drum', 'cymbal', 'horn'];
      demoWait = 0;
      const first = demoQueue.shift();
      triggerInstrument(first);
      demoWait = 1.15;
    }
  }

  function syncMuteUI() {
    const m = audio.isMuted();
    muteBtn.textContent = m ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-label', m ? '開啟聲音' : '靜音');
    muteBtn.setAttribute('aria-pressed', m ? 'true' : 'false');
  }

  function syncUI() {
    const def = STEPS[step];
    tabBtns.forEach((btn) => {
      const n = Number(btn.dataset.step);
      const active = n === step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    canvas.setAttribute('aria-label', def.aria);
    canvas.classList.toggle('is-idle', phase === 'guess');
    canvas.classList.toggle('is-pointer', phase !== 'guess' && step === 3);

    prevBtn.disabled = step <= 1;
    nextBtn.disabled = step >= 3;

    if (phase === 'guess') {
      badgeEl.textContent = '先猜一猜';
      badgeEl.classList.remove('is-result');
      promptEl.textContent = def.question;
      subEl.hidden = true;
      quoteEl.hidden = true;
      pickedEl.hidden = true;
      choicesEl.hidden = false;
      choicesEl.innerHTML = '';
      def.choices.forEach((ch) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice';
        if (guesses[step] === ch.id) b.classList.add('is-selected');
        b.textContent = ch.label;
        b.dataset.choiceId = ch.id;
        b.addEventListener('click', () => pickGuess(ch.id), listenOpts);
        choicesEl.appendChild(b);
      });
      opsEl.hidden = true;
      keyHintEl.hidden = true;
    } else if (phase === 'act') {
      badgeEl.textContent = '動手試試看';
      badgeEl.classList.remove('is-result');
      promptEl.textContent = def.actText;
      const picked = def.choices.find((c) => c.id === guesses[step]);
      pickedEl.hidden = !picked;
      if (picked) pickedEl.textContent = `你猜：${picked.label}`;
      subEl.hidden = true;
      quoteEl.hidden = true;
      choicesEl.hidden = true;
      opsEl.hidden = false;
      keyHintEl.hidden = false;
      keyHintEl.textContent = def.keyHint;
    } else {
      const picked = def.choices.find((c) => c.id === guesses[step]);
      const ok = Boolean(picked && picked.correct);
      badgeEl.textContent = '看結果';
      badgeEl.classList.add('is-result');
      promptEl.textContent = ok ? def.rightTitle : def.wrongTitle;
      subEl.hidden = false;
      subEl.textContent = def.discovery;
      quoteEl.hidden = false;
      quoteEl.textContent = def.quote;
      pickedEl.hidden = !picked;
      if (picked) pickedEl.textContent = `你猜：${picked.label}`;
      choicesEl.hidden = true;
      opsEl.hidden = false;
      keyHintEl.hidden = false;
      keyHintEl.textContent = def.keyHint;
    }

    syncMuteUI();
  }

  // Event listeners
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.playPop();
      setStep(Number(btn.dataset.step));
    }, listenOpts);
  });

  prevBtn.addEventListener('click', () => {
    if (step > 1) {
      audio.playPop();
      setStep(step - 1);
    }
  }, listenOpts);

  nextBtn.addEventListener('click', () => {
    if (step < 3) {
      audio.playPop();
      setStep(step + 1);
    }
  }, listenOpts);

  demoBtn.addEventListener('click', () => {
    runDemo();
  }, listenOpts);

  retryBtn.addEventListener('click', () => {
    audio.playPop();
    resetStep(true);
  }, listenOpts);

  muteBtn.addEventListener('click', () => {
    audio.setMuted(!audio.isMuted());
    syncMuteUI();
    if (!audio.isMuted()) audio.playPop();
  }, listenOpts);

  function getCanvasPos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (cw / (rect.width || cw)),
      y: (e.clientY - rect.top) * (ch / (rect.height || ch))
    };
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (phase === 'guess') return;
    posterFrozen = false;
    const p = getCanvasPos(e);

    if (step === 1) {
      const g1 = getStep1Geo();
      if (p.x >= g1.sx1 - 24 && p.x <= g1.sx2 + 24 && Math.abs(p.y - g1.sy) <= 46) {
        draggingString = true;
        activePointerId = e.pointerId;
        canvas.classList.add('is-dragging');
        const maxPull = Math.min(34, ch * 0.11);
        dragPull = clamp(p.y - g1.sy, -maxPull, maxPull);
        dragXNorm = clamp((p.x - g1.sx1) / (g1.sx2 - g1.sx1), 0.18, 0.82);
        try { canvas.setPointerCapture(e.pointerId); } catch {}
        e.preventDefault();
      }
    } else if (step === 2) {
      const g2 = getStep2Geo();
      const halfW = 54 * g2.jetScale;
      const halfH = 38 * g2.jetScale;
      if (Math.abs(p.x - g2.jetPx) <= halfW && Math.abs(p.y - g2.jetY) <= halfH) {
        draggingJet = true;
        jetFlying = false;
        activePointerId = e.pointerId;
        dragJetOffset = p.x - g2.jetPx;
        canvas.classList.add('is-dragging');
        step2Interacted = true;
        jetEngineTimer = 0.85;
        emitStep2Wave();
        jetEmitCd = 0.28;
        audio.playJet(0.6);
        try { canvas.setPointerCapture(e.pointerId); } catch {}
        e.preventDefault();
      }
    } else if (step === 3) {
      const g3 = getStep3Geo();
      let best = null;
      let bestD = Infinity;
      Object.values(g3.instruments).forEach((inst) => {
        const d = Math.hypot(p.x - inst.x, p.y - inst.y);
        if (d <= inst.hitR && d < bestD) {
          bestD = d;
          best = inst;
        }
      });
      if (best) {
        triggerInstrument(best.id);
        e.preventDefault();
      }
    }
  }, listenOpts);

  canvas.addEventListener('pointermove', (e) => {
    if (activePointerId !== null && e.pointerId !== activePointerId) return;
    if (draggingString && step === 1) {
      const p = getCanvasPos(e);
      const g1 = getStep1Geo();
      const maxPull = Math.min(34, ch * 0.11);
      dragPull = clamp(p.y - g1.sy, -maxPull, maxPull);
      dragXNorm = clamp((p.x - g1.sx1) / (g1.sx2 - g1.sx1), 0.18, 0.82);
    } else if (draggingJet && step === 2) {
      const p = getCanvasPos(e);
      const nextX = clamp((p.x - dragJetOffset) / cw, 0.06, 0.94);
      if (Math.abs(nextX - jetX) > 0.002) {
        jetX = nextX;
        jetEngineTimer = 0.85;
      }
    }
  }, listenOpts);

  function endPointer(e) {
    if (activePointerId !== null && e.pointerId !== activePointerId) return;
    if (draggingString) {
      const maxPull = Math.min(34, ch * 0.11);
      const strength = Math.abs(dragPull) < 6 ? 0.78 : clamp(Math.abs(dragPull) / maxPull, 0.65, 1.0);
      draggingString = false;
      dragPull = 0;
      activePointerId = null;
      canvas.classList.remove('is-dragging');
      pluckString(strength);
    } else if (draggingJet) {
      draggingJet = false;
      activePointerId = null;
      canvas.classList.remove('is-dragging');
    }
  }

  canvas.addEventListener('pointerup', endPointer, listenOpts);
  canvas.addEventListener('pointercancel', endPointer, listenOpts);

  // Keyboard bindings
  window.addEventListener('keydown', (e) => {
    if (destroyed) return;
    const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (phase === 'guess') return;

    if (e.code === 'Space' || e.key === ' ') {
      if (tag === 'BUTTON' && labEl.contains(e.target)) return;
      e.preventDefault();
      runDemo();
      return;
    }

    if (step === 1 && e.key === 'Enter') {
      if (tag === 'BUTTON' && labEl.contains(e.target)) return;
      e.preventDefault();
      pluckString(1);
    } else if (step === 2 && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault();
      posterFrozen = false;
      step2Interacted = true;
      jetFlying = false;
      const dir = e.key === 'ArrowRight' ? 1 : -1;
      jetX = clamp(jetX + dir * 0.06, 0.06, 0.94);
      jetEngineTimer = 0.85;
      if (jetEmitCd <= 0.05) {
        emitStep2Wave();
        jetEmitCd = 0.24;
      }
      audio.playJet(0.45);
    } else if (step === 3) {
      if (e.key === '1') triggerInstrument('drum');
      else if (e.key === '2') triggerInstrument('cymbal');
      else if (e.key === '3') triggerInstrument('horn');
    }
  }, listenOpts);

  // Drawing routines
  function drawAirArcs(list) {
    for (const w of list) {
      if (w.alpha <= 0.02) continue;
      g.save();
      g.beginPath();
      g.arc(w.cx, w.cy, w.r, w.a0, w.a1);
      g.strokeStyle = `rgba(92, 182, 224, ${clamp(w.alpha, 0, 1).toFixed(3)})`;
      g.lineWidth = w.lineW || 3.5;
      g.lineCap = 'round';
      g.stroke();

      // Subtle inner pale highlight arc for storybook water-ripple look
      if (w.r > 18) {
        g.beginPath();
        g.arc(w.cx, w.cy, Math.max(8, w.r - 4), w.a0 + 0.04, w.a1 - 0.04);
        g.strokeStyle = `rgba(214, 243, 255, ${clamp(w.alpha * 0.65, 0, 1).toFixed(3)})`;
        g.lineWidth = 1.6;
        g.stroke();
      }
      g.restore();
    }
  }

  function drawGuitarAndKid() {
    const g1 = getStep1Geo();
    const wallGrad = g.createLinearGradient(0, 0, 0, ch);
    wallGrad.addColorStop(0, '#f4fbfb');
    wallGrad.addColorStop(0.75, '#e8f3f2');
    wallGrad.addColorStop(1, '#d6e6e4');
    g.fillStyle = wallGrad;
    g.fillRect(0, 0, cw, ch);

    // Background room window (soft, muted)
    const wx = cw * 0.14;
    const wy = ch * 0.09;
    const ww = Math.min(100, cw * 0.22);
    const wh = Math.min(72, ch * 0.21);
    roundRectPath(g, wx, wy, ww, wh, 8);
    g.fillStyle = '#d8f0fc';
    g.fill();
    g.save();
    g.beginPath();
    roundRectPath(g, wx, wy, ww, wh, 8);
    g.clip();
    drawCloud(g, wx + ((animTime * 9) % (ww + 60)) - 30, wy + wh * 0.36, 0.48);
    g.restore();
    roundRectPath(g, wx, wy, ww, wh, 8);
    g.strokeStyle = 'rgba(255,255,255,0.95)';
    g.lineWidth = 4;
    g.stroke();
    g.beginPath();
    g.moveTo(wx + ww / 2, wy);
    g.lineTo(wx + ww / 2, wy + wh);
    g.moveTo(wx, wy + wh * 0.55);
    g.lineTo(wx + ww, wy + wh * 0.55);
    g.stroke();

    // Baseboard and warm oak floor
    const floorY = ch * 0.80;
    g.fillStyle = '#d9b58e';
    g.fillRect(0, floorY, cw, ch - floorY);
    g.fillStyle = '#c49d75';
    g.fillRect(0, floorY, cw, 5);
    g.strokeStyle = 'rgba(130, 92, 54, 0.16)';
    g.lineWidth = 1.5;
    for (let x = -10; x < cw + 40; x += 48) {
      g.beginPath();
      g.moveTo(x, floorY + 5);
      g.lineTo(x + 28, ch);
      g.stroke();
    }

    // Soft guitar shadow on floor
    g.fillStyle = 'rgba(60, 75, 76, 0.1)';
    g.beginPath();
    g.ellipse(cw * 0.25, floorY + 12, cw * 0.23, 10, 0, 0, TAU);
    g.fill();

    // Horizontal enlarged guitar on the left
    const bodyCx = g1.sx1 + (g1.sx2 - g1.sx1) * 0.35;
    const neckEndX = g1.sx2 + (isNarrow ? 12 : 24);
    const bodyH = g1.bodyR * 0.88;

    // Guitar neck behind body rim
    const neckH = isNarrow ? 22 : 26;
    roundRectPath(g, bodyCx + bodyH * 0.55, g1.sy - neckH / 2, neckEndX - (bodyCx + bodyH * 0.55), neckH, 5);
    const neckGrad = g.createLinearGradient(0, g1.sy - neckH / 2, 0, g1.sy + neckH / 2);
    neckGrad.addColorStop(0, '#6c4936');
    neckGrad.addColorStop(1, '#4d3224');
    g.fillStyle = neckGrad;
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = 2;
    g.stroke();

    // Frets
    g.strokeStyle = 'rgba(235, 224, 200, 0.75)';
    g.lineWidth = 1.4;
    const fretStart = bodyCx + bodyH * 0.9;
    for (let fx = fretStart; fx < neckEndX - 10; fx += 14) {
      g.beginPath();
      g.moveTo(fx, g1.sy - neckH / 2 + 2);
      g.lineTo(fx, g1.sy + neckH / 2 - 2);
      g.stroke();
    }

    // Guitar body (figure-8 bouts horizontal)
    const bodyLeft = Math.max(-18, g1.sx1 - bodyH * 0.52);
    const bodyRight = g1.sx2 - (isNarrow ? 14 : 26);
    const midX = (bodyLeft + bodyRight) * 0.53;
    g.save();
    g.beginPath();
    g.moveTo(midX, g1.sy - bodyH * 0.66);
    g.bezierCurveTo(bodyLeft + (midX - bodyLeft) * 0.45, g1.sy - bodyH * 1.15, bodyLeft, g1.sy - bodyH * 0.72, bodyLeft, g1.sy);
    g.bezierCurveTo(bodyLeft, g1.sy + bodyH * 0.72, bodyLeft + (midX - bodyLeft) * 0.45, g1.sy + bodyH * 1.15, midX, g1.sy + bodyH * 0.66);
    g.bezierCurveTo(midX + (bodyRight - midX) * 0.45, g1.sy + bodyH * 0.98, bodyRight, g1.sy + bodyH * 0.62, bodyRight, g1.sy);
    g.bezierCurveTo(bodyRight, g1.sy - bodyH * 0.62, midX + (bodyRight - midX) * 0.45, g1.sy - bodyH * 0.98, midX, g1.sy - bodyH * 0.66);
    g.closePath();

    const woodGrad = g.createRadialGradient(bodyCx - 12, g1.sy - 20, 8, bodyCx, g1.sy, bodyH * 1.35);
    woodGrad.addColorStop(0, '#f9d295');
    woodGrad.addColorStop(0.55, '#e6a863');
    woodGrad.addColorStop(1, '#bd7235');
    g.fillStyle = woodGrad;
    g.fill();
    g.strokeStyle = '#73411e';
    g.lineWidth = 3;
    g.stroke();
    g.restore();

    // Sound hole & rosette
    const holeX = g1.smx + (bodyRight - g1.smx) * 0.06;
    const holeR = bodyH * 0.4;
    g.beginPath();
    g.arc(holeX, g1.sy, holeR + 5, 0, TAU);
    g.strokeStyle = '#8b4e27';
    g.lineWidth = 3;
    g.stroke();
    g.beginPath();
    g.arc(holeX, g1.sy, holeR, 0, TAU);
    const holeGrad = g.createRadialGradient(holeX, g1.sy, 4, holeX, g1.sy, holeR);
    holeGrad.addColorStop(0, '#2a1a12');
    holeGrad.addColorStop(1, '#4d3020');
    g.fillStyle = holeGrad;
    g.fill();

    // Bridge on the left
    roundRectPath(g, g1.sx1 - 12, g1.sy - 24, 20, 48, 4);
    g.fillStyle = '#5a3622';
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = 1.6;
    g.stroke();
    // Saddle & nut
    g.fillStyle = '#fffaf0';
    g.fillRect(g1.sx1 + 2, g1.sy - 16, 4, 32);
    g.fillRect(g1.sx2 - 3, g1.sy - 11, 5, 22);

    // Tuning peg nub on right end
    g.fillStyle = '#d7e2e4';
    g.strokeStyle = INK;
    g.lineWidth = 1.5;
    g.beginPath();
    g.arc(neckEndX + 2, g1.sy - 14, 5, 0, TAU);
    g.fill();
    g.stroke();

    // Thick guitar string (static, dragged, or rapidly vibrating)
    const strLen = g1.sx2 - g1.sx1;
    const isVib = stringTimer > 0.04;
    if (draggingString) {
      const px = g1.sx1 + strLen * dragXNorm;
      const py = g1.sy + dragPull;
      g.beginPath();
      g.moveTo(g1.sx1 + 4, g1.sy);
      g.quadraticCurveTo(px, py, g1.sx2, g1.sy);
      g.strokeStyle = '#ff9a5b';
      g.lineWidth = 5;
      g.lineCap = 'round';
      g.stroke();
      g.beginPath();
      g.arc(px, py, 8, 0, TAU);
      g.fillStyle = 'rgba(242, 162, 138, 0.9)';
      g.fill();
      g.strokeStyle = '#1f555c';
      g.lineWidth = 2;
      g.stroke();
    } else if (isVib) {
      const decay = posterFrozen ? 0.9 : Math.pow(stringTimer / stringMaxDur, 1.35);
      const maxA = stringAmp * decay;
      if (reducedMotion) {
        // Gentle double outline without fast jitter
        [-maxA * 0.45, 0, maxA * 0.45].forEach((off, i) => {
          g.beginPath();
          g.moveTo(g1.sx1 + 4, g1.sy);
          g.quadraticCurveTo(g1.smx, g1.sy + off, g1.sx2, g1.sy);
          g.strokeStyle = i === 1 ? '#fef8eb' : 'rgba(92, 182, 224, 0.55)';
          g.lineWidth = i === 1 ? 4.5 : 3;
          g.stroke();
        });
      } else {
        // Rapid blurred multi-string motion
        const osc = Math.sin(animTime * 78) * maxA;
        for (let k = -2; k <= 2; k++) {
          const off = k === 0 ? osc : osc * (0.45 + k * 0.25) * -0.9;
          g.beginPath();
          g.moveTo(g1.sx1 + 4, g1.sy);
          g.quadraticCurveTo(g1.smx, g1.sy + off, g1.sx2, g1.sy);
          g.strokeStyle = k === 0 ? '#fffdf5' : `rgba(116, 198, 232, ${0.42 - Math.abs(k) * 0.1})`;
          g.lineWidth = k === 0 ? 4.4 : 2.8;
          g.stroke();
        }
        // Subtle up/down motion arrow indicator near midpoint
        const arrowY = Math.max(20, maxA * 0.72 + 12);
        g.strokeStyle = 'rgba(31, 85, 92, 0.52)';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(g1.smx, g1.sy - arrowY);
        g.lineTo(g1.smx, g1.sy - arrowY - 12);
        g.moveTo(g1.smx - 5, g1.sy - arrowY - 7);
        g.lineTo(g1.smx, g1.sy - arrowY - 12);
        g.lineTo(g1.smx + 5, g1.sy - arrowY - 7);
        g.moveTo(g1.smx, g1.sy + arrowY);
        g.lineTo(g1.smx, g1.sy + arrowY + 12);
        g.moveTo(g1.smx - 5, g1.sy + arrowY + 7);
        g.lineTo(g1.smx, g1.sy + arrowY + 12);
        g.lineTo(g1.smx + 5, g1.sy + arrowY + 7);
        g.stroke();
      }
    } else {
      g.beginPath();
      g.moveTo(g1.sx1 + 4, g1.sy);
      g.lineTo(g1.sx2, g1.sy);
      g.strokeStyle = '#fff9ea';
      g.lineWidth = 4.6;
      g.lineCap = 'round';
      g.stroke();
      g.strokeStyle = 'rgba(80, 62, 42, 0.45)';
      g.lineWidth = 1.4;
      g.stroke();
    }

    // Air wave arcs radiating from vibrating string to ear
    drawAirArcs(waves.filter((w) => w.kind === 'guitar'));

    // Guitar label cleanly beneath body
    drawLabelPill(g, '吉他', g1.sx1 + (g1.sx2 - g1.sx1) * 0.4, Math.min(ch - 22, g1.sy + bodyH + 26), {
      maxW: cw,
      maxH: ch
    });

    // Drag prompt cue when ready to act
    if (phase === 'act' && !step1Interacted && !draggingString && stringTimer <= 0) {
      const bob = reducedMotion ? 0 : Math.sin(animTime * 4.5) * 4;
      drawLabelPill(g, '↑ 往上拉', g1.smx, g1.sy - 44 + bob, {
        bg: 'rgba(230, 245, 247, 0.96)',
        stroke: '#1f555c',
        color: '#1f555c',
        maxW: cw,
        maxH: ch
      });
    }

    // Child profile facing right (big ear on left catching air waves!)
    const { hx, hy, hr, earX, earY, earR } = g1;
    const isBlink = (animTime % 4.1) > 3.94;
    const earShakeX = (earVibrating && !reducedMotion) ? Math.sin(animTime * 55) * 2.8 : 0;

    // Shoulders / cute teal sweater
    g.beginPath();
    g.moveTo(hx - hr * 0.72, ch);
    g.quadraticCurveTo(hx - hr * 0.65, hy + hr * 1.12, hx + hr * 0.05, hy + hr * 1.05);
    g.quadraticCurveTo(hx + hr * 0.72, hy + hr * 1.1, hx + hr * 0.85, ch);
    g.closePath();
    g.fillStyle = '#73bfb8';
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = 2.2;
    g.stroke();

    // Neck
    g.fillStyle = '#f5cfb0';
    g.fillRect(hx - hr * 0.25, hy + hr * 0.76, hr * 0.5, hr * 0.42);

    // Head profile facing right
    g.save();
    g.beginPath();
    g.arc(hx, hy, hr, 0, TAU);
    const skinGrad = g.createRadialGradient(hx + hr * 0.2, hy - hr * 0.25, hr * 0.1, hx, hy, hr);
    skinGrad.addColorStop(0, '#ffe4cc');
    skinGrad.addColorStop(1, '#efc09a');
    g.fillStyle = skinGrad;
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = 2.2;
    g.stroke();
    g.restore();

    // Small cute nose pointing right
    g.beginPath();
    g.moveTo(hx + hr * 0.92, hy - hr * 0.05);
    g.quadraticCurveTo(hx + hr * 1.15, hy + hr * 0.06, hx + hr * 0.9, hy + hr * 0.18);
    g.fillStyle = '#f0be96';
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = 2;
    g.stroke();

    // Cute hair cap (dark warm brown)
    g.beginPath();
    g.arc(hx - hr * 0.06, hy - hr * 0.12, hr * 1.02, Math.PI * 0.78, Math.PI * 1.92);
    g.quadraticCurveTo(hx + hr * 0.65, hy - hr * 0.52, hx + hr * 0.25, hy - hr * 0.45);
    g.quadraticCurveTo(hx - hr * 0.1, hy - hr * 0.35, hx - hr * 0.38, hy + hr * 0.56);
    g.closePath();
    g.fillStyle = '#402c24';
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = 2;
    g.stroke();

    // Eye, blush, happy smile on right side
    const eyeX = hx + hr * 0.54;
    const eyeY = hy - hr * 0.08;
    if (isBlink) {
      g.beginPath();
      g.moveTo(eyeX - 6, eyeY);
      g.lineTo(eyeX + 6, eyeY);
      g.strokeStyle = '#2d1e18';
      g.lineWidth = 2.5;
      g.lineCap = 'round';
      g.stroke();
    } else {
      g.beginPath();
      g.ellipse(eyeX, eyeY, hr * 0.1, hr * 0.13, 0, 0, TAU);
      g.fillStyle = '#2d1e18';
      g.fill();
      g.beginPath();
      g.arc(eyeX + 2, eyeY - 3, hr * 0.036, 0, TAU);
      g.fillStyle = '#ffffff';
      g.fill();
    }
    g.beginPath();
    g.ellipse(hx + hr * 0.46, hy + hr * 0.28, hr * 0.16, hr * 0.09, 0, 0, TAU);
    g.fillStyle = 'rgba(242, 146, 130, 0.42)';
    g.fill();
    g.beginPath();
    g.arc(hx + hr * 0.64, hy + hr * 0.34, hr * 0.16, 0.2, Math.PI * 0.72);
    g.strokeStyle = '#8b4c3a';
    g.lineWidth = 2.2;
    g.stroke();

    // BIG EAR with visible inner cutaway & eardrum disc
    g.save();
    g.translate(earX, earY);
    if (earVibrating) {
      g.beginPath();
      g.arc(0, 0, earR + 7, Math.PI * 0.62, Math.PI * 1.38);
      g.strokeStyle = 'rgba(92, 182, 224, 0.75)';
      g.lineWidth = 3;
      g.stroke();
    }
    g.beginPath();
    g.ellipse(0, 0, earR * 0.9, earR, -0.08, 0, TAU);
    g.fillStyle = '#f8cfaa';
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = 2.4;
    g.stroke();

    // Inner ear hollow
    g.beginPath();
    g.ellipse(earR * 0.06, 0, earR * 0.58, earR * 0.68, -0.05, 0, TAU);
    g.fillStyle = '#eab19a';
    g.fill();

    // Eardrum disc (耳膜) vibrating when wave arrives!
    const drumR = Math.max(7, earR * 0.4);
    g.beginPath();
    g.ellipse(earR * 0.12 + earShakeX, 0, drumR * 0.56, drumR * 0.92, 0.06, 0, TAU);
    g.fillStyle = earVibrating ? '#ff9f80' : '#f7d5ca';
    g.fill();
    g.strokeStyle = earVibrating ? '#b8422b' : '#8f5247';
    g.lineWidth = earVibrating ? 2.6 : 1.8;
    g.stroke();
    g.restore();

    // Leader line & crisp non-overlapping label "耳膜" below ear
    const lblX = earX - (isNarrow ? 18 : 22);
    const lblY = Math.min(ch - 22, earY + earR + (isNarrow ? 34 : 30));
    g.beginPath();
    g.moveTo(earX + earR * 0.08, earY + earR * 0.5);
    g.lineTo(lblX, lblY - 11);
    g.strokeStyle = 'rgba(31, 85, 92, 0.65)';
    g.lineWidth = 1.8;
    g.stroke();
    drawLabelPill(g, '耳膜', lblX, lblY, { maxW: cw, maxH: ch });

    // Musical notes ♪ floating when ear vibrates
    if (earVibrating) {
      const bob = reducedMotion ? 0 : Math.sin(animTime * 6) * 6;
      drawNote(g, hx - hr * 0.15, hy - hr * 1.18 + bob, isNarrow ? 20 : 24, '#1f555c', 0.96);
      drawNote(g, hx + hr * 0.5, hy - hr * 1.42 - bob * 0.6, isNarrow ? 16 : 19, '#e07a5f', 0.88);
    }
  }

  function drawJetAndHouse() {
    const g2 = getStep2Geo();
    // Blue sky gradient
    const skyGrad = g.createLinearGradient(0, 0, 0, g2.groundY);
    skyGrad.addColorStop(0, '#9bd6f5');
    skyGrad.addColorStop(0.68, '#d4effc');
    skyGrad.addColorStop(1, '#eaf8ff');
    g.fillStyle = skyGrad;
    g.fillRect(0, 0, cw, ch);

    // Gentle sun top-left
    const sunR = isNarrow ? 22 : 28;
    const sunX = cw * 0.11;
    const sunY = ch * 0.11;
    const rayPulse = reducedMotion ? 0 : Math.sin(animTime * 2) * 3;
    g.save();
    g.fillStyle = 'rgba(255, 224, 120, 0.32)';
    g.beginPath();
    g.arc(sunX, sunY, sunR + 10 + rayPulse, 0, TAU);
    g.fill();
    g.fillStyle = '#ffe066';
    g.beginPath();
    g.arc(sunX, sunY, sunR, 0, TAU);
    g.fill();
    g.restore();

    // Soft drifting clouds
    const c1x = ((animTime * 10 + 40) % (cw + 120)) - 60;
    const c2x = ((animTime * 6 + cw * 0.58) % (cw + 120)) - 60;
    drawCloud(g, c1x, ch * 0.15, isNarrow ? 0.65 : 0.85);
    drawCloud(g, c2x, ch * 0.28, isNarrow ? 0.58 : 0.78);

    // Rolling soft green hills
    g.fillStyle = '#a8dda8';
    g.beginPath();
    g.moveTo(0, g2.groundY);
    g.quadraticCurveTo(cw * 0.25, g2.groundY - ch * 0.16, cw * 0.52, g2.groundY - ch * 0.04);
    g.quadraticCurveTo(cw * 0.8, g2.groundY - ch * 0.18, cw, g2.groundY - ch * 0.05);
    g.lineTo(cw, g2.groundY);
    g.closePath();
    g.fill();

    // Foreground lawn
    const grassGrad = g.createLinearGradient(0, g2.groundY, 0, ch);
    grassGrad.addColorStop(0, '#80c67d');
    grassGrad.addColorStop(1, '#66ae64');
    g.fillStyle = grassGrad;
    g.fillRect(0, g2.groundY, cw, ch - g2.groundY);

    // House shadow
    g.fillStyle = 'rgba(40, 72, 42, 0.16)';
    g.beginPath();
    g.ellipse(cw / 2, g2.groundY + 6, g2.houseW * 0.56, 10, 0, 0, TAU);
    g.fill();

    // House body
    roundRectPath(g, g2.houseX, g2.houseY, g2.houseW, g2.houseH, 4);
    const hGrad = g.createLinearGradient(g2.houseX, g2.houseY, g2.houseX, g2.groundY);
    hGrad.addColorStop(0, '#fffaf0');
    hGrad.addColorStop(1, '#f4e8d2');
    g.fillStyle = hGrad;
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = 2.4;
    g.stroke();

    // Chimney
    const chW = g2.houseW * 0.14;
    const chH = g2.houseH * 0.28;
    g.fillStyle = '#bf6a52';
    g.fillRect(g2.houseX + g2.houseW * 0.72, g2.houseY - chH * 1.15, chW, chH);
    g.strokeStyle = INK;
    g.lineWidth = 2;
    g.strokeRect(g2.houseX + g2.houseW * 0.72, g2.houseY - chH * 1.15, chW, chH);

    // Pitched terracotta roof
    const roofOver = g2.houseW * 0.11;
    const roofPeakY = g2.houseY - g2.houseH * 0.42;
    g.beginPath();
    g.moveTo(g2.houseX - roofOver, g2.houseY + 4);
    g.lineTo(g2.houseX + g2.houseW / 2, roofPeakY);
    g.lineTo(g2.houseX + g2.houseW + roofOver, g2.houseY + 4);
    g.closePath();
    const rGrad = g.createLinearGradient(0, roofPeakY, 0, g2.houseY);
    rGrad.addColorStop(0, '#e38364');
    rGrad.addColorStop(1, '#bd5c40');
    g.fillStyle = rGrad;
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = 2.5;
    g.lineJoin = 'round';
    g.stroke();

    // Door on the right of house
    const doorW = g2.houseW * 0.23;
    const doorH = g2.houseH * 0.56;
    const doorX = g2.houseX + g2.houseW * 0.69;
    const doorY = g2.groundY - doorH;
    roundRectPath(g, doorX, doorY, doorW, doorH, 5);
    g.fillStyle = '#a46a42';
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = 2;
    g.stroke();
    g.beginPath();
    g.arc(doorX + doorW * 0.22, doorY + doorH * 0.54, 3.2, 0, TAU);
    g.fillStyle = '#ffd966';
    g.fill();

    // House Window (rattles ONLY when wave arcs hit it!)
    const jx = (windowShaking && !reducedMotion) ? Math.sin(animTime * 68) * 3.8 : 0;
    const jy = (windowShaking && !reducedMotion) ? Math.cos(animTime * 54) * 1.8 : 0;
    const jrot = (windowShaking && !reducedMotion) ? Math.sin(animTime * 48) * 0.045 : 0;

    g.save();
    g.translate(g2.winCx + jx, g2.winCy + jy);
    g.rotate(jrot);
    // Warm room glow inside window
    const ww = g2.winW;
    const wh = g2.winH;
    g.fillStyle = '#fff1cf';
    g.fillRect(-ww / 2, -wh / 2, ww, wh);

    // Cute Grade 1 kid peeking out inside the window!
    const khr = Math.min(ww * 0.24, wh * 0.34);
    const kBlink = (animTime % 3.8) > 3.65;
    g.save();
    g.beginPath();
    g.rect(-ww / 2, -wh / 2, ww, wh);
    g.clip();
    // Shoulders
    g.fillStyle = '#e78c73';
    g.beginPath();
    g.arc(0, wh * 0.55, khr * 1.35, Math.PI, TAU);
    g.fill();
    // Head
    g.fillStyle = '#f8d4b4';
    g.beginPath();
    g.arc(0, wh * 0.14, khr, 0, TAU);
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = 1.6;
    g.stroke();
    // Hair
    g.fillStyle = '#332520';
    g.beginPath();
    g.arc(0, wh * 0.09, khr * 1.03, Math.PI * 0.95, Math.PI * 2.05);
    g.fill();
    // Eyes
    if (kBlink) {
      g.beginPath();
      g.moveTo(-khr * 0.45, wh * 0.16);
      g.lineTo(-khr * 0.15, wh * 0.16);
      g.moveTo(khr * 0.15, wh * 0.16);
      g.lineTo(khr * 0.45, wh * 0.16);
      g.strokeStyle = '#2d1e18';
      g.lineWidth = 1.8;
      g.stroke();
    } else {
      g.fillStyle = '#2d1e18';
      g.beginPath();
      g.arc(-khr * 0.32, wh * 0.16, Math.max(1.8, khr * 0.14), 0, TAU);
      g.arc(khr * 0.32, wh * 0.16, Math.max(1.8, khr * 0.14), 0, TAU);
      g.fill();
    }
    // Slight O surprise mouth when window rattles, happy smile otherwise
    g.strokeStyle = '#994e3f';
    g.lineWidth = 1.6;
    g.beginPath();
    if (windowShaking) {
      g.ellipse(0, wh * 0.31, khr * 0.18, khr * 0.2, 0, 0, TAU);
      g.fillStyle = '#d96c5a';
      g.fill();
    } else {
      g.arc(0, wh * 0.26, khr * 0.24, 0.25, Math.PI - 0.25);
    }
    g.stroke();
    g.restore();

    // Blue-tinted window reflection sheen
    g.fillStyle = 'rgba(170, 224, 248, 0.34)';
    g.fillRect(-ww / 2, -wh / 2, ww, wh);
    g.strokeStyle = 'rgba(255,255,255,0.68)';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(-ww * 0.35, wh * 0.38);
    g.lineTo(-ww * 0.05, -wh * 0.38);
    g.stroke();

    // Wooden window frame & crossbars
    g.strokeStyle = windowShaking ? '#1f555c' : '#6c4932';
    g.lineWidth = windowShaking ? 4 : 3.2;
    g.strokeRect(-ww / 2, -wh / 2, ww, wh);
    g.lineWidth = 2.4;
    g.beginPath();
    g.moveTo(0, -wh / 2);
    g.lineTo(0, wh / 2);
    g.moveTo(-ww / 2, 0);
    g.lineTo(ww / 2, 0);
    g.stroke();

    // Extra subtle shake brackets if reducedMotion or rattling
    if (windowShaking) {
      g.strokeStyle = '#1f555c';
      g.lineWidth = 2.4;
      [-1, 1].forEach((dir) => {
        const bx = dir * (ww / 2 + 8);
        g.beginPath();
        g.arc(bx, 0, 12, dir === 1 ? -0.7 : Math.PI - 0.7, dir === 1 ? 0.7 : Math.PI + 0.7);
        g.stroke();
      });
    }
    g.restore();

    // Air wave arcs radiating downward from jet engine
    drawAirArcs(waves.filter((w) => w.kind === 'jet'));

    // Window rattle comic label ONLY while shaking
    if (windowShaking) {
      const wobble = reducedMotion ? 0 : Math.sin(animTime * 42) * 2.5;
      drawLabelPill(g, '喀啦喀啦', g2.winCx + wobble, g2.houseY - 2, {
        bg: 'rgba(255, 245, 214, 0.96)',
        stroke: '#c96f4a',
        color: '#9e432c',
        maxW: cw,
        maxH: ch
      });
    }

    // Guide arrow before first drag
    if (phase === 'act' && !step2Interacted && !jetFlying && !draggingJet) {
      const bob = reducedMotion ? 0 : Math.sin(animTime * 4.5) * 4;
      const gx = clamp(g2.jetPx + 74 * g2.jetScale + bob, 90, cw - 70);
      drawLabelPill(g, '往右拖 →', gx, g2.jetY, {
        bg: 'rgba(230, 245, 247, 0.95)',
        stroke: '#1f555c',
        color: '#1f555c',
        maxW: cw,
        maxH: ch
      });
    }

    // Jetliner
    const engVib = jetEngineTimer > 0 && !reducedMotion ? Math.sin(animTime * 72) * 1.6 : 0;
    g.save();
    g.translate(g2.jetPx, g2.jetY + engVib);
    g.scale(g2.jetScale, g2.jetScale);

    // Exhaust streak when flying/moving
    if (jetEngineTimer > 0) {
      const tailLen = 28 + Math.sin(animTime * 30) * 6;
      const exGrad = g.createLinearGradient(-16, 13, -16 - tailLen, 13);
      exGrad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
      exGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      g.strokeStyle = exGrad;
      g.lineWidth = 6;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(-14, 13);
      g.lineTo(-14 - tailLen, 13);
      g.stroke();
    }

    // Vertical tail fin
    g.beginPath();
    g.moveTo(-24, -4);
    g.lineTo(-42, -23);
    g.lineTo(-48, -23);
    g.lineTo(-40, 2);
    g.closePath();
    g.fillStyle = '#1f555c';
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = 2;
    g.stroke();

    // Fuselage
    g.beginPath();
    g.moveTo(-44, 0);
    g.quadraticCurveTo(-40, -10, -20, -10);
    g.lineTo(24, -10);
    g.quadraticCurveTo(46, -8, 52, 2);
    g.quadraticCurveTo(46, 10, 24, 10);
    g.lineTo(-34, 8);
    g.closePath();
    const fGrad = g.createLinearGradient(0, -10, 0, 10);
    fGrad.addColorStop(0, '#ffffff');
    fGrad.addColorStop(1, '#dce7ea');
    g.fillStyle = fGrad;
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = 2.2;
    g.stroke();

    // Coral stripe & windows
    g.strokeStyle = '#f2a28a';
    g.lineWidth = 3.5;
    g.beginPath();
    g.moveTo(-34, 1);
    g.lineTo(30, 1);
    g.stroke();

    // Cockpit window
    g.beginPath();
    g.moveTo(28, -8);
    g.quadraticCurveTo(38, -7, 42, -1);
    g.lineTo(28, -1);
    g.closePath();
    g.fillStyle = '#3b6a7a';
    g.fill();

    // Wing
    g.beginPath();
    g.moveTo(4, 2);
    g.lineTo(-22, 16);
    g.lineTo(-30, 14);
    g.lineTo(-10, 2);
    g.closePath();
    g.fillStyle = '#c9dbe0';
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = 1.8;
    g.stroke();

    // Under-wing Engine pod (highlighted when vibrating!)
    roundRectPath(g, -13, 8, 22, 11, 5);
    g.fillStyle = jetEngineTimer > 0 ? '#f2a28a' : '#8da3aa';
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = 2;
    g.stroke();
    g.restore();

    // Ground label cleanly placed
    drawLabelPill(g, '窗戶', g2.winCx, Math.min(ch - 18, g2.groundY + 18), { maxW: cw, maxH: ch });
  }

  function drawStageKid(row, hears) {
    const { x, y, headY, hr, kid, idx } = row;
    const bob = (hears && !reducedMotion) ? Math.sin(animTime * 10 + idx) * 2.5 : 0;
    const isBlink = ((animTime + idx * 1.1) % 4.3) > 4.14;

    // Seat backrest & cushion behind/under child (crimson plush)
    const seatW = hr * 2.2;
    roundRectPath(g, x + hr * 0.25, y - hr * 1.9, hr * 0.72, hr * 2.35, 6);
    g.fillStyle = '#a83c42';
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = 2;
    g.stroke();

    roundRectPath(g, x - seatW * 0.55, y - hr * 0.08, seatW * 0.96, hr * 0.52, 6);
    g.fillStyle = '#c44b52';
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = 2;
    g.stroke();

    // Child torso facing left toward stage
    g.save();
    g.translate(0, bob);
    roundRectPath(g, x - hr * 0.55, headY + hr * 0.85, hr * 1.05, hr * 1.15, 7);
    g.fillStyle = kid.shirt;
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = 1.8;
    g.stroke();

    // Pigtails behind
    if (kid.style === 'pigtails') {
      g.fillStyle = kid.hair;
      g.beginPath();
      g.arc(x + hr * 0.78, headY - hr * 0.1, hr * 0.42, 0, TAU);
      g.fill();
      g.strokeStyle = INK;
      g.lineWidth = 1.6;
      g.stroke();
    }

    // Head
    g.beginPath();
    g.arc(x, headY, hr, 0, TAU);
    g.fillStyle = kid.skin;
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = 1.8;
    g.stroke();

    // Hair
    g.fillStyle = kid.hair;
    g.beginPath();
    if (kid.style === 'curly') {
      g.arc(x + hr * 0.1, headY - hr * 0.35, hr * 0.85, Math.PI * 0.85, Math.PI * 2.15);
      g.arc(x + hr * 0.6, headY - hr * 0.25, hr * 0.48, 0, TAU);
    } else {
      g.arc(x + hr * 0.08, headY - hr * 0.16, hr * 1.0, Math.PI * 1.05, Math.PI * 2.25);
    }
    g.fill();

    // Face facing left (watching stage!)
    const ex = x - hr * 0.38;
    const ey = headY - hr * 0.04;
    if (isBlink) {
      g.beginPath();
      g.moveTo(ex - 4, ey);
      g.lineTo(ex + 4, ey);
      g.strokeStyle = '#241816';
      g.lineWidth = 2;
      g.stroke();
    } else {
      g.fillStyle = '#241816';
      g.beginPath();
      g.arc(ex, ey, Math.max(2, hr * 0.14), 0, TAU);
      g.fill();
    }
    if (kid.style === 'glasses') {
      g.strokeStyle = '#1f555c';
      g.lineWidth = 1.8;
      g.beginPath();
      g.arc(ex, ey, hr * 0.28, 0, TAU);
      g.stroke();
    }
    // Smile
    g.beginPath();
    g.arc(x - hr * 0.35, headY + hr * 0.26, hr * 0.2, 0.25, Math.PI * 0.78);
    g.strokeStyle = '#8b4c3a';
    g.lineWidth = 1.6;
    g.stroke();

    // Hearing indicator note ♪
    if (hears) {
      const nb = reducedMotion ? 0 : Math.sin(animTime * 7 + idx * 1.5) * 4;
      drawNote(g, x - hr * 0.15, headY - hr * 1.2 + nb, isNarrow ? 17 : 21, '#ffe066', 0.98);
    }
    g.restore();
  }

  function drawInstrument(inst, vib, showPulse) {
    const jx = (vib > 0 && !reducedMotion) ? Math.sin(animTime * 68) * 3.2 : 0;
    const jrot = (vib > 0 && !reducedMotion) ? Math.sin(animTime * 54) * 0.07 : 0;
    const r = inst.r;
    const g3 = getStep3Geo();

    // Stand pole anchored firmly to stage top
    g.strokeStyle = '#6c7c80';
    g.lineWidth = 3.2;
    g.beginPath();
    if (inst.id === 'drum') {
      g.moveTo(inst.x - r * 0.5, inst.y + r * 0.7);
      g.lineTo(inst.x - r * 0.65, g3.stageTop + 4);
      g.moveTo(inst.x + r * 0.5, inst.y + r * 0.7);
      g.lineTo(inst.x + r * 0.65, g3.stageTop + 4);
    } else {
      g.moveTo(inst.x, inst.y + r * 0.25);
      g.lineTo(inst.x, g3.stageTop + 4);
      g.moveTo(inst.x - 14, g3.stageTop + 6);
      g.lineTo(inst.x + 14, g3.stageTop + 6);
    }
    g.stroke();

    // Gentle pulsing tap ring before student taps
    if (showPulse) {
      const pr = r * (1.18 + (reducedMotion ? 0 : Math.sin(animTime * 4) * 0.12));
      g.beginPath();
      g.arc(inst.x, inst.y, pr, 0, TAU);
      g.strokeStyle = 'rgba(255, 232, 166, 0.72)';
      g.lineWidth = 2.5;
      g.stroke();
    }

    g.save();
    g.translate(inst.x + jx, inst.y);
    g.rotate(jrot);
    if (inst.id === 'drum') {
      // Friendly red & cream snare/floor drum
      roundRectPath(g, -r * 0.88, -r * 0.56, r * 1.76, r * 1.15, 6);
      const dGrad = g.createLinearGradient(-r, 0, r, 0);
      dGrad.addColorStop(0, '#c23f43');
      dGrad.addColorStop(0.5, '#e86862');
      dGrad.addColorStop(1, '#ad353a');
      g.fillStyle = dGrad;
      g.fill();
      g.strokeStyle = INK;
      g.lineWidth = 2;
      g.stroke();

      // White lacing zig-zag
      g.strokeStyle = '#fff3d6';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(-r * 0.65, -r * 0.48);
      g.lineTo(-r * 0.3, r * 0.48);
      g.lineTo(0, -r * 0.48);
      g.lineTo(r * 0.3, r * 0.48);
      g.lineTo(r * 0.65, -r * 0.48);
      g.stroke();

      // Top drum skin
      g.beginPath();
      g.ellipse(0, -r * 0.56, r * 0.88, r * 0.3, 0, 0, TAU);
      g.fillStyle = '#fff9ec';
      g.fill();
      g.strokeStyle = INK;
      g.lineWidth = 2;
      g.stroke();
    } else if (inst.id === 'cymbal') {
      // Golden shimmering brass cymbal
      g.beginPath();
      g.ellipse(0, 0, r * 1.05, r * 0.34, -0.1, 0, TAU);
      const cGrad = g.createLinearGradient(-r, -6, r, 8);
      cGrad.addColorStop(0, '#d69d2c');
      cGrad.addColorStop(0.45, '#ffe685');
      cGrad.addColorStop(1, '#bd831c');
      g.fillStyle = cGrad;
      g.fill();
      g.strokeStyle = '#75500c';
      g.lineWidth = 2;
      g.stroke();
      g.beginPath();
      g.arc(0, -r * 0.14, r * 0.24, Math.PI, TAU);
      g.fillStyle = '#f5cb5c';
      g.fill();
      g.stroke();
    } else {
      // Brass horn facing right
      g.beginPath();
      g.moveTo(-r * 0.85, -r * 0.15);
      g.lineTo(r * 0.28, -r * 0.22);
      g.quadraticCurveTo(r * 0.66, -r * 0.55, r * 0.88, -r * 0.72);
      g.lineTo(r * 0.88, r * 0.72);
      g.quadraticCurveTo(r * 0.66, r * 0.55, r * 0.28, r * 0.22);
      g.lineTo(-r * 0.85, r * 0.15);
      g.closePath();
      const bGrad = g.createLinearGradient(0, -r * 0.7, 0, r * 0.7);
      bGrad.addColorStop(0, '#ffe885');
      bGrad.addColorStop(0.5, '#f0b83a');
      bGrad.addColorStop(1, '#be831a');
      g.fillStyle = bGrad;
      g.fill();
      g.strokeStyle = '#6f4b0c';
      g.lineWidth = 2;
      g.stroke();
      // Mouthpiece
      g.fillStyle = '#d49d27';
      g.fillRect(-r * 1.0, -r * 0.22, r * 0.18, r * 0.44);
      // Horn opening
      g.beginPath();
      g.ellipse(r * 0.86, 0, r * 0.14, r * 0.68, 0, 0, TAU);
      g.fillStyle = '#734b10';
      g.fill();
    }
    g.restore();

    // Non-overlapping crisp label
    const lblY = inst.id === 'drum'
      ? Math.min(ch - 18, g3.stageTop + 28)
      : Math.max(22, inst.y - r - 18);
    drawLabelPill(g, inst.label, inst.x, lblY, { maxW: cw, maxH: ch });

    // Short sound word popup ("咚！", "鏗！", "嘟！")
    if (instBadgeTimers[inst.id] > 0) {
      drawLabelPill(g, inst.sound, inst.x + r * 0.9, Math.max(24, inst.y - r * 0.5), {
        bg: 'rgba(255, 244, 198, 0.96)',
        stroke: '#d69d2c',
        color: '#6e470c',
        maxW: cw,
        maxH: ch
      });
    }
  }

  function drawMrRuiz(x, footY, scale) {
    // Warm cameo of Teacher Ruiz (dark short hair, glasses, blue sweater) on wide screens
    g.save();
    g.translate(x, footY);
    g.scale(scale, scale);
    // Legs
    g.fillStyle = '#3c4c57';
    g.fillRect(-10, -28, 8, 28);
    g.fillRect(2, -28, 8, 28);
    // Blue sweater torso
    roundRectPath(g, -14, -60, 28, 36, 7);
    g.fillStyle = '#3b73a5';
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = 1.8;
    g.stroke();
    // Head
    g.beginPath();
    g.arc(0, -74, 15, 0, TAU);
    g.fillStyle = '#e7b996';
    g.fill();
    g.stroke();
    // Dark short hair
    g.fillStyle = '#241e1d';
    g.beginPath();
    g.arc(0, -78, 15.5, Math.PI * 0.92, Math.PI * 2.08);
    g.fill();
    // Glasses
    g.strokeStyle = '#1f3436';
    g.lineWidth = 1.8;
    g.beginPath();
    g.arc(-5, -73, 4.5, 0, TAU);
    g.arc(6, -73, 4.5, 0, TAU);
    g.moveTo(-0.5, -73);
    g.lineTo(1.5, -73);
    g.stroke();
    // Smile
    g.beginPath();
    g.arc(1, -66, 4.5, 0.2, Math.PI - 0.2);
    g.strokeStyle = '#7c4536';
    g.lineWidth = 1.6;
    g.stroke();
    g.restore();
  }

  function drawTheater() {
    const g3 = getStep3Geo();
    // Warm deep theater wall gradient
    const bgGrad = g.createLinearGradient(0, 0, 0, ch);
    bgGrad.addColorStop(0, '#363347');
    bgGrad.addColorStop(0.65, '#4b4157');
    bgGrad.addColorStop(1, '#312938');
    g.fillStyle = bgGrad;
    g.fillRect(0, 0, cw, ch);

    // Overhead warm spotlight cone (breathing gently)
    const spotA = reducedMotion ? 0.2 : 0.19 + Math.sin(animTime * 2.2) * 0.03;
    const spotGrad = g.createLinearGradient(g3.stageRight * 0.5, 0, g3.stageRight * 0.5, g3.stageTop);
    spotGrad.addColorStop(0, `rgba(255, 240, 185, ${spotA * 1.4})`);
    spotGrad.addColorStop(1, `rgba(255, 240, 185, ${spotA * 0.35})`);
    g.fillStyle = spotGrad;
    g.beginPath();
    g.moveTo(g3.stageRight * 0.36, 0);
    g.lineTo(g3.stageRight * 0.62, 0);
    g.lineTo(g3.stageRight + 16, g3.stageTop + 4);
    g.lineTo(0, g3.stageTop + 4);
    g.closePath();
    g.fill();

    // Floor base
    g.fillStyle = '#2b2228';
    g.fillRect(0, g3.floorY, cw, ch - g3.floorY);

    // Tiered audience risers (ascending right)
    g3.rows.forEach((row) => {
      const rw = isNarrow ? cw * 0.175 : cw * 0.165;
      const rx = row.x - rw * 0.5;
      g.fillStyle = '#5c3c45';
      g.fillRect(rx, row.y + row.hr * 0.36, rw, ch - row.y);
      g.strokeStyle = 'rgba(255,255,255,0.12)';
      g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(rx, row.y + row.hr * 0.36);
      g.lineTo(rx + rw, row.y + row.hr * 0.36);
      g.stroke();
    });

    // Wooden theater stage left side
    const sGrad = g.createLinearGradient(0, g3.stageTop, 0, g3.floorY);
    sGrad.addColorStop(0, '#cf9963');
    sGrad.addColorStop(0.25, '#a87240');
    sGrad.addColorStop(1, '#784e29');
    g.fillStyle = sGrad;
    g.fillRect(0, g3.stageTop, g3.stageRight, ch - g3.stageTop);
    g.fillStyle = '#e5b783';
    g.fillRect(0, g3.stageTop - 4, g3.stageRight, 8);
    g.strokeStyle = INK;
    g.lineWidth = 2;
    g.strokeRect(-2, g3.stageTop - 4, g3.stageRight + 2, 8);

    // Red velvet curtain drapes (top valance + left side wing)
    const cGrad = g.createLinearGradient(0, 0, 0, 32);
    cGrad.addColorStop(0, '#962c34');
    cGrad.addColorStop(1, '#c94952');
    g.fillStyle = cGrad;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(g3.stageRight + 14, 0);
    const scallops = 5;
    const sw = (g3.stageRight + 14) / scallops;
    for (let i = scallops - 1; i >= 0; i--) {
      g.quadraticCurveTo(i * sw + sw / 2, 34, i * sw, 18);
    }
    g.closePath();
    g.fill();
    g.strokeStyle = '#681a20';
    g.lineWidth = 1.6;
    g.stroke();

    // Left curtain wing
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(isNarrow ? 18 : 34, 0);
    g.quadraticCurveTo(isNarrow ? 24 : 44, g3.stageTop * 0.48, isNarrow ? 10 : 20, g3.stageTop - 4);
    g.lineTo(0, g3.stageTop - 4);
    g.closePath();
    g.fillStyle = '#a8343c';
    g.fill();

    // Teacher Ruiz standing warmly backstage on wide viewports
    if (!isNarrow) {
      drawMrRuiz(cw * 0.068, g3.stageTop - 2, clamp(ch / 360, 0.85, 1.15));
    }

    // Air wave arcs spreading across theater (drawn before row badges/notes)
    drawAirArcs(waves.filter((w) => w.kind === 'inst'));

    // Three instruments on stage
    const showPulse = phase === 'act' && !step3Interacted && demoQueue.length === 0;
    Object.values(g3.instruments).forEach((inst) => {
      drawInstrument(inst, instTimers[inst.id], showPulse);
    });

    // Three rows of audience students & crisp non-overlapping labels
    g3.rows.forEach((row, i) => {
      drawStageKid(row, rowHears[i]);
      drawLabelPill(g, row.label, row.x, Math.min(ch - 18, row.y + row.hr * 1.45 + 14), {
        bg: rowHears[i] ? 'rgba(255, 244, 198, 0.96)' : 'rgba(255, 255, 255, 0.92)',
        stroke: rowHears[i] ? '#e0a938' : null,
        maxW: cw,
        maxH: ch
      });
    });
  }

  function draw() {
    if (destroyed) return;
    g.save();
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, cw, ch);

    if (step === 1) drawGuitarAndKid();
    else if (step === 2) drawJetAndHouse();
    else drawTheater();

    for (const s of sparkles) {
      drawSparkle(g, s.x, s.y, s.r, 1 - s.life / s.maxLife);
    }
    g.restore();
  }

  function normalizeDt(arg) {
    if (typeof arg !== 'number' || !Number.isFinite(arg) || arg <= 0) return 0.016;
    if (arg > 500) {
      const d = lastTickTs == null ? 0.016 : clamp((arg - lastTickTs) / 1000, 0.001, 0.05);
      lastTickTs = arg;
      return d;
    }
    if (arg > 1) return clamp(arg / 1000, 0.001, 0.05);
    return clamp(arg, 0.001, 0.05);
  }

  function tick(rawDt) {
    if (destroyed) return;
    const dt = normalizeDt(rawDt);

    if (posterFrozen) {
      computeDerivedSignals();
      draw();
      return;
    }

    animTime += dt;

    // Advance wave arcs & fade out with distance
    for (let i = waves.length - 1; i >= 0; i--) {
      const w = waves[i];
      w.r += w.speed * dt;
      const t = clamp(w.r / w.maxR, 0, 1);
      w.alpha = (1 - t * t) * 0.92;
      if (w.r >= w.maxR || w.alpha <= 0.02) waves.splice(i, 1);
    }

    // Advance sparkles
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const s = sparkles[i];
      s.life += dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 40 * dt;
      if (s.life >= s.maxLife) sparkles.splice(i, 1);
    }

    if (step === 1) {
      if (stringTimer > 0) {
        stringTimer = Math.max(0, stringTimer - dt);
        stringEmitCd -= dt;
        if (stringEmitCd <= 0 && stringTimer > 0.25) {
          emitStep1Wave();
          stringEmitCd = 0.34;
        }
      }
      computeDerivedSignals();
      if (phase === 'act' && earVibrating && step1ResultDelay > 0) {
        step1ResultDelay -= dt;
        if (step1ResultDelay <= 0) revealResult();
      } else if (phase === 'act' && earVibrating && step1ResultDelay < 0) {
        step1ResultDelay = 0.65;
      }
    } else if (step === 2) {
      if (jetFlying) {
        jetX += 0.27 * dt;
        jetEngineTimer = 0.45;
        if (jetX >= 0.94) {
          jetX = 0.94;
          jetFlying = false;
        }
      }
      if (jetEngineTimer > 0) {
        jetEngineTimer = Math.max(0, jetEngineTimer - dt);
        jetEmitCd -= dt;
        if (jetEmitCd <= 0 && jetEngineTimer > 0.05) {
          emitStep2Wave();
          jetEmitCd = 0.28;
        }
      }
      computeDerivedSignals();
      if (windowShaking) {
        rattleSoundCd -= dt;
        if (rattleSoundCd <= 0) {
          audio.playRattle();
          rattleSoundCd = 0.2;
        }
        if (phase === 'act' && step2ResultDelay < 0) step2ResultDelay = 0.6;
      }
      if (phase === 'act' && step2ResultDelay > 0) {
        step2ResultDelay -= dt;
        if (step2ResultDelay <= 0) revealResult();
      }
    } else if (step === 3) {
      if (demoQueue.length > 0) {
        demoWait -= dt;
        if (demoWait <= 0) {
          const nextInst = demoQueue.shift();
          triggerInstrument(nextInst);
          demoWait = 1.2;
        }
      }
      ['drum', 'cymbal', 'horn'].forEach((id) => {
        if (instTimers[id] > 0) {
          instTimers[id] = Math.max(0, instTimers[id] - dt);
          instEmitCd[id] -= dt;
          if (instEmitCd[id] <= 0 && instTimers[id] > 0.35) {
            emitStep3Wave(id);
            instEmitCd[id] = 0.28;
          }
        }
        if (instBadgeTimers[id] > 0) {
          instBadgeTimers[id] = Math.max(0, instBadgeTimers[id] - dt);
        }
      });
      computeDerivedSignals();
      if (phase === 'act' && lastRowHears && step3ResultDelay < 0) {
        step3ResultDelay = 0.45;
      }
      if (phase === 'act' && step3ResultDelay > 0) {
        step3ResultDelay -= dt;
        if (step3ResultDelay <= 0) revealResult();
      }
    }

    draw();
  }

  function state() {
    computeDerivedSignals();
    return {
      step,
      phase,
      stringVibrating: step === 1 && stringTimer > 0.04,
      earVibrating,
      jetX: Math.round(jetX * 1000) / 1000,
      windowShaking,
      playedInstruments: [...playedInstruments],
      lastRowHears
    };
  }

  function setParam(key, value) {
    posterFrozen = false;
    if (key === 'phase' && ['guess', 'act', 'result'].includes(value)) {
      phase = value;
      syncUI();
      draw();
    } else if (key === 'guess' || key === 'choice') {
      guesses[step] = value;
      if (phase === 'guess') phase = 'act';
      syncUI();
      draw();
    } else if (key === 'jetX' && typeof value === 'number') {
      jetX = clamp(value, 0.06, 0.94);
      jetFlying = false;
      if (phase !== 'guess') {
        jetEngineTimer = 0.85;
        emitStep2Wave();
      }
      computeDerivedSignals();
      draw();
    } else if (key === 'muted') {
      audio.setMuted(Boolean(value));
      syncMuteUI();
    } else if (key === 'pluck' && value) {
      if (step === 1 && phase !== 'guess') pluckString(1);
    } else if (key === 'instrument' || key === 'play') {
      const map = { 0: 'drum', 1: 'cymbal', 2: 'horn', '1': 'drum', '2': 'cymbal', '3': 'horn' };
      const id = map[value] || value;
      if (step === 3 && phase !== 'guess') triggerInstrument(id);
    } else if (key === 'demo' && value) {
      if (phase !== 'guess') runDemo();
    }
  }

  function hookRun() {
    posterFrozen = false;
    if (phase === 'guess') {
      const correct = STEPS[step].choices.find((c) => c.correct);
      guesses[step] = correct ? correct.id : STEPS[step].choices[0].id;
      phase = 'act';
      syncUI();
    }
    runDemo();
  }

  const hookObj = {
    setStep,
    setParam,
    run: hookRun,
    state
  };
  (window.__labs ||= {})[LAB_ID] = hookObj;

  // Poster snapshot initialization (best frozen teaching moment)
  function initPoster() {
    step = 1;
    guesses[1] = 'fast';
    phase = 'result';
    resize();
    const g1 = getStep1Geo();
    stringAmp = Math.min(34, ch * 0.11);
    stringTimer = 2.6;
    const dist = Math.hypot(g1.earX - g1.smx, g1.earY - g1.sy);
    [0.18, 0.42, 0.66, 0.90, 1.06].forEach((f) => {
      const r = dist * f;
      waves.push({
        kind: 'guitar',
        cx: g1.smx,
        cy: g1.sy,
        r,
        speed: 0,
        maxR: dist * 1.4,
        a0: -0.68,
        a1: 0.68,
        alpha: clamp(1 - f * 0.58, 0.28, 0.92),
        lineW: isNarrow ? 3.2 : 4
      });
    });
    computeDerivedSignals();
    syncUI();
    draw();
  }

  if (posterFrozen) {
    initPoster();
  } else {
    syncUI();
    resize();
  }

  const unsubTick = ctx && typeof ctx.onTick === 'function' ? ctx.onTick(tick) : null;

  function reset() {
    posterFrozen = false;
    step = 1;
    guesses[1] = null;
    guesses[2] = null;
    guesses[3] = null;
    phase = 'guess';
    step1Interacted = false;
    step2Interacted = false;
    step3Interacted = false;
    clearStepMotion();
    syncUI();
    draw();
  }

  function destroy() {
    destroyed = true;
    if (typeof unsubTick === 'function') unsubTick();
    if (ro) {
      ro.disconnect();
      ro = null;
    }
    audio.close();
    if (window.__labs && window.__labs[LAB_ID] === hookObj) {
      delete window.__labs[LAB_ID];
    }
  }

  if (signal) {
    signal.addEventListener('abort', destroy, { once: true });
  }

  return { reset, destroy };
}
