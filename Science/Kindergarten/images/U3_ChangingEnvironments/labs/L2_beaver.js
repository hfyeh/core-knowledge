export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--accent:#1f555c;--accent-soft:#e6f5f7;--warm:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:14px;box-sizing:border-box;max-width:820px;margin:0 auto;overflow:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex-wrap:nowrap;gap:6px;flex:1 1 auto;min-width:0}.ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;padding:6px 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;background:var(--card);border:1px solid var(--border);border-radius:14px;overflow:hidden;margin-bottom:12px;aspect-ratio:16 / 10;min-height:240px;max-height:500px}.lab-svg{display:block;width:100%;height:100%;touch-action:none;user-select:none;-webkit-user-select:none;outline:none}.lab-svg:focus-visible{box-shadow:inset 0 0 0 3px var(--accent)}.lab-bottom{display:grid;grid-template-columns:1.35fr 1fr;gap:12px;align-items:stretch}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px;min-width:0}.lab-msg-title{font-size:24px;font-weight:800;line-height:1.3;margin:0;color:var(--ink)}.lab-msg-sub{font-size:20px;line-height:1.4;margin:0;color:var(--muted)}.lab-quote{font-size:18px;line-height:1.45;margin:0;padding:8px 10px;border-radius:10px;background:var(--accent-soft);color:var(--accent);font-weight:600}.lab-choices{display:flex;flex-wrap:wrap;gap:8px;margin-top:2px}.ck-ui-choice{flex:1 1 130px;min-height:56px;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:8px 12px;white-space:nowrap}.lab-ops{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-op,.ck-ui-sec{min-height:52px;padding:8px 14px;flex:1 1 auto;white-space:nowrap}.lab-secs{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-nav{margin-top:auto;display:flex;gap:8px;padding-top:6px}.ck-ui-prev,.ck-ui-next{flex:1 1 0;min-height:52px;padding:8px 10px;white-space:nowrap}.lab-tag-badge{display:inline-block;align-self:flex-start;font-size:18px;font-weight:800;padding:3px 10px;border-radius:999px;background:var(--accent-soft);color:var(--accent)}.lab-tag-badge.is-good{background:#e1f5e8;color:#1c6b3a}.lab-tag-badge.is-try{background:#fff0e8;color:#9e472a}.lab-hidden{display:none}.tree-hit{cursor:pointer}.log-hit{cursor:grab}.log-hit:active{cursor:grabbing}.pop-text{font-weight:900;paint-order:stroke;stroke:#ffffff;stroke-width:5px;stroke-linejoin:round;pointer-events:none}@media (max-width:559px){.lab{padding:10px}.lab-stage{aspect-ratio:4 / 3;min-height:250px}.lab-bottom{grid-template-columns:1fr}.lab-msg-title{font-size:22px}.lab-msg-sub{font-size:18px}.lab-quote{font-size:16px}}@media (max-width:520px){.ck-ui-tab{font-size:12px;padding:6px 4px}.ck-ui-choice{flex:1 1 0;padding:8px 8px}}";
export const html = "<div class=\"lab\" data-lab-root><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 啃樹</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 蓋水壩</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 搬家</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"靜音\" title=\"靜音\">🔊</button></div><div class=\"lab-stage\" data-stage><svg class=\"lab-svg\" viewBox=\"0 0 800 500\" preserveAspectRatio=\"xMidYMid slice\" tabindex=\"0\" role=\"img\" aria-label=\"河狸蓋水壩互動場景\" data-svg><defs><linearGradient id=\"skyGrad\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#9ad8f5\"/><stop offset=\"65%\" stop-color=\"#d8f2fc\"/><stop offset=\"100%\" stop-color=\"#f2fbff\"/></linearGradient><linearGradient id=\"hillFar\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#8bc4a0\"/><stop offset=\"100%\" stop-color=\"#69a684\"/></linearGradient><linearGradient id=\"hillNear\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#8ccf73\"/><stop offset=\"100%\" stop-color=\"#5ca44e\"/></linearGradient><linearGradient id=\"groundGrad\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#a2d977\"/><stop offset=\"45%\" stop-color=\"#75b656\"/><stop offset=\"100%\" stop-color=\"#5c8e43\"/></linearGradient><linearGradient id=\"soilGrad\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#9e7453\"/><stop offset=\"100%\" stop-color=\"#6f4b30\"/></linearGradient><linearGradient id=\"waterGrad\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#63c5eb\"/><stop offset=\"45%\" stop-color=\"#35a3d8\"/><stop offset=\"100%\" stop-color=\"#1e78ae\"/></linearGradient><linearGradient id=\"pondGrad\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#4bb6e0\" stop-opacity=\"0.92\"/><stop offset=\"55%\" stop-color=\"#288fc4\" stop-opacity=\"0.95\"/><stop offset=\"100%\" stop-color=\"#186091\" stop-opacity=\"0.98\"/></linearGradient><linearGradient id=\"logGrad\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#b67e4f\"/><stop offset=\"50%\" stop-color=\"#8e5a33\"/><stop offset=\"100%\" stop-color=\"#673e20\"/></linearGradient><linearGradient id=\"trunkGrad\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#6f4528\"/><stop offset=\"50%\" stop-color=\"#94623d\"/><stop offset=\"100%\" stop-color=\"#5b371f\"/></linearGradient><radialGradient id=\"foliageGrad\" cx=\"38%\" cy=\"30%\" r=\"65%\"><stop offset=\"0%\" stop-color=\"#8cd967\"/><stop offset=\"65%\" stop-color=\"#4ca33f\"/><stop offset=\"100%\" stop-color=\"#31752a\"/></radialGradient><linearGradient id=\"beaverGrad\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#9c6742\"/><stop offset=\"60%\" stop-color=\"#7a4c2d\"/><stop offset=\"100%\" stop-color=\"#5a351e\"/></linearGradient><linearGradient id=\"lodgeGrad\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#9d6d44\"/><stop offset=\"100%\" stop-color=\"#5f3b21\"/></linearGradient><filter id=\"softShadow\" x=\"-15%\" y=\"-15%\" width=\"130%\" height=\"140%\"><feDropShadow dx=\"0\" dy=\"4\" stdDeviation=\"4\" flood-color=\"#17343a\" flood-opacity=\"0.22\"/></filter></defs><rect x=\"0\" y=\"0\" width=\"800\" height=\"500\" fill=\"url(#skyGrad)\"/><circle cx=\"670\" cy=\"82\" r=\"42\" fill=\"#fff19a\" opacity=\"0.92\"/><circle cx=\"670\" cy=\"82\" r=\"56\" fill=\"#fff6bd\" opacity=\"0.35\"/><g data-clouds><g data-cloud=\"0\" transform=\"translate(110,72)\"><ellipse cx=\"0\" cy=\"10\" rx=\"44\" ry=\"18\" fill=\"#ffffff\" opacity=\"0.9\"/><circle cx=\"-18\" cy=\"2\" r=\"18\" fill=\"#ffffff\" opacity=\"0.92\"/><circle cx=\"8\" cy=\"-4\" r=\"22\" fill=\"#ffffff\" opacity=\"0.95\"/><circle cx=\"28\" cy=\"6\" r=\"15\" fill=\"#ffffff\" opacity=\"0.9\"/></g><g data-cloud=\"1\" transform=\"translate(460,54)\"><ellipse cx=\"0\" cy=\"10\" rx=\"38\" ry=\"15\" fill=\"#ffffff\" opacity=\"0.86\"/><circle cx=\"-14\" cy=\"2\" r=\"14\" fill=\"#ffffff\" opacity=\"0.9\"/><circle cx=\"6\" cy=\"-4\" r=\"18\" fill=\"#ffffff\" opacity=\"0.92\"/><circle cx=\"24\" cy=\"5\" r=\"12\" fill=\"#ffffff\" opacity=\"0.88\"/></g></g><path d=\"M-20,275 Q140,170 310,245 T640,210 Q740,190 820,240 L820,350 L-20,350 Z\" fill=\"url(#hillFar)\" opacity=\"0.72\"/><path d=\"M-20,305 Q180,225 400,285 T820,260 L820,370 L-20,370 Z\" fill=\"url(#hillNear)\" opacity=\"0.82\"/><rect x=\"0\" y=\"295\" width=\"800\" height=\"205\" fill=\"url(#groundGrad)\"/><path d=\"M0,335 Q180,318 390,338 T800,328 L800,500 L0,500 Z\" fill=\"url(#soilGrad)\" opacity=\"0.22\"/><g data-stream-group><path d=\"M0,338 Q220,330 430,338 T800,342 L800,418 Q580,410 410,418 T0,416 Z\" fill=\"#5e4129\" opacity=\"0.5\"/><path data-water-upstream d=\"M0,344 Q180,338 448,344 L448,412 Q200,408 0,412 Z\" fill=\"url(#waterGrad)\"/><path data-water-downstream d=\"M444,344 Q620,342 800,348 L800,412 Q610,406 444,412 Z\" fill=\"url(#waterGrad)\"/><g data-ripples-up stroke=\"#dff6ff\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\" opacity=\"0.85\"></g><g data-ripples-down stroke=\"#dff6ff\" stroke-width=\"2.6\" stroke-linecap=\"round\" fill=\"none\" opacity=\"0.8\"></g></g><g data-pond-group opacity=\"0\"><ellipse cx=\"255\" cy=\"366\" rx=\"225\" ry=\"74\" fill=\"url(#pondGrad)\"/><ellipse cx=\"255\" cy=\"350\" rx=\"180\" ry=\"38\" fill=\"#8fdaf5\" opacity=\"0.28\"/><ellipse cx=\"220\" cy=\"378\" rx=\"135\" ry=\"12\" fill=\"#e6f9ff\" opacity=\"0.34\"/><ellipse cx=\"320\" cy=\"396\" rx=\"68\" ry=\"8\" fill=\"#e6f9ff\" opacity=\"0.28\"/></g><g data-plants-group><g data-plant=\"0\" transform=\"translate(86,326)\"><ellipse cx=\"0\" cy=\"4\" rx=\"22\" ry=\"11\" fill=\"#3f8737\"/><circle cx=\"-10\" cy=\"-2\" r=\"14\" fill=\"#5eb34d\"/><circle cx=\"10\" cy=\"-3\" r=\"13\" fill=\"#4f9e40\"/><circle cx=\"0\" cy=\"-12\" r=\"15\" fill=\"#72c75a\"/></g><g data-plant=\"1\" transform=\"translate(178,332)\"><path d=\"M-12,6 Q-14,-10 -8,-18 M0,6 Q2,-14 0,-22 M10,6 Q14,-8 12,-16\" stroke=\"#48993e\" stroke-width=\"4\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"-8\" cy=\"-18\" r=\"5.5\" fill=\"#ff9bb2\"/><circle cx=\"-8\" cy=\"-18\" r=\"2.2\" fill=\"#ffe066\"/><circle cx=\"12\" cy=\"-16\" r=\"5\" fill=\"#ffe066\"/><circle cx=\"12\" cy=\"-16\" r=\"2\" fill=\"#f58b3a\"/></g><g data-plant=\"2\" transform=\"translate(302,334)\"><path d=\"M-10,6 Q-12,-8 -6,-15 M0,6 Q0,-12 2,-18 M9,6 Q12,-6 10,-14\" stroke=\"#48993e\" stroke-width=\"4\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"2\" cy=\"-18\" r=\"5.5\" fill=\"#a8e0ff\"/><circle cx=\"2\" cy=\"-18\" r=\"2.2\" fill=\"#ffffff\"/></g><g data-plant=\"3\" transform=\"translate(358,325)\"><ellipse cx=\"0\" cy=\"4\" rx=\"24\" ry=\"12\" fill=\"#3d8236\"/><circle cx=\"-11\" cy=\"-3\" r=\"14\" fill=\"#5db04c\"/><circle cx=\"12\" cy=\"-2\" r=\"13\" fill=\"#4b993d\"/><circle cx=\"1\" cy=\"-13\" r=\"15\" fill=\"#70c459\"/></g></g><g data-dam-zone opacity=\"0\"><rect x=\"404\" y=\"318\" width=\"66\" height=\"106\" rx=\"14\" fill=\"#ffffff\" fill-opacity=\"0.28\" stroke=\"#1f555c\" stroke-width=\"4\" stroke-dasharray=\"9 6\"/><text x=\"437\" y=\"308\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"800\" fill=\"#1f3436\" class=\"pop-text\">水壩位置</text></g><g data-dam-logs></g><g data-lodge opacity=\"0\" transform=\"translate(232,340)\"><ellipse cx=\"0\" cy=\"18\" rx=\"60\" ry=\"16\" fill=\"#154d73\" opacity=\"0.35\"/><path d=\"M-54,18 Q-50,-42 0,-46 Q50,-42 54,18 Z\" fill=\"url(#lodgeGrad)\"/><path d=\"M-40,12 L-10,-26 M-26,14 L18,-28 M-6,14 L34,-20 M16,12 L42,-6 M-42,-4 L8,-38 M-18,-30 L32,-4\" stroke=\"#c39263\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><path d=\"M-34,16 L36,2 M-22,2 L26,-26\" stroke=\"#4d2f1a\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M-12,18 Q0,4 12,18 Z\" fill=\"#2a1b10\" opacity=\"0.72\"/></g><g data-trees></g><g data-fish-group></g><g data-beaver transform=\"translate(150,295)\" filter=\"url(#softShadow)\"><ellipse cx=\"-2\" cy=\"30\" rx=\"34\" ry=\"8\" fill=\"#1b3a26\" opacity=\"0.22\"/><g data-beaver-body><ellipse cx=\"-32\" cy=\"12\" rx=\"18\" ry=\"8\" transform=\"rotate(-14 -32 12)\" fill=\"#4c3120\"/><path d=\"M-44,12 L-22,12 M-40,8 L-26,16 M-36,16 L-26,8\" stroke=\"#362115\" stroke-width=\"1.6\" opacity=\"0.6\"/><ellipse cx=\"0\" cy=\"10\" rx=\"28\" ry=\"20\" fill=\"url(#beaverGrad)\"/><ellipse cx=\"6\" cy=\"16\" rx=\"16\" ry=\"11\" fill=\"#b4835c\" opacity=\"0.8\"/><ellipse cx=\"-14\" cy=\"26\" rx=\"8\" ry=\"5\" fill=\"#4f2f1c\"/><ellipse cx=\"14\" cy=\"26\" rx=\"8\" ry=\"5\" fill=\"#4f2f1c\"/><circle cx=\"24\" cy=\"-2\" r=\"16\" fill=\"url(#beaverGrad)\"/><circle cx=\"17\" cy=\"-15\" r=\"5.5\" fill=\"#6b4126\"/><circle cx=\"29\" cy=\"-14\" r=\"5.5\" fill=\"#6b4126\"/><circle cx=\"29\" cy=\"-5\" r=\"3.2\" fill=\"#1a1a1a\"/><circle cx=\"30.2\" cy=\"-6.2\" r=\"1.1\" fill=\"#ffffff\"/><ellipse cx=\"38\" cy=\"1\" rx=\"4.2\" ry=\"3.2\" fill=\"#2d1a10\"/><rect x=\"31\" y=\"6\" width=\"5\" height=\"7\" rx=\"1\" fill=\"#fffaf0\"/><rect x=\"36.2\" y=\"6\" width=\"4.5\" height=\"7\" rx=\"1\" fill=\"#fffaf0\"/></g></g><g data-logs></g><g data-particles></g><g data-pops></g></svg></div><div class=\"lab-bottom\"><section class=\"lab-card\" aria-live=\"polite\"><div class=\"lab-tag-badge lab-hidden\" data-badge></div><h2 class=\"lab-msg-title\" data-msg-title></h2><p class=\"lab-msg-sub lab-hidden\" data-msg-sub></p><p class=\"lab-quote lab-hidden\" data-msg-quote></p><div class=\"lab-choices\" data-choices></div></section><section class=\"lab-card\"><div class=\"lab-ops\" data-ops></div><div class=\"lab-secs\" data-secs></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></section></div></div>";
export function mount(root, ctx) {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (sel) => root.querySelector(sel);
  const svg = el('[data-svg]');
  const treesLayer = el('[data-trees]');
  const logsLayer = el('[data-logs]');
  const damLogsLayer = el('[data-dam-logs]');
  const damZone = el('[data-dam-zone]');
  const fishLayer = el('[data-fish-group]');
  const ripplesUp = el('[data-ripples-up]');
  const ripplesDown = el('[data-ripples-down]');
  const pondGroup = el('[data-pond-group]');
  const waterDown = el('[data-water-downstream]');
  const lodgeEl = el('[data-lodge]');
  const beaverEl = el('[data-beaver]');
  const beaverBody = el('[data-beaver-body]');
  const clouds = [el('[data-cloud="0"]'), el('[data-cloud="1"]')];
  const plants = Array.from(root.querySelectorAll('[data-plant]'));
  const particlesLayer = el('[data-particles]');
  const popsLayer = el('[data-pops]');

  const tabs = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = el('[data-mute]');
  const badgeEl = el('[data-badge]');
  const msgTitle = el('[data-msg-title]');
  const msgSub = el('[data-msg-sub]');
  const msgQuote = el('[data-msg-quote]');
  const choicesWrap = el('[data-choices]');
  const opsWrap = el('[data-ops]');
  const secsWrap = el('[data-secs]');
  const prevBtn = el('[data-prev]');
  const nextBtn = el('[data-next]');

  const reducedMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const TREE_POS = [
    { x: 64, y: 274 },
    { x: 138, y: 268 },
    { x: 222, y: 276 }
  ];
  const LOG_HOME = [
    { x: 100, y: 318 },
    { x: 192, y: 316 },
    { x: 286, y: 320 }
  ];
  const DAM_SLOT = [
    { x: 437, y: 398, r: -4 },
    { x: 437, y: 374, r: 6 },
    { x: 437, y: 350, r: -3 }
  ];
  const DAM_BOX = { x1: 378, y1: 298, x2: 496, y2: 444 };

  const STEP_DATA = {
    1: {
      q: '河狸要用什麼蓋家？',
      choices: [
        { id: 'wood', label: '木頭', icon: 'wood' },
        { id: 'stone', label: '石頭', icon: 'stone' }
      ],
      correct: 'wood',
      actHint: '點一下小樹！',
      resText: '河狸用木頭蓋家。',
      quote: '課本說：「河狸會啃斷樹木將它們砍倒。」'
    },
    2: {
      q: '把木頭堆在溪裡，溪水會怎樣？',
      choices: [
        { id: 'block', label: '水被擋住', icon: 'pond' },
        { id: 'flow', label: '水照樣流', icon: 'stream' }
      ],
      correct: 'block',
      actHint: '把木頭拖進虛線框！',
      resText: '水被擋住，變成池塘了！',
      quote: '課本說：「水壩擋住了溪水。」'
    },
    3: {
      q: '池塘變大了，誰住不下去？',
      choices: [
        { id: 'fish', label: '需要流水的魚', icon: 'fish' },
        { id: 'beaver', label: '河狸', icon: 'beaver' }
      ],
      correct: 'fish',
      actHint: '按「過了幾天」看看！',
      resText: '河狸改變了環境，有些生物要搬家。',
      quote: '課本說：「牠們無法在河狸池塘的靜水裡生存。」'
    }
  };

  let state = {
    step: 1,
    phase: 'guess',
    guess: null,
    logs: 0,
    damPieces: 0,
    damDone: false,
    waterLevel: 0,
    fishGone: false,
    lodge: false
  };

  let time = 0;
  let treeStates = TREE_POS.map(() => ({ cut: false, angle: 0, fall: 0, shake: 0 }));
  let beaver = { x: 150, y: 295, tx: 150, ty: 295, gnawTimer: 0, gnawIdx: -1, flip: 1, swim: false };
  let logObjs = LOG_HOME.map((p, i) => ({ id: i, x: p.x, y: p.y, homeX: p.x, homeY: p.y, inDam: false, slot: -1, dragging: false, shake: 0 }));
  let fishes = [
    { x: 540, y: 372, baseY: 372, phase: 0, gone: false, exitProgress: 0 },
    { x: 640, y: 392, baseY: 392, phase: 1.8, gone: false, exitProgress: 0 }
  ];
  let particles = [];
  let pops = [];
  let dragInfo = null;
  let demoTimer = 0;
  let autoDemo = false;
  let lodgeScale = 0;
  let plantFade = 0;

  function mk(tag, attrs = {}, parent = null) {
    const node = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
    if (parent) parent.appendChild(node);
    return node;
  }

  function playTone(freq, endFreq, dur, type = 'triangle', gainPeak = 0.12) {
    const audio = ctx && ctx.audio;
    if (!audio || !audio.enabled || !audio.context) return;
    try {
      const ac = audio.context;
      if (ac.state === 'suspended') ac.resume().catch(() => {});
      const osc = ac.createOscillator();
      const g = ac.createGain();
      const now = ac.currentTime;
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_) {}
  }

  function soundChomp() {
    playTone(220, 95, 0.11, 'square', 0.08);
    setTimeout(() => playTone(260, 110, 0.09, 'square', 0.07), 90);
  }
  function soundSnap() {
    playTone(360, 560, 0.12, 'triangle', 0.14);
    setTimeout(() => playTone(560, 740, 0.14, 'sine', 0.12), 70);
  }
  function soundBounce() {
    playTone(240, 150, 0.14, 'sine', 0.09);
  }
  function soundSplash() {
    playTone(420, 180, 0.28, 'sine', 0.12);
    setTimeout(() => playTone(520, 680, 0.22, 'triangle', 0.1), 110);
  }
  function soundPop() {
    playTone(480, 720, 0.12, 'sine', 0.1);
  }

  function spawnParticles(x, y, colors, count = 10) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const sp = 55 + Math.random() * 95;
      particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 45,
        r: 4 + Math.random() * 4,
        color: colors[i % colors.length],
        life: 0.65 + Math.random() * 0.35,
        maxLife: 1
      });
    }
  }

  function spawnPop(x, y, text, color = '#1f555c') {
    pops.push({ x, y, text, color, life: 1.0, maxLife: 1.0 });
  }

  function buildChoiceIcon(kind) {
    const map = {
      wood: '<svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="11" width="26" height="10" rx="5" fill="#9a6338" stroke="#5d381c" stroke-width="2"/><ellipse cx="26" cy="16" rx="3" ry="5" fill="#d9ad80"/></svg>',
      stone: '<svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><path d="M5,23 Q6,10 17,9 Q27,10 28,23 Q16,27 5,23 Z" fill="#9aa5ab" stroke="#5c676d" stroke-width="2"/></svg>',
      pond: '<svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="19" rx="13" ry="8" fill="#3aa8dc"/><ellipse cx="15" cy="17" rx="7" ry="3" fill="#9be3ff" opacity="0.7"/></svg>',
      stream: '<svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><path d="M3,14 Q10,9 16,14 T29,14 M3,21 Q10,16 16,21 T29,21" stroke="#2d9ed6" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>',
      fish: '<svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="15" cy="16" rx="10" ry="6.5" fill="#ff9f43"/><polygon points="24,16 30,10 30,22" fill="#ff7f24"/><circle cx="10" cy="14" r="1.8" fill="#1f3436"/></svg>',
      beaver: '<svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="17" r="10" fill="#8d5b37"/><circle cx="9" cy="9" r="3.5" fill="#6b4126"/><circle cx="23" cy="9" r="3.5" fill="#6b4126"/><rect x="13" y="21" width="2.8" height="4.5" fill="#fff"/><rect x="16.2" y="21" width="2.8" height="4.5" fill="#fff"/></svg>'
    };
    return map[kind] || '';
  }

  function renderTrees() {
    treesLayer.innerHTML = '';
    TREE_POS.forEach((p, idx) => {
      const ts = treeStates[idx];
      const g = mk('g', {
        class: 'tree-hit',
        'data-tree-idx': idx,
        transform: `translate(${p.x},${p.y})`
      }, treesLayer);
      mk('ellipse', { cx: 0, cy: 20, rx: 22, ry: 7, fill: '#2a4d24', opacity: 0.25 }, g);
      const body = mk('g', { 'data-tree-body': idx }, g);
      if (ts.cut) {
        mk('rect', { x: -10, y: 2, width: 20, height: 18, rx: 3, fill: 'url(#trunkGrad)' }, body);
        mk('ellipse', { cx: 0, cy: 2, rx: 10, ry: 4, fill: '#e0bc90' }, body);
      } else {
        mk('rect', { x: -10, y: -32, width: 20, height: 52, rx: 4, fill: 'url(#trunkGrad)' }, body);
        mk('circle', { cx: -16, cy: -38, r: 22, fill: 'url(#foliageGrad)' }, body);
        mk('circle', { cx: 16, cy: -36, r: 21, fill: 'url(#foliageGrad)' }, body);
        mk('circle', { cx: 0, cy: -58, r: 27, fill: 'url(#foliageGrad)' }, body);
        mk('circle', { cx: -8, cy: -66, r: 10, fill: '#aef07e', opacity: 0.45 }, body);
      }
      g.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        if (state.step === 1 && state.phase === 'act' && !treeStates[idx].cut) {
          startGnaw(idx);
        }
      }, { signal: ctx.signal });
    });
  }

  function renderLogs() {
    logsLayer.innerHTML = '';
    damLogsLayer.innerHTML = '';
    logObjs.forEach((log) => {
      if (log.id >= state.logs) return;
      const parent = log.inDam ? damLogsLayer : logsLayer;
      const slotRot = log.inDam ? DAM_SLOT[log.slot].r : 0;
      const g = mk('g', {
        class: state.step === 2 && state.phase === 'act' && !log.inDam ? 'log-hit' : '',
        'data-log-id': log.id,
        transform: `translate(${log.x},${log.y}) rotate(${slotRot})`,
        filter: 'url(#softShadow)'
      }, parent);
      mk('rect', { x: -34, y: -12, width: 68, height: 24, rx: 11, fill: 'url(#logGrad)', stroke: '#543118', 'stroke-width': 2 }, g);
      mk('path', { d: 'M-22,-4 L10,-4 M-14,4 L18,4', stroke: '#d8a675', 'stroke-width': 2, 'stroke-linecap': 'round', opacity: 0.55 }, g);
      mk('ellipse', { cx: 28, cy: 0, rx: 6, ry: 11, fill: '#e6c096', stroke: '#543118', 'stroke-width': 1.8 }, g);
      mk('ellipse', { cx: 28, cy: 0, rx: 2.5, ry: 5, fill: '#c18e5d' }, g);

      if (state.step === 2 && !log.inDam) {
        g.addEventListener('pointerdown', (e) => {
          if (state.phase !== 'act' || log.inDam) return;
          e.preventDefault();
          e.stopPropagation();
          const pt = clientToSvg(e.clientX, e.clientY);
          log.dragging = true;
          dragInfo = { log, offsetX: log.x - pt.x, offsetY: log.y - pt.y, pointerId: e.pointerId };
          try { svg.setPointerCapture(e.pointerId); } catch (_) {}
          soundPop();
        }, { signal: ctx.signal });
      }
    });
  }

  function renderFishes() {
    fishLayer.innerHTML = '';
    fishes.forEach((f, idx) => {
      const g = mk('g', { 'data-fish': idx, transform: `translate(${f.x},${f.y})` }, fishLayer);
      mk('polygon', { points: '18,0 32,-9 32,9', fill: '#ff8a2b' }, g);
      mk('ellipse', { cx: 0, cy: 0, rx: 20, ry: 10.5, fill: '#ffab4a', stroke: '#c95f18', 'stroke-width': 1.8 }, g);
      mk('path', { d: 'M-6,-9 L-4,9 M2,-10 L4,10 M10,-8 L11,8', stroke: '#ffffff', 'stroke-width': 2.6, opacity: 0.85 }, g);
      mk('circle', { cx: -11, cy: -2, r: 2.6, fill: '#1f3436' }, g);
      mk('circle', { cx: -11.8, cy: -2.8, r: 0.9, fill: '#ffffff' }, g);

      if (state.fishGone && idx === 0) {
        const b = mk('g', { transform: 'translate(2,-30)' }, g);
        mk('rect', { x: -26, y: -15, width: 52, height: 28, rx: 14, fill: '#ffffff', stroke: '#1f555c', 'stroke-width': 2 }, b);
        mk('path', { d: 'M-15,-2 Q-7,-8 0,-2 T15,-2 M-15,5 Q-7,-1 0,5 T15,5', stroke: '#2d9ed6', 'stroke-width': 2.8, fill: 'none', 'stroke-linecap': 'round' }, b);
      }
    });
  }

  function renderRipples() {
    ripplesUp.innerHTML = '';
    ripplesDown.innerHTML = '';
    if (!state.damDone) {
      for (let i = 0; i < 10; i++) {
        const x = ((i * 84 + time * 58) % 820) - 30;
        const y = 358 + (i % 3) * 18;
        mk('path', { d: `M${x},${y} q10,-5 20,0 t20,0` }, ripplesUp);
      }
    } else {
      for (let i = 0; i < 6; i++) {
        const x = ((i * 72 + time * 55) % 390) + 10;
        const y = 358 + (i % 3) * 18;
        mk('path', { d: `M${x},${y} q10,-5 20,0 t20,0` }, ripplesUp);
      }
      for (let i = 0; i < 3; i++) {
        const x = 458 + ((i * 72 + time * 24) % 320);
        const y = 362 + (i % 2) * 20;
        mk('path', { d: `M${x},${y} q9,-4 18,0 t18,0` }, ripplesDown);
      }
    }
  }

  function clientToSvg(clientX, clientY) {
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: 400, y: 250 };
    const loc = pt.matrixTransform(ctm.inverse());
    return { x: loc.x, y: loc.y };
  }

  function startGnaw(idx) {
    if (beaver.gnawTimer > 0) return;
    beaver.gnawIdx = idx;
    beaver.tx = TREE_POS[idx].x + 28;
    beaver.ty = TREE_POS[idx].y + 4;
    beaver.gnawTimer = 0.65;
    beaver.flip = TREE_POS[idx].x < beaver.x ? -1 : 1;
    soundChomp();
    spawnPop(TREE_POS[idx].x + 26, TREE_POS[idx].y - 38, '喀嚓！', '#9e472a');
    spawnParticles(TREE_POS[idx].x, TREE_POS[idx].y - 12, ['#d8a675', '#8c5a32', '#70c459'], 8);
  }

  function finishGnaw(idx) {
    if (!treeStates[idx].cut) {
      treeStates[idx].cut = true;
      state.logs = Math.min(3, state.logs + 1);
      renderTrees();
      renderLogs();
      if (state.logs >= 3) {
        state.phase = 'result';
        spawnPop(200, 225, '木頭準備好了！', '#1f555c');
        soundSnap();
        updateUI();
      }
    }
    beaver.gnawIdx = -1;
    beaver.tx = 160;
    beaver.ty = 295;
    beaver.flip = 1;
  }

  function placeLogInDam(log) {
    if (log.inDam || state.damPieces >= 3) return;
    const slot = state.damPieces;
    log.inDam = true;
    log.slot = slot;
    log.x = DAM_SLOT[slot].x;
    log.y = DAM_SLOT[slot].y;
    log.dragging = false;
    state.damPieces += 1;
    soundSnap();
    spawnPop(log.x, log.y - 26, '喀！', '#1f555c');
    spawnParticles(log.x, log.y, ['#ffe066', '#72c75a', '#63c5eb', '#ff9bb2'], 12);
    renderLogs();
    if (state.damPieces === 3) {
      state.damDone = true;
      state.phase = 'result';
      soundSplash();
      spawnPop(265, 290, '變成池塘了！', '#186091');
      updateUI();
    }
  }

  function triggerDaysLater() {
    if (state.step !== 3 || state.phase !== 'act') return;
    state.lodge = true;
    state.fishGone = true;
    state.phase = 'result';
    beaver.swim = true;
    beaver.tx = 232;
    beaver.ty = 342;
    fishes.forEach((f) => { f.gone = true; });
    soundSplash();
    spawnPop(232, 282, '蓋好新家！', '#1f555c');
    spawnPop(600, 326, '掰掰～', '#c95f18');
    renderFishes();
    updateUI();
  }

  function updateUI() {
    const info = STEP_DATA[state.step];
    tabs.forEach((btn) => {
      const s = Number(btn.getAttribute('data-step'));
      const active = s === state.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    prevBtn.disabled = state.step === 1;
    nextBtn.disabled = state.step === 3;

    badgeEl.className = 'lab-tag-badge lab-hidden';
    msgSub.classList.add('lab-hidden');
    msgQuote.classList.add('lab-hidden');
    choicesWrap.innerHTML = '';
    opsWrap.innerHTML = '';
    secsWrap.innerHTML = '';

    damZone.setAttribute('opacity', state.step === 2 ? '1' : '0');

    if (state.phase === 'guess') {
      msgTitle.textContent = info.q;
      info.choices.forEach((ch) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (state.guess === ch.id ? ' is-selected' : '');
        b.innerHTML = `${buildChoiceIcon(ch.icon)}<span>${ch.label}</span>`;
        b.addEventListener('click', () => {
          state.guess = ch.id;
          state.phase = 'act';
          soundPop();
          updateUI();
          renderLogs();
        }, { signal: ctx.signal });
        choicesWrap.appendChild(b);
      });
    } else if (state.phase === 'act') {
      const ok = state.guess === info.correct;
      badgeEl.className = 'lab-tag-badge ' + (ok ? 'is-good' : 'is-try');
      badgeEl.textContent = ok ? '你猜對囉！' : '來看看結果！';
      msgTitle.textContent = info.actHint;

      if (state.step === 1) {
        const gnawBtn = document.createElement('button');
        gnawBtn.type = 'button';
        gnawBtn.className = 'ck-ui-op';
        gnawBtn.textContent = '啃樹';
        gnawBtn.addEventListener('click', () => {
          const idx = treeStates.findIndex((t) => !t.cut);
          if (idx >= 0) startGnaw(idx);
        }, { signal: ctx.signal });
        opsWrap.appendChild(gnawBtn);

        const demoBtn = document.createElement('button');
        demoBtn.type = 'button';
        demoBtn.className = 'ck-ui-op';
        demoBtn.textContent = '示範';
        demoBtn.addEventListener('click', () => runDemo(), { signal: ctx.signal });
        opsWrap.appendChild(demoBtn);
      } else if (state.step === 2) {
        const demoBtn = document.createElement('button');
        demoBtn.type = 'button';
        demoBtn.className = 'ck-ui-op';
        demoBtn.textContent = '示範';
        demoBtn.addEventListener('click', () => runDemo(), { signal: ctx.signal });
        opsWrap.appendChild(demoBtn);
      } else if (state.step === 3) {
        const daysBtn = document.createElement('button');
        daysBtn.type = 'button';
        daysBtn.className = 'ck-ui-op';
        daysBtn.textContent = '過了幾天';
        daysBtn.addEventListener('click', () => triggerDaysLater(), { signal: ctx.signal });
        opsWrap.appendChild(daysBtn);
      }
    } else {
      const ok = state.guess === info.correct;
      badgeEl.className = 'lab-tag-badge ' + (ok ? 'is-good' : 'is-try');
      badgeEl.textContent = ok ? '答對了！' : '原來如此！';
      msgTitle.textContent = info.resText;
      msgQuote.textContent = info.quote;
      msgQuote.classList.remove('lab-hidden');

      const retryBtn = document.createElement('button');
      retryBtn.type = 'button';
      retryBtn.className = 'ck-ui-sec';
      retryBtn.textContent = '再試一次';
      retryBtn.addEventListener('click', () => {
        if (state.step === 1) resetStep1();
        else if (state.step === 2) resetStep2();
        else resetStep3();
      }, { signal: ctx.signal });
      secsWrap.appendChild(retryBtn);

      if (state.step === 3) {
        const restartBtn = document.createElement('button');
        restartBtn.type = 'button';
        restartBtn.className = 'ck-ui-op';
        restartBtn.textContent = '重新開始';
        restartBtn.addEventListener('click', () => reset(), { signal: ctx.signal });
        opsWrap.appendChild(restartBtn);
      }
    }

    const enabled = !(ctx && ctx.audio && !ctx.audio.enabled);
    muteBtn.textContent = enabled ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-label', enabled ? '靜音' : '開啟聲音');
    muteBtn.setAttribute('title', enabled ? '靜音' : '開啟聲音');
  }

  function resetStep1() {
    autoDemo = false;
    state.step = 1;
    state.phase = 'guess';
    state.guess = null;
    state.logs = 0;
    state.damPieces = 0;
    state.damDone = false;
    state.waterLevel = 0;
    state.fishGone = false;
    state.lodge = false;
    lodgeScale = 0;
    plantFade = 0;
    treeStates = TREE_POS.map(() => ({ cut: false, angle: 0, fall: 0, shake: 0 }));
    logObjs.forEach((l, i) => {
      l.x = LOG_HOME[i].x;
      l.y = LOG_HOME[i].y;
      l.inDam = false;
      l.slot = -1;
      l.dragging = false;
    });
    beaver = { x: 150, y: 295, tx: 150, ty: 295, gnawTimer: 0, gnawIdx: -1, flip: 1, swim: false };
    fishes.forEach((f, i) => {
      f.x = i === 0 ? 540 : 640;
      f.gone = false;
      f.exitProgress = 0;
    });
    renderTrees();
    renderLogs();
    renderFishes();
    updateUI();
  }

  function resetStep2() {
    autoDemo = false;
    state.step = 2;
    state.phase = 'guess';
    state.guess = null;
    state.logs = 3;
    state.damPieces = 0;
    state.damDone = false;
    state.waterLevel = 0;
    state.fishGone = false;
    state.lodge = false;
    lodgeScale = 0;
    plantFade = 0;
    treeStates.forEach((t) => { t.cut = true; });
    logObjs.forEach((l, i) => {
      l.x = LOG_HOME[i].x;
      l.y = LOG_HOME[i].y;
      l.inDam = false;
      l.slot = -1;
      l.dragging = false;
    });
    beaver = { x: 300, y: 296, tx: 300, ty: 296, gnawTimer: 0, gnawIdx: -1, flip: 1, swim: false };
    fishes.forEach((f, i) => {
      f.x = i === 0 ? 540 : 640;
      f.gone = false;
      f.exitProgress = 0;
    });
    renderTrees();
    renderLogs();
    renderFishes();
    updateUI();
  }

  function resetStep3() {
    autoDemo = false;
    state.step = 3;
    state.phase = 'guess';
    state.guess = null;
    state.logs = 3;
    state.damPieces = 3;
    state.damDone = true;
    state.waterLevel = 1;
    state.fishGone = false;
    state.lodge = false;
    lodgeScale = 0;
    plantFade = 0;
    treeStates.forEach((t) => { t.cut = true; });
    logObjs.forEach((l, i) => {
      l.inDam = true;
      l.slot = i;
      l.x = DAM_SLOT[i].x;
      l.y = DAM_SLOT[i].y;
      l.dragging = false;
    });
    beaver = { x: 155, y: 318, tx: 155, ty: 318, gnawTimer: 0, gnawIdx: -1, flip: 1, swim: false };
    fishes.forEach((f, i) => {
      f.x = i === 0 ? 540 : 640;
      f.gone = false;
      f.exitProgress = 0;
    });
    renderTrees();
    renderLogs();
    renderFishes();
    updateUI();
  }

  function setStep(n) {
    if (n === 1) resetStep1();
    else if (n === 2) resetStep2();
    else if (n === 3) resetStep3();
  }

  function runDemo() {
    if (state.phase === 'guess') {
      state.guess = STEP_DATA[state.step].correct;
      state.phase = 'act';
      updateUI();
    }
    if (state.step === 1) {
      autoDemo = true;
      demoTimer = 0.05;
    } else if (state.step === 2) {
      const nextLog = logObjs.find((l) => !l.inDam);
      if (nextLog) placeLogInDam(nextLog);
      if (state.damPieces < 3) {
        autoDemo = true;
        demoTimer = 0.45;
      }
    } else if (state.step === 3) {
      triggerDaysLater();
    }
  }

  function reset() {
    particles = [];
    pops = [];
    particlesLayer.innerHTML = '';
    popsLayer.innerHTML = '';
    resetStep1();
  }

  function destroy() {
    particles = [];
    pops = [];
    dragInfo = null;
  }

  function handlePointerMove(e) {
    if (!dragInfo) return;
    const pt = clientToSvg(e.clientX, e.clientY);
    dragInfo.log.x = Math.max(40, Math.min(760, pt.x + dragInfo.offsetX));
    dragInfo.log.y = Math.max(40, Math.min(460, pt.y + dragInfo.offsetY));
    const node = logsLayer.querySelector(`[data-log-id="${dragInfo.log.id}"]`);
    if (node) node.setAttribute('transform', `translate(${dragInfo.log.x},${dragInfo.log.y})`);
  }

  function handlePointerUp() {
    if (!dragInfo) return;
    const log = dragInfo.log;
    dragInfo = null;
    log.dragging = false;
    const inBox = log.x >= DAM_BOX.x1 && log.x <= DAM_BOX.x2 && log.y >= DAM_BOX.y1 && log.y <= DAM_BOX.y2;
    if (inBox) {
      placeLogInDam(log);
    } else {
      log.x = log.homeX;
      log.y = log.homeY;
      soundBounce();
      spawnPop(log.homeX, log.homeY - 26, '放進框框！', '#9e472a');
      renderLogs();
    }
  }

  svg.addEventListener('pointermove', handlePointerMove, { signal: ctx.signal });
  svg.addEventListener('pointerup', handlePointerUp, { signal: ctx.signal });
  svg.addEventListener('pointercancel', handlePointerUp, { signal: ctx.signal });
  svg.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && state.phase === 'act') {
      e.preventDefault();
      if (state.step === 1) {
        const idx = treeStates.findIndex((t) => !t.cut);
        if (idx >= 0) startGnaw(idx);
      } else if (state.step === 2) {
        const log = logObjs.find((l) => !l.inDam);
        if (log) placeLogInDam(log);
      } else if (state.step === 3) {
        triggerDaysLater();
      }
    }
  }, { signal: ctx.signal });

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => setStep(Number(btn.getAttribute('data-step'))), { signal: ctx.signal });
  });
  prevBtn.addEventListener('click', () => { if (state.step > 1) setStep(state.step - 1); }, { signal: ctx.signal });
  nextBtn.addEventListener('click', () => { if (state.step < 3) setStep(state.step + 1); }, { signal: ctx.signal });
  muteBtn.addEventListener('click', () => {
    if (ctx && ctx.audio && typeof ctx.audio.setEnabled === 'function') {
      ctx.audio.setEnabled(!ctx.audio.enabled);
    }
    updateUI();
  }, { signal: ctx.signal });

  function onTick(rawDt) {
    const dt = Math.min(0.05, (rawDt || 16.67) / 1000);
    time += dt;

    clouds[0].setAttribute('transform', `translate(${((110 + time * 12) % 920) - 80},72)`);
    clouds[1].setAttribute('transform', `translate(${((460 + time * 8) % 920) - 80},54)`);

    if (autoDemo) {
      demoTimer -= dt;
      if (demoTimer <= 0) {
        if (state.step === 1) {
          if (beaver.gnawTimer <= 0) {
            const idx = treeStates.findIndex((t) => !t.cut);
            if (idx >= 0) {
              startGnaw(idx);
              demoTimer = 0.72;
            } else {
              autoDemo = false;
            }
          }
        } else if (state.step === 2) {
          const nextLog = logObjs.find((l) => !l.inDam);
          if (nextLog) {
            placeLogInDam(nextLog);
            demoTimer = 0.45;
          } else {
            autoDemo = false;
          }
        } else {
          autoDemo = false;
        }
      }
    }

    beaver.x += (beaver.tx - beaver.x) * Math.min(1, dt * 6.5);
    beaver.y += (beaver.ty - beaver.y) * Math.min(1, dt * 6.5);
    let bob = Math.sin(time * (beaver.swim ? 6 : 2.6)) * (beaver.swim ? 2.8 : 1.5);
    if (beaver.gnawTimer > 0) {
      beaver.gnawTimer -= dt;
      bob += Math.sin(time * 32) * 3;
      if (beaver.gnawTimer <= 0 && beaver.gnawIdx >= 0) {
        finishGnaw(beaver.gnawIdx);
      }
    }
    beaverEl.setAttribute('transform', `translate(${beaver.x},${beaver.y + bob})`);
    beaverBody.setAttribute('transform', `scale(${beaver.flip},1)`);

    if (state.damDone && state.waterLevel < 1) {
      state.waterLevel = Math.min(1, state.waterLevel + dt * 0.85);
    } else if (!state.damDone) {
      state.waterLevel = 0;
    }
    pondGroup.setAttribute('opacity', String(state.waterLevel));
    ripplesUp.setAttribute('opacity', String(Math.max(0.08, 0.85 * (1 - state.waterLevel))));
    waterDown.setAttribute('opacity', String(1 - state.waterLevel * 0.35));

    if (state.lodge && lodgeScale < 1) {
      lodgeScale = Math.min(1, lodgeScale + dt * 2.2);
    }
    lodgeEl.setAttribute('opacity', state.lodge ? '1' : '0');
    lodgeEl.setAttribute('transform', `translate(232,340) scale(${state.lodge ? Math.max(0.01, lodgeScale) : 1})`);

    if (state.fishGone && plantFade < 1) {
      plantFade = Math.min(1, plantFade + dt * 1.1);
    }
    plants.forEach((pl) => {
      if (plantFade > 0) {
        pl.setAttribute('filter', 'grayscale(95%)');
        pl.setAttribute('opacity', String(1 - plantFade * 0.45));
      } else {
        pl.removeAttribute('filter');
        pl.setAttribute('opacity', '1');
      }
    });

    fishes.forEach((f, idx) => {
      if (f.gone) {
        f.x += dt * 125;
      } else {
        f.x = (idx === 0 ? 540 : 640) + Math.sin(time * 1.5 + f.phase) * 18;
      }
      f.y = f.baseY + Math.sin(time * 4 + f.phase) * 4;
      const node = fishLayer.querySelector(`[data-fish="${idx}"]`);
      if (node) {
        const flipX = f.gone ? -1 : 1;
        node.setAttribute('transform', `translate(${f.x},${f.y}) scale(${flipX},1)`);
      }
    });

    renderRipples();

    if (particles.length) {
      particlesLayer.innerHTML = '';
      particles = particles.filter((p) => {
        p.life -= dt;
        if (p.life <= 0) return false;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 180 * dt;
        mk('circle', { cx: p.x, cy: p.y, r: p.r * p.life, fill: p.color, opacity: Math.max(0, p.life) }, particlesLayer);
        return true;
      });
    } else if (particlesLayer.childNodes.length) {
      particlesLayer.innerHTML = '';
    }

    if (pops.length) {
      popsLayer.innerHTML = '';
      pops = pops.filter((p) => {
        p.life -= dt * 0.85;
        if (p.life <= 0) return false;
        p.y -= dt * 24;
        const sc = 0.85 + Math.sin(Math.min(1, 1 - p.life) * Math.PI) * 0.35;
        const t = mk('text', {
          x: p.x, y: p.y,
          'text-anchor': 'middle',
          'font-size': Math.round(24 * sc),
          fill: p.color,
          opacity: Math.max(0, p.life * 1.2),
          class: 'pop-text'
        }, popsLayer);
        t.textContent = p.text;
        return true;
      });
    } else if (popsLayer.childNodes.length) {
      popsLayer.innerHTML = '';
    }
  }

  ctx.onTick(onTick);

  if (ctx.shot === 'poster') {
    resetStep3();
    state.guess = 'fish';
    state.phase = 'result';
    state.lodge = true;
    state.fishGone = true;
    lodgeScale = 1;
    plantFade = 0.7;
    beaver.x = 232;
    beaver.y = 342;
    beaver.tx = 232;
    beaver.ty = 342;
    renderFishes();
    updateUI();
  } else {
    resetStep1();
  }

  (window.__labs ||= {})['L2_beaver'] = {
    setStep(n) { setStep(n); },
    setParam(key, value) {
      if (key === 'guess') {
        state.guess = value;
        state.phase = 'act';
        updateUI();
      } else if (key === 'logs') {
        state.logs = Math.max(0, Math.min(3, Number(value) || 0));
        treeStates.forEach((t, i) => { t.cut = i < state.logs; });
        renderTrees();
        renderLogs();
      } else if (key === 'damPieces') {
        const v = Math.max(0, Math.min(3, Number(value) || 0));
        state.damPieces = v;
        state.damDone = v === 3;
        state.waterLevel = v === 3 ? 1 : 0;
        logObjs.forEach((l, i) => {
          l.inDam = i < v;
          l.slot = i < v ? i : -1;
          l.x = i < v ? DAM_SLOT[i].x : LOG_HOME[i].x;
          l.y = i < v ? DAM_SLOT[i].y : LOG_HOME[i].y;
        });
        renderLogs();
        updateUI();
      }
    },
    run() { runDemo(); },
    state() {
      return {
        step: state.step,
        phase: state.phase,
        guess: state.guess,
        logs: state.logs,
        damPieces: state.damPieces,
        damDone: state.damDone,
        waterLevel: state.waterLevel,
        fishGone: state.fishGone,
        lodge: state.lodge
      };
    }
  };

  return { reset, destroy };
}
