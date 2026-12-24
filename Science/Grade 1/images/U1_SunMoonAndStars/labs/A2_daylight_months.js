export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--line:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--accent:#1f555c;--accent-soft:#e6f5f7;--warm:#f2a28a;--radius:14px;--s-winter:#3d85c6;--s-spring:#4ea865;--s-summer:#e5b324;--s-autumn:#e27c3e;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;padding:12px;background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:var(--radius);font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;line-height:1.45;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab [hidden]{display:none !important}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex-wrap:wrap;gap:6px;flex:1 1 auto;min-width:0}.lab .ck-ui-tab{min-height:44px;padding:6px 10px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.lab.is-narrow .ck-ui-tab{flex:1 1 auto;padding:6px 6px}.lab .ck-ui-icon{min-width:44px;min-height:44px;flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;padding:4px}.stage-wrap{width:100%;border-radius:var(--radius);overflow:hidden;border:1px solid var(--line);background:#f7f3eb;margin-bottom:10px}.stage{display:block;width:100%;touch-action:none;cursor:pointer}.month-panel{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:8px 10px 10px;margin-bottom:10px}.season-legend{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 12px;margin-bottom:8px;font-size:14px;color:var(--muted)}.legend-items{display:inline-flex;flex-wrap:wrap;align-items:center;gap:10px}.legend-item{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}.month-strip{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:6px}.lab.m-cols-6 .month-strip{grid-template-columns:repeat(6,minmax(0,1fr))}.lab.m-cols-4 .month-strip{grid-template-columns:repeat(4,minmax(0,1fr))}.lab .month-btn{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;width:100%;min-width:0;min-height:44px;padding:4px 2px;white-space:nowrap}.season-dot{display:inline-block;width:10px;height:10px;border-radius:50%;flex:0 0 auto}.season-dot[data-season=\"winter\"]{background:var(--s-winter)}.season-dot[data-season=\"spring\"]{background:var(--s-spring)}.season-dot[data-season=\"summer\"]{background:var(--s-summer)}.season-dot[data-season=\"autumn\"]{background:var(--s-autumn)}.m-txt{display:inline-block;line-height:1.1}.deck{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(220px,0.9fr);gap:10px;align-items:stretch}.lab.is-narrow .deck{grid-template-columns:minmax(0,1fr)}.card{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:12px 14px;min-width:0}.msg-card{display:flex;flex-direction:column;gap:8px}.phase-tag{margin:0;display:inline-flex;align-self:flex-start;padding:2px 10px;border-radius:999px;background:var(--accent-soft);color:var(--accent);font-size:14px;font-weight:700}.prompt-line{margin:0;font-size:17px;font-weight:700;color:var(--ink)}.hint-line{margin:0;font-size:15px;color:var(--muted)}.choices{display:flex;flex-wrap:wrap;gap:8px;margin-top:2px}.lab .ck-ui-choice{min-height:44px;padding:8px 14px;display:inline-flex;align-items:center;justify-content:center;flex:1 1 116px;white-space:nowrap}.result-line{margin:2px 0 0;padding:8px 10px;border-radius:10px;background:#fff6f1;border-left:4px solid var(--warm);font-size:16px;font-weight:600;color:var(--ink)}.book-line{margin:0;padding:7px 10px;border-radius:10px;background:var(--accent-soft);color:var(--accent);font-size:15px;font-weight:600}.ctrl-card{display:flex;flex-direction:column;gap:10px}.op-group,.sec-group{display:flex;flex-direction:column;gap:8px}.lab .op-group .ck-ui-op,.lab .sec-group .ck-ui-sec{width:100%;min-height:44px;padding:8px 12px;display:inline-flex;align-items:center;justify-content:center}.lab .ck-ui-nav{margin-top:auto;display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap;padding-top:4px}.lab .ck-ui-prev,.lab .ck-ui-next{min-height:44px;padding:8px 12px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}";
export const html = "<div class=\"lab\" data-lab=\"A2_daylight_months\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 早餐</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 遛狗</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 最長最短</button></div><button type=\"button\" class=\"ck-ui-icon\" data-act=\"mute\" aria-label=\"聲音開關\" aria-pressed=\"false\">🔊</button></div><div class=\"stage-wrap\"><canvas class=\"stage\" aria-label=\"林家廚房窗外的天空與一天長條\"></canvas></div><div class=\"month-panel\"><div class=\"season-legend\"><span>選月份：</span><span class=\"legend-items\" aria-hidden=\"true\"><span class=\"legend-item\"><span class=\"season-dot\" data-season=\"winter\"></span>冬</span><span class=\"legend-item\"><span class=\"season-dot\" data-season=\"spring\"></span>春</span><span class=\"legend-item\"><span class=\"season-dot\" data-season=\"summer\"></span>夏</span><span class=\"legend-item\"><span class=\"season-dot\" data-season=\"autumn\"></span>秋</span></span></div><div class=\"month-strip\" role=\"group\" aria-label=\"月份選擇\"><button type=\"button\" class=\"ck-ui-op month-btn\" data-month=\"1\" aria-pressed=\"false\" aria-label=\"1 月，冬天\"><span class=\"season-dot\" data-season=\"winter\" aria-hidden=\"true\"></span><span class=\"m-txt\">1 月</span></button><button type=\"button\" class=\"ck-ui-op month-btn\" data-month=\"2\" aria-pressed=\"false\" aria-label=\"2 月，冬天\"><span class=\"season-dot\" data-season=\"winter\" aria-hidden=\"true\"></span><span class=\"m-txt\">2 月</span></button><button type=\"button\" class=\"ck-ui-op month-btn\" data-month=\"3\" aria-pressed=\"false\" aria-label=\"3 月，春天\"><span class=\"season-dot\" data-season=\"spring\" aria-hidden=\"true\"></span><span class=\"m-txt\">3 月</span></button><button type=\"button\" class=\"ck-ui-op month-btn\" data-month=\"4\" aria-pressed=\"false\" aria-label=\"4 月，春天\"><span class=\"season-dot\" data-season=\"spring\" aria-hidden=\"true\"></span><span class=\"m-txt\">4 月</span></button><button type=\"button\" class=\"ck-ui-op month-btn\" data-month=\"5\" aria-pressed=\"false\" aria-label=\"5 月，春天\"><span class=\"season-dot\" data-season=\"spring\" aria-hidden=\"true\"></span><span class=\"m-txt\">5 月</span></button><button type=\"button\" class=\"ck-ui-op month-btn\" data-month=\"6\" aria-pressed=\"false\" aria-label=\"6 月，夏天\"><span class=\"season-dot\" data-season=\"summer\" aria-hidden=\"true\"></span><span class=\"m-txt\">6 月</span></button><button type=\"button\" class=\"ck-ui-op month-btn\" data-month=\"7\" aria-pressed=\"false\" aria-label=\"7 月，夏天\"><span class=\"season-dot\" data-season=\"summer\" aria-hidden=\"true\"></span><span class=\"m-txt\">7 月</span></button><button type=\"button\" class=\"ck-ui-op month-btn\" data-month=\"8\" aria-pressed=\"false\" aria-label=\"8 月，夏天\"><span class=\"season-dot\" data-season=\"summer\" aria-hidden=\"true\"></span><span class=\"m-txt\">8 月</span></button><button type=\"button\" class=\"ck-ui-op month-btn\" data-month=\"9\" aria-pressed=\"false\" aria-label=\"9 月，秋天\"><span class=\"season-dot\" data-season=\"autumn\" aria-hidden=\"true\"></span><span class=\"m-txt\">9 月</span></button><button type=\"button\" class=\"ck-ui-op month-btn\" data-month=\"10\" aria-pressed=\"false\" aria-label=\"10 月，秋天\"><span class=\"season-dot\" data-season=\"autumn\" aria-hidden=\"true\"></span><span class=\"m-txt\">10 月</span></button><button type=\"button\" class=\"ck-ui-op month-btn\" data-month=\"11\" aria-pressed=\"false\" aria-label=\"11 月，秋天\"><span class=\"season-dot\" data-season=\"autumn\" aria-hidden=\"true\"></span><span class=\"m-txt\">11 月</span></button><button type=\"button\" class=\"ck-ui-op month-btn\" data-month=\"12\" aria-pressed=\"false\" aria-label=\"12 月，冬天\"><span class=\"season-dot\" data-season=\"winter\" aria-hidden=\"true\"></span><span class=\"m-txt\">12 月</span></button></div></div><div class=\"deck\"><section class=\"card msg-card\" aria-live=\"polite\"><p class=\"phase-tag\">先猜猜看</p><p class=\"prompt-line\"></p><div class=\"choices\" role=\"group\" aria-label=\"猜測選項\"></div><p class=\"hint-line\"></p><p class=\"result-line\" hidden></p><p class=\"book-line\" hidden></p></section><aside class=\"card ctrl-card\"><div class=\"op-group\" hidden><button type=\"button\" class=\"ck-ui-op\" data-act=\"demo\">示範</button></div><div class=\"sec-group\" hidden><button type=\"button\" class=\"ck-ui-sec\" data-act=\"retry\">再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-act=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-act=\"next\">下一步 →</button></div></aside></div></div>";
// Exact sunrise/sunset table for ~40N US East Coast (used to draw bars, never shown as minutes)
const DAYLIGHT = [
  { m: 1, sr: '7:20', ss: '16:50', season: 'winter' },
  { m: 2, sr: '6:55', ss: '17:25', season: 'winter' },
  { m: 3, sr: '7:05', ss: '19:05', season: 'spring' },
  { m: 4, sr: '6:25', ss: '19:35', season: 'spring' },
  { m: 5, sr: '5:45', ss: '20:05', season: 'spring' },
  { m: 6, sr: '5:25', ss: '20:30', season: 'summer' },
  { m: 7, sr: '5:35', ss: '20:25', season: 'summer' },
  { m: 8, sr: '6:05', ss: '19:55', season: 'summer' },
  { m: 9, sr: '6:40', ss: '19:05', season: 'autumn' },
  { m: 10, sr: '7:10', ss: '18:20', season: 'autumn' },
  { m: 11, sr: '6:50', ss: '16:40', season: 'autumn' },
  { m: 12, sr: '7:15', ss: '16:30', season: 'winter' },
];

const SEASON_COLORS = {
  winter: '#3d85c6',
  spring: '#4ea865',
  summer: '#e5b324',
  autumn: '#e27c3e',
};

const toMin = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

DAYLIGHT.forEach((d) => {
  d.srMin = toMin(d.sr);
  d.ssMin = toMin(d.ss);
  d.lenMin = d.ssMin - d.srMin;
});

const LONGEST_MONTH = 6;
const SHORTEST_MONTH = 12;
const MIN_LEN = Math.min(...DAYLIGHT.map((d) => d.lenMin));
const MAX_LEN = Math.max(...DAYLIGHT.map((d) => d.lenMin));

const STEP_COPY = {
  1: {
    clock: 7,
    initMonth: 6,
    question: '十二月早上 7 點，林吃早餐時，窗外是？',
    choices: [
      { id: 'dark', label: '🌙 還是黑的' },
      { id: 'light', label: '☀️ 已經很亮' },
    ],
    answer: 'dark',
    actHint: '點「12 月」看看，再點「6 月」比一比！',
    demoLabel: '示範',
    winHead: '猜對了！十二月早上還是黑的喔！',
    loseHead: '原來十二月早上還是黑的喔！',
    finding: '同樣早上 7 點，冬天太陽還沒升起，夏天早就升起了。',
    book: '課本說：在某些日子裡，太陽升起得比較晚。',
  },
  2: {
    clock: 18,
    initMonth: 10,
    question: '哪一個月傍晚 6 點，林遛狗時天還很亮？',
    choices: [
      { id: '6', label: '☀️ 6 月' },
      { id: '12', label: '🌙 12 月' },
    ],
    answer: '6',
    actHint: '點「6 月」和「12 月」比一比，或按「示範」！',
    demoLabel: '示範',
    winHead: '猜對了！是 6 月喔！',
    loseHead: '原來是 6 月喔！',
    finding: '夏天太陽落下得很晚，傍晚還很亮。',
    book: '課本說：你在夏天可以在戶外玩到很晚。',
  },
  3: {
    clock: 18,
    initMonth: 9,
    question: '一年之中，哪個月白天最長？',
    choices: [
      { id: '6', label: '☀️ 6 月' },
      { id: '12', label: '❄️ 12 月' },
      { id: '3', label: '🌸 3 月' },
    ],
    answer: '6',
    actHint: '按「一月一月看」，或把月份都點一遍！',
    demoLabel: '一月一月看',
    winHead: '猜對了！是 6 月喔！',
    loseHead: '原來是 6 月喔！',
    finding: '白天從 12 月最短，慢慢變長到 6 月最長，再慢慢變短。',
    book: '課本說：這個規律每年都會重複出現。',
  },
};

// Fixed decorative star coordinates (normalized 0..1 inside window)
const STARS = [
  [0.08, 0.14, 1.8], [0.16, 0.30, 1.3], [0.22, 0.12, 2.2], [0.31, 0.24, 1.5],
  [0.39, 0.10, 1.9], [0.46, 0.28, 1.2], [0.54, 0.16, 2.1], [0.62, 0.09, 1.5],
  [0.69, 0.22, 1.8], [0.77, 0.13, 1.4], [0.86, 0.25, 2.0], [0.92, 0.11, 1.6],
  [0.12, 0.42, 1.2], [0.28, 0.39, 1.4], [0.48, 0.40, 1.3], [0.64, 0.36, 1.5],
  [0.80, 0.38, 1.3], [0.93, 0.37, 1.1], [0.36, 0.34, 1.1], [0.58, 0.27, 1.2],
  [0.06, 0.28, 1.4], [0.73, 0.42, 1.1],
];

const CLOUDS = [
  { x: 0.16, y: 0.26, s: 1.0, spd: 0.008 },
  { x: 0.56, y: 0.20, s: 0.85, spd: 0.006 },
  { x: 0.84, y: 0.34, s: 1.12, spd: 0.005 },
];

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const lerp = (a, b, t) => a + (b - a) * t;

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function mixHex(a, b, t) {
  const ca = hexToRgb(a);
  const cb = hexToRgb(b);
  const r = Math.round(lerp(ca[0], cb[0], t));
  const g = Math.round(lerp(ca[1], cb[1], t));
  const bl = Math.round(lerp(ca[2], cb[2], t));
  return `rgb(${r},${g},${bl})`;
}

function mixRgb(ca, cb, t) {
  return [
    lerp(ca[0], cb[0], t),
    lerp(ca[1], cb[1], t),
    lerp(ca[2], cb[2], t),
  ];
}

function rgbStr(c, a = 1) {
  return a >= 1
    ? `rgb(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])})`
    : `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${a.toFixed(3)})`;
}

function roundRectPath(g, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  g.beginPath();
  g.moveTo(x + rr, y);
  g.arcTo(x + w, y, x + w, y + h, rr);
  g.arcTo(x + w, y + h, x, y + h, rr);
  g.arcTo(x, y + h, x, y, rr);
  g.arcTo(x, y, x + w, y, rr);
  g.closePath();
}

function computeIsLight(month, clock) {
  const d = DAYLIGHT[month - 1];
  const min = clock * 60;
  return min >= d.srMin && min < d.ssMin;
}

function getSkyTarget(month, clock) {
  const d = DAYLIGHT[month - 1];
  const min = clock * 60;
  const light = min >= d.srMin && min < d.ssMin;

  if (!light) {
    if (clock === 7) {
      // Deep blue morning night sky before sunrise
      const preDawn = min >= d.srMin - 15 ? 0.14 : 0;
      return {
        top: hexToRgb('#0e1a3a'),
        mid: hexToRgb('#1b3161'),
        bot: hexToRgb(preDawn > 0 ? '#364d80' : '#2a4276'),
        hillFar: hexToRgb('#2a365c'),
        hillNear: hexToRgb('#1f2c4a'),
        sunAlpha: 0,
        sunElev: 0,
        moonAlpha: 1,
        starAlpha: 1,
        lampAlpha: 1,
        houseLit: 1,
        cloudTint: hexToRgb('#6478a6'),
        cloudAlpha: 0.25,
        birdAlpha: 0,
        srGlow: 0,
      };
    }
    // Dark purple evening sky after sunset
    const late = min - d.ssMin > 60;
    return {
      top: hexToRgb(late ? '#151232' : '#1e1940'),
      mid: hexToRgb(late ? '#281e50' : '#362660'),
      bot: hexToRgb(late ? '#442b64' : '#5e3876'),
      hillFar: hexToRgb('#31254f'),
      hillNear: hexToRgb('#211d3c'),
      sunAlpha: 0,
      sunElev: 0,
      moonAlpha: 1,
      starAlpha: 0.95,
      lampAlpha: 1,
      houseLit: 1,
      cloudTint: hexToRgb('#746094'),
      cloudAlpha: 0.24,
      birdAlpha: 0,
      srGlow: 0,
    };
  }

  // Morning pink-orange right after sunrise
  if (clock === 7 && min - d.srMin <= 25) {
    const f = clamp((min - d.srMin) / 25, 0, 1);
    return {
      top: mixRgb(hexToRgb('#5988c7'), hexToRgb('#67a6de'), f),
      mid: mixRgb(hexToRgb('#ed968d'), hexToRgb('#f7b999'), f),
      bot: mixRgb(hexToRgb('#ffd2a6'), hexToRgb('#ffe5bc'), f),
      hillFar: hexToRgb('#788ca8'),
      hillNear: hexToRgb('#5b846d'),
      sunAlpha: 1,
      sunElev: lerp(0.16, 0.30, f),
      moonAlpha: 0,
      starAlpha: 0,
      lampAlpha: 0.22,
      houseLit: 0.18,
      cloudTint: hexToRgb('#ffe1d6'),
      cloudAlpha: 0.85,
      birdAlpha: 0.45,
      srGlow: 0.55,
    };
  }

  // Evening pink-orange just before sunset
  if (clock === 18 && d.ssMin - min <= 35) {
    const f = clamp((d.ssMin - min) / 35, 0, 1);
    return {
      top: mixRgb(hexToRgb('#5473b8'), hexToRgb('#66a1d9'), f),
      mid: mixRgb(hexToRgb('#eb8775'), hexToRgb('#f5b389'), f),
      bot: mixRgb(hexToRgb('#ffc899'), hexToRgb('#ffe0ae'), f),
      hillFar: hexToRgb('#7e7a9c'),
      hillNear: hexToRgb('#5a7a64'),
      sunAlpha: 1,
      sunElev: lerp(0.16, 0.30, f),
      moonAlpha: 0,
      starAlpha: 0,
      lampAlpha: 0.32,
      houseLit: 0.3,
      cloudTint: hexToRgb('#ffd9c8'),
      cloudAlpha: 0.85,
      birdAlpha: 0.4,
      srGlow: 0.6,
    };
  }

  // Bright clear daytime sky
  const diff = clock === 7 ? min - d.srMin : d.ssMin - min;
  const high = clamp((diff - 25) / 110, 0, 1);
  return {
    top: mixRgb(hexToRgb('#4ba3e3'), hexToRgb('#3294df'), high),
    mid: mixRgb(hexToRgb('#8fd0f7'), hexToRgb('#77c3f6'), high),
    bot: mixRgb(hexToRgb('#daf3ff'), hexToRgb('#cef0ff'), high),
    hillFar: hexToRgb('#7aaac0'),
    hillNear: hexToRgb('#5e9c6e'),
    sunAlpha: 1,
    sunElev: lerp(0.36, 0.78, high),
    moonAlpha: 0,
    starAlpha: 0,
    lampAlpha: 0,
    houseLit: 0,
    cloudTint: hexToRgb('#ffffff'),
    cloudAlpha: 0.92,
    birdAlpha: 0.9,
    srGlow: 0,
  };
}

function cloneSky(s) {
  return {
    ...s,
    top: [...s.top],
    mid: [...s.mid],
    bot: [...s.bot],
    hillFar: [...s.hillFar],
    hillNear: [...s.hillNear],
    cloudTint: [...s.cloudTint],
  };
}

export function mount(root, ctx) {
  const labEl = root.querySelector('.lab');
  const canvas = root.querySelector('.stage');
  const g = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-act="mute"]');
  const monthBtns = Array.from(root.querySelectorAll('.month-btn'));
  const phaseTagEl = root.querySelector('.phase-tag');
  const promptEl = root.querySelector('.prompt-line');
  const choicesEl = root.querySelector('.choices');
  const hintEl = root.querySelector('.hint-line');
  const resultEl = root.querySelector('.result-line');
  const bookEl = root.querySelector('.book-line');
  const opGroupEl = root.querySelector('.op-group');
  const demoBtn = root.querySelector('[data-act="demo"]');
  const secGroupEl = root.querySelector('.sec-group');
  const retryBtn = root.querySelector('[data-act="retry"]');
  const prevBtn = root.querySelector('[data-act="prev"]');
  const nextBtn = root.querySelector('[data-act="next"]');

  const sig = ctx && ctx.signal ? ctx.signal : undefined;
  const listenerOpts = sig ? { signal: sig } : undefined;
  const motionMQ = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  let reducedMotion = motionMQ ? motionMQ.matches : false;
  if (motionMQ && motionMQ.addEventListener) {
    motionMQ.addEventListener('change', (e) => {
      reducedMotion = e.matches;
    }, listenerOpts);
  }

  // Audio synthesizer (gentle Web Audio, no external assets)
  let audioCtx = null;
  let muted = Boolean(ctx && ctx.audio && ctx.audio.muted);
  function syncMuteIcon() {
    muteBtn.textContent = muted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
    muteBtn.setAttribute('aria-label', muted ? '開啟聲音' : '關閉聲音');
  }
  syncMuteIcon();

  function getAudio() {
    if (muted || (ctx && ctx.audio && ctx.audio.muted) || (ctx && ctx.shot === 'poster')) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try {
        audioCtx = new AC();
      } catch {
        return null;
      }
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, freqEnd, dur, type = 'triangle', vol = 0.08, delay = 0) {
    const ac = getAudio();
    if (!ac) return;
    const t0 = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (freqEnd !== freq) osc.frequency.exponentialRampToValueAtTime(freqEnd, t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function playBird() {
    playTone(1280, 1820, 0.09, 'sine', 0.055, 0);
    playTone(1460, 2060, 0.11, 'sine', 0.055, 0.11);
  }

  function playNight() {
    playTone(330, 326, 0.34, 'sine', 0.06, 0);
    playTone(495, 490, 0.28, 'triangle', 0.03, 0.03);
  }

  function playMonthChime(month) {
    const d = DAYLIGHT[month - 1];
    const ratio = (d.lenMin - MIN_LEN) / (MAX_LEN - MIN_LEN);
    const scale = [261.6, 293.7, 329.6, 392.0, 440.0, 523.3, 587.3, 659.3];
    const idx = clamp(Math.round(ratio * (scale.length - 1)), 0, scale.length - 1);
    playTone(scale[idx], scale[idx], 0.2, 'triangle', 0.065, 0);
  }

  function playSparkle() {
    playTone(523.3, 523.3, 0.18, 'triangle', 0.06, 0);
    playTone(659.3, 659.3, 0.18, 'triangle', 0.06, 0.08);
    playTone(784.0, 784.0, 0.22, 'triangle', 0.06, 0.16);
    playTone(1046.5, 1046.5, 0.32, 'sine', 0.055, 0.24);
  }

  function playTap() {
    playTone(460, 340, 0.055, 'sine', 0.04, 0);
  }

  // Lab state
  const st = {
    step: 1,
    phase: 'predict',
    month: 6,
    clock: 7,
    guess: null,
    visited: new Set(),
    revealed: new Set(),
  };

  let width = 640;
  let height = 427;
  let dpr = 1;
  let clockTime = 0;
  let lastPerf = 0;
  let curSky = cloneSky(getSkyTarget(st.month, st.clock));
  let targetSky = getSkyTarget(st.month, st.clock);
  let barAnimSr = DAYLIGHT[st.month - 1].srMin;
  let barAnimSs = DAYLIGHT[st.month - 1].ssMin;
  let barAnimClock = st.clock * 60;
  const barPop = new Array(12).fill(0);
  let chartGeom = null;
  let draggingChart = false;
  let demoQueue = [];
  let demoElapsed = 0;
  let demoActive = false;
  let sparkles = [];
  let skyPulse = 0;

  function spawnSparkles(cx, cy, count = 14) {
    if (reducedMotion || (ctx && ctx.shot === 'poster')) return;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.35;
      const spd = 28 + Math.random() * 68;
      sparkles.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 20,
        life: 0.75 + Math.random() * 0.45,
        age: 0,
        r: 4 + Math.random() * 4,
        col: i % 2 === 0 ? '#ffd84d' : '#ff9f80',
      });
    }
  }

  function snapVisuals() {
    targetSky = getSkyTarget(st.month, st.clock);
    curSky = cloneSky(targetSky);
    const d = DAYLIGHT[st.month - 1];
    barAnimSr = d.srMin;
    barAnimSs = d.ssMin;
    barAnimClock = st.clock * 60;
    for (let i = 0; i < 12; i++) {
      barPop[i] = st.revealed.has(i + 1) ? 1 : 0;
    }
  }

  function stopDemo() {
    demoQueue = [];
    demoElapsed = 0;
    demoActive = false;
  }

  function setMonthInternal(m, opts = {}) {
    const mm = ((Math.round(m) - 1) % 12 + 12) % 12 + 1;
    st.month = mm;
    targetSky = getSkyTarget(st.month, st.clock);
    if (opts.snap) snapVisuals();
    if (opts.fromUser) {
      st.visited.add(mm);
      if (st.step === 3) {
        st.revealed.add(mm);
        playMonthChime(mm);
      } else {
        if (computeIsLight(mm, st.clock)) playBird();
        else playNight();
      }
      skyPulse = 1;
      checkStepDone();
    }
    syncUI();
  }

  function checkStepDone() {
    if (st.phase !== 'act') return;
    if (st.step === 1 && st.visited.has(12) && st.visited.has(6)) {
      enterResult();
    } else if (st.step === 2 && st.visited.has(6) && st.visited.has(12)) {
      enterResult();
    } else if (st.step === 3 && st.revealed.size >= 12) {
      enterResult();
    }
  }

  function enterResult() {
    stopDemo();
    st.phase = 'result';
    playSparkle();
    spawnSparkles(width * 0.5, height * 0.3, 16);
    syncUI();
  }

  function applyStep(n, opts = {}) {
    const step = clamp(Math.round(n), 1, 3);
    stopDemo();
    st.step = step;
    st.phase = 'predict';
    st.guess = null;
    st.visited.clear();
    st.revealed.clear();
    const spec = STEP_COPY[step];
    st.clock = spec.clock;
    st.month = spec.initMonth;
    targetSky = getSkyTarget(st.month, st.clock);
    if (opts.snap) snapVisuals();
    else {
      for (let i = 0; i < 12; i++) barPop[i] = 0;
    }
    syncUI();
  }

  function retryStep() {
    playTap();
    applyStep(st.step);
  }

  function startDemo() {
    if (st.phase === 'predict') return;
    stopDemo();
    if (st.step === 1) {
      demoQueue = [
        { month: 12, hold: 2.0 },
        { month: 6, hold: 2.0 },
      ];
    } else if (st.step === 2) {
      demoQueue = [
        { month: 6, hold: 2.0 },
        { month: 12, hold: 2.0 },
      ];
    } else {
      st.revealed.clear();
      for (let i = 0; i < 12; i++) barPop[i] = 0;
      demoQueue = [];
      for (let m = 1; m <= 12; m++) {
        demoQueue.push({ month: m, hold: m === 6 || m === 12 ? 0.52 : 0.38 });
      }
    }
    demoActive = true;
    demoElapsed = 0;
    const first = demoQueue.shift();
    if (first) {
      st.month = first.month;
      st.visited.add(first.month);
      if (st.step === 3) {
        st.revealed.add(first.month);
        playMonthChime(first.month);
      } else {
        if (computeIsLight(first.month, st.clock)) playBird();
        else playNight();
      }
      targetSky = getSkyTarget(st.month, st.clock);
      skyPulse = 1;
      demoQueue.unshift({ ...first, active: true });
      syncUI();
    }
  }

  function renderChoices() {
    const spec = STEP_COPY[st.step];
    choicesEl.textContent = '';
    spec.choices.forEach((ch) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ck-ui-choice' + (st.guess === ch.id ? ' is-selected' : '');
      btn.textContent = ch.label;
      btn.setAttribute('aria-pressed', st.guess === ch.id ? 'true' : 'false');
      if (st.phase !== 'predict') {
        btn.disabled = true;
      }
      btn.addEventListener('click', () => {
        if (st.phase !== 'predict') return;
        st.guess = ch.id;
        st.phase = 'act';
        st.visited.clear();
        playTap();
        syncUI();
      }, listenerOpts);
      choicesEl.appendChild(btn);
    });
  }

  function syncUI() {
    const spec = STEP_COPY[st.step];

    tabBtns.forEach((btn) => {
      const s = Number(btn.dataset.step);
      const active = s === st.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    const isPredict = st.phase === 'predict';
    monthBtns.forEach((btn) => {
      const m = Number(btn.dataset.month);
      const on = m === st.month;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.disabled = isPredict;
    });

    phaseTagEl.textContent =
      st.phase === 'predict' ? '先猜猜看' :
      st.phase === 'act' ? '動手試試看' : '看結果';

    promptEl.textContent = spec.question;
    renderChoices();

    if (st.phase === 'predict') {
      hintEl.textContent = '選一個你猜的答案！';
      hintEl.hidden = false;
      resultEl.hidden = true;
      bookEl.hidden = true;
      opGroupEl.hidden = true;
      secGroupEl.hidden = true;
    } else if (st.phase === 'act') {
      hintEl.textContent = spec.actHint;
      hintEl.hidden = false;
      resultEl.hidden = true;
      bookEl.hidden = true;
      opGroupEl.hidden = false;
      secGroupEl.hidden = false;
      demoBtn.textContent = spec.demoLabel;
      demoBtn.classList.toggle('is-on', demoActive);
    } else {
      const ok = st.guess === spec.answer;
      hintEl.hidden = true;
      resultEl.textContent = (ok ? spec.winHead : spec.loseHead) + ' ' + spec.finding;
      resultEl.hidden = false;
      bookEl.textContent = spec.book;
      bookEl.hidden = false;
      opGroupEl.hidden = false;
      secGroupEl.hidden = false;
      demoBtn.textContent = spec.demoLabel;
      demoBtn.classList.toggle('is-on', demoActive);
    }

    prevBtn.disabled = st.step <= 1;
    nextBtn.disabled = st.step >= 3;
  }

  function resize() {
    const cw = Math.max(280, Math.round(labEl.clientWidth - 26));
    const narrow = labEl.clientWidth < 560;
    labEl.classList.toggle('is-narrow', narrow);
    labEl.classList.toggle('m-cols-6', labEl.clientWidth < 720 && labEl.clientWidth >= 420);
    labEl.classList.toggle('m-cols-4', labEl.clientWidth < 420);

    width = cw;
    const aspect = narrow ? 1.1 : 1.5;
    height = clamp(Math.round(cw / aspect), 240, 480);
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
  if (ro) ro.observe(labEl);

  // Canvas drawing helpers
  function drawStarShape(cx, cy, rOuter, color, alpha) {
    g.save();
    g.globalAlpha = alpha;
    g.fillStyle = color;
    g.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (Math.PI / 2) * i;
      const a2 = a + Math.PI / 4;
      const rIn = rOuter * 0.3;
      if (i === 0) g.moveTo(cx + Math.cos(a) * rOuter, cy + Math.sin(a) * rOuter);
      else g.lineTo(cx + Math.cos(a) * rOuter, cy + Math.sin(a) * rOuter);
      g.lineTo(cx + Math.cos(a2) * rIn, cy + Math.sin(a2) * rIn);
    }
    g.closePath();
    g.fill();
    g.restore();
  }

  function drawCrescentMoon(cx, cy, r, alpha) {
    g.save();
    g.globalAlpha = alpha;
    const glow = g.createRadialGradient(cx, cy, r * 0.4, cx, cy, r * 2.4);
    glow.addColorStop(0, 'rgba(255,244,196,0.45)');
    glow.addColorStop(1, 'rgba(255,244,196,0)');
    g.fillStyle = glow;
    g.beginPath();
    g.arc(cx, cy, r * 2.4, 0, Math.PI * 2);
    g.fill();

    // True curved crescent shape (works cleanly on any gradient sky)
    g.translate(cx, cy);
    g.rotate(-0.35);
    g.fillStyle = '#fff5cf';
    g.beginPath();
    g.arc(0, 0, r, Math.PI * 0.16, Math.PI * 1.84, false);
    g.quadraticCurveTo(r * 0.12, 0, Math.cos(Math.PI * 0.16) * r, Math.sin(Math.PI * 0.16) * r);
    g.closePath();
    g.fill();
    g.restore();
  }

  function drawSun(cx, cy, r, alpha, t) {
    if (alpha <= 0.01) return;
    const pulse = reducedMotion ? 1 : 1 + Math.sin(t * 2.4) * 0.07;
    const boost = 1 + skyPulse * 0.14;
    g.save();
    g.globalAlpha = alpha;

    const halo = g.createRadialGradient(cx, cy, r * 0.5, cx, cy, r * 2.9 * pulse * boost);
    halo.addColorStop(0, 'rgba(255,232,120,0.68)');
    halo.addColorStop(0.45, 'rgba(255,204,76,0.24)');
    halo.addColorStop(1, 'rgba(255,190,60,0)');
    g.fillStyle = halo;
    g.beginPath();
    g.arc(cx, cy, r * 2.9 * pulse * boost, 0, Math.PI * 2);
    g.fill();

    // Gentle rotating sunbeams
    g.save();
    g.translate(cx, cy);
    g.rotate(reducedMotion ? 0 : t * 0.16);
    g.strokeStyle = 'rgba(255,235,130,0.65)';
    g.lineWidth = Math.max(2, r * 0.14);
    g.lineCap = 'round';
    for (let i = 0; i < 10; i++) {
      const ang = (Math.PI * 2 * i) / 10;
      const r1 = r * 1.24;
      const r2 = r * (i % 2 === 0 ? 1.62 : 1.46) * pulse;
      g.beginPath();
      g.moveTo(Math.cos(ang) * r1, Math.sin(ang) * r1);
      g.lineTo(Math.cos(ang) * r2, Math.sin(ang) * r2);
      g.stroke();
    }
    g.restore();

    const disk = g.createRadialGradient(cx - r * 0.25, cy - r * 0.25, r * 0.1, cx, cy, r);
    disk.addColorStop(0, '#fff9cc');
    disk.addColorStop(0.55, '#ffd942');
    disk.addColorStop(1, '#f7a623');
    g.fillStyle = disk;
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawCloud(cx, cy, s, color, alpha) {
    g.save();
    g.globalAlpha = alpha;
    g.fillStyle = color;
    g.beginPath();
    g.arc(cx - 16 * s, cy + 3 * s, 10 * s, 0, Math.PI * 2);
    g.arc(cx - 4 * s, cy - 5 * s, 13 * s, 0, Math.PI * 2);
    g.arc(cx + 12 * s, cy - 1 * s, 11 * s, 0, Math.PI * 2);
    g.arc(cx + 22 * s, cy + 5 * s, 8 * s, 0, Math.PI * 2);
    g.fill();
    g.fillRect(cx - 16 * s, cy + 2 * s, 38 * s, 11 * s);
    g.restore();
  }

  function drawHouse(x, groundY, w, h, wallCol, roofCol, lit) {
    g.save();
    // House body
    g.fillStyle = wallCol;
    g.fillRect(x, groundY - h, w, h);
    // Roof gable
    g.fillStyle = roofCol;
    g.beginPath();
    g.moveTo(x - 4, groundY - h + 1);
    g.lineTo(x + w / 2, groundY - h - h * 0.56);
    g.lineTo(x + w + 4, groundY - h + 1);
    g.closePath();
    g.fill();
    // Chimney
    g.fillRect(x + w * 0.68, groundY - h - h * 0.45, Math.max(4, w * 0.14), h * 0.34);
    // Door
    const dw = w * 0.24;
    const dh = h * 0.44;
    g.fillStyle = '#7b4f34';
    g.fillRect(x + w * 0.38, groundY - dh, dw, dh);
    // Little windows glow warmly at night
    const winCol = lit > 0.3
      ? `rgba(255,222,118,${clamp(0.45 + lit * 0.55, 0, 1)})`
      : '#b8e0f5';
    const ww = w * 0.21;
    const wh = h * 0.25;
    g.fillStyle = winCol;
    g.fillRect(x + w * 0.12, groundY - h * 0.72, ww, wh);
    g.fillRect(x + w * 0.67, groundY - h * 0.72, ww, wh);
    if (lit > 0.4) {
      g.fillStyle = `rgba(255,214,96,${lit * 0.22})`;
      g.beginPath();
      g.arc(x + w * 0.12 + ww / 2, groundY - h * 0.72 + wh / 2, ww * 1.1, 0, Math.PI * 2);
      g.arc(x + w * 0.67 + ww / 2, groundY - h * 0.72 + wh / 2, ww * 1.1, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  }

  function drawTree(x, groundY, s, darkFactor, t) {
    const sway = reducedMotion ? 0 : Math.sin(t * 1.3 + x * 0.05) * 1.3 * s;
    g.save();
    g.fillStyle = darkFactor > 0.5 ? '#3b2f2e' : '#7a5233';
    g.fillRect(x - 3 * s, groundY - 18 * s, 6 * s, 18 * s);
    const leafDark = mixHex('#3f824e', '#1f3636', darkFactor);
    const leafMain = mixHex('#60ab63', '#2a4743', darkFactor);
    const leafHi = mixHex('#86ca73', '#3b5d53', darkFactor);
    g.fillStyle = leafDark;
    g.beginPath();
    g.arc(x + sway - 8 * s, groundY - 22 * s, 11 * s, 0, Math.PI * 2);
    g.arc(x + sway + 8 * s, groundY - 21 * s, 10 * s, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = leafMain;
    g.beginPath();
    g.arc(x + sway, groundY - 30 * s, 13 * s, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = leafHi;
    g.beginPath();
    g.arc(x + sway - 4 * s, groundY - 34 * s, 6 * s, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawStreetLamp(x, groundY, h, lampAlpha) {
    g.save();
    g.strokeStyle = '#3b434d';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(x, groundY);
    g.lineTo(x, groundY - h);
    g.stroke();
    g.beginPath();
    g.moveTo(x, groundY - h);
    g.quadraticCurveTo(x + 6, groundY - h - 4, x + 10, groundY - h + 1);
    g.stroke();
    const bx = x + 10;
    const by = groundY - h + 3;
    if (lampAlpha > 0.05) {
      const cone = g.createRadialGradient(bx, by + 2, 2, bx, by + 18, h * 0.9);
      cone.addColorStop(0, `rgba(255,228,132,${lampAlpha * 0.6})`);
      cone.addColorStop(1, 'rgba(255,228,132,0)');
      g.fillStyle = cone;
      g.beginPath();
      g.moveTo(bx, by);
      g.lineTo(bx - h * 0.55, groundY + 4);
      g.lineTo(bx + h * 0.55, groundY + 4);
      g.closePath();
      g.fill();
    }
    g.fillStyle = lampAlpha > 0.2 ? '#fff2a6' : '#d6dde3';
    g.beginPath();
    g.arc(bx, by, 4, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawBreakfastBowl(cx, sillY, s, t) {
    g.save();
    // Soft shadow on sill
    g.fillStyle = 'rgba(72,42,20,0.28)';
    g.beginPath();
    g.ellipse(cx, sillY + 2 * s, 26 * s, 4 * s, 0, 0, Math.PI * 2);
    g.fill();

    // Spoon sticking out
    g.strokeStyle = '#c9d4db';
    g.lineWidth = Math.max(2.5, 4 * s);
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(cx + 8 * s, sillY - 12 * s);
    g.lineTo(cx + 24 * s, sillY - 30 * s);
    g.stroke();

    // Bowl body
    const bg = g.createLinearGradient(cx - 24 * s, sillY - 22 * s, cx + 24 * s, sillY);
    bg.addColorStop(0, '#449ca3');
    bg.addColorStop(0.55, '#2b7780');
    bg.addColorStop(1, '#1f555c');
    g.fillStyle = bg;
    g.beginPath();
    g.moveTo(cx - 25 * s, sillY - 18 * s);
    g.quadraticCurveTo(cx - 24 * s, sillY + 3 * s, cx, sillY + 3 * s);
    g.quadraticCurveTo(cx + 24 * s, sillY + 3 * s, cx + 25 * s, sillY - 18 * s);
    g.closePath();
    g.fill();

    // Decorative coral stripe
    g.strokeStyle = '#f2a28a';
    g.lineWidth = Math.max(2, 3 * s);
    g.beginPath();
    g.moveTo(cx - 23 * s, sillY - 10 * s);
    g.quadraticCurveTo(cx, sillY - 6 * s, cx + 23 * s, sillY - 10 * s);
    g.stroke();

    // Rim & milk/cereal
    g.fillStyle = '#fffcf5';
    g.beginPath();
    g.ellipse(cx, sillY - 18 * s, 25 * s, 6.5 * s, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#f0be67';
    [-11, -3, 6, 13, 0].forEach((ox, idx) => {
      g.beginPath();
      g.ellipse(cx + ox * s, sillY - (18 + (idx % 2) * 1.6) * s, 4 * s, 2.5 * s, 0, 0, Math.PI * 2);
      g.fill();
    });

    // Gentle rising steam wisps
    g.strokeStyle = 'rgba(255,255,255,0.68)';
    g.lineWidth = Math.max(1.5, 2 * s);
    for (let i = 0; i < 2; i++) {
      const phase = reducedMotion ? 0.5 : (t * 0.7 + i * 0.5) % 1;
      const sx = cx + (i === 0 ? -9 : 5) * s + Math.sin(t * 2 + i * 2) * 2.5 * s;
      const sy = sillY - 25 * s - phase * 16 * s;
      g.globalAlpha = Math.sin(phase * Math.PI) * 0.75;
      g.beginPath();
      g.moveTo(sx, sy);
      g.quadraticCurveTo(sx + 4 * s, sy - 5 * s, sx - 2 * s, sy - 10 * s);
      g.stroke();
    }
    g.restore();
  }

  function drawLeashAndLuna(cx, sillY, s, t, isLight) {
    g.save();
    // Coiled coral dog leash sitting left of Luna
    const lx = cx - 44 * s;
    g.fillStyle = 'rgba(72,42,20,0.24)';
    g.beginPath();
    g.ellipse(lx, sillY + 1 * s, 16 * s, 4 * s, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#df6850';
    g.lineWidth = Math.max(3, 4.5 * s);
    g.lineCap = 'round';
    g.beginPath();
    g.ellipse(lx, sillY - 3 * s, 13 * s, 6 * s, -0.1, 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.ellipse(lx + 4 * s, sillY - 6 * s, 9 * s, 4.5 * s, 0.2, 0, Math.PI * 2);
    g.stroke();
    // Brass clip
    g.strokeStyle = '#e5b83b';
    g.lineWidth = Math.max(1.8, 2.4 * s);
    g.beginPath();
    g.arc(lx + 15 * s, sillY - 3 * s, 3 * s, 0, Math.PI * 2);
    g.stroke();

    // Puppy Luna sitting on sill
    const bob = reducedMotion ? 0 : Math.sin(t * 2.8) * 1.1 * s;
    const wag = reducedMotion ? 0.2 : Math.sin(t * (isLight ? 9 : 4.5)) * 0.45;
    // Shadow
    g.fillStyle = 'rgba(72,42,20,0.28)';
    g.beginPath();
    g.ellipse(cx, sillY + 2 * s, 21 * s, 4.5 * s, 0, 0, Math.PI * 2);
    g.fill();

    // Wagging tail
    g.save();
    g.translate(cx + 14 * s, sillY - 8 * s);
    g.rotate(-0.4 + wag);
    g.strokeStyle = '#e8b974';
    g.lineWidth = Math.max(4, 6 * s);
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(8 * s, -8 * s, 12 * s, -17 * s);
    g.stroke();
    g.restore();

    // Body
    const bodyG = g.createRadialGradient(cx - 4 * s, sillY - 14 * s, 3 * s, cx, sillY - 10 * s, 18 * s);
    bodyG.addColorStop(0, '#fff3dc');
    bodyG.addColorStop(1, '#e8bc79');
    g.fillStyle = bodyG;
    g.beginPath();
    g.ellipse(cx, sillY - 12 * s + bob * 0.4, 15 * s, 15 * s, 0, 0, Math.PI * 2);
    g.fill();

    // Paws
    g.fillStyle = '#fff5e3';
    g.beginPath();
    g.ellipse(cx - 7 * s, sillY + 1 * s, 5.5 * s, 3.6 * s, 0, 0, Math.PI * 2);
    g.ellipse(cx + 7 * s, sillY + 1 * s, 5.5 * s, 3.6 * s, 0, 0, Math.PI * 2);
    g.fill();

    // Teal collar + gold tag
    g.strokeStyle = '#297a82';
    g.lineWidth = Math.max(3, 4.5 * s);
    g.beginPath();
    g.moveTo(cx - 10 * s, sillY - 21 * s + bob * 0.5);
    g.quadraticCurveTo(cx, sillY - 17 * s + bob * 0.5, cx + 10 * s, sillY - 21 * s + bob * 0.5);
    g.stroke();
    g.fillStyle = '#ffd24c';
    g.beginPath();
    g.arc(cx, sillY - 16 * s + bob * 0.5, 3 * s, 0, Math.PI * 2);
    g.fill();

    // Floppy ears
    g.fillStyle = '#b97b42';
    g.beginPath();
    g.ellipse(cx - 14 * s, sillY - 30 * s + bob, 6 * s, 11 * s, 0.35, 0, Math.PI * 2);
    g.ellipse(cx + 14 * s, sillY - 30 * s + bob, 6 * s, 11 * s, -0.35, 0, Math.PI * 2);
    g.fill();

    // Head
    const headG = g.createRadialGradient(cx - 4 * s, sillY - 36 * s + bob, 3 * s, cx, sillY - 32 * s + bob, 16 * s);
    headG.addColorStop(0, '#fff7e6');
    headG.addColorStop(1, '#ecc384');
    g.fillStyle = headG;
    g.beginPath();
    g.ellipse(cx, sillY - 32 * s + bob, 14.5 * s, 13 * s, 0, 0, Math.PI * 2);
    g.fill();

    // Cute caramel forehead patch
    g.fillStyle = '#c58749';
    g.beginPath();
    g.ellipse(cx + 5 * s, sillY - 36 * s + bob, 6.5 * s, 5 * s, -0.3, 0, Math.PI * 2);
    g.fill();

    // Eyes with soft blink
    const blink = !reducedMotion && (t % 4.3) > 4.14;
    if (blink) {
      g.strokeStyle = '#2d1e14';
      g.lineWidth = Math.max(1.5, 2 * s);
      g.beginPath();
      g.moveTo(cx - 8 * s, sillY - 33 * s + bob);
      g.lineTo(cx - 3 * s, sillY - 33 * s + bob);
      g.moveTo(cx + 3 * s, sillY - 33 * s + bob);
      g.lineTo(cx + 8 * s, sillY - 33 * s + bob);
      g.stroke();
    } else {
      g.fillStyle = '#2d1e14';
      g.beginPath();
      g.arc(cx - 5.5 * s, sillY - 33 * s + bob, 2.3 * s, 0, Math.PI * 2);
      g.arc(cx + 5.5 * s, sillY - 33 * s + bob, 2.3 * s, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(cx - 6.2 * s, sillY - 33.8 * s + bob, 0.85 * s, 0, Math.PI * 2);
      g.arc(cx + 4.8 * s, sillY - 33.8 * s + bob, 0.85 * s, 0, Math.PI * 2);
      g.fill();
    }

    // Nose & smile
    g.fillStyle = '#2d1e14';
    g.beginPath();
    g.ellipse(cx, sillY - 28.5 * s + bob, 2.6 * s, 1.9 * s, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#5a3a26';
    g.lineWidth = Math.max(1.2, 1.5 * s);
    g.beginPath();
    g.arc(cx - 2.4 * s, sillY - 26.8 * s + bob, 2.5 * s, 0, Math.PI * 0.9);
    g.stroke();
    g.beginPath();
    g.arc(cx + 2.4 * s, sillY - 26.8 * s + bob, 2.5 * s, Math.PI * 0.1, Math.PI);
    g.stroke();
    g.restore();
  }

  function drawWindowScene(topH, winBottomY) {
    const wallPadX = width < 400 ? 12 : 20;
    const frameW = Math.max(4, Math.min(8, width * 0.012));
    const wx = wallPadX + frameW;
    const wy = topH + frameW;
    const ww = width - (wallPadX + frameW) * 2;
    const sillH = Math.max(10, Math.min(14, height * 0.032));
    const wh = Math.max(66, winBottomY - wy - sillH);

    // Subtle kitchen wall wallpaper
    const wallG = g.createLinearGradient(0, 0, 0, height);
    wallG.addColorStop(0, '#f8f4ec');
    wallG.addColorStop(1, '#ede6d7');
    g.fillStyle = wallG;
    g.fillRect(0, 0, width, height);

    g.save();
    g.fillStyle = 'rgba(205,190,165,0.22)';
    const stripeStep = 28;
    for (let sx = 10; sx < width; sx += stripeStep) {
      g.fillRect(sx, 0, 6, height);
    }
    g.restore();

    // Top centered label badge (zero sky overlap)
    const timeLbl = st.clock === 7 ? '早上 7 點' : '傍晚 6 點';
    const isNowLight = computeIsLight(st.month, st.clock);
    const badgeText = st.phase === 'predict'
      ? `${st.month} 月・${timeLbl}`
      : `${st.month} 月・${timeLbl}（${isNowLight ? '天亮' : '天黑'}）`;
    g.font = `700 15px system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif`;
    const bw = Math.min(width - 24, g.measureText(badgeText).width + 24);
    const bh = Math.max(24, topH - 6);
    const bx = (width - bw) / 2;
    const by = (topH - bh) / 2;
    roundRectPath(g, bx, by, bw, bh, bh / 2);
    g.fillStyle = st.phase === 'predict'
      ? '#1f555c'
      : isNowLight ? '#f4c542' : '#26386b';
    g.fill();
    g.fillStyle = st.phase === 'predict' || !isNowLight ? '#ffffff' : '#3d2800';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(badgeText, width / 2, by + bh / 2 + 0.5);

    // Outer wooden window frame
    roundRectPath(g, wx - frameW, wy - frameW, ww + frameW * 2, wh + frameW * 2, 10);
    g.fillStyle = '#b47849';
    g.fill();
    g.strokeStyle = '#8b5830';
    g.lineWidth = 1.5;
    g.stroke();

    // Clip outdoor world inside window glass
    g.save();
    roundRectPath(g, wx, wy, ww, wh, 5);
    g.clip();

    // Sky gradient
    const skyG = g.createLinearGradient(0, wy, 0, wy + wh);
    skyG.addColorStop(0, rgbStr(curSky.top));
    skyG.addColorStop(0.55, rgbStr(curSky.mid));
    skyG.addColorStop(1, rgbStr(curSky.bot));
    g.fillStyle = skyG;
    g.fillRect(wx, wy, ww, wh);

    // Stars
    if (curSky.starAlpha > 0.02) {
      STARS.forEach(([sx, sy, sr], idx) => {
        const tw = reducedMotion ? 0.85 : 0.45 + 0.55 * Math.sin(clockTime * 2.1 + idx * 1.9);
        const px = wx + sx * ww;
        const py = wy + sy * wh;
        if (idx % 5 === 0) {
          drawStarShape(px, py, sr * 2.5, '#fff9d6', curSky.starAlpha * tw);
        } else {
          g.globalAlpha = curSky.starAlpha * tw;
          g.fillStyle = '#fff9d6';
          g.beginPath();
          g.arc(px, py, sr, 0, Math.PI * 2);
          g.fill();
          g.globalAlpha = 1;
        }
      });
    }

    // Moon
    const moonX = st.clock === 7 ? wx + ww * 0.76 : wx + ww * 0.24;
    const moonY = wy + wh * 0.27;
    const moonR = clamp(wh * 0.11, 10, 18);
    if (curSky.moonAlpha > 0.02) {
      drawCrescentMoon(moonX, moonY, moonR, curSky.moonAlpha);
    }

    // Sun
    const sunR = clamp(wh * 0.115, 11, 20);
    const sunX = st.clock === 7
      ? wx + ww * lerp(0.24, 0.42, curSky.sunElev)
      : wx + ww * lerp(0.76, 0.58, curSky.sunElev);
    const sunY = wy + wh * lerp(0.62, 0.28, curSky.sunElev);
    drawSun(sunX, sunY, sunR, curSky.sunAlpha, clockTime);

    // Drifting clouds
    const cloudScale = clamp(wh / 155, 0.55, 1.05);
    CLOUDS.forEach((c, idx) => {
      const drift = reducedMotion ? 0 : clockTime * c.spd;
      const cx = wx + (((c.x + drift) % 1.24) - 0.12) * ww;
      const cy = wy + c.y * wh + (idx % 2 === 0 ? 0 : 4);
      drawCloud(cx, cy, c.s * cloudScale, rgbStr(curSky.cloudTint), curSky.cloudAlpha);
    });

    // Tiny gliding birds in daylight
    if (curSky.birdAlpha > 0.1) {
      g.save();
      g.strokeStyle = `rgba(45,65,85,${curSky.birdAlpha * 0.75})`;
      g.lineWidth = 1.6;
      for (let i = 0; i < 2; i++) {
        const bx = wx + (((0.25 + i * 0.35 + (reducedMotion ? 0 : clockTime * 0.02)) % 1.1) - 0.05) * ww;
        const by = wy + wh * (0.28 + i * 0.11);
        const flap = reducedMotion ? 2 : Math.sin(clockTime * 6 + i * 2) * 3;
        g.beginPath();
        g.moveTo(bx - 6, by + flap);
        g.quadraticCurveTo(bx - 2, by - 3, bx, by);
        g.quadraticCurveTo(bx + 2, by - 3, bx + 6, by + flap);
        g.stroke();
      }
      g.restore();
    }

    // Horizon warm glow during sunrise/sunset
    if (curSky.srGlow > 0.05) {
      const hg = g.createLinearGradient(0, wy + wh * 0.45, 0, wy + wh * 0.78);
      hg.addColorStop(0, 'rgba(255,180,120,0)');
      hg.addColorStop(1, `rgba(255,186,122,${curSky.srGlow * 0.42})`);
      g.fillStyle = hg;
      g.fillRect(wx, wy + wh * 0.45, ww, wh * 0.35);
    }

    // Distant rounded mountains
    g.fillStyle = rgbStr(curSky.hillFar);
    g.beginPath();
    g.moveTo(wx, wy + wh);
    g.lineTo(wx, wy + wh * 0.66);
    g.quadraticCurveTo(wx + ww * 0.18, wy + wh * 0.48, wx + ww * 0.36, wy + wh * 0.63);
    g.quadraticCurveTo(wx + ww * 0.56, wy + wh * 0.44, wx + ww * 0.78, wy + wh * 0.62);
    g.quadraticCurveTo(wx + ww * 0.90, wy + wh * 0.52, wx + ww, wy + wh * 0.64);
    g.lineTo(wx + ww, wy + wh);
    g.closePath();
    g.fill();

    // Closer rolling green hills
    const groundY = wy + wh * 0.84;
    g.fillStyle = rgbStr(curSky.hillNear);
    g.beginPath();
    g.moveTo(wx, wy + wh);
    g.lineTo(wx, wy + wh * 0.74);
    g.quadraticCurveTo(wx + ww * 0.28, wy + wh * 0.61, wx + ww * 0.55, wy + wh * 0.72);
    g.quadraticCurveTo(wx + ww * 0.82, wy + wh * 0.60, wx + ww, wy + wh * 0.74);
    g.lineTo(wx + ww, wy + wh);
    g.closePath();
    g.fill();

    // Street / sidewalk
    const nightAmt = curSky.lampAlpha;
    g.fillStyle = mixHex('#b8c2c7', '#333b4d', nightAmt * 0.8);
    g.fillRect(wx, groundY, ww, wh * 0.08);
    g.fillStyle = mixHex('#8f9ca3', '#232938', nightAmt * 0.85);
    g.fillRect(wx, groundY + wh * 0.07, ww, wh * 0.12);
    // Dashed street stripe
    g.fillStyle = mixHex('#e9eef0', '#697285', nightAmt * 0.7);
    for (let sx = wx + 12; sx < wx + ww; sx += 34) {
      g.fillRect(sx, groundY + wh * 0.115, 16, 2.5);
    }

    // Storybook neighborhood houses
    const hs = clamp(wh / 160, 0.52, 1.0);
    drawHouse(wx + ww * 0.12, groundY, 44 * hs, 30 * hs, mixHex('#f7e8d0', '#5e565c', nightAmt * 0.65), mixHex('#c9684e', '#4f2c33', nightAmt * 0.6), curSky.houseLit);
    drawHouse(wx + ww * 0.34, groundY, 50 * hs, 35 * hs, mixHex('#dce8e6', '#465461', nightAmt * 0.65), mixHex('#3e7780', '#243a47', nightAmt * 0.6), curSky.houseLit);
    drawHouse(wx + ww * 0.64, groundY, 46 * hs, 32 * hs, mixHex('#f5dfd0', '#5b4c54', nightAmt * 0.65), mixHex('#b87442', '#47302e', nightAmt * 0.6), curSky.houseLit);

    // Streetlamp & trees
    drawTree(wx + ww * 0.06, groundY, hs * 0.92, nightAmt * 0.72, clockTime);
    drawTree(wx + ww * 0.28, groundY, hs * 0.78, nightAmt * 0.72, clockTime);
    drawStreetLamp(wx + ww * 0.53, groundY, 34 * hs, curSky.lampAlpha);
    drawTree(wx + ww * 0.85, groundY, hs * 0.95, nightAmt * 0.72, clockTime);
    drawTree(wx + ww * 0.94, groundY, hs * 0.72, nightAmt * 0.72, clockTime);

    // Subtle glass reflection diagonal streaks
    g.fillStyle = 'rgba(255,255,255,0.07)';
    g.beginPath();
    g.moveTo(wx + ww * 0.08, wy);
    g.lineTo(wx + ww * 0.16, wy);
    g.lineTo(wx + ww * 0.04, wy + wh);
    g.lineTo(wx - ww * 0.04, wy + wh);
    g.closePath();
    g.fill();

    // Slim window cross mullions (light cream so view stays wide open)
    g.fillStyle = 'rgba(255,250,242,0.55)';
    g.fillRect(wx + ww / 2 - 2, wy, 4, wh);
    g.fillStyle = 'rgba(138,94,58,0.45)';
    g.fillRect(wx + ww / 2 - 0.5, wy, 1, wh);

    g.restore(); // end glass clip

    // Soft cozy curtains framing outer edges
    const curtW = clamp(ww * 0.085, 14, 34);
    ['left', 'right'].forEach((side) => {
      g.save();
      g.fillStyle = '#f2a28a';
      g.beginPath();
      if (side === 'left') {
        g.moveTo(wx - frameW, wy - frameW);
        g.lineTo(wx + curtW, wy - frameW);
        g.quadraticCurveTo(wx + curtW * 0.55, wy + wh * 0.55, wx + curtW * 0.25, wy + wh);
        g.lineTo(wx - frameW, wy + wh);
      } else {
        g.moveTo(wx + ww + frameW, wy - frameW);
        g.lineTo(wx + ww - curtW, wy - frameW);
        g.quadraticCurveTo(wx + ww - curtW * 0.55, wy + wh * 0.55, wx + ww - curtW * 0.25, wy + wh);
        g.lineTo(wx + ww + frameW, wy + wh);
      }
      g.closePath();
      g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.45)';
      g.lineWidth = 2;
      g.beginPath();
      const foldX = side === 'left' ? wx + curtW * 0.35 : wx + ww - curtW * 0.35;
      g.moveTo(foldX, wy);
      g.quadraticCurveTo(foldX + (side === 'left' ? -5 : 5), wy + wh * 0.5, side === 'left' ? wx + 2 : wx + ww - 2, wy + wh);
      g.stroke();
      g.restore();
    });

    // Wide wooden windowsill
    const sillX = wallPadX - 6;
    const sillW = width - (wallPadX - 6) * 2;
    const sillY = wy + wh + 2;
    g.fillStyle = 'rgba(92,58,28,0.16)';
    roundRectPath(g, sillX + 2, sillY + sillH - 1, sillW, 6, 3);
    g.fill();
    const sillG = g.createLinearGradient(0, sillY, 0, sillY + sillH);
    sillG.addColorStop(0, '#dfa773');
    sillG.addColorStop(0.4, '#c78952');
    sillG.addColorStop(1, '#9d6638');
    roundRectPath(g, sillX, sillY, sillW, sillH, 4);
    g.fillStyle = sillG;
    g.fill();

    // Contextual windowsill prop: morning = breakfast bowl, evening = leash + puppy Luna
    const propScale = clamp(wh / 155, 0.58, 1.0);
    if (st.clock === 7) {
      drawBreakfastBowl(wx + ww * 0.22, sillY, propScale, clockTime);
    } else {
      drawLeashAndLuna(wx + ww * 0.80, sillY, propScale, clockTime, isNowLight);
    }
  }

  function drawDayBar(topY, availH, compact) {
    const padX = width < 380 ? 12 : 22;
    const barW = width - padX * 2;
    const barX = padX;
    const barH = compact ? clamp(availH * 0.42, 24, 30) : clamp(availH * 0.34, 28, 36);
    const barY = topY + (compact ? 22 : 30);

    // Sunrise / sunset markers above the bar (never overlapping clock pill below)
    const srX = barX + (barAnimSr / 1440) * barW;
    const ssX = barX + (barAnimSs / 1440) * barW;
    const clockX = barX + (barAnimClock / 1440) * barW;

    g.save();
    g.font = `700 15px system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif`;
    g.textBaseline = 'middle';
    const labelY = barY - 12;

    // Tiny sun icon + 日出
    const srLblX = clamp(srX, barX + 26, barX + barW * 0.44);
    g.fillStyle = '#e58e26';
    g.beginPath();
    g.arc(srLblX - 22, labelY, 5, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#1f3436';
    g.textAlign = 'left';
    g.fillText('日出', srLblX - 14, labelY + 0.5);

    // Tiny sun icon + 日落
    const ssLblX = clamp(ssX, barX + barW * 0.56, barX + barW - 26);
    g.fillStyle = '#d96b43';
    g.beginPath();
    g.arc(ssLblX - 22, labelY, 5, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#1f3436';
    g.textAlign = 'left';
    g.fillText('日落', ssLblX - 14, labelY + 0.5);

    // Full-day gradient bar (midnight -> noon -> midnight)
    const fSr = clamp(barAnimSr / 1440, 0, 1);
    const fSs = clamp(barAnimSs / 1440, 0, 1);
    const soft = 0.015;
    const bg = g.createLinearGradient(barX, 0, barX + barW, 0);
    bg.addColorStop(0, '#1e3263');
    bg.addColorStop(clamp(fSr - soft, 0, 1), '#243a73');
    bg.addColorStop(clamp(fSr + soft, 0, 1), '#ffd952');
    bg.addColorStop(clamp((fSr + fSs) / 2, 0, 1), '#ffcf33');
    bg.addColorStop(clamp(fSs - soft, 0, 1), '#ffd245');
    bg.addColorStop(clamp(fSs + soft, 0, 1), '#352660');
    bg.addColorStop(1, '#1a2752');

    roundRectPath(g, barX, barY, barW, barH, barH / 2);
    g.fillStyle = bg;
    g.fill();
    g.strokeStyle = '#c2d6d9';
    g.lineWidth = 1.5;
    g.stroke();

    // Subtle divider ticks at sunrise & sunset
    g.strokeStyle = 'rgba(255,255,255,0.85)';
    g.lineWidth = 2;
    [srX, ssX].forEach((tx) => {
      g.beginPath();
      g.moveTo(tx, barY + 2);
      g.lineTo(tx, barY + barH - 2);
      g.stroke();
    });

    // Time labels inside the bar (zero collision with sunrise/sunset or clock pill)
    g.font = `700 15px system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif`;
    g.fillStyle = 'rgba(255,255,255,0.9)';
    g.textAlign = 'left';
    g.fillText('半夜', barX + 10, barY + barH / 2 + 0.5);
    g.textAlign = 'right';
    g.fillText('半夜', barX + barW - 10, barY + barH / 2 + 0.5);
    g.fillStyle = '#5c3c00';
    g.textAlign = 'center';
    g.fillText('中午', barX + barW / 2, barY + barH / 2 + 0.5);

    // Clock needle
    g.strokeStyle = '#1f555c';
    g.lineWidth = 3.5;
    g.beginPath();
    g.moveTo(clockX, barY - 4);
    g.lineTo(clockX, barY + barH + 5);
    g.stroke();

    g.fillStyle = '#ffffff';
    g.strokeStyle = '#1f555c';
    g.lineWidth = 2.5;
    g.beginPath();
    g.arc(clockX, barY + barH / 2, 5.5, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    // Clock pill badge below bar
    const needleTxt = st.clock === 7 ? '早上 7 點' : '傍晚 6 點';
    g.font = `700 15px system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif`;
    const pw = g.measureText(needleTxt).width + 18;
    const ph = 24;
    const px = clamp(clockX - pw / 2, barX, barX + barW - pw);
    const py = barY + barH + 8;
    // Pointer triangle
    g.fillStyle = '#1f555c';
    g.beginPath();
    g.moveTo(clockX - 5, py + 1);
    g.lineTo(clockX + 5, py + 1);
    g.lineTo(clockX, barY + barH + 3);
    g.closePath();
    g.fill();
    roundRectPath(g, px, py, pw, ph, 12);
    g.fillStyle = '#1f555c';
    g.fill();
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.fillText(needleTxt, px + pw / 2, py + ph / 2 + 0.5);

    g.restore();
  }

  function drawMonthChart(topY, availH) {
    const padX = width < 380 ? 10 : 20;
    const trayX = padX;
    const trayY = topY + 2;
    const trayW = width - padX * 2;
    const trayH = Math.max(76, availH - 8);

    roundRectPath(g, trayX, trayY, trayW, trayH, 12);
    g.fillStyle = 'rgba(255,255,255,0.88)';
    g.fill();
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.5;
    g.stroke();

    const innerPad = 6;
    const labelH = 22;
    const flagSpace = 24;
    const plotX = trayX + innerPad;
    const plotW = trayW - innerPad * 2;
    const plotBottom = trayY + trayH - labelH;
    const maxBarH = Math.max(26, plotBottom - (trayY + flagSpace));
    const slotW = plotW / 12;
    const barW = Math.max(10, Math.min(28, slotW * 0.66));

    chartGeom = { x: plotX, y: trayY, w: plotW, h: trayH, slotW };

    // Honest 0..18h baseline scale so peak at June and dip at December are crystal clear
    const scaleMaxMin = 18 * 60;

    // Baseline rule
    g.strokeStyle = '#cfe0e3';
    g.lineWidth = 1.2;
    g.beginPath();
    g.moveTo(plotX, plotBottom);
    g.lineTo(plotX + plotW, plotBottom);
    g.stroke();

    let flag6 = null;
    let flag12 = null;

    for (let i = 0; i < 12; i++) {
      const d = DAYLIGHT[i];
      const cx = plotX + slotW * (i + 0.5);
      const bx = cx - barW / 2;
      const targetH = (d.lenMin / scaleMaxMin) * maxBarH;
      const pop = barPop[i];
      const isSelected = st.month === d.m;
      const isRevealed = st.revealed.has(d.m) || st.phase === 'result';

      if (isRevealed && pop > 0.02) {
        const bh = Math.max(6, targetH * pop);
        const by = plotBottom - bh;
        const bg = g.createLinearGradient(0, by, 0, plotBottom);
        bg.addColorStop(0, isSelected ? '#ffda47' : '#ffd24c');
        bg.addColorStop(1, isSelected ? '#f29f1a' : '#f4b732');
        roundRectPath(g, bx, by, barW, bh, 5);
        g.fillStyle = bg;
        g.fill();

        // Seasonal color base cap
        g.fillStyle = SEASON_COLORS[d.season];
        roundRectPath(g, bx, plotBottom - 4, barW, 4, 2);
        g.fill();

        if (isSelected) {
          roundRectPath(g, bx - 1.5, by - 1.5, barW + 3, bh + 3, 6);
          g.strokeStyle = '#1f555c';
          g.lineWidth = 2.2;
          g.stroke();
        }

        if (d.m === LONGEST_MONTH && pop > 0.65) {
          flag6 = { cx, topY: by, pop };
        }
        if (d.m === SHORTEST_MONTH && pop > 0.65) {
          flag12 = { cx, topY: by, pop };
        }
      } else {
        // Empty slot outline before revealed
        roundRectPath(g, bx, plotBottom - Math.max(10, targetH * 0.25), barW, Math.max(10, targetH * 0.25), 4);
        g.fillStyle = 'rgba(215,230,232,0.45)';
        g.fill();
      }

      // Month number under each bar (>= 15 CSS px)
      g.font = `${isSelected ? '800' : '600'} 15px system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif`;
      g.fillStyle = isSelected ? '#1f555c' : isRevealed ? '#1f3436' : '#7f9396';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(String(d.m), cx, plotBottom + 11.5);
    }

    // Little pennant flags for 最長 (June) and 最短 (December)
    const drawFlag = (info, text, color, dir) => {
      if (!info) return;
      g.save();
      g.globalAlpha = clamp((info.pop - 0.65) / 0.35, 0, 1);
      g.font = `700 15px system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif`;
      const tw = g.measureText(text).width + 10;
      const fh = 19;
      const poleTop = Math.max(trayY + 3, info.topY - 22);
      g.strokeStyle = '#1f3436';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(info.cx, info.topY);
      g.lineTo(info.cx, poleTop);
      g.stroke();

      const fx = dir === 'left' ? info.cx - tw : info.cx;
      roundRectPath(g, fx, poleTop, tw, fh, 4);
      g.fillStyle = color;
      g.fill();
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(text, fx + tw / 2, poleTop + fh / 2 + 0.5);
      g.restore();
    };

    drawFlag(flag6, '最長', '#df5a3d', flag6 && flag6.cx + 46 > trayX + trayW ? 'left' : 'right');
    drawFlag(flag12, '最短', '#3671ad', 'left');
  }

  function drawSparkles() {
    if (!sparkles.length) return;
    sparkles.forEach((sp) => {
      const p = sp.age / sp.life;
      if (p >= 1) return;
      const a = 1 - p;
      drawStarShape(sp.x, sp.y, sp.r * (0.6 + 0.6 * (1 - p)), sp.col, a);
    });
  }

  function draw() {
    g.clearRect(0, 0, width, height);

    const topStrip = height < 320 ? 28 : 34;
    if (st.step === 3) {
      const winBottom = Math.round(height * 0.45);
      const dayBarH = Math.round(height * 0.24);
      drawWindowScene(topStrip, winBottom);
      drawDayBar(winBottom + 2, dayBarH, true);
      drawMonthChart(winBottom + dayBarH, height - (winBottom + dayBarH));
    } else {
      chartGeom = null;
      const winBottom = Math.round(height * 0.67);
      drawWindowScene(topStrip, winBottom);
      drawDayBar(winBottom + 4, height - winBottom - 4, false);
    }

    drawSparkles();
  }

  // Animation loop driven ONLY by ctx.onTick
  function stepTick() {
    const now = performance.now();
    const rawDt = lastPerf ? (now - lastPerf) / 1000 : 0.016;
    lastPerf = now;
    const dt = clamp(rawDt, 0.001, 0.1);
    clockTime += dt;

    // Demo queue progression
    if (demoActive && demoQueue.length > 0) {
      const cur = demoQueue[0];
      demoElapsed += dt;
      if (demoElapsed >= cur.hold) {
        demoElapsed = 0;
        demoQueue.shift();
        if (demoQueue.length > 0) {
          const nxt = demoQueue[0];
          st.month = nxt.month;
          st.visited.add(nxt.month);
          if (st.step === 3) {
            st.revealed.add(nxt.month);
            if (nxt.month === LONGEST_MONTH || nxt.month === SHORTEST_MONTH) {
              playSparkle();
            } else {
              playMonthChime(nxt.month);
            }
          } else {
            if (computeIsLight(nxt.month, st.clock)) playBird();
            else playNight();
          }
          targetSky = getSkyTarget(st.month, st.clock);
          skyPulse = 1;
          syncUI();
        } else {
          enterResult();
        }
      }
    }

    // Smooth visual interpolation
    const speed = reducedMotion ? 1 : clamp(dt * 7.5, 0, 1);
    curSky.top = mixRgb(curSky.top, targetSky.top, speed);
    curSky.mid = mixRgb(curSky.mid, targetSky.mid, speed);
    curSky.bot = mixRgb(curSky.bot, targetSky.bot, speed);
    curSky.hillFar = mixRgb(curSky.hillFar, targetSky.hillFar, speed);
    curSky.hillNear = mixRgb(curSky.hillNear, targetSky.hillNear, speed);
    curSky.cloudTint = mixRgb(curSky.cloudTint, targetSky.cloudTint, speed);
    curSky.sunAlpha = lerp(curSky.sunAlpha, targetSky.sunAlpha, speed);
    curSky.sunElev = lerp(curSky.sunElev, targetSky.sunElev, speed);
    curSky.moonAlpha = lerp(curSky.moonAlpha, targetSky.moonAlpha, speed);
    curSky.starAlpha = lerp(curSky.starAlpha, targetSky.starAlpha, speed);
    curSky.lampAlpha = lerp(curSky.lampAlpha, targetSky.lampAlpha, speed);
    curSky.houseLit = lerp(curSky.houseLit, targetSky.houseLit, speed);
    curSky.cloudAlpha = lerp(curSky.cloudAlpha, targetSky.cloudAlpha, speed);
    curSky.birdAlpha = lerp(curSky.birdAlpha, targetSky.birdAlpha, speed);
    curSky.srGlow = lerp(curSky.srGlow, targetSky.srGlow, speed);

    const d = DAYLIGHT[st.month - 1];
    barAnimSr = lerp(barAnimSr, d.srMin, speed);
    barAnimSs = lerp(barAnimSs, d.ssMin, speed);
    barAnimClock = lerp(barAnimClock, st.clock * 60, speed);
    skyPulse = Math.max(0, skyPulse - dt * 2.5);

    for (let i = 0; i < 12; i++) {
      const want = st.revealed.has(i + 1) || st.phase === 'result' ? 1 : 0;
      barPop[i] = lerp(barPop[i], want, reducedMotion ? 1 : clamp(dt * 9, 0, 1));
    }

    if (sparkles.length) {
      sparkles = sparkles.filter((sp) => {
        sp.age += dt;
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vy += 90 * dt;
        return sp.age < sp.life;
      });
    }

    draw();
  }

  let stopTick = null;
  if (ctx && typeof ctx.onTick === 'function') {
    stopTick = ctx.onTick(stepTick);
  }

  // DOM event listeners (all with ctx.signal)
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      playTap();
      applyStep(Number(btn.dataset.step));
    }, listenerOpts);
  });

  muteBtn.addEventListener('click', () => {
    muted = !muted;
    if (ctx && ctx.audio && typeof ctx.audio.setMuted === 'function') {
      ctx.audio.setMuted(muted);
    }
    syncMuteIcon();
    if (!muted) playTap();
  }, listenerOpts);

  monthBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (st.phase === 'predict') return;
      stopDemo();
      setMonthInternal(Number(btn.dataset.month), { fromUser: true });
    }, listenerOpts);
  });

  demoBtn.addEventListener('click', () => {
    if (st.phase === 'predict') return;
    startDemo();
  }, listenerOpts);

  retryBtn.addEventListener('click', retryStep, listenerOpts);

  prevBtn.addEventListener('click', () => {
    if (st.step > 1) {
      playTap();
      applyStep(st.step - 1);
    }
  }, listenerOpts);

  nextBtn.addEventListener('click', () => {
    if (st.step < 3) {
      playTap();
      applyStep(st.step + 1);
    }
  }, listenerOpts);

  // Pointer scrubbing on the 12-month bar chart in Step 3
  function pickChartMonth(e) {
    if (!chartGeom) return null;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (y < chartGeom.y || y > chartGeom.y + chartGeom.h) return null;
    if (x < chartGeom.x || x > chartGeom.x + chartGeom.w) return null;
    const idx = clamp(Math.floor((x - chartGeom.x) / chartGeom.slotW), 0, 11);
    return idx + 1;
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (st.phase === 'predict') return;
    const m = pickChartMonth(e);
    if (m !== null) {
      stopDemo();
      draggingChart = true;
      if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
      setMonthInternal(m, { fromUser: true });
    } else {
      // Friendly sky tap feedback
      if (computeIsLight(st.month, st.clock)) playBird();
      else playNight();
      skyPulse = 1;
    }
  }, listenerOpts);

  canvas.addEventListener('pointermove', (e) => {
    if (!draggingChart || st.phase === 'predict') return;
    const m = pickChartMonth(e);
    if (m !== null && m !== st.month) {
      setMonthInternal(m, { fromUser: true });
    }
  }, listenerOpts);

  const endDrag = () => {
    draggingChart = false;
  };
  canvas.addEventListener('pointerup', endDrag, listenerOpts);
  canvas.addEventListener('pointercancel', endDrag, listenerOpts);

  // Keyboard shortcuts: Space = demo, ArrowLeft / ArrowRight = prev / next month
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      if (st.phase === 'predict') return;
      e.preventDefault();
      stopDemo();
      setMonthInternal(st.month - 1, { fromUser: true });
    } else if (e.key === 'ArrowRight') {
      if (st.phase === 'predict') return;
      e.preventDefault();
      stopDemo();
      setMonthInternal(st.month + 1, { fromUser: true });
    } else if (e.code === 'Space' && !(e.target && e.target.tagName === 'BUTTON')) {
      if (st.phase === 'predict' || e.repeat) return;
      e.preventDefault();
      startDemo();
    }
  }, listenerOpts);

  // Test hook API
  const api = {
    setStep(n) {
      applyStep(n, { snap: true });
      draw();
    },
    setParam(key, value) {
      if (key === 'step') {
        applyStep(Number(value), { snap: true });
      } else if (key === 'phase') {
        stopDemo();
        st.phase = value === 'act' || value === 'result' ? value : 'predict';
        if (st.phase === 'result' && st.step === 3) {
          for (let m = 1; m <= 12; m++) st.revealed.add(m);
        }
        snapVisuals();
        syncUI();
      } else if (key === 'month') {
        stopDemo();
        setMonthInternal(Number(value), { snap: true });
      } else if (key === 'clock') {
        const num = typeof value === 'string' ? parseInt(value, 10) : Number(value);
        st.clock = num >= 12 ? 18 : 7;
        snapVisuals();
        syncUI();
      } else if (key === 'guess') {
        st.guess = String(value);
        syncUI();
      }
      draw();
    },
    run() {
      if (st.phase === 'predict') {
        st.guess = STEP_COPY[st.step].answer;
        st.phase = 'act';
        syncUI();
      }
      startDemo();
    },
    state() {
      const d = DAYLIGHT[st.month - 1];
      return {
        step: st.step,
        phase: st.phase,
        month: st.month,
        clock: st.clock,
        isLight: computeIsLight(st.month, st.clock),
        sunrise: d.sr,
        sunset: d.ss,
        longestMonth: LONGEST_MONTH,
        shortestMonth: SHORTEST_MONTH,
      };
    },
  };
  (window.__labs ||= {})['A2_daylight_months'] = api;

  // Initialize (poster frame showcases Step 3 result in bright June with Luna & flags)
  if (ctx && ctx.shot === 'poster') {
    st.step = 3;
    st.phase = 'result';
    st.guess = '6';
    st.clock = 18;
    st.month = 6;
    for (let m = 1; m <= 12; m++) st.revealed.add(m);
    snapVisuals();
    syncUI();
  } else {
    applyStep(1, { snap: true });
  }
  resize();

  function reset() {
    applyStep(1, { snap: true });
    draw();
  }

  function destroy() {
    stopDemo();
    if (ro) ro.disconnect();
    if (typeof stopTick === 'function') stopTick();
    if (audioCtx) {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
  }

  return { reset, destroy };
}
