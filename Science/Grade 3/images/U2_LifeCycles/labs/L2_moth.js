export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:10px;user-select:none;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.topbar{display:flex;align-items:center;justify-content:space-between;gap:8px}.ck-ui-tabs{display:flex;flex-wrap:wrap;gap:6px;flex:1}.ck-ui-tab{min-height:44px;padding:6px 10px}.ck-ui-icon{min-width:44px;min-height:44px;flex-shrink:0}.stage-wrap{display:grid;grid-template-columns:1fr 220px;gap:10px;align-items:stretch}.scene-box{position:relative;border-radius:14px;overflow:hidden;border:1px solid var(--border);background:#d8ece2;min-height:310px;touch-action:none}.scene-svg{width:100%;height:100%;min-height:310px;display:block}.scene-svg:focus-visible{outline:3px solid var(--primary);outline-offset:-3px}.moth-node{cursor:pointer;transition:opacity 0.25s ease}.moth-node[data-disabled=\"1\"]{cursor:default;pointer-events:none}.moth-node:focus-visible{outline:none}.moth-node:focus-visible .moth-focus-ring{opacity:1}.moth-focus-ring{opacity:0;pointer-events:none}.moth-spawn{animation:popIn 0.45s cubic-bezier(0.22,1,0.36,1) forwards}@keyframes popIn{0%{transform:scale(0.2);opacity:0}70%{transform:scale(1.14);opacity:1}100%{transform:scale(1);opacity:1}}.history-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:8px}.history-head{display:flex;align-items:center;justify-content:space-between;font-size:15px;font-weight:700;color:var(--primary)}.history-sub{font-size:14px;color:var(--muted)}.history-rows{display:flex;flex-direction:column;gap:7px}.gen-row{background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:6px 8px;display:flex;flex-direction:column;gap:4px}.gen-label{font-size:14px;font-weight:700;color:var(--ink)}.gen-icons{display:grid;grid-template-columns:repeat(6,1fr);gap:3px;align-items:center}.mini-moth{width:100%;max-width:24px;height:15px;display:block}.bottom-grid{display:grid;grid-template-columns:1fr 220px;gap:10px;align-items:stretch}.msg-card,.ctrl-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:10px}.msg-title{font-size:16px;font-weight:700;color:var(--primary);margin:0}.msg-body{font-size:15px;line-height:1.5;margin:0}.quote-box{background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:8px;padding:8px 10px;font-size:14px;line-height:1.45;color:var(--ink)}.choices-row{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{min-height:44px;padding:8px 12px;flex:1 1 auto;display:inline-flex;align-items:center;justify-content:center;gap:6px}.ctrl-card{justify-content:space-between}.op-group{display:flex;flex-direction:column;gap:8px}.ck-ui-op,.ck-ui-sec{width:100%;min-height:44px;padding:8px 12px}.ck-ui-nav{display:flex;gap:8px;margin-top:auto}.ck-ui-prev,.ck-ui-next{flex:1;min-height:44px;padding:8px 6px}.status-pill{position:absolute;top:10px;left:10px;background:rgba(255,255,255,0.92);border:1px solid var(--border);border-radius:999px;padding:4px 12px;font-size:14px;font-weight:700;color:var(--ink);pointer-events:none}.ono-text{font-size:18px;font-weight:900;fill:#d94e34;stroke:#ffffff;stroke-width:3px;paint-order:stroke;pointer-events:none}.lab[data-narrow=\"1\"] .ck-ui-tabs{flex-wrap:nowrap;gap:4px}.lab[data-narrow=\"1\"] .ck-ui-tab{padding:6px 6px;font-size:14px;flex:1 1 0;white-space:nowrap}.lab[data-narrow=\"1\"] .stage-wrap,.lab[data-narrow=\"1\"] .bottom-grid{grid-template-columns:1fr}.lab[data-narrow=\"1\"] .gen-icons{grid-template-columns:repeat(12,1fr)}@media (prefers-reduced-motion:reduce){.moth-spawn{animation:none}}";
export const html = "<div class=\"lab\" data-narrow=\"0\"><div class=\"topbar\"><div class=\"ck-ui-tabs\" role=\"tablist\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" data-full=\"① 淺色樹幹\" data-short=\"① 淺色樹\">① 淺色樹幹</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" data-full=\"② 煤灰讓樹變黑\" data-short=\"② 變黑\">② 煤灰讓樹變黑</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" data-full=\"③ 工廠變乾淨\" data-short=\"③ 變乾淨\">③ 工廠變乾淨</button></div><button type=\"button\" class=\"ck-ui-icon\" data-act=\"mute\" aria-label=\"切換聲音\">🔊</button></div><div class=\"stage-wrap\"><div class=\"scene-box\"><div class=\"status-pill\" data-role=\"pill\">先猜一猜</div><svg class=\"scene-svg\" viewBox=\"0 0 540 340\" tabindex=\"0\" aria-label=\"樹幹與樺尺蛾觀察區，按 Tab 選取蛾，按 Enter 啄食\"><defs><linearGradient id=\"skyGrad\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" data-stop=\"skyTop\" stop-color=\"#d5eef6\"/><stop offset=\"100%\" data-stop=\"skyBot\" stop-color=\"#eef7ec\"/></linearGradient><linearGradient id=\"trunkGrad\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" data-stop=\"tLeft\" stop-color=\"#9e9589\"/><stop offset=\"22%\" data-stop=\"tMid1\" stop-color=\"#c9c0b3\"/><stop offset=\"76%\" data-stop=\"tMid2\" stop-color=\"#bfb6a8\"/><stop offset=\"100%\" data-stop=\"tRight\" stop-color=\"#877e73\"/></linearGradient><linearGradient id=\"branchGrad\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#7c5d43\"/><stop offset=\"100%\" stop-color=\"#533b28\"/></linearGradient><linearGradient id=\"lightWing\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#cbc3b7\"/><stop offset=\"100%\" stop-color=\"#b5aca0\"/></linearGradient><linearGradient id=\"darkWing\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#313438\"/><stop offset=\"100%\" stop-color=\"#191b1e\"/></linearGradient><filter id=\"softShadow\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"140%\"><feDropShadow dx=\"0\" dy=\"1.5\" stdDeviation=\"1.2\" flood-color=\"#000000\" flood-opacity=\"0.16\"/></filter></defs><rect x=\"0\" y=\"0\" width=\"540\" height=\"340\" fill=\"url(#skyGrad)\"/><g data-layer=\"hills\" opacity=\"0.55\"><path d=\"M0,255 Q85,195 180,245 T380,235 T540,250 L540,340 L0,340 Z\" fill=\"#a8cbb7\"/><path d=\"M0,280 Q130,235 260,275 T540,265 L540,340 L0,340 Z\" fill=\"#8bb59e\"/></g><g data-layer=\"factory\" opacity=\"0\"><rect x=\"36\" y=\"168\" width=\"54\" height=\"44\" rx=\"3\" fill=\"#68727a\"/><polygon points=\"36,168 54,154 72,168 90,154 90,168\" fill=\"#525b62\"/><rect x=\"44\" y=\"114\" width=\"11\" height=\"54\" fill=\"#5b636b\"/><rect x=\"68\" y=\"124\" width=\"10\" height=\"44\" fill=\"#5b636b\"/><rect x=\"44\" y=\"178\" width=\"10\" height=\"10\" fill=\"#f3c66f\" opacity=\"0.8\"/><rect x=\"62\" y=\"178\" width=\"10\" height=\"10\" fill=\"#f3c66f\" opacity=\"0.8\"/><g data-layer=\"smoke\"></g></g><g data-layer=\"bg-trees\" opacity=\"0.5\"><rect x=\"26\" y=\"185\" width=\"10\" height=\"95\" fill=\"#7a8c7e\"/><circle cx=\"31\" cy=\"175\" r=\"24\" fill=\"#7ea88e\"/><rect x=\"498\" y=\"175\" width=\"12\" height=\"105\" fill=\"#7a8c7e\"/><circle cx=\"504\" cy=\"162\" r=\"28\" fill=\"#7ea88e\"/></g><g data-layer=\"trunk\"><rect data-part=\"trunk-rect\" x=\"130\" y=\"0\" width=\"280\" height=\"340\" fill=\"url(#trunkGrad)\"/><g data-layer=\"bark-lines\" stroke=\"#5b5349\" stroke-linecap=\"round\" fill=\"none\" opacity=\"0.42\"><path d=\"M158,15 Q164,65 154,115 T160,220 T152,325\" stroke-width=\"2.5\"/><path d=\"M196,8 Q188,75 200,145 T192,265 T198,335\" stroke-width=\"2\"/><path d=\"M245,20 Q253,90 242,160 T250,280\" stroke-width=\"2.5\"/><path d=\"M298,5 Q290,85 304,155 T294,250 T302,332\" stroke-width=\"2\"/><path d=\"M348,18 Q356,82 344,152 T354,270\" stroke-width=\"2.5\"/><path d=\"M384,12 Q376,70 386,140 T378,245 T385,330\" stroke-width=\"2\"/></g><g data-layer=\"bark-specks\"></g><g data-layer=\"lichens\"><ellipse cx=\"176\" cy=\"82\" rx=\"19\" ry=\"12\" fill=\"#9fb29c\" opacity=\"0.52\"/><ellipse cx=\"352\" cy=\"126\" rx=\"23\" ry=\"13\" fill=\"#a5b8a2\" opacity=\"0.48\"/><ellipse cx=\"212\" cy=\"256\" rx=\"21\" ry=\"12\" fill=\"#9fb29c\" opacity=\"0.5\"/><ellipse cx=\"332\" cy=\"286\" rx=\"18\" ry=\"10\" fill=\"#a5b8a2\" opacity=\"0.46\"/><ellipse cx=\"275\" cy=\"188\" rx=\"16\" ry=\"9\" fill=\"#a2b59f\" opacity=\"0.45\"/></g></g><g data-layer=\"moths\"></g><g data-layer=\"branch\"><path d=\"M0,78 Q62,72 118,88 L114,101 Q58,88 0,96 Z\" fill=\"url(#branchGrad)\"/><ellipse cx=\"94\" cy=\"70\" rx=\"16\" ry=\"7\" transform=\"rotate(-24 94 70)\" fill=\"#5c9b64\"/><ellipse cx=\"114\" cy=\"79\" rx=\"14\" ry=\"6\" transform=\"rotate(16 114 79)\" fill=\"#6eb076\"/></g><g data-layer=\"bird\" transform=\"translate(64, 58)\"><ellipse cx=\"0\" cy=\"4\" rx=\"20\" ry=\"13\" fill=\"#8c6239\"/><path d=\"M-16,3 L-32,-4 L-29,8 Z\" fill=\"#6b4827\"/><ellipse cx=\"3\" cy=\"8\" rx=\"13\" ry=\"8\" fill=\"#ebd6b7\"/><circle cx=\"-2\" cy=\"7\" r=\"1.4\" fill=\"#6b4827\"/><circle cx=\"4\" cy=\"9\" r=\"1.4\" fill=\"#6b4827\"/><circle cx=\"9\" cy=\"6\" r=\"1.4\" fill=\"#6b4827\"/><path d=\"M-6,1 Q4,-3 12,4 Q2,9 -6,1 Z\" fill=\"#734e2c\"/><circle cx=\"15\" cy=\"-5\" r=\"10\" fill=\"#8c6239\"/><path d=\"M9,-10 Q18,-13 24,-6\" stroke=\"#ebd6b7\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"18\" cy=\"-6\" r=\"2.3\" fill=\"#1a1a1a\"/><circle cx=\"18.8\" cy=\"-6.8\" r=\"0.8\" fill=\"#ffffff\"/><polygon points=\"24,-7 35,-4 24,-1\" fill=\"#e59a24\"/><path d=\"M-2,16 L-4,24 M4,16 L6,24\" stroke=\"#d98a2b\" stroke-width=\"2\" stroke-linecap=\"round\"/></g><g data-layer=\"fx\"></g></svg></div><aside class=\"history-card\" aria-label=\"每一代記錄\"><div class=\"history-head\"><span>每一代記錄</span><span class=\"history-sub\" data-role=\"gen-badge\">起點</span></div><div class=\"history-rows\" data-role=\"history-rows\"></div></aside></div><div class=\"bottom-grid\"><section class=\"msg-card\" aria-live=\"polite\"><h2 class=\"msg-title\" data-role=\"msg-title\">① 淺色樹幹：先猜一猜</h2><p class=\"msg-body\" data-role=\"msg-body\">在淺色樹幹上，鳥比較容易找到哪一種蛾？</p><div class=\"choices-row\" data-role=\"choices\"></div><div class=\"quote-box\" data-role=\"quote\" hidden></div></section><section class=\"ctrl-card\"><div class=\"op-group\" data-role=\"op-group\"><button type=\"button\" class=\"ck-ui-op\" data-act=\"demo\">示範（鳥吃 6 隻）</button><button type=\"button\" class=\"ck-ui-op\" data-act=\"next-gen\" disabled>下一代</button><button type=\"button\" class=\"ck-ui-sec\" data-act=\"retry\">再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-act=\"prev\" disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-act=\"next\">下一步 →</button></div></section></div></div>";
export function mount(root, ctx) {
  const lab = root.querySelector('.lab');
  const svg = root.querySelector('.scene-svg');
  const trunkRect = root.querySelector('[data-part="trunk-rect"]');
  const barkSpecksLayer = root.querySelector('[data-layer="bark-specks"]');
  const mothsLayer = root.querySelector('[data-layer="moths"]');
  const fxLayer = root.querySelector('[data-layer="fx"]');
  const birdEl = root.querySelector('[data-layer="bird"]');
  const factoryEl = root.querySelector('[data-layer="factory"]');
  const smokeLayer = root.querySelector('[data-layer="smoke"]');
  const pillEl = root.querySelector('[data-role="pill"]');
  const genBadgeEl = root.querySelector('[data-role="gen-badge"]');
  const historyRowsEl = root.querySelector('[data-role="history-rows"]');
  const msgTitleEl = root.querySelector('[data-role="msg-title"]');
  const msgBodyEl = root.querySelector('[data-role="msg-body"]');
  const choicesEl = root.querySelector('[data-role="choices"]');
  const quoteEl = root.querySelector('[data-role="quote"]');
  const demoBtn = root.querySelector('[data-act="demo"]');
  const nextGenBtn = root.querySelector('[data-act="next-gen"]');
  const retryBtn = root.querySelector('[data-act="retry"]');
  const prevBtn = root.querySelector('[data-act="prev"]');
  const nextBtn = root.querySelector('[data-act="next"]');
  const muteBtn = root.querySelector('[data-act="mute"]');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));

  const stopEls = {
    skyTop: root.querySelector('[data-stop="skyTop"]'),
    skyBot: root.querySelector('[data-stop="skyBot"]'),
    tLeft: root.querySelector('[data-stop="tLeft"]'),
    tMid1: root.querySelector('[data-stop="tMid1"]'),
    tMid2: root.querySelector('[data-stop="tMid2"]'),
    tRight: root.querySelector('[data-stop="tRight"]')
  };

  const NS = 'http://www.w3.org/2000/svg';
  const STEP_META = {
    1: {
      title: '① 淺色樹幹',
      question: '在淺色樹幹上，鳥比較容易找到哪一種蛾？',
      choices: ['淺色蛾', '黑色蛾', '一樣'],
      correctChoice: 1,
      goodResult: '你猜對了！黑色蛾很顯眼，被吃掉比較多。淺色蛾愈來愈多！',
      altGoodResult: '觀察得很仔細！黑色蛾很顯眼，被吃掉比較多。淺色蛾愈來愈多！',
      quote: '課本說：「由於樹幹顏色較淺，黑色的樺尺蛾很容易被鳥類發現……族群中長著黑色翅膀的成員數量較少。」'
    },
    2: {
      title: '② 煤灰讓樹變黑',
      question: '樹幹變黑以後，幾代之後哪一種蛾會變多？',
      choices: ['淺色蛾變多', '黑色蛾變多', '一樣'],
      correctChoice: 1,
      goodResult: '沒錯！現在淺色蛾很顯眼，黑色蛾變多了！',
      altGoodResult: '看清楚了！現在淺色蛾很顯眼，黑色蛾變多了！',
      quote: '課本說：「樹木被黑色的煤灰覆蓋……很快地，深色蛾變得常見，而白色蛾變得稀有。」'
    },
    3: {
      title: '③ 工廠變乾淨',
      question: '樹幹變回淺色，會怎樣？',
      choices: ['淺色蛾變多', '黑色蛾變多', '一樣'],
      correctChoice: 0,
      goodResult: '答對了！淺色蛾又變多了！環境改變，有益的特徵也跟著改變。',
      altGoodResult: '看到了嗎？淺色蛾又變多了！環境改變，有益的特徵也跟著改變。',
      quote: '課本說：「今天，工廠不再產生那麼多煤灰。樹幹已經恢復了正常的淺色。淺色形態再次成為有益的特徵，牠比深色形態更為常見。」'
    }
  };

  let trunkGeo = { x: 130, w: 280 };
  let isNarrow = false;

  let st = {
    step: 1,
    phase: 'guess',
    guessIndex: null,
    treeColor: 'light',
    light: 10,
    dark: 2,
    eatenThisGen: 0,
    generation: 0,
    history: [{ light: 10, dark: 2 }],
    stepStartPop: { light: 10, dark: 2 },
    moths: [],
    demoQueue: [],
    demoTimer: 0,
    birdAnim: null,
    particles: [],
    popups: [],
    smokePuffs: [],
    smokeTimer: 0,
    clock: 0,
    treeBlend: 0,
    targetBlend: 0
  };

  function el(tag, attrs = {}, parent = null) {
    const node = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, String(v));
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function seededRng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function playTone(type) {
    if (!ctx || !ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain);
    gain.connect(ac.destination);
    if (type === 'peck') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(190, now + 0.09);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.11);
    } else if (type === 'spawn') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.18);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.21);
    } else if (type === 'done') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523, now);
      osc.frequency.setValueAtTime(659, now + 0.1);
      osc.frequency.setValueAtTime(784, now + 0.2);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.start(now);
      osc.stop(now + 0.37);
    }
  }

  function lerpColor(hex1, hex2, t) {
    const a = parseInt(hex1.slice(1), 16);
    const b = parseInt(hex2.slice(1), 16);
    const r = Math.round(((a >> 16) & 255) * (1 - t) + ((b >> 16) & 255) * t);
    const g = Math.round(((a >> 8) & 255) * (1 - t) + ((b >> 8) & 255) * t);
    const bl = Math.round((a & 255) * (1 - t) + (b & 255) * t);
    return `rgb(${r},${g},${bl})`;
  }

  function renderBarkSpecks() {
    barkSpecksLayer.innerHTML = '';
    const rng = seededRng(20261212);
    for (let i = 0; i < 65; i++) {
      const sx = trunkGeo.x + 12 + rng() * (trunkGeo.w - 24);
      const sy = 14 + rng() * 312;
      const sr = 0.9 + rng() * 1.4;
      el('circle', {
        cx: sx.toFixed(1),
        cy: sy.toFixed(1),
        r: sr.toFixed(2),
        fill: '#46423c',
        opacity: (0.28 + rng() * 0.25).toFixed(2)
      }, barkSpecksLayer);
    }
  }

  function applyTrunkGeometry(narrow) {
    isNarrow = narrow;
    if (narrow) {
      trunkGeo = { x: 64, w: 412 };
    } else {
      trunkGeo = { x: 130, w: 280 };
    }
    trunkRect.setAttribute('x', String(trunkGeo.x));
    trunkRect.setAttribute('width', String(trunkGeo.w));

    const lines = root.querySelectorAll('[data-layer="bark-lines"] path');
    const ratios = [0.1, 0.24, 0.41, 0.6, 0.78, 0.91];
    lines.forEach((p, idx) => {
      const bx = trunkGeo.x + trunkGeo.w * (ratios[idx] || 0.5);
      p.setAttribute('d', `M${bx.toFixed(0)},14 Q${(bx + 6).toFixed(0)},75 ${(bx - 3).toFixed(0)},145 T${(bx + 2).toFixed(0)},255 T${(bx - 2).toFixed(0)},330`);
    });

    const lichenEls = root.querySelectorAll('[data-layer="lichens"] ellipse');
    const lichenPos = [
      [0.16, 82, 19, 12],
      [0.79, 126, 23, 13],
      [0.29, 256, 21, 12],
      [0.72, 286, 18, 10],
      [0.52, 188, 16, 9]
    ];
    lichenEls.forEach((le, i) => {
      const lp = lichenPos[i];
      if (!lp) return;
      le.setAttribute('cx', String(Math.round(trunkGeo.x + trunkGeo.w * lp[0])));
      le.setAttribute('cy', String(lp[1]));
      le.setAttribute('rx', String(lp[2]));
      le.setAttribute('ry', String(lp[3]));
    });

    renderBarkSpecks();
  }

  function applyTreeVisuals(t) {
    stopEls.tLeft.setAttribute('stop-color', lerpColor('#9a9185', '#2a2c2f', t));
    stopEls.tMid1.setAttribute('stop-color', lerpColor('#c5bcb0', '#383b3f', t));
    stopEls.tMid2.setAttribute('stop-color', lerpColor('#bab1a4', '#303337', t));
    stopEls.tRight.setAttribute('stop-color', lerpColor('#847b70', '#212326', t));
    stopEls.skyTop.setAttribute('stop-color', lerpColor('#d5eef6', '#9aa3ab', t));
    stopEls.skyBot.setAttribute('stop-color', lerpColor('#eef7ec', '#c3c9ce', t));
    const lichens = root.querySelector('[data-layer="lichens"]');
    if (lichens) lichens.setAttribute('opacity', String(Math.max(0.06, 1 - t * 0.92)));
    barkSpecksLayer.setAttribute('opacity', String(Math.max(0.12, 1 - t * 0.8)));
  }

  function placeMoths(lightCount, darkCount, animateNew) {
    const rng = seededRng(st.step * 997 + st.generation * 131 + lightCount * 17);
    const colors = [];
    for (let i = 0; i < lightCount; i++) colors.push('light');
    for (let i = 0; i < darkCount; i++) colors.push('dark');
    for (let i = colors.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [colors[i], colors[j]] = [colors[j], colors[i]];
    }
    const placed = [];
    const minX = trunkGeo.x + 32;
    const spanX = Math.max(120, trunkGeo.w - 64);
    for (let i = 0; i < colors.length; i++) {
      let x = trunkGeo.x + trunkGeo.w * 0.5;
      let y = 170;
      for (let tries = 0; tries < 90; tries++) {
        const cx = minX + rng() * spanX;
        const cy = 36 + rng() * 272;
        const ok = placed.every(p => Math.hypot(p.x - cx, p.y - cy) >= 44);
        if (ok) {
          x = cx;
          y = cy;
          break;
        }
      }
      const rot = (rng() - 0.5) * 34;
      placed.push({
        id: i,
        color: colors[i],
        x,
        y,
        rot,
        eaten: false,
        spawn: animateNew
      });
    }
    st.moths = placed;
    renderMoths();
  }

  function renderMoths() {
    mothsLayer.innerHTML = '';
    const interactive = st.phase === 'act' && st.eatenThisGen < 6 && st.demoQueue.length === 0;
    for (const m of st.moths) {
      if (m.eaten) continue;
      const g = el('g', {
        class: 'moth-node',
        transform: `translate(${m.x.toFixed(1)}, ${m.y.toFixed(1)}) rotate(${m.rot.toFixed(1)})`,
        tabindex: interactive ? '0' : '-1',
        role: 'button',
        'aria-label': m.color === 'light' ? '淺色樺尺蛾' : '黑色樺尺蛾',
        'data-id': m.id,
        'data-disabled': interactive ? '0' : '1'
      }, mothsLayer);

      const inner = el('g', {
        class: m.spawn ? 'moth-spawn' : '',
        filter: m.color === 'dark' ? 'url(#softShadow)' : 'none'
      }, g);

      el('circle', {
        class: 'moth-focus-ring',
        cx: 0,
        cy: 0,
        r: 23,
        fill: 'none',
        stroke: '#f2a28a',
        'stroke-width': 3,
        'stroke-dasharray': '4 3'
      }, inner);

      const isLight = m.color === 'light';
      const fillUrl = isLight ? 'url(#lightWing)' : 'url(#darkWing)';
      const strokeCol = isLight ? '#aba296' : 'none';
      const strokeW = isLight ? '0.6' : '0';

      el('path', {
        d: 'M-2,-6 L-21,-11 Q-23,1 -14,9 L-2,4 Z',
        fill: fillUrl,
        stroke: strokeCol,
        'stroke-width': strokeW
      }, inner);
      el('path', {
        d: 'M2,-6 L21,-11 Q23,1 14,9 L2,4 Z',
        fill: fillUrl,
        stroke: strokeCol,
        'stroke-width': strokeW
      }, inner);
      el('path', {
        d: 'M-2,2 L-13,8 Q-11,14 -3,11 Z',
        fill: fillUrl,
        stroke: strokeCol,
        'stroke-width': strokeW
      }, inner);
      el('path', {
        d: 'M2,2 L13,8 Q11,14 3,11 Z',
        fill: fillUrl,
        stroke: strokeCol,
        'stroke-width': strokeW
      }, inner);

      if (isLight) {
        const specks = [[-11, -5], [-15, -1], [-8, 1], [-12, 5], [11, -5], [15, -1], [8, 1], [12, 5], [-7, 9], [7, 9]];
        for (const [sx, sy] of specks) {
          el('circle', { cx: sx, cy: sy, r: 1.1, fill: '#4c4842', opacity: '0.45' }, inner);
        }
      } else {
        const specks = [[-11, -4], [11, -4], [-8, 3], [8, 3]];
        for (const [sx, sy] of specks) {
          el('circle', { cx: sx, cy: sy, r: 1.0, fill: '#45494f', opacity: '0.35' }, inner);
        }
      }

      el('ellipse', {
        cx: 0,
        cy: 1,
        rx: 2.5,
        ry: 8.5,
        fill: isLight ? '#7e766b' : '#1b1d20'
      }, inner);
      el('path', {
        d: 'M-1,-7 Q-5,-13 -8,-14 M1,-7 Q5,-13 8,-14',
        stroke: isLight ? '#7e766b' : '#1b1d20',
        'stroke-width': 1.1,
        fill: 'none',
        'stroke-linecap': 'round'
      }, inner);

      g.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        if (interactive) eatMoth(m.id);
      }, { signal: ctx.signal });

      g.addEventListener('keydown', (e) => {
        if ((e.key === 'Enter' || e.key === ' ') && interactive) {
          e.preventDefault();
          eatMoth(m.id);
        }
      }, { signal: ctx.signal });
    }
  }

  function addFx(x, y, type) {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (type === 'peck') {
      st.popups.push({ x, y: y - 12, text: '啄！', life: 0.65, max: 0.65 });
      const count = reduce ? 2 : 7;
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + 0.3;
        st.particles.push({
          x,
          y,
          vx: Math.cos(ang) * (45 + (i % 3) * 20),
          vy: Math.sin(ang) * (45 + (i % 3) * 20) - 15,
          r: 3.2,
          color: i % 2 === 0 ? '#fff6d6' : '#f2a28a',
          life: 0.45,
          max: 0.45
        });
      }
    } else if (type === 'sparkle') {
      const count = reduce ? 2 : 5;
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count;
        st.particles.push({
          x: x + Math.cos(ang) * 8,
          y: y + Math.sin(ang) * 8,
          vx: Math.cos(ang) * 18,
          vy: Math.sin(ang) * 18 - 10,
          r: 2.8,
          color: '#ffe07d',
          life: 0.55,
          max: 0.55
        });
      }
    }
  }

  function eatMoth(id) {
    if (st.phase !== 'act' || st.eatenThisGen >= 6) return;
    const m = st.moths.find(item => item.id === id && !item.eaten);
    if (!m) return;
    m.eaten = true;
    st.eatenThisGen += 1;
    if (m.color === 'light') st.light -= 1;
    else st.dark -= 1;

    st.birdAnim = {
      tx: m.x - 24,
      ty: m.y - 4,
      t: 0,
      dur: 0.34
    };
    addFx(m.x, m.y, 'peck');
    playTone('peck');
    renderMoths();
    updateControls();
  }

  function pickDemoTargets(alive, need) {
    const targetColor = st.treeColor === 'light' ? 'dark' : 'light';
    const different = alive.filter(m => m.color === targetColor);
    const same = alive.filter(m => m.color !== targetColor);
    const ordered = [...different, ...same];
    return ordered.slice(0, Math.min(need, ordered.length)).map(m => m.id);
  }

  function runDemo() {
    if (st.phase !== 'act' || st.eatenThisGen >= 6 || st.demoQueue.length > 0) return;
    const alive = st.moths.filter(m => !m.eaten);
    const need = 6 - st.eatenThisGen;
    if (alive.length <= need) return;

    st.demoQueue = pickDemoTargets(alive, need);
    st.demoTimer = 0.05;
    renderMoths();
    updateControls();
  }

  function nextGeneration() {
    if (st.phase !== 'act' || st.eatenThisGen < 6 || st.generation >= 3) return;
    st.light = st.light * 2;
    st.dark = st.dark * 2;
    st.generation += 1;
    st.eatenThisGen = 0;
    st.history.push({ light: st.light, dark: st.dark });
    placeMoths(st.light, st.dark, true);
    for (const m of st.moths) {
      addFx(m.x, m.y, 'sparkle');
    }
    playTone('spawn');

    if (st.generation >= 3) {
      finishStep();
    } else {
      renderHistory();
      updateControls();
    }
  }

  function finishStep() {
    st.phase = 'result';
    st.demoQueue = [];
    playTone('done');
    renderMoths();
    renderHistory();
    updateControls();
  }

  function renderHistory() {
    historyRowsEl.innerHTML = '';
    const labels = ['開始', '第一代', '第二代', '第三代'];
    st.history.forEach((row, idx) => {
      const box = document.createElement('div');
      box.className = 'gen-row';
      const title = document.createElement('div');
      title.className = 'gen-label';
      title.textContent = labels[idx] || `第${idx}代`;
      box.appendChild(title);

      const icons = document.createElement('div');
      icons.className = 'gen-icons';
      for (let i = 0; i < row.light; i++) {
        icons.appendChild(makeMiniMoth('light'));
      }
      for (let i = 0; i < row.dark; i++) {
        icons.appendChild(makeMiniMoth('dark'));
      }
      box.appendChild(icons);
      historyRowsEl.appendChild(box);
    });
    genBadgeEl.textContent = labels[st.generation] || '完成';
  }

  function makeMiniMoth(color) {
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '-16 -10 32 20');
    s.setAttribute('class', 'mini-moth');
    s.setAttribute('aria-hidden', 'true');
    const isLight = color === 'light';
    const fill = isLight ? '#c5bcb0' : '#25272b';
    const stroke = isLight ? '#9c9387' : 'none';
    const sw = isLight ? '0.7' : '0';
    el('path', { d: 'M-1,-4 L-14,-8 Q-15,1 -9,6 L-1,3 Z', fill, stroke, 'stroke-width': sw }, s);
    el('path', { d: 'M1,-4 L14,-8 Q15,1 9,6 L1,3 Z', fill, stroke, 'stroke-width': sw }, s);
    el('ellipse', { cx: 0, cy: 0, rx: 2, ry: 6, fill: isLight ? '#7e766b' : '#111214' }, s);
    if (isLight) {
      el('circle', { cx: -7, cy: -2, r: 1.1, fill: '#4c4842', opacity: '0.5' }, s);
      el('circle', { cx: 7, cy: -2, r: 1.1, fill: '#4c4842', opacity: '0.5' }, s);
    }
    return s;
  }

  function applyTabLabels(narrow) {
    tabBtns.forEach(btn => {
      btn.textContent = narrow ? btn.dataset.short : btn.dataset.full;
    });
  }

  function updateControls() {
    const meta = STEP_META[st.step];
    tabBtns.forEach(btn => {
      const s = Number(btn.dataset.step);
      btn.classList.toggle('is-active', s === st.step);
    });

    factoryEl.setAttribute('opacity', st.step === 2 ? '1' : '0');

    msgTitleEl.textContent = meta.title;
    choicesEl.innerHTML = '';
    quoteEl.hidden = true;

    if (st.phase === 'guess') {
      pillEl.textContent = '先猜一猜';
      msgBodyEl.textContent = meta.question;
      meta.choices.forEach((label, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (st.guessIndex === idx ? ' is-selected' : '');
        b.textContent = label;
        b.addEventListener('click', () => {
          st.guessIndex = idx;
          st.phase = 'act';
          renderMoths();
          updateControls();
        }, { signal: ctx.signal });
        choicesEl.appendChild(b);
      });
      demoBtn.hidden = true;
      nextGenBtn.hidden = true;
      retryBtn.hidden = true;
    } else if (st.phase === 'act') {
      demoBtn.hidden = false;
      nextGenBtn.hidden = false;
      retryBtn.hidden = false;

      const busy = st.demoQueue.length > 0;
      const canNextGen = st.eatenThisGen >= 6 && st.generation < 3 && !busy;
      demoBtn.disabled = st.eatenThisGen >= 6 || busy;
      nextGenBtn.disabled = !canNextGen;

      if (st.eatenThisGen < 6) {
        pillEl.textContent = `第 ${st.generation + 1} 代：點樹幹上的蛾讓鳥吃`;
        msgBodyEl.textContent = '點樹幹上的蛾讓鳥吃，或按「示範」看鳥怎麼找。';
      } else {
        pillEl.textContent = '吃飽了！按「下一代」';
        msgBodyEl.textContent = '活下來的蛾要生寶寶了，請按「下一代」！';
      }
    } else {
      demoBtn.hidden = false;
      nextGenBtn.hidden = false;
      retryBtn.hidden = false;
      demoBtn.disabled = true;
      nextGenBtn.disabled = true;
      pillEl.textContent = '觀察結果';

      const passed =
        (st.step === 1 && st.dark <= 1) ||
        (st.step === 2 && st.dark >= 8) ||
        (st.step === 3 && st.light >= 8);

      if (!passed) {
        msgBodyEl.textContent = '這次鳥沒找到牠們，再試一次看看！';
      } else {
        const guessedRight = st.guessIndex === meta.correctChoice;
        msgBodyEl.textContent = guessedRight ? meta.goodResult : meta.altGoodResult;
      }
      quoteEl.hidden = false;
      quoteEl.textContent = meta.quote;
    }

    prevBtn.disabled = st.step <= 1;
    nextBtn.disabled = st.step >= 3;
    muteBtn.textContent = ctx && ctx.audio && !ctx.audio.enabled ? '🔇' : '🔊';
  }

  function setupStep(stepNum, carryPop) {
    st.step = stepNum;
    st.phase = 'guess';
    st.guessIndex = null;
    st.eatenThisGen = 0;
    st.generation = 0;
    st.demoQueue = [];
    st.demoTimer = 0;
    st.birdAnim = null;

    if (stepNum === 1) {
      st.treeColor = 'light';
      st.targetBlend = 0;
      st.light = 10;
      st.dark = 2;
    } else if (stepNum === 2) {
      st.treeColor = 'dark';
      st.targetBlend = 1;
      let l = carryPop ? carryPop.light : 10;
      let d = carryPop ? carryPop.dark : 2;
      if (d < 1) { d = 1; l = 11; }
      if (l < 1) { l = 1; d = 11; }
      st.light = l;
      st.dark = d;
    } else {
      st.treeColor = 'light';
      st.targetBlend = 0;
      let l = carryPop ? carryPop.light : 2;
      let d = carryPop ? carryPop.dark : 10;
      if (l < 1) { l = 1; d = 11; }
      if (d < 1) { d = 1; l = 11; }
      st.light = l;
      st.dark = d;
    }

    st.stepStartPop = { light: st.light, dark: st.dark };
    st.history = [{ light: st.light, dark: st.dark }];
    placeMoths(st.light, st.dark, false);
    renderHistory();
    updateControls();
  }

  function retryStep() {
    const startPop = { ...st.stepStartPop };
    setupStep(st.step, st.step === 1 ? null : startPop);
  }

  function renderFxLayer() {
    fxLayer.innerHTML = '';
    for (const p of st.particles) {
      el('circle', {
        cx: p.x.toFixed(1),
        cy: p.y.toFixed(1),
        r: p.r,
        fill: p.color,
        opacity: Math.max(0, p.life / p.max).toFixed(2)
      }, fxLayer);
    }
    for (const pop of st.popups) {
      el('text', {
        x: pop.x.toFixed(1),
        y: pop.y.toFixed(1),
        'text-anchor': 'middle',
        class: 'ono-text',
        opacity: Math.max(0, pop.life / pop.max).toFixed(2)
      }, fxLayer).textContent = pop.text;
    }
  }

  function renderSmoke() {
    smokeLayer.innerHTML = '';
    for (const s of st.smokePuffs) {
      el('circle', {
        cx: s.x.toFixed(1),
        cy: s.y.toFixed(1),
        r: s.r.toFixed(1),
        fill: '#464b52',
        opacity: Math.max(0, s.life / s.max * 0.65).toFixed(2)
      }, smokeLayer);
    }
  }

  const unsubTick = ctx.onTick((dtMs) => {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    st.clock += dt;

    if (Math.abs(st.treeBlend - st.targetBlend) > 0.002) {
      st.treeBlend += (st.targetBlend - st.treeBlend) * Math.min(1, dt * 2.6);
      applyTreeVisuals(st.treeBlend);
    }

    if (st.step === 2) {
      st.smokeTimer += dt;
      if (st.smokeTimer >= 0.35) {
        st.smokeTimer = 0;
        st.smokePuffs.push({ x: 50, y: 110, r: 6, life: 2.2, max: 2.2 });
        st.smokePuffs.push({ x: 73, y: 120, r: 5, life: 2.0, max: 2.0 });
      }
    }
    if (st.smokePuffs.length > 0) {
      for (let i = st.smokePuffs.length - 1; i >= 0; i--) {
        const s = st.smokePuffs[i];
        s.x += dt * 16;
        s.y -= dt * 24;
        s.r += dt * 7;
        s.life -= dt;
        if (s.life <= 0) st.smokePuffs.splice(i, 1);
      }
      renderSmoke();
    } else if (smokeLayer.childNodes.length > 0) {
      smokeLayer.innerHTML = '';
    }

    if (st.demoQueue.length > 0) {
      st.demoTimer -= dt;
      if (st.demoTimer <= 0) {
        const nextId = st.demoQueue.shift();
        eatMoth(nextId);
        st.demoTimer = 0.36;
      }
    }

    if (st.birdAnim) {
      st.birdAnim.t += dt;
      const p = Math.min(1, st.birdAnim.t / st.birdAnim.dur);
      const arc = Math.sin(p * Math.PI);
      const bx = 64 + (st.birdAnim.tx - 64) * arc;
      const by = 58 + (st.birdAnim.ty - 58) * arc - arc * 12;
      birdEl.setAttribute('transform', `translate(${bx.toFixed(1)}, ${by.toFixed(1)})`);
      if (p >= 1) {
        st.birdAnim = null;
        birdEl.setAttribute('transform', 'translate(64, 58)');
      }
    } else {
      const bob = Math.sin(st.clock * 2.4) * 1.8;
      birdEl.setAttribute('transform', `translate(64, ${(58 + bob).toFixed(1)})`);
    }

    let fxDirty = false;
    for (let i = st.particles.length - 1; i >= 0; i--) {
      const p = st.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 60 * dt;
      p.life -= dt;
      fxDirty = true;
      if (p.life <= 0) st.particles.splice(i, 1);
    }
    for (let i = st.popups.length - 1; i >= 0; i--) {
      const pop = st.popups[i];
      pop.y -= 26 * dt;
      pop.life -= dt;
      fxDirty = true;
      if (pop.life <= 0) st.popups.splice(i, 1);
    }
    if (fxDirty || fxLayer.childNodes.length > 0) renderFxLayer();
  });

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const s = Number(btn.dataset.step);
      if (s === st.step) return;
      const carry = (s > st.step) ? { light: st.light, dark: st.dark } : null;
      setupStep(s, carry);
    }, { signal: ctx.signal });
  });

  demoBtn.addEventListener('click', runDemo, { signal: ctx.signal });
  nextGenBtn.addEventListener('click', nextGeneration, { signal: ctx.signal });
  retryBtn.addEventListener('click', retryStep, { signal: ctx.signal });

  prevBtn.addEventListener('click', () => {
    if (st.step > 1) setupStep(st.step - 1, null);
  }, { signal: ctx.signal });

  nextBtn.addEventListener('click', () => {
    if (st.step < 3) setupStep(st.step + 1, { light: st.light, dark: st.dark });
  }, { signal: ctx.signal });

  muteBtn.addEventListener('click', () => {
    if (ctx && ctx.audio) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      updateControls();
    }
  }, { signal: ctx.signal });

  root.addEventListener('keydown', (e) => {
    if (e.key === 'n' || e.key === 'N') {
      if (!nextGenBtn.disabled) {
        e.preventDefault();
        nextGeneration();
      }
    } else if (e.key === 'r' || e.key === 'R') {
      if (!retryBtn.hidden) {
        e.preventDefault();
        retryStep();
      }
    }
  }, { signal: ctx.signal });

  const ro = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const w = entry.contentRect.width;
      const narrow = w < 560;
      lab.setAttribute('data-narrow', narrow ? '1' : '0');
      applyTabLabels(narrow);
      if (narrow !== isNarrow) {
        applyTrunkGeometry(narrow);
        placeMoths(st.light, st.dark, false);
      }
    }
  });
  ro.observe(lab);

  applyTrunkGeometry(false);
  setupStep(1, null);
  applyTreeVisuals(0);

  if (ctx.shot === 'poster') {
    st.guessIndex = 1;
    st.phase = 'act';
    st.generation = 2;
    st.light = 11;
    st.dark = 1;
    st.eatenThisGen = 4;
    st.history = [
      { light: 10, dark: 2 },
      { light: 10, dark: 2 },
      { light: 11, dark: 1 }
    ];
    placeMoths(11, 1, false);
    addFx(285, 165, 'peck');
    birdEl.setAttribute('transform', 'translate(255, 152)');
    renderHistory();
    updateControls();
  }

  function reset() {
    setupStep(1, null);
    st.treeBlend = 0;
    applyTreeVisuals(0);
  }

  function destroy() {
    if (typeof unsubTick === 'function') unsubTick();
    ro.disconnect();
  }

  (window.__labs ||= {})['L2_moth'] = {
    setStep(n) {
      const step = Math.max(1, Math.min(3, Number(n) || 1));
      const carry = step > 1 ? { light: st.light, dark: st.dark } : null;
      setupStep(step, carry);
    },
    setParam(key, value) {
      if (key === 'guess') {
        st.guessIndex = Number(value);
        st.phase = 'act';
        renderMoths();
        updateControls();
      }
    },
    run() {
      if (st.phase === 'guess') {
        st.guessIndex = STEP_META[st.step].correctChoice;
        st.phase = 'act';
        renderMoths();
        updateControls();
      }
      while (st.generation < 3) {
        if (st.eatenThisGen < 6) {
          const alive = st.moths.filter(m => !m.eaten);
          const need = 6 - st.eatenThisGen;
          const pickedIds = pickDemoTargets(alive, need);
          for (const id of pickedIds) {
            const chosen = st.moths.find(m => m.id === id && !m.eaten);
            if (!chosen) continue;
            chosen.eaten = true;
            st.eatenThisGen += 1;
            if (chosen.color === 'light') st.light -= 1;
            else st.dark -= 1;
          }
        }
        nextGeneration();
      }
    },
    state() {
      return {
        step: st.step,
        phase: st.phase,
        treeColor: st.treeColor,
        light: st.light,
        dark: st.dark,
        eatenThisGen: st.eatenThisGen,
        generation: st.generation,
        history: st.history.map(h => ({ light: h.light, dark: h.dark }))
      };
    }
  };

  return { reset, destroy };
}
