export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--danger:#d94848;--danger-soft:#fdeaea;--ok:#2c7a5b;--ok-soft:#e6f5ee;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden;line-height:1.5}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex-wrap:nowrap;gap:6px;flex:1;min-width:0}.ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.ck-ui-icon{min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}.stage-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px;margin-bottom:10px}.stage-main{display:flex;flex-direction:row;gap:12px;align-items:stretch}.maze-wrap{flex:1 1 62%;min-width:320px;display:flex;flex-direction:column;align-items:center}.maze-svg{width:100%;height:auto;display:block;border-radius:12px;border:2px solid #c7b194;background:#e6cfa9;touch-action:manipulation;user-select:none}.loop-card{flex:1 1 38%;min-width:210px;background:#fffaf3;border:2px solid #ecd9be;border-radius:12px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;gap:8px}.loop-head{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}.loop-title{font-size:15px;font-weight:700;color:#6b4423;display:flex;align-items:center;gap:5px}.loop-count{background:#f2a28a;color:#3b1d14;font-weight:700;font-size:14px;padding:3px 10px;border-radius:999px}.loop-steps{display:flex;flex-direction:column;gap:6px}.loop-step{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:10px;background:#ffffff;border:1.5px solid #e6d5bc;font-size:14px;font-weight:600;color:#4f3a27;transition:transform 0.15s ease,background-color 0.15s ease,border-color 0.15s ease}.loop-step.is-lit{background:#fff0c2;border-color:#e09128;transform:scale(1.03);color:#2b1a08}.loop-badge{width:22px;height:22px;border-radius:50%;background:#ecd9be;color:#5c3d1e;font-size:13px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}.loop-step.is-lit .loop-badge{background:#e09128;color:#ffffff}.loop-note{font-size:13px;color:#78593c;background:#f8eedf;padding:6px 8px;border-radius:8px}.prog-box{margin-top:10px;background:var(--primary-soft);border:1.5px solid #bfe0e4;border-radius:12px;padding:8px 10px}.prog-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;font-size:14px;font-weight:700;color:var(--primary)}.prog-slots{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}.prog-slot{height:38px;border-radius:9px;background:#ffffff;border:1.5px dashed #a7cdd2;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:800;color:var(--muted);position:relative}.prog-slot.has-cmd{border-style:solid;border-color:var(--primary);color:var(--primary);background:#ffffff}.prog-slot.is-current{background:#ffe89e;border-color:#d98218;color:#2c1a04;transform:scale(1.06)}.prog-slot.is-error{background:var(--danger-soft);border-color:var(--danger);color:var(--danger)}.prog-slot.is-done{background:var(--ok-soft);border-color:var(--ok);color:var(--ok)}.bottom-grid{display:flex;flex-direction:row;gap:10px;align-items:stretch}.msg-card{flex:1 1 50%;background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;gap:10px}.msg-prompt{font-size:16px;font-weight:700;color:var(--text);margin:0}.msg-feedback{font-size:15px;padding:8px 10px;border-radius:10px;background:var(--bg);border:1px solid var(--border);color:var(--text);margin:0}.msg-feedback.is-ok{background:var(--ok-soft);border-color:#9ed4bc;color:#174734}.msg-feedback.is-err{background:var(--danger-soft);border-color:#ebb0b0;color:#7d1e1e}.choice-row{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{flex:1 1 0;min-width:78px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.book-quote{font-size:14px;color:var(--muted);background:#f9fbfb;border-left:3px solid var(--primary);padding:6px 10px;border-radius:0 8px 8px 0;margin:0}.ctrl-card{flex:1 1 50%;background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;gap:10px}.op-group{display:flex;flex-direction:column;gap:8px}.arrow-pad{display:flex;gap:6px}.arrow-pad .ck-ui-op{flex:1 1 0;min-width:44px;min-height:48px;display:inline-flex;align-items:center;justify-content:center}.run-row{display:flex;gap:8px}.run-row .ck-ui-op{flex:1 1 0;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.sec-row{display:flex;gap:8px;flex-wrap:wrap}.sec-row .ck-ui-sec{flex:1 1 0;min-width:96px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.ck-ui-nav{display:flex;justify-content:space-between;gap:8px;margin-top:auto}.ck-ui-prev,.ck-ui-next{flex:1 1 0;min-height:44px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.is-hidden{display:none !important}@keyframes fishFloat{0%,100%{transform:translateY(0px)}50%{transform:translateY(-3px)}}@keyframes tailWag{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(10deg)}}@keyframes popFloat{0%{opacity:0;transform:translateY(6px) scale(0.7)}25%{opacity:1;transform:translateY(-4px) scale(1.1)}100%{opacity:0;transform:translateY(-16px) scale(1)}}.fish-bob{animation:fishFloat 2.2s ease-in-out infinite}.argo-tail{transform-origin:0px 14px;animation:tailWag 1.4s ease-in-out infinite}.pop-fx{animation:popFloat 1.1s ease-out forwards}@media (prefers-reduced-motion:reduce){.fish-bob,.argo-tail,.pop-fx{animation:none !important}.loop-step{transition:none !important}}@media (max-width:559px){.lab{padding:8px}.stage-card{padding:8px}.stage-main{flex-direction:column}.maze-wrap{width:100%;min-width:320px}.loop-card{width:100%;min-width:0}.loop-steps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.bottom-grid{flex-direction:column}}@media (max-width:520px){.ck-ui-tabs{font-size:12px;gap:4px}.ck-ui-tab{padding-left:4px;padding-right:4px}.prog-slots{gap:4px}.prog-slot{height:36px;font-size:16px}}";
export const html = "<div class=\"lab\" tabindex=\"0\" aria-label=\"為阿爾戈寫走迷宮的程式互動實驗\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 找點心</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 走到床</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 算迴圈</button></div><button type=\"button\" class=\"ck-ui-icon\" data-act=\"mute\" aria-label=\"切換音效\" title=\"切換音效\">🔊</button></div><div class=\"stage-card\"><div class=\"stage-main\"><div class=\"maze-wrap\"><svg class=\"maze-svg\" viewBox=\"0 0 420 420\" role=\"img\" aria-label=\"阿爾戈的木地板迷宮\"><defs><linearGradient id=\"woodBg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#ebd5b3\"/><stop offset=\"50%\" stop-color=\"#e1c398\"/><stop offset=\"100%\" stop-color=\"#d6b384\"/></linearGradient><linearGradient id=\"paperBg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#fffdf8\"/><stop offset=\"100%\" stop-color=\"#f5f1e6\"/></linearGradient><linearGradient id=\"crateTop\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#d99b52\"/><stop offset=\"100%\" stop-color=\"#b87832\"/></linearGradient><linearGradient id=\"fishGold\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#ffe270\"/><stop offset=\"100%\" stop-color=\"#f29f24\"/></linearGradient><radialGradient id=\"snackGlow\" cx=\"50%\" cy=\"50%\" r=\"50%\"><stop offset=\"0%\" stop-color=\"#ffe57f\" stop-opacity=\"0.85\"/><stop offset=\"100%\" stop-color=\"#ffe57f\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"bedPad\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#f59a82\"/><stop offset=\"100%\" stop-color=\"#d96b52\"/></linearGradient><filter id=\"softShadow\" x=\"-15%\" y=\"-15%\" width=\"130%\" height=\"130%\"><feDropShadow dx=\"0\" dy=\"2\" stdDeviation=\"2\" flood-color=\"#5c4228\" flood-opacity=\"0.28\"/></filter></defs><g data-layer=\"floor\"></g><g data-layer=\"grid\"></g><g data-layer=\"items\"></g><g data-layer=\"argo\"></g><g data-layer=\"fx\"></g></svg></div><aside class=\"loop-card\" aria-label=\"點心迴圈指令卡\"><div class=\"loop-head\"><div class=\"loop-title\">🐟 點心迴圈</div><div class=\"loop-count\" data-el=\"loopCount\">迴圈做了：0 次</div></div><div class=\"loop-steps\"><div class=\"loop-step\" data-loop-idx=\"0\"><span class=\"loop-badge\">1</span><span>蹲下</span></div><div class=\"loop-step\" data-loop-idx=\"1\"><span class=\"loop-badge\">2</span><span>低下頭</span></div><div class=\"loop-step\" data-loop-idx=\"2\"><span class=\"loop-badge\">3</span><span>舔舔</span></div><div class=\"loop-step\" data-loop-idx=\"3\"><span class=\"loop-badge\">4</span><span>站起來</span></div></div><div class=\"loop-note\">每走到一個 <b>S</b> 點心，就重複做完這 4 個步驟！</div></aside></div><div class=\"prog-box\"><div class=\"prog-head\"><span>📋 阿爾戈的程式列</span><span data-el=\"progLen\">0 / 14 格</span></div><div class=\"prog-slots\" data-el=\"progSlots\"></div></div></div><div class=\"bottom-grid\"><section class=\"msg-card\" aria-live=\"polite\"><div><p class=\"msg-prompt\" data-el=\"promptText\"></p><div class=\"choice-row is-hidden\" data-el=\"choiceRow\"><button type=\"button\" class=\"ck-ui-choice\" data-choice=\"1\">🐟 1 次</button><button type=\"button\" class=\"ck-ui-choice\" data-choice=\"3\">🐟 3 次</button><button type=\"button\" class=\"ck-ui-choice\" data-choice=\"10\">🐟 10 次</button></div></div><p class=\"msg-feedback\" data-el=\"feedbackText\"></p><blockquote class=\"book-quote\" data-el=\"quoteText\"></blockquote></section><section class=\"ctrl-card\"><div class=\"op-group\" data-el=\"opGroup\"><div class=\"arrow-pad\" data-el=\"arrowPad\"><button type=\"button\" class=\"ck-ui-op\" data-dir=\"up\" aria-label=\"向上\">↑</button><button type=\"button\" class=\"ck-ui-op\" data-dir=\"right\" aria-label=\"向右\">→</button><button type=\"button\" class=\"ck-ui-op\" data-dir=\"down\" aria-label=\"向下\">↓</button><button type=\"button\" class=\"ck-ui-op\" data-dir=\"left\" aria-label=\"向左\">←</button></div><div class=\"run-row\"><button type=\"button\" class=\"ck-ui-op\" data-act=\"run\">執行 ▶</button><button type=\"button\" class=\"ck-ui-op is-hidden\" data-act=\"demo\">示範</button></div></div><div class=\"sec-row\" data-el=\"secRow\"><button type=\"button\" class=\"ck-ui-sec\" data-act=\"backspace\">刪掉最後一個</button><button type=\"button\" class=\"ck-ui-sec is-hidden\" data-act=\"hint\">提示</button><button type=\"button\" class=\"ck-ui-sec\" data-act=\"retry\">再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-act=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-act=\"next\">下一步 →</button></div></section></div></div>";
export function mount(root, ctx) {
  const labEl = root.querySelector('.lab');
  const floorLayer = root.querySelector('[data-layer="floor"]');
  const gridLayer = root.querySelector('[data-layer="grid"]');
  const itemsLayer = root.querySelector('[data-layer="items"]');
  const argoLayer = root.querySelector('[data-layer="argo"]');
  const fxLayer = root.querySelector('[data-layer="fx"]');

  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-act="mute"]');
  const loopCountEl = root.querySelector('[data-el="loopCount"]');
  const loopStepEls = Array.from(root.querySelectorAll('.loop-step'));
  const progLenEl = root.querySelector('[data-el="progLen"]');
  const progSlotsEl = root.querySelector('[data-el="progSlots"]');

  const promptEl = root.querySelector('[data-el="promptText"]');
  const choiceRowEl = root.querySelector('[data-el="choiceRow"]');
  const choiceBtns = Array.from(root.querySelectorAll('.ck-ui-choice'));
  const feedbackEl = root.querySelector('[data-el="feedbackText"]');
  const quoteEl = root.querySelector('[data-el="quoteText"]');

  const opGroupEl = root.querySelector('[data-el="opGroup"]');
  const arrowPadEl = root.querySelector('[data-el="arrowPad"]');
  const arrowBtns = Array.from(root.querySelectorAll('[data-dir]'));
  const runBtn = root.querySelector('[data-act="run"]');
  const demoBtn = root.querySelector('[data-act="demo"]');
  const secRowEl = root.querySelector('[data-el="secRow"]');
  const backspaceBtn = root.querySelector('[data-act="backspace"]');
  const hintBtn = root.querySelector('[data-act="hint"]');
  const retryBtn = root.querySelector('[data-act="retry"]');
  const prevBtn = root.querySelector('[data-act="prev"]');
  const nextBtn = root.querySelector('[data-act="next"]');

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const MAX_CMD = 14;
  const OBSTACLES = new Set(['1,4', '1,2', '3,3', '3,1', '5,2', '2,0']);
  const SNACKS = new Set(['0,3', '2,2', '4,1']);
  const START_POS = { c: 0, r: 5 };
  const GOAL_POS = { c: 5, r: 0 };
  const DEMO_PATH = ['up', 'up', 'right', 'right', 'up', 'right', 'right', 'up', 'up', 'right'];

  const DIR_ARROW = { up: '↑', right: '→', down: '↓', left: '←' };
  const DIR_DELTA = {
    up: { dc: 0, dr: -1 },
    right: { dc: 1, dr: 0 },
    down: { dc: 0, dr: 1 },
    left: { dc: -1, dr: 0 }
  };
  const OPPOSITE_DIR = { up: 'down', down: 'up', left: 'right', right: 'left' };
  const DIR_ANGLE = { up: 0, right: 90, down: 180, left: 270 };

  const STEP_META = {
    1: {
      prompt: '① 幫阿爾戈排箭頭，從起點走到第一個點心 S！',
      defaultFb: '按 ↑ → ↓ ← 放進程式列，再按「執行 ▶」。',
      quote: '課本說：「每一個箭頭都是珍妮給阿爾戈的一道指令，引導他穿過迷宮。」'
    },
    2: {
      prompt: '② 完整迷宮打開了！排出路線，帶阿爾戈避開 X 走到床上。',
      defaultFb: '小心別撞到 X，阿爾戈也不能倒退走喔！',
      quote: '課本說：「X 代表阿爾戈必須繞過的東西。阿爾戈無法倒退移動。」'
    },
    3: {
      prompt: '③ 先猜猜看：阿爾戈走到床上，點心迴圈會做幾次？',
      defaultFb: '先點選上面的次數，再按「示範」看阿爾戈走一遍！',
      quote: '課本說：「每當他找到零食……他就會重複這個迴圈。」'
    }
  };

  let state = {
    step: 1,
    phase: 'input', // 'guess' | 'ready' | 'input' | 'running' | 'done'
    program: [],
    pos: { c: 0, r: 5 },
    facing: 'up',
    loops: 0,
    eaten: [],
    result: null, // 'running' | 'hitX' | 'backward' | 'outside' | 'goal' | null
    guess: null,
    hintDir: null
  };

  let exec = {
    active: false,
    idx: 0,
    mode: 'move', // 'move' | 'loop' | 'bump'
    timer: 0,
    fromPos: { c: 0, r: 5 },
    toPos: { c: 0, r: 5 },
    loopSub: 0,
    errorIdx: -1,
    argoPose: 'idle' // 'idle' | 'walk' | 'crouch' | 'bow' | 'lick' | 'stand' | 'bump' | 'sleep'
  };

  let popEffects = [];

  function svgNode(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  function playTone(type, idx = 0) {
    if (!ctx || !ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') {
      ac.resume().catch(() => {});
    }
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain);
    gain.connect(ac.destination);

    if (type === 'add') {
      const freqs = [440, 494, 523, 587];
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freqs[idx % freqs.length], now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.start(now);
      osc.stop(now + 0.12);
    } else if (type === 'step') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.08);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === 'loop') {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(notes[idx % 4], now);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.24);
    } else if (type === 'bump') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(95, now + 0.28);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.32);
    } else if (type === 'goal') {
      const fanfare = [523.25, 659.25, 783.99, 1046.5];
      fanfare.forEach((f, i) => {
        const o = ac.createOscillator();
        const g = ac.createGain();
        o.connect(g);
        g.connect(ac.destination);
        o.type = 'triangle';
        o.frequency.setValueAtTime(f, now + i * 0.09);
        g.gain.setValueAtTime(0.09, now + i * 0.09);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.25);
        o.start(now + i * 0.09);
        o.stop(now + i * 0.09 + 0.26);
      });
    }
  }

  function addPop(c, r, text, color = '#1f555c') {
    const pt = cellCenter(c, r);
    popEffects.push({ x: pt.x, y: pt.y - 18, text, color, life: 1.0 });
  }

  function getGridMetrics() {
    if (state.step === 1) {
      return { minR: 3, maxR: 5, x0: 30, y0: 110, cell: 60 };
    }
    return { minR: 0, maxR: 5, x0: 30, y0: 30, cell: 60 };
  }

  function cellCenter(c, r) {
    const m = getGridMetrics();
    return {
      x: m.x0 + c * m.cell + m.cell / 2,
      y: m.y0 + (r - m.minR) * m.cell + m.cell / 2
    };
  }

  function buildSlots() {
    progSlotsEl.innerHTML = '';
    for (let i = 0; i < MAX_CMD; i++) {
      const slot = document.createElement('div');
      slot.className = 'prog-slot';
      slot.dataset.slot = String(i);
      progSlotsEl.appendChild(slot);
    }
  }

  function renderFloorAndGrid() {
    floorLayer.innerHTML = '';
    gridLayer.innerHTML = '';

    floorLayer.appendChild(svgNode('rect', { x: 0, y: 0, width: 420, height: 420, fill: 'url(#woodBg)' }));
    for (let y = 52; y < 420; y += 52) {
      floorLayer.appendChild(svgNode('line', {
        x1: 0, y1: y, x2: 420, y2: y,
        stroke: '#c69f6e', 'stroke-width': 1.5, opacity: 0.55
      }));
    }
    const joints = [[85, 0, 52], [260, 52, 104], [140, 104, 156], [310, 156, 208], [95, 208, 260], [245, 260, 312], [170, 312, 364]];
    joints.forEach(([jx, y1, y2]) => {
      floorLayer.appendChild(svgNode('line', {
        x1: jx, y1, x2: jx, y2,
        stroke: '#c69f6e', 'stroke-width': 1.5, opacity: 0.45
      }));
    });

    const m = getGridMetrics();
    const rowsCount = m.maxR - m.minR + 1;
    const w = 6 * m.cell;
    const h = rowsCount * m.cell;

    if (state.step === 1) {
      const banner = svgNode('text', {
        x: 210, y: 74, 'text-anchor': 'middle',
        fill: '#5c3d1e', 'font-size': 15, 'font-weight': 700
      });
      banner.textContent = '迷宮下方三列（先走到第一個點心 S）';
      gridLayer.appendChild(banner);
    }

    gridLayer.appendChild(svgNode('rect', {
      x: m.x0 - 6, y: m.y0 - 6, width: w + 12, height: h + 12,
      rx: 12, fill: '#d6c8b0', filter: 'url(#softShadow)'
    }));
    gridLayer.appendChild(svgNode('rect', {
      x: m.x0, y: m.y0, width: w, height: h,
      rx: 8, fill: 'url(#paperBg)', stroke: '#b5a48b', 'stroke-width': 2
    }));

    for (let r = m.minR; r <= m.maxR; r++) {
      for (let c = 0; c < 6; c++) {
        const cx = m.x0 + c * m.cell;
        const cy = m.y0 + (r - m.minR) * m.cell;
        if ((r + c) % 2 === 1) {
          gridLayer.appendChild(svgNode('rect', {
            x: cx, y: cy, width: m.cell, height: m.cell,
            fill: '#e6f5f7', opacity: 0.45
          }));
        }
      }
    }
    for (let c = 1; c < 6; c++) {
      gridLayer.appendChild(svgNode('line', {
        x1: m.x0 + c * m.cell, y1: m.y0,
        x2: m.x0 + c * m.cell, y2: m.y0 + h,
        stroke: '#c9d6d8', 'stroke-width': 1.5
      }));
    }
    for (let i = 1; i < rowsCount; i++) {
      gridLayer.appendChild(svgNode('line', {
        x1: m.x0, y1: m.y0 + i * m.cell,
        x2: m.x0 + w, y2: m.y0 + i * m.cell,
        stroke: '#c9d6d8', 'stroke-width': 1.5
      }));
    }
  }

  function renderItems() {
    itemsLayer.innerHTML = '';
    const m = getGridMetrics();

    // Start pad (0,5)
    const st = cellCenter(START_POS.c, START_POS.r);
    itemsLayer.appendChild(svgNode('rect', {
      x: st.x - 22, y: st.y - 22, width: 44, height: 44, rx: 10,
      fill: '#e6f5f7', stroke: '#7eb7bf', 'stroke-width': 1.5, 'stroke-dasharray': '4 3'
    }));
    const stLbl = svgNode('text', {
      x: st.x, y: st.y + 24, 'text-anchor': 'middle',
      fill: '#1f555c', 'font-size': 12, 'font-weight': 700
    });
    stLbl.textContent = '起點';
    itemsLayer.appendChild(stLbl);

    // Goal cat bed (5,0) if visible
    if (GOAL_POS.r >= m.minR) {
      const g = cellCenter(GOAL_POS.c, GOAL_POS.r);
      const bedG = svgNode('g', { transform: `translate(${g.x}, ${g.y})`, filter: 'url(#softShadow)' });
      bedG.appendChild(svgNode('ellipse', { cx: 0, cy: 2, rx: 24, ry: 20, fill: 'url(#bedPad)', stroke: '#a84732', 'stroke-width': 2 }));
      bedG.appendChild(svgNode('ellipse', { cx: 0, cy: 2, rx: 16, ry: 12, fill: '#fff1eb' }));
      const bedTxt = svgNode('text', {
        x: 0, y: 23, 'text-anchor': 'middle',
        fill: '#7d2817', 'font-size': 13, 'font-weight': 800
      });
      bedTxt.textContent = '床鋪';
      bedG.appendChild(bedTxt);
      itemsLayer.appendChild(bedG);
    }

    // Obstacles X
    OBSTACLES.forEach(key => {
      const [c, r] = key.split(',').map(Number);
      if (r < m.minR || r > m.maxR) return;
      const p = cellCenter(c, r);
      const g = svgNode('g', { transform: `translate(${p.x}, ${p.y})`, filter: 'url(#softShadow)' });
      g.appendChild(svgNode('rect', { x: -21, y: -18, width: 42, height: 40, rx: 7, fill: '#995f22' }));
      g.appendChild(svgNode('rect', { x: -21, y: -22, width: 42, height: 38, rx: 7, fill: 'url(#crateTop)', stroke: '#7d4b16', 'stroke-width': 1.8 }));
      g.appendChild(svgNode('rect', { x: -15, y: -16, width: 30, height: 26, rx: 4, fill: 'none', stroke: '#f3c687', 'stroke-width': 1.5 }));
      const xTxt = svgNode('text', {
        x: 0, y: 4, 'text-anchor': 'middle',
        fill: '#3d1f05', 'font-size': 20, 'font-weight': 900
      });
      xTxt.textContent = 'X';
      g.appendChild(xTxt);
      itemsLayer.appendChild(g);
    });

    // Snacks S
    SNACKS.forEach(key => {
      const [c, r] = key.split(',').map(Number);
      if (r < m.minR || r > m.maxR) return;
      const isEaten = state.eaten.includes(key);
      const p = cellCenter(c, r);
      const g = svgNode('g', {
        transform: `translate(${p.x}, ${p.y})`,
        opacity: isEaten ? '0.28' : '1'
      });
      if (!isEaten) {
        g.appendChild(svgNode('circle', { cx: 0, cy: 0, r: 25, fill: 'url(#snackGlow)' }));
      }
      const fish = svgNode('g', { class: isEaten ? '' : 'fish-bob' });
      fish.appendChild(svgNode('polygon', {
        points: '11,0 20,-8 20,8',
        fill: '#e68a1e', stroke: '#9c5608', 'stroke-width': 1.4
      }));
      fish.appendChild(svgNode('ellipse', {
        cx: -2, cy: 0, rx: 14, ry: 9,
        fill: 'url(#fishGold)', stroke: '#9c5608', 'stroke-width': 1.5
      }));
      fish.appendChild(svgNode('circle', { cx: -9, cy: -2, r: 1.8, fill: '#3b2004' }));
      fish.appendChild(svgNode('circle', { cx: 12, cy: -13, r: 9, fill: '#1f555c', stroke: '#ffffff', 'stroke-width': 1.5 }));
      const sTxt = svgNode('text', {
        x: 12, y: -9, 'text-anchor': 'middle',
        fill: '#ffffff', 'font-size': 12, 'font-weight': 800
      });
      sTxt.textContent = 'S';
      fish.appendChild(sTxt);
      g.appendChild(fish);
      itemsLayer.appendChild(g);
    });
  }

  function renderArgo() {
    argoLayer.innerHTML = '';
    let drawPos = cellCenter(state.pos.c, state.pos.r);

    if (exec.active && exec.mode === 'move') {
      const p1 = cellCenter(exec.fromPos.c, exec.fromPos.r);
      const p2 = cellCenter(exec.toPos.c, exec.toPos.r);
      const t = Math.min(1, exec.timer / 0.5);
      drawPos = {
        x: p1.x + (p2.x - p1.x) * t,
        y: p1.y + (p2.y - p1.y) * t
      };
    } else if (exec.active && exec.mode === 'bump') {
      const p1 = cellCenter(exec.fromPos.c, exec.fromPos.r);
      const p2 = cellCenter(exec.toPos.c, exec.toPos.r);
      const t = Math.min(1, exec.timer / 0.45);
      const bounce = Math.sin(t * Math.PI) * 0.38;
      drawPos = {
        x: p1.x + (p2.x - p1.x) * bounce,
        y: p1.y + (p2.y - p1.y) * bounce
      };
    }

    const angle = DIR_ANGLE[state.facing] || 0;
    const pose = exec.argoPose;
    const scaleY = pose === 'crouch' ? 0.84 : 1;
    const headShiftY = pose === 'bow' ? -5 : 0;

    const rootG = svgNode('g', {
      transform: `translate(${drawPos.x}, ${drawPos.y})`,
      filter: 'url(#softShadow)'
    });

    if (pose === 'sleep') {
      rootG.appendChild(svgNode('ellipse', { cx: 0, cy: 2, rx: 15, ry: 12, fill: '#f59b42', stroke: '#8c4a12', 'stroke-width': 1.8 }));
      rootG.appendChild(svgNode('circle', { cx: -5, cy: -3, r: 9, fill: '#f7a954', stroke: '#8c4a12', 'stroke-width': 1.6 }));
      rootG.appendChild(svgNode('polygon', { points: '-12,-8 -9,-16 -4,-10', fill: '#f59b42', stroke: '#8c4a12', 'stroke-width': 1.4 }));
      rootG.appendChild(svgNode('polygon', { points: '-4,-10 1,-16 3,-8', fill: '#f59b42', stroke: '#8c4a12', 'stroke-width': 1.4 }));
      rootG.appendChild(svgNode('path', { d: 'M-9,-3 Q-7,-1 -5,-3', fill: 'none', stroke: '#3b1e06', 'stroke-width': 1.5 }));
      rootG.appendChild(svgNode('path', { d: 'M-3,-3 Q-1,-1 1,-3', fill: 'none', stroke: '#3b1e06', 'stroke-width': 1.5 }));
      const zzz = svgNode('text', {
        x: 14, y: -14, 'text-anchor': 'middle',
        fill: '#1f555c', 'font-size': 14, 'font-weight': 800
      });
      zzz.textContent = 'Zzz';
      rootG.appendChild(zzz);
      argoLayer.appendChild(rootG);
      return;
    }

    const bodyRot = svgNode('g', { transform: `rotate(${angle}) scale(1, ${scaleY})` });

    bodyRot.appendChild(svgNode('polygon', {
      points: '0,-27 -6,-19 6,-19',
      fill: '#1f555c', opacity: 0.85
    }));

    bodyRot.appendChild(svgNode('path', {
      class: 'argo-tail',
      d: 'M0,14 Q8,22 2,26',
      fill: 'none', stroke: '#c96f1e', 'stroke-width': 4.5, 'stroke-linecap': 'round'
    }));

    bodyRot.appendChild(svgNode('ellipse', {
      cx: 0, cy: 4, rx: 13, ry: 14,
      fill: '#f59b42', stroke: '#8c4a12', 'stroke-width': 1.8
    }));
    bodyRot.appendChild(svgNode('path', {
      d: 'M-8,2 L-3,2 M3,2 L8,2 M-7,8 L-3,8 M3,8 L7,8',
      stroke: '#b85c14', 'stroke-width': 2, 'stroke-linecap': 'round'
    }));

    const headG = svgNode('g', { transform: `translate(0, ${-8 + headShiftY})` });
    headG.appendChild(svgNode('polygon', {
      points: '-11,-4 -12,-15 -3,-9',
      fill: '#f59b42', stroke: '#8c4a12', 'stroke-width': 1.6
    }));
    headG.appendChild(svgNode('polygon', {
      points: '11,-4 12,-15 3,-9',
      fill: '#f59b42', stroke: '#8c4a12', 'stroke-width': 1.6
    }));
    headG.appendChild(svgNode('circle', {
      cx: 0, cy: -2, r: 11,
      fill: '#f8ad5c', stroke: '#8c4a12', 'stroke-width': 1.8
    }));
    headG.appendChild(svgNode('circle', { cx: -4, cy: -6, r: 1.9, fill: '#2b1605' }));
    headG.appendChild(svgNode('circle', { cx: 4, cy: -6, r: 1.9, fill: '#2b1605' }));
    headG.appendChild(svgNode('polygon', { points: '-2,-10 2,-10 0,-12', fill: '#e05a6d' }));

    if (pose === 'lick') {
      headG.appendChild(svgNode('ellipse', {
        cx: 0, cy: -14, rx: 3, ry: 4.5,
        fill: '#ff7a8a', stroke: '#b83b4b', 'stroke-width': 1
      }));
    }

    bodyRot.appendChild(headG);
    rootG.appendChild(bodyRot);

    if (pose === 'bump') {
      const qMark = svgNode('text', {
        x: 0, y: -24, 'text-anchor': 'middle',
        fill: '#d94848', 'font-size': 22, 'font-weight': 900
      });
      qMark.textContent = '？';
      rootG.appendChild(qMark);
    }

    argoLayer.appendChild(rootG);
  }

  function renderFx() {
    fxLayer.innerHTML = '';
    popEffects.forEach(p => {
      const g = svgNode('g', {
        transform: `translate(${p.x}, ${p.y - (1 - p.life) * 16})`,
        opacity: String(Math.max(0, p.life))
      });
      const bg = svgNode('rect', {
        x: -32, y: -15, width: 64, height: 22, rx: 11,
        fill: '#ffffff', stroke: p.color, 'stroke-width': 1.8
      });
      const txt = svgNode('text', {
        x: 0, y: 1, 'text-anchor': 'middle',
        fill: p.color, 'font-size': 13, 'font-weight': 800
      });
      txt.textContent = p.text;
      g.appendChild(bg);
      g.appendChild(txt);
      fxLayer.appendChild(g);
    });
  }

  function renderProgramStrip() {
    progLenEl.textContent = `${state.program.length} / ${MAX_CMD} 格`;
    const slotEls = progSlotsEl.children;
    for (let i = 0; i < MAX_CMD; i++) {
      const el = slotEls[i];
      const dir = state.program[i];
      el.className = 'prog-slot';
      if (dir) {
        el.textContent = DIR_ARROW[dir];
        el.classList.add('has-cmd');
        if (exec.active && exec.idx === i) {
          el.classList.add('is-current');
        } else if (exec.errorIdx === i) {
          el.classList.add('is-error');
        } else if ((exec.active && i < exec.idx) || state.result === 'goal') {
          el.classList.add('is-done');
        }
      } else {
        el.textContent = String(i + 1);
      }
    }
  }

  function renderLoopCard() {
    loopCountEl.textContent = `迴圈做了：${state.loops} 次`;
    loopStepEls.forEach((el, idx) => {
      const lit = exec.active && exec.mode === 'loop' && exec.loopSub === idx;
      el.classList.toggle('is-lit', lit);
    });
  }

  function updateFeedback(text, kind = 'normal') {
    feedbackEl.textContent = text;
    feedbackEl.className = 'msg-feedback';
    if (kind === 'ok') feedbackEl.classList.add('is-ok');
    if (kind === 'err') feedbackEl.classList.add('is-err');
  }

  function renderUI() {
    tabBtns.forEach(btn => {
      const s = Number(btn.dataset.step);
      const active = s === state.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    const soundOn = !ctx || !ctx.audio || ctx.audio.enabled;
    muteBtn.textContent = soundOn ? '🔊' : '🔇';

    const meta = STEP_META[state.step];
    promptEl.textContent = meta.prompt;
    quoteEl.textContent = meta.quote;

    const isStep3 = state.step === 3;
    choiceRowEl.classList.toggle('is-hidden', !isStep3);
    choiceBtns.forEach(btn => {
      const val = Number(btn.dataset.choice);
      btn.classList.toggle('is-selected', state.guess === val);
      btn.disabled = exec.active;
    });

    const lockedBeforeGuess = isStep3 && state.phase === 'guess';
    opGroupEl.classList.toggle('is-hidden', lockedBeforeGuess);
    secRowEl.classList.toggle('is-hidden', lockedBeforeGuess);

    if (!lockedBeforeGuess) {
      arrowPadEl.classList.toggle('is-hidden', isStep3);
      runBtn.classList.toggle('is-hidden', isStep3);
      demoBtn.classList.toggle('is-hidden', !isStep3);
      backspaceBtn.classList.toggle('is-hidden', isStep3);
      hintBtn.classList.toggle('is-hidden', state.step !== 2);

      const busy = exec.active;
      arrowBtns.forEach(btn => {
        btn.disabled = busy || state.program.length >= MAX_CMD || state.result === 'goal';
        btn.classList.toggle('is-on', state.hintDir === btn.dataset.dir);
      });
      runBtn.disabled = busy || state.program.length === 0 || state.result === 'goal';
      demoBtn.disabled = busy;
      backspaceBtn.disabled = busy || state.program.length === 0;
      hintBtn.disabled = busy || state.result === 'goal';
      retryBtn.disabled = busy;
    }

    prevBtn.disabled = state.step === 1 || exec.active;
    nextBtn.disabled = state.step === 3 || exec.active;

    renderLoopCard();
    renderProgramStrip();
    renderItems();
    renderArgo();
    renderFx();
  }

  function resetStepState(stepNum) {
    exec.active = false;
    exec.idx = 0;
    exec.mode = 'move';
    exec.timer = 0;
    exec.loopSub = 0;
    exec.errorIdx = -1;
    exec.argoPose = 'idle';
    popEffects = [];

    state.step = stepNum;
    state.phase = stepNum === 3 ? 'guess' : 'input';
    state.program = [];
    state.pos = { c: START_POS.c, r: START_POS.r };
    state.facing = 'up';
    state.loops = 0;
    state.eaten = [];
    state.result = null;
    state.guess = null;
    state.hintDir = null;

    renderFloorAndGrid();
    updateFeedback(STEP_META[stepNum].defaultFb, 'normal');
    renderUI();
  }

  function addArrow(dir) {
    if (exec.active || state.step === 3 || state.result === 'goal') return;
    if (state.program.length >= MAX_CMD) {
      updateFeedback('程式列已經滿了（最多 14 格）！', 'err');
      return;
    }
    if (state.result && state.result !== 'running') {
      exec.errorIdx = -1;
      state.result = null;
      state.pos = { c: START_POS.c, r: START_POS.r };
      state.facing = 'up';
      state.loops = 0;
      state.eaten = [];
      exec.argoPose = 'idle';
    }
    state.program.push(dir);
    state.hintDir = null;
    const dirIdx = ['up', 'right', 'down', 'left'].indexOf(dir);
    playTone('add', dirIdx);
    updateFeedback(`已加入 ${DIR_ARROW[dir]}，目前共有 ${state.program.length} 道指令。`, 'normal');
    renderUI();
  }

  function removeLastArrow() {
    if (exec.active || state.step === 3 || state.program.length === 0) return;
    state.program.pop();
    state.hintDir = null;
    exec.errorIdx = -1;
    if (state.result && state.result !== 'running') {
      state.result = null;
      state.pos = { c: START_POS.c, r: START_POS.r };
      state.facing = 'up';
      state.loops = 0;
      state.eaten = [];
      exec.argoPose = 'idle';
    }
    playTone('step');
    updateFeedback(state.program.length ? '已刪掉最後一個箭頭。' : STEP_META[state.step].defaultFb, 'normal');
    renderUI();
  }

  function computeHint() {
    if (state.step !== 2 || exec.active || state.result === 'goal') return;
    let c = START_POS.c;
    let r = START_POS.r;
    let facing = 'up';
    for (let i = 0; i < state.program.length; i++) {
      const d = state.program[i];
      if (d === OPPOSITE_DIR[facing]) {
        updateFeedback(`第 ${i + 1} 格倒退了，先按「刪掉最後一個」修改喔！`, 'err');
        return;
      }
      const nc = c + DIR_DELTA[d].dc;
      const nr = r + DIR_DELTA[d].dr;
      if (nc < 0 || nc > 5 || nr < 0 || nr > 5 || OBSTACLES.has(`${nc},${nr}`)) {
        updateFeedback(`第 ${i + 1} 格會撞到東西，先刪掉再試試！`, 'err');
        return;
      }
      c = nc;
      r = nr;
      facing = d;
    }
    if (c === GOAL_POS.c && r === GOAL_POS.r) {
      updateFeedback('路線已經到床上了，按「執行 ▶」出發吧！', 'ok');
      return;
    }
    const queue = [{ c, r, facing, firstDir: null }];
    const visited = new Set([`${c},${r},${facing}`]);
    while (queue.length > 0) {
      const cur = queue.shift();
      for (const d of ['up', 'right', 'down', 'left']) {
        if (d === OPPOSITE_DIR[cur.facing]) continue;
        const nc = cur.c + DIR_DELTA[d].dc;
        const nr = cur.r + DIR_DELTA[d].dr;
        if (nc < 0 || nc > 5 || nr < 0 || nr > 5) continue;
        if (OBSTACLES.has(`${nc},${nr}`)) continue;
        const nextFirst = cur.firstDir || d;
        if (nc === GOAL_POS.c && nr === GOAL_POS.r) {
          state.hintDir = nextFirst;
          updateFeedback(`提示：下一步可以按「${DIR_ARROW[nextFirst]}」！`, 'normal');
          renderUI();
          return;
        }
        const key = `${nc},${nr},${d}`;
        if (!visited.has(key)) {
          visited.add(key);
          queue.push({ c: nc, r: nr, facing: d, firstDir: nextFirst });
        }
      }
    }
    updateFeedback('這裡走不到床鋪，先刪掉幾步換條路吧！', 'err');
  }

  function startExecution(cmdList) {
    if (!cmdList || cmdList.length === 0) {
      updateFeedback('請先按方向箭頭，把指令放進程式列！', 'err');
      return;
    }
    state.program = cmdList.slice(0, MAX_CMD);
    state.pos = { c: START_POS.c, r: START_POS.r };
    state.facing = 'up';
    state.loops = 0;
    state.eaten = [];
    state.result = 'running';
    state.phase = 'running';
    state.hintDir = null;

    exec.active = true;
    exec.idx = 0;
    exec.timer = 0;
    exec.errorIdx = -1;
    exec.loopSub = 0;
    popEffects = [];

    updateFeedback('阿爾戈出發囉！照著箭頭一格一格走……', 'normal');
    beginCurrentInstruction();
    renderUI();
  }

  function beginCurrentInstruction() {
    if (exec.idx >= state.program.length) {
      finishIncomplete();
      return;
    }
    const dir = state.program[exec.idx];
    const minR = state.step === 1 ? 3 : 0;

    if (dir === OPPOSITE_DIR[state.facing]) {
      exec.mode = 'bump';
      exec.timer = 0;
      exec.fromPos = { ...state.pos };
      exec.toPos = {
        c: state.pos.c + DIR_DELTA[dir].dc * 0.4,
        r: state.pos.r + DIR_DELTA[dir].dr * 0.4
      };
      exec.argoPose = 'bump';
      exec.errorIdx = exec.idx;
      state.result = 'backward';
      playTone('bump');
      addPop(state.pos.c, state.pos.r, '不能倒退！', '#d94848');
      return;
    }

    state.facing = dir;
    const nc = state.pos.c + DIR_DELTA[dir].dc;
    const nr = state.pos.r + DIR_DELTA[dir].dr;

    if (nc < 0 || nc > 5 || nr < minR || nr > 5) {
      exec.mode = 'bump';
      exec.timer = 0;
      exec.fromPos = { ...state.pos };
      exec.toPos = { c: nc, r: nr };
      exec.argoPose = 'bump';
      exec.errorIdx = exec.idx;
      state.result = 'outside';
      playTone('bump');
      addPop(state.pos.c, state.pos.r, '撞到牆了！', '#d94848');
      return;
    }

    if (OBSTACLES.has(`${nc},${nr}`)) {
      exec.mode = 'bump';
      exec.timer = 0;
      exec.fromPos = { ...state.pos };
      exec.toPos = { c: nc, r: nr };
      exec.argoPose = 'bump';
      exec.errorIdx = exec.idx;
      state.result = 'hitX';
      playTone('bump');
      addPop(nc, nr, '砰！撞到 X', '#d94848');
      return;
    }

    exec.mode = 'move';
    exec.timer = 0;
    exec.fromPos = { ...state.pos };
    exec.toPos = { c: nc, r: nr };
    exec.argoPose = 'walk';
    playTone('step');
  }

  function completeMoveArrival() {
    state.pos = { ...exec.toPos };
    exec.argoPose = 'idle';
    const key = `${state.pos.c},${state.pos.r}`;

    if (SNACKS.has(key) && !state.eaten.includes(key)) {
      exec.mode = 'loop';
      exec.timer = 0;
      exec.loopSub = 0;
      exec.argoPose = 'crouch';
      playTone('loop', 0);
      addPop(state.pos.c, state.pos.r, '發現點心 S！', '#b86b00');
      renderUI();
      return;
    }

    advanceAfterCell();
  }

  function advanceAfterCell() {
    if (state.step === 1 && state.pos.c === 0 && state.pos.r === 3) {
      exec.active = false;
      exec.argoPose = 'idle';
      state.result = 'goal';
      state.phase = 'done';
      playTone('goal');
      addPop(0, 3, '吃到點心啦！', '#2c7a5b');
      updateFeedback('太棒了，走到第一個點心了！每一個箭頭都是一道指令！', 'ok');
      renderUI();
      return;
    }

    if (state.step >= 2 && state.pos.c === GOAL_POS.c && state.pos.r === GOAL_POS.r) {
      exec.active = false;
      exec.argoPose = 'sleep';
      state.result = 'goal';
      state.phase = 'done';
      playTone('goal');
      addPop(5, 0, '晚安 Zzz', '#2c7a5b');
      if (state.step === 2) {
        updateFeedback('你寫好了阿爾戈的程式！順序完全正確，順利走到床鋪睡覺囉！', 'ok');
      } else {
        const guessPrefix = state.guess === 3 ? '你猜對了！' : `你猜 ${state.guess} 次，實際是 3 次喔！`;
        updateFeedback(`${guessPrefix}迷宮裡有 3 個 S，所以迴圈做了 3 次。四個步驟只寫一次，就能重複做！`, 'ok');
      }
      renderUI();
      return;
    }

    exec.idx += 1;
    if (exec.idx < state.program.length) {
      beginCurrentInstruction();
    } else {
      finishIncomplete();
    }
    renderUI();
  }

  function finishIncomplete() {
    exec.active = false;
    exec.argoPose = 'idle';
    state.result = null;
    state.phase = 'input';
    const targetName = state.step === 1 ? '點心 S' : '床鋪';
    updateFeedback(`指令走完了，還沒到${targetName}喔！再加幾個箭頭試試看。`, 'err');
    renderUI();
  }

  function finishBumpStop() {
    exec.active = false;
    state.phase = 'input';
    if (state.result === 'hitX') {
      updateFeedback('撞到 X 了！看看是哪一個箭頭錯了。', 'err');
    } else if (state.result === 'backward') {
      updateFeedback('阿爾戈不能倒退！看看是哪一個箭頭錯了。', 'err');
    } else if (state.result === 'outside') {
      updateFeedback('走出迷宮外面了！看看是哪一個箭頭錯了。', 'err');
    }
    renderUI();
  }

  function tick(dtMs) {
    const dt = dtMs / 1000;
    let needsRender = false;

    if (popEffects.length > 0) {
      popEffects = popEffects.filter(p => {
        p.life -= dt * 0.9;
        return p.life > 0;
      });
      needsRender = true;
    }

    if (exec.active) {
      exec.timer += dt;
      needsRender = true;

      if (exec.mode === 'move') {
        if (exec.timer >= 0.5) {
          completeMoveArrival();
        }
      } else if (exec.mode === 'bump') {
        if (exec.timer >= 0.48) {
          finishBumpStop();
        }
      } else if (exec.mode === 'loop') {
        const sub = Math.min(3, Math.floor(exec.timer / 0.5));
        if (sub !== exec.loopSub) {
          exec.loopSub = sub;
          const poses = ['crouch', 'bow', 'lick', 'stand'];
          exec.argoPose = poses[sub];
          playTone('loop', sub);
          if (sub === 2) {
            addPop(state.pos.c, state.pos.r, '舔舔！', '#d97706');
          }
        }
        if (exec.timer >= 2.0) {
          const key = `${state.pos.c},${state.pos.r}`;
          if (!state.eaten.includes(key)) {
            state.eaten.push(key);
          }
          state.loops += 1;
          exec.argoPose = 'idle';
          advanceAfterCell();
        }
      }
    }

    if (needsRender) {
      renderLoopCard();
      renderProgramStrip();
      renderItems();
      renderArgo();
      renderFx();
    }
  }

  const sig = ctx && ctx.signal ? { signal: ctx.signal } : undefined;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const s = Number(btn.dataset.step);
      resetStepState(s);
    }, sig);
  });

  muteBtn.addEventListener('click', () => {
    if (ctx && ctx.audio && typeof ctx.audio.setEnabled === 'function') {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      renderUI();
    }
  }, sig);

  arrowBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      addArrow(btn.dataset.dir);
    }, sig);
  });

  runBtn.addEventListener('click', () => {
    startExecution(state.program);
  }, sig);

  demoBtn.addEventListener('click', () => {
    startExecution(DEMO_PATH);
  }, sig);

  backspaceBtn.addEventListener('click', () => {
    removeLastArrow();
  }, sig);

  hintBtn.addEventListener('click', () => {
    computeHint();
  }, sig);

  retryBtn.addEventListener('click', () => {
    const keepGuess = state.guess;
    resetStepState(state.step);
    if (state.step === 3 && keepGuess !== null) {
      state.guess = keepGuess;
      state.phase = 'ready';
      updateFeedback(`你猜 ${keepGuess} 次，按「示範」看看結果吧！`, 'normal');
      renderUI();
    }
  }, sig);

  choiceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (exec.active) return;
      state.guess = Number(btn.dataset.choice);
      state.phase = 'ready';
      playTone('add', 1);
      updateFeedback(`你猜「${state.guess} 次」！現在按「示範」看阿爾戈走一遍。`, 'normal');
      renderUI();
    }, sig);
  });

  prevBtn.addEventListener('click', () => {
    if (state.step > 1) resetStepState(state.step - 1);
  }, sig);

  nextBtn.addEventListener('click', () => {
    if (state.step < 3) resetStepState(state.step + 1);
  }, sig);

  labEl.addEventListener('keydown', (e) => {
    const activeEl = root.activeElement || document.activeElement;
    if (e.key === 'ArrowUp') { e.preventDefault(); addArrow('up'); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); addArrow('right'); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); addArrow('down'); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); addArrow('left'); }
    else if (e.key === 'Backspace') { e.preventDefault(); removeLastArrow(); }
    else if (e.key === 'Enter') {
      if (activeEl && activeEl.tagName === 'BUTTON') return;
      e.preventDefault();
      if (state.step === 3) {
        if (state.guess === null) state.guess = 3;
        state.phase = 'ready';
        startExecution(DEMO_PATH);
      } else {
        startExecution(state.program);
      }
    } else if (e.key === ' ') {
      if (activeEl && activeEl.tagName === 'BUTTON') return;
      e.preventDefault();
      if (state.step === 1) startExecution(['up', 'up']);
      else {
        if (state.step === 3 && state.guess === null) {
          state.guess = 3;
          state.phase = 'ready';
        }
        startExecution(DEMO_PATH);
      }
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      resetStepState(state.step);
    }
  }, sig);

  buildSlots();
  resetStepState(1);

  if (ctx && ctx.shot === 'poster') {
    state.step = 2;
    state.phase = 'running';
    state.program = DEMO_PATH.slice();
    state.pos = { c: 2, r: 2 };
    state.facing = 'up';
    state.loops = 2;
    state.eaten = ['0,3', '2,2'];
    state.result = 'running';
    exec.active = true;
    exec.idx = 4;
    exec.mode = 'loop';
    exec.loopSub = 2;
    exec.argoPose = 'lick';
    popEffects = [{ x: 180, y: 155, text: '舔舔！', color: '#d97706', life: 0.95 }];
    renderFloorAndGrid();
    updateFeedback('阿爾戈吃到點心 S，正在執行點心迴圈！', 'ok');
    renderUI();
  }

  if (ctx && typeof ctx.onTick === 'function') {
    ctx.onTick(tick);
  }

  (window.__labs ||= {})['L3_maze'] = {
    setStep(n) {
      const target = Math.max(1, Math.min(3, Number(n) || 1));
      resetStepState(target);
    },
    setParam(key, value) {
      if (key === 'program' && Array.isArray(value)) {
        const map = { '↑': 'up', '→': 'right', '↓': 'down', '←': 'left', up: 'up', right: 'right', down: 'down', left: 'left' };
        state.program = value.map(v => map[v]).filter(Boolean).slice(0, MAX_CMD);
        renderUI();
      } else if (key === 'guess') {
        state.guess = Number(value);
        if (state.step === 3) state.phase = 'ready';
        renderUI();
      }
    },
    run() {
      if (state.step === 3) {
        if (state.guess === null) {
          state.guess = 3;
          state.phase = 'ready';
        }
        startExecution(DEMO_PATH);
      } else if (state.program.length > 0) {
        startExecution(state.program);
      } else {
        startExecution(state.step === 1 ? ['up', 'up'] : DEMO_PATH);
      }
    },
    state() {
      return {
        step: state.step,
        phase: state.phase,
        program: state.program.slice(),
        pos: { c: state.pos.c, r: state.pos.r },
        facing: state.facing,
        loops: state.loops,
        eaten: state.eaten.slice(),
        result: state.result
      };
    }
  };

  return {
    reset() {
      resetStepState(1);
    },
    destroy() {
      exec.active = false;
      popEffects = [];
    }
  };
}
