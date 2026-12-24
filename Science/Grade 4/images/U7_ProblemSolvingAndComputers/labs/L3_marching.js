export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--accent:#1f555c;--accent-soft:#e6f5f7;--peach:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex-wrap:nowrap;gap:6px;flex:1;min-width:0}.ck-ui-tab{min-height:44px;padding:6px 10px;white-space:nowrap;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}.ck-ui-icon{min-width:44px;min-height:44px;flex-shrink:0}.lab-stage{display:grid;grid-template-columns:1.35fr 1fr;gap:10px;margin-bottom:10px;align-items:stretch}.lab-canvas-wrap{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:4px;display:flex;flex-direction:column;justify-content:center}.lab-canvas{width:100%;display:block;border-radius:10px;touch-action:none;outline:none}.lab-canvas:focus-visible{outline:3px solid var(--accent)}.lab-code{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:8px;min-width:0}.lab-code-hd{display:flex;align-items:center;justify-content:space-between;gap:6px;font-weight:700;font-size:15px}.lab-badge{background:var(--accent-soft);color:var(--accent);padding:3px 9px;border-radius:99px;font-size:13px;font-weight:700}.lab-members{display:flex;gap:6px}.lab-mem-tab{flex:1;min-height:44px;border-radius:10px;border:2px solid var(--border);background:#f8fbfb;font-size:14px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:5px;cursor:pointer;user-select:none}.mem-dot{width:11px;height:11px;border-radius:50%;flex-shrink:0}.lab-mem-tab[data-mem=\"trumpet\"]{border-color:#ffcdd2;color:#b71c1c}.lab-mem-tab[data-mem=\"trumpet\"].is-active{border-color:#e53935;background:#ffebee}.lab-mem-tab[data-mem=\"drum\"]{border-color:#bbdefb;color:#0d47a1}.lab-mem-tab[data-mem=\"drum\"].is-active{border-color:#1e88e5;background:#e3f2fd}.lab-mem-tab[data-mem=\"trombone\"]{border-color:#c8e6c9;color:#1b5e20}.lab-mem-tab[data-mem=\"trombone\"].is-active{border-color:#2e7d32;background:#e8f5e9}.lab-palette{display:flex;flex-wrap:wrap;gap:6px}.blk{min-height:44px;padding:8px 11px;border-radius:10px;color:#fff;font-size:14px;font-weight:700;display:inline-flex;align-items:center;justify-content:space-between;gap:6px;cursor:pointer;user-select:none;box-shadow:0 2px 0 rgba(0,0,0,0.18);transition:transform 0.08s}.blk:active{transform:translateY(1px)}.blk.is-disabled{opacity:0.45;pointer-events:none}.blk-move{background:#2b7de9}.blk-turn{background:#7c4dff}.blk-repeat{background:#ef6c00;flex-direction:column;align-items:stretch}.blk-whistle{background:#2e8b57;border-radius:16px 16px 8px 8px}.blk-readonly{background:#78909c;cursor:default;box-shadow:none;border:2px solid transparent}.lab-prog{flex:1;min-height:150px;max-height:250px;overflow-y:auto;background:#f8fbfb;border:2px dashed var(--border);border-radius:10px;padding:8px;display:flex;flex-direction:column;gap:6px}.lab-prog.is-drum{border-style:solid;border-color:#90caf9;background:#f3f9ff}.lab-prog.is-trombone{border-style:solid;border-color:#a5d6a7;background:#f3fbf4}.lab-prog.is-drum .blk-readonly{border-color:#90caf9}.lab-prog.is-trombone .blk-readonly{border-color:#a5d6a7}.lab-prog-empty{color:var(--muted);font-size:14px;text-align:center;margin:auto;padding:12px 4px}.lab-prog .blk{width:100%}.rep-head{display:flex;align-items:center;justify-content:space-between;gap:6px;width:100%}.rep-ctrl{display:inline-flex;align-items:center;gap:4px}.rep-btn{width:30px;height:30px;border-radius:6px;background:rgba(255,255,255,0.28);display:inline-flex;align-items:center;justify-content:center;font-size:16px;font-weight:900}.rep-body{margin-top:6px;margin-left:12px;padding:6px;border-left:4px solid rgba(255,255,255,0.55);background:rgba(0,0,0,0.12);border-radius:0 8px 8px 0;display:flex;flex-direction:column;gap:5px;min-height:44px}.blk-repeat.is-target{outline:3px solid #1f3436}.rep-hint{font-size:13px;color:rgba(255,255,255,0.9);padding:4px}.lab-bottom{display:grid;grid-template-columns:1.35fr 1fr;gap:10px;margin-bottom:10px}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:8px}.lab-q{font-size:16px;font-weight:700;line-height:1.45}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{min-height:44px;flex:1;min-width:110px;white-space:nowrap}.lab-msg{font-size:15px;line-height:1.5;padding:8px 10px;border-radius:10px;background:var(--accent-soft)}.lab-msg.is-warn{background:#fff3e0;color:#7a3e00}.lab-msg.is-ok{background:#e8f5e9;color:#1b5e20}.lab-quote{font-size:14px;color:var(--muted);border-left:3px solid var(--peach);padding-left:8px;line-height:1.45}.lab-ctrls{display:flex;flex-direction:column;gap:8px;justify-content:center}.lab-ctrl-row{display:flex;gap:8px}.lab-ctrl-row>button{flex:1;min-height:44px;white-space:nowrap}.ck-ui-nav{display:flex;justify-content:flex-end;gap:8px;width:100%}.ck-ui-nav>button{min-height:44px;white-space:nowrap}@media (max-width:559px){.lab-stage,.lab-bottom{grid-template-columns:1fr}}@media (max-width:520px){.lab{padding:8px}.ck-ui-tab{font-size:12px;padding:6px 4px}.blk{font-size:14px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 順序</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 迴圈</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 事件</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"聲音開關\" title=\"聲音開關\">🔊</button></div><div class=\"lab-stage\"><div class=\"lab-canvas-wrap\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"美式足球場樂旗隊排練舞台\"></canvas></div><div class=\"lab-code\"><div class=\"lab-code-hd\"><span>程式碼積木</span><span class=\"lab-badge\" data-count>用了 0 個積木</span></div><div class=\"lab-members\" data-members hidden></div><div class=\"lab-palette\" data-palette></div><div class=\"lab-prog\" data-prog></div></div></div><div class=\"lab-bottom\"><div class=\"lab-card\" data-msg-card></div><div class=\"lab-card lab-ctrls\" data-ctrl-card></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div>";
export function mount(root, ctx) {
  const COLS = 8, ROWS = 6, STEP_MS = 400;
  const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const elTabs = [...root.querySelectorAll('.ck-ui-tab')];
  const elMute = root.querySelector('[data-mute]');
  const elCount = root.querySelector('[data-count]');
  const elMembers = root.querySelector('[data-members]');
  const elPalette = root.querySelector('[data-palette]');
  const elProg = root.querySelector('[data-prog]');
  const elMsg = root.querySelector('[data-msg-card]');
  const elCtrl = root.querySelector('[data-ctrl-card]');
  const elPrev = root.querySelector('[data-prev]');
  const elNext = root.querySelector('[data-next]');

  const STEPS = {
    1: {
      guessQ: '把「向右轉」放在最前面，會走到同一個地方嗎？',
      choices: ['會', '不會'],
      correctChoice: '不會',
      taskHint: '拼出積木，讓小號手往前走 3 格、右轉，再走 2 格到黃色格子！',
      resultText: '順序就是步驟的先後次序，順序不同，走到的地方就不同。',
      quote: '課本說：「當樂隊成員演奏樂器時，他們也依順序行進。」',
      start: { x: 1, y: 1, dir: 0 },
      target: { x: 4, y: 3 },
      demo: [{ type: 'move' }, { type: 'move' }, { type: 'move' }, { type: 'right' }, { type: 'move' }, { type: 'move' }]
    },
    2: {
      guessQ: '用「重複」積木，可以少用幾個積木嗎？',
      choices: ['可以', '不行'],
      correctChoice: '可以',
      taskHint: '黃色目標在正前方 6 格，用「重複」積木讓程式不超過 3 個積木！',
      challengeHint: '小挑戰：讓小號手前後走 4 次，旁邊的老虎毛皮就會跟著左右擺動！',
      resultText: '迴圈就是重複執行的指令。',
      quote: '課本說：「有些樂隊成員前後走動，讓老虎的毛皮看起來像在擺動！」「有些步驟會形成迴圈，也就是不斷重複。」',
      start: { x: 1, y: 2, dir: 0 },
      target: { x: 7, y: 2 },
      challengeStart: { x: 3, y: 2, dir: 0 },
      demo: [{ type: 'repeat', count: 6, body: [{ type: 'move' }] }],
      demoChallenge: [{
        type: 'repeat', count: 4,
        body: [{ type: 'move' }, { type: 'right' }, { type: 'right' }, { type: 'move' }, { type: 'right' }, { type: 'right' }]
      }]
    },
    3: {
      guessQ: '每個人都要學全部的人的步伐嗎？',
      choices: ['要', '只要學自己的'],
      correctChoice: '只要學自己的',
      taskHint: '點「小號手」分頁，加上「當哨聲響起時」和前進積木，再按「吹哨子」拼出 T 字！',
      resultText: '把大表演拆成小事件，每一組只要學自己的；全部事件一起運作，任務就完成了！',
      quote: '課本說：「它被分解或拆解成較小的事件。這些事件標記了我們在哪裡開始、行進和停止。」',
      demo: [{ type: 'when_whistle' }, { type: 'move' }, { type: 'move' }]
    }
  };

  let uid = 1;
  const cloneProg = (list) => list.map(b => ({
    id: uid++,
    type: b.type,
    count: b.count || 2,
    body: b.body ? cloneProg(b.body) : []
  }));

  const countBlocks = (list) => list.reduce((s, b) => s + 1 + (b.type === 'repeat' ? countBlocks(b.body) : 0), 0);

  const flattenOps = (list) => {
    const out = [];
    for (const b of list) {
      if (b.type === 'repeat') {
        for (let i = 0; i < b.count; i++) out.push(...flattenOps(b.body));
      } else if (b.type !== 'when_whistle') {
        out.push(b.type);
      }
    }
    return out;
  };

  let st = {
    step: 1,
    phase: 'guess',
    guess: null,
    challengeMode: false,
    challengeDone: false,
    furPhase: 0,
    activeMember: 'trumpet',
    programs: {
      trumpet: [],
      drum: cloneProg([{ type: 'when_whistle' }, { type: 'move' }, { type: 'move' }]),
      trombone: cloneProg([{ type: 'when_whistle' }, { type: 'move' }, { type: 'move' }])
    },
    selectedRepeatId: null,
    feedback: '',
    feedbackType: '',
    whistle: false,
    members: [],
    footprints: [],
    popups: [],
    particles: [],
    tickT: 0,
    runTimer: 0,
    stepIdx: 0,
    queues: {},
    stepFrom: {},
    stepTo: {},
    cssW: 480,
    cssH: 360
  };

  function tone(freq, dur = 0.08, type = 'triangle', gainVal = 0.08, delay = 0) {
    const ac = ctx.audio && ctx.audio.context;
    if (!ac || !ctx.audio.enabled) return;
    try {
      const t = ac.currentTime + delay;
      const o = ac.createOscillator();
      const gn = ac.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      gn.gain.setValueAtTime(gainVal, t);
      gn.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(gn);
      gn.connect(ac.destination);
      o.start(t);
      o.stop(t + dur);
    } catch (_) {}
  }

  function playWhistle() {
    tone(2750, 0.28, 'sine', 0.07, 0);
    tone(2890, 0.28, 'sine', 0.06, 0.02);
  }

  function playFanfare() {
    [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.16, 'triangle', 0.09, i * 0.09));
  }

  function addPopup(gx, gy, text, color = '#1f3436') {
    st.popups.push({ gx, gy, text, color, age: 0 });
  }

  function addSparkles(gx, gy, color = '#ffd54f') {
    if (reduced) return;
    for (let i = 0; i < 12; i++) {
      const a = (Math.PI * 2 * i) / 12;
      st.particles.push({ gx, gy, vx: Math.cos(a) * 1.6, vy: Math.sin(a) * 1.6, color, age: 0 });
    }
  }

  function makeMembersForStep(step, challengeMode = false) {
    if (step === 1) {
      const s = STEPS[1].start;
      return [{ id: 'trumpet', name: '小號手', color: '#e53935', x: s.x, y: s.y, dir: s.dir, tx: 4, ty: 3, done: false }];
    }
    if (step === 2) {
      const s = challengeMode ? STEPS[2].challengeStart : STEPS[2].start;
      const tx = challengeMode ? s.x : 7, ty = s.y;
      return [{ id: 'trumpet', name: '小號手', color: '#e53935', x: s.x, y: s.y, dir: s.dir, tx, ty, done: false }];
    }
    return [
      { id: 'trumpet', name: '小號手', color: '#e53935', x: 1, y: 1, dir: 0, tx: 3, ty: 1, done: false },
      { id: 'drum', name: '鼓手', color: '#1e88e5', x: 4, y: 4, dir: 3, tx: 4, ty: 2, done: false },
      { id: 'trombone', name: '長號手', color: '#2e7d32', x: 7, y: 1, dir: 2, tx: 5, ty: 1, done: false }
    ];
  }

  function resetPositions(keepPhase = false) {
    st.members = makeMembersForStep(st.step, st.challengeMode);
    st.footprints = [];
    st.whistle = false;
    st.runTimer = 0;
    st.stepIdx = 0;
    st.queues = {};
    st.stepFrom = {};
    st.stepTo = {};
    if (!keepPhase && st.phase !== 'guess') st.phase = 'build';
  }

  function setStep(n, skipGuess = false) {
    st.step = Math.max(1, Math.min(3, n));
    st.guess = skipGuess ? STEPS[st.step].correctChoice : null;
    st.phase = skipGuess ? 'build' : 'guess';
    st.challengeMode = false;
    st.challengeDone = false;
    st.activeMember = 'trumpet';
    st.selectedRepeatId = null;
    st.feedback = '';
    st.feedbackType = '';
    st.programs.trumpet = [];
    st.programs.drum = cloneProg([{ type: 'when_whistle' }, { type: 'move' }, { type: 'move' }]);
    st.programs.trombone = cloneProg([{ type: 'when_whistle' }, { type: 'move' }, { type: 'move' }]);
    resetPositions(true);
    render();
  }

  function currentProg() {
    return st.step === 3 ? st.programs[st.activeMember] : st.programs.trumpet;
  }

  function isEditable() {
    return st.phase !== 'guess' && st.phase !== 'running' && (st.step !== 3 || st.activeMember === 'trumpet');
  }

  function addBlock(type) {
    if (!isEditable()) return;
    const prog = currentProg();
    const blk = { id: uid++, type, count: type === 'repeat' ? (st.challengeMode ? 4 : 6) : 2, body: [] };
    if (type === 'when_whistle') {
      if (prog.some(b => b.type === 'when_whistle')) return;
      prog.unshift(blk);
      st.selectedRepeatId = null;
    } else if (type !== 'repeat' && st.selectedRepeatId) {
      const rep = prog.find(b => b.id === st.selectedRepeatId && b.type === 'repeat');
      if (rep) rep.body.push(blk);
      else { prog.push(blk); st.selectedRepeatId = null; }
    } else {
      prog.push(blk);
      st.selectedRepeatId = type === 'repeat' ? blk.id : null;
    }
    tone(520, 0.06);
    render();
  }

  function removeBlockById(list, id) {
    const idx = list.findIndex(b => b.id === id);
    if (idx >= 0) { list.splice(idx, 1); return true; }
    for (const b of list) {
      if (b.body && removeBlockById(b.body, id)) return true;
    }
    return false;
  }

  function startRun() {
    if (st.phase === 'guess' || st.phase === 'running') return;
    resetPositions(true);
    st.phase = 'running';
    st.feedback = '';
    st.feedbackType = '';

    if (st.step === 3) {
      st.whistle = true;
      playWhistle();
      addPopup(3.5, 0.4, '嗶——！', '#2e8b57');
      for (const m of st.members) {
        const p = st.programs[m.id];
        const hasHat = p.length > 0 && p[0].type === 'when_whistle';
        st.queues[m.id] = hasHat ? flattenOps(p) : [];
      }
      if (!st.programs.trumpet.length || st.programs.trumpet[0].type !== 'when_whistle') {
        st.feedback = '小號手最上面沒有「當哨聲響起時」，聽不到哨聲不會動喔！';
        st.feedbackType = 'warn';
      }
    } else {
      st.queues.trumpet = flattenOps(st.programs.trumpet);
    }

    const maxLen = Math.max(0, ...Object.values(st.queues).map(q => q.length));
    if (maxLen === 0) {
      st.phase = 'build';
      if (!st.feedback) {
        st.feedback = '程式是空的喔！先點左邊的積木排好步驟吧。';
        st.feedbackType = 'warn';
      }
      render();
      return;
    }
    prepareNextTick();
    render();
  }

  function prepareNextTick() {
    st.stepFrom = {};
    st.stepTo = {};
    let anyMoved = false;
    for (const m of st.members) {
      const q = st.queues[m.id] || [];
      st.stepFrom[m.id] = { x: m.x, y: m.y, dir: m.dir };
      if (st.stepIdx >= q.length) {
        st.stepTo[m.id] = { x: m.x, y: m.y, dir: m.dir, oob: false };
        continue;
      }
      anyMoved = true;
      const op = q[st.stepIdx];
      let nx = m.x, ny = m.y, nd = m.dir, oob = false;
      if (op === 'move') {
        nx += DIRS[m.dir][0];
        ny += DIRS[m.dir][1];
        if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) {
          oob = true;
          nx = m.x;
          ny = m.y;
        }
      } else if (op === 'left') {
        nd = (m.dir + 3) % 4;
      } else if (op === 'right') {
        nd = (m.dir + 1) % 4;
      }
      st.stepTo[m.id] = { x: nx, y: ny, dir: nd, oob, op };
    }
    if (!anyMoved) finishRun();
  }

  function finishRun() {
    st.phase = 'build';
    const bCount = countBlocks(st.programs.trumpet);
    const ops = flattenOps(st.programs.trumpet);
    for (const m of st.members) {
      m.done = (m.x === m.tx && m.y === m.ty);
    }

    if (st.step === 1) {
      const m = st.members[0];
      const exactSeq = ops.length === 6 && ops.join(',') === 'move,move,move,right,move,move';
      if (m.done && exactSeq) {
        st.phase = 'done';
        st.feedback = `太棒了！你猜「${st.guess}」${st.guess === '不會' ? '猜對了' : '，結果是不會走到同一格'}！${STEPS[1].resultText}`;
        st.feedbackType = 'ok';
        playFanfare();
        addSparkles(m.x, m.y);
        addPopup(m.x, m.y - 0.4, '成功！', '#1b5e20');
      } else if (m.done) {
        st.feedback = '走到黃色格子了，試試先往前走 3 格、右轉、再往前走 2 格！';
        st.feedbackType = 'warn';
      } else {
        st.feedback = '還沒走到黃色目標格子，檢查一下「順序」再試一次！';
        st.feedbackType = 'warn';
      }
    } else if (st.step === 2) {
      const m = st.members[0];
      if (!st.challengeMode) {
        if (m.done && bCount <= 3) {
          st.challengeDone = false;
          st.phase = 'done';
          st.feedback = `你猜「${st.guess}」${st.guess === '可以' ? '猜對了' : '，其實用重複可以更短'}！只用 ${bCount} 個積木就走到了！${STEPS[2].resultText}`;
          st.feedbackType = 'ok';
          playFanfare();
          addSparkles(m.x, m.y);
          addPopup(m.x, m.y - 0.4, '太省積木了！', '#1b5e20');
        } else if (m.done) {
          st.feedback = '試試用『重複』，讓程式更短！';
          st.feedbackType = 'warn';
        } else {
          st.feedback = '還沒走到正前方 6 格的目標，調調看「重複」次數！';
          st.feedbackType = 'warn';
        }
      } else {
        const hasRepeat = st.programs.trumpet.some(b => b.type === 'repeat' && b.count === 4);
        const visitedAhead = st.footprints.some(f => f.x === 4 && f.y === 2);
        if (hasRepeat && visitedAhead && m.done && ops.length >= 16) {
          st.challengeDone = true;
          st.phase = 'done';
          st.feedback = `小挑戰完成！小號手前後擺動 4 次，老虎毛皮左右擺動起來了！${STEPS[2].resultText}`;
          st.feedbackType = 'ok';
          playFanfare();
          addSparkles(m.x, m.y);
          addPopup(m.x, m.y - 0.4, '老虎毛皮擺動！', '#e65100');
        } else {
          st.feedback = '用「重複 4 次」包住「往前 1、右轉、右轉、往前 1、右轉、右轉」試試看！';
          st.feedbackType = 'warn';
        }
      }
    } else if (st.step === 3) {
      const allDone = st.members.every(m => m.done);
      if (allDone) {
        st.phase = 'done';
        st.feedback = `你猜「${st.guess}」${st.guess === '只要學自己的' ? '猜對了' : '，其實只要學自己的'}！三人一起排出了老虎「T」字！${STEPS[3].resultText}`;
        st.feedbackType = 'ok';
        playFanfare();
        st.members.forEach(m => addSparkles(m.x, m.y));
        addPopup(4, 0.7, 'T 字完成！', '#1b5e20');
      } else if (!st.feedback) {
        st.feedback = '哨聲響了，但還沒排成完整的「T」字，檢查小號手的步數吧！';
        st.feedbackType = 'warn';
      }
    }
    render();
  }

  function runDemo() {
    if (st.phase === 'guess') {
      st.guess = STEPS[st.step].correctChoice;
      st.phase = 'build';
    }
    if (st.step === 3) st.activeMember = 'trumpet';
    const src = (st.step === 2 && st.challengeMode) ? STEPS[2].demoChallenge : STEPS[st.step].demo;
    st.programs.trumpet = cloneProg(src);
    st.selectedRepeatId = null;
    startRun();
  }

  function renderBlocks(list, readonly = false) {
    if (!list.length) {
      return `<div class="lab-prog-empty">${readonly ? '無積木' : '點上方積木加到這裡'}</div>`;
    }
    return list.map(b => {
      if (b.type === 'when_whistle') {
        return `<div role="button" tabindex="0" class="blk ${readonly ? 'blk-readonly' : 'blk-whistle'}" data-del="${b.id}">
          <span>📣 當哨聲響起時</span>${readonly ? '' : '<span>✕</span>'}
        </div>`;
      }
      if (b.type === 'move') {
        return `<div role="button" tabindex="0" class="blk ${readonly ? 'blk-readonly' : 'blk-move'}" data-del="${b.id}">
          <span>⬆️ 往前走 1 步</span>${readonly ? '' : '<span>✕</span>'}
        </div>`;
      }
      if (b.type === 'left' || b.type === 'right') {
        const lbl = b.type === 'left' ? '↪️ 向左轉' : '↩️ 向右轉';
        return `<div role="button" tabindex="0" class="blk ${readonly ? 'blk-readonly' : 'blk-turn'}" data-del="${b.id}">
          <span>${lbl}</span>${readonly ? '' : '<span>✕</span>'}
        </div>`;
      }
      if (b.type === 'repeat') {
        const isSel = !readonly && st.selectedRepeatId === b.id;
        const inner = b.body.length
          ? renderBlocks(b.body, readonly)
          : `<div class="rep-hint">${isSel ? '已選取！點上方積木放進這裡' : '點此框選後再加積木進來'}</div>`;
        return `<div role="button" tabindex="0" class="blk blk-repeat ${readonly ? 'blk-readonly' : ''} ${isSel ? 'is-target' : ''}" data-sel-rep="${b.id}">
          <div class="rep-head">
            <span>🔁 重複 ${b.count} 次</span>
            ${readonly ? '' : `<span class="rep-ctrl">
              <span class="rep-btn" data-rep-delta="-1" data-rep-id="${b.id}">−</span>
              <span class="rep-btn" data-rep-delta="1" data-rep-id="${b.id}">+</span>
              <span class="rep-btn" data-del="${b.id}">✕</span>
            </span>`}
          </div>
          <div class="rep-body">${inner}</div>
        </div>`;
      }
      return '';
    }).join('');
  }

  function render() {
    elTabs.forEach(t => t.classList.toggle('is-active', Number(t.dataset.step) === st.step));
    elMute.textContent = (ctx.audio && ctx.audio.enabled) ? '🔊' : '🔇';
    elPrev.disabled = st.step === 1;
    elNext.disabled = st.step === 3;

    const activeProg = currentProg();
    elCount.textContent = `用了 ${countBlocks(activeProg)} 個積木`;

    if (st.step === 3) {
      elMembers.hidden = false;
      elMembers.innerHTML = [
        ['trumpet', '#e53935', '小號手'],
        ['drum', '#1e88e5', '鼓手'],
        ['trombone', '#2e7d32', '長號手']
      ].map(([id, col, label]) => `<div role="button" tabindex="0" class="lab-mem-tab ${st.activeMember === id ? 'is-active' : ''}" data-mem="${id}"><span class="mem-dot" style="background:${col}"></span>${label}</div>`).join('');
    } else {
      elMembers.hidden = true;
    }

    const dis = !isEditable() ? 'is-disabled' : '';
    const pal = [];
    if (st.step === 3) pal.push(`<div role="button" tabindex="0" class="blk blk-whistle ${dis}" data-add="when_whistle">📣 當哨聲響起時</div>`);
    pal.push(`<div role="button" tabindex="0" class="blk blk-move ${dis}" data-add="move">⬆️ 往前走 1 步</div>`);
    if (st.step !== 3) {
      pal.push(`<div role="button" tabindex="0" class="blk blk-turn ${dis}" data-add="left">↪️ 向左轉</div>`);
      pal.push(`<div role="button" tabindex="0" class="blk blk-turn ${dis}" data-add="right">↩️ 向右轉</div>`);
    }
    if (st.step >= 2) {
      pal.push(`<div role="button" tabindex="0" class="blk blk-repeat ${dis}" data-add="repeat">🔁 重複次數</div>`);
    }
    elPalette.innerHTML = pal.join('');
    elProg.className = 'lab-prog' + (st.step === 3 && st.activeMember !== 'trumpet' ? ` is-${st.activeMember}` : '');
    elProg.innerHTML = renderBlocks(activeProg, !isEditable());

    const cfg = STEPS[st.step];
    let msgHtml = `<div class="lab-q">先猜一猜：${cfg.guessQ}</div><div class="lab-choices">`;
    cfg.choices.forEach(c => {
      msgHtml += `<button type="button" class="ck-ui-choice ${st.guess === c ? 'is-selected' : ''}" data-choice="${c}">${c}</button>`;
    });
    msgHtml += `</div>`;

    if (st.phase !== 'guess') {
      const hint = (st.step === 2 && st.challengeMode) ? cfg.challengeHint : cfg.taskHint;
      msgHtml += `<div class="lab-msg">${hint}</div>`;
    }
    if (st.feedback) {
      msgHtml += `<div class="lab-msg ${st.feedbackType === 'ok' ? 'is-ok' : st.feedbackType === 'warn' ? 'is-warn' : ''}">${st.feedback}</div>`;
    }
    if (st.phase === 'done') {
      msgHtml += `<div class="lab-quote">${cfg.quote}</div>`;
    }
    elMsg.innerHTML = msgHtml;

    if (st.phase === 'guess') {
      elCtrl.innerHTML = `<div class="lab-msg">請先點選左邊的猜測選項，再開始排積木！</div>`;
    } else {
      const runLbl = st.step === 3 ? '📣 吹哨子' : '▶️ 執行';
      let ctrlHtml = `<div class="lab-ctrl-row">
        <button type="button" class="ck-ui-op" data-run ${st.phase === 'running' ? 'disabled' : ''}>${runLbl}</button>
        <button type="button" class="ck-ui-op" data-demo ${st.phase === 'running' ? 'disabled' : ''}>✨ 示範</button>
      </div>
      <div class="lab-ctrl-row">
        <button type="button" class="ck-ui-sec" data-clear ${st.phase === 'running' ? 'disabled' : ''}>清除程式</button>
        <button type="button" class="ck-ui-sec" data-retry ${st.phase === 'running' ? 'disabled' : ''}>再試一次</button>
      </div>`;
      if (st.step === 2 && (st.phase === 'done' || st.challengeMode)) {
        ctrlHtml += `<div class="lab-ctrl-row">
          <button type="button" class="ck-ui-op ${st.challengeMode ? 'is-on' : ''}" data-challenge ${st.phase === 'running' ? 'disabled' : ''}>
            ${st.challengeMode ? '🐯 小挑戰：前後擺動' : '🐯 挑戰老虎毛皮擺動'}
          </button>
        </div>`;
      }
      elCtrl.innerHTML = ctrlHtml;
    }
  }

  function resize() {
    const wrap = canvas.parentElement;
    const w = Math.max(280, Math.floor(wrap.clientWidth - 8));
    // Match 8x6 square-cell aspect ratio (0.75) plus compact sky banner so field fills canvas without large gaps
    const idealH = Math.round(w * 0.78);
    const h = Math.max(255, Math.min(460, idealH));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    st.cssW = w;
    st.cssH = h;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.height = h + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawMember(cx, cy, cell, m, sway) {
    const r = cell * 0.34;
    // Ground shadow
    g.fillStyle = 'rgba(0,0,0,0.24)';
    g.beginPath();
    g.ellipse(cx, cy + r * 0.9, r * 0.95, r * 0.44, 0, 0, Math.PI * 2);
    g.fill();

    g.save();
    g.translate(cx, cy + sway);

    const ang = m.dir * Math.PI / 2;
    g.save();
    g.rotate(ang);

    // Direction arrow on turf
    g.fillStyle = '#fff59d';
    g.beginPath();
    g.moveTo(r * 1.62, 0);
    g.lineTo(r * 1.05, -r * 0.45);
    g.lineTo(r * 1.05, r * 0.45);
    g.closePath();
    g.fill();

    // Bright colored uniform torso/shoulders (wide oval perpendicular to facing direction)
    g.fillStyle = m.color;
    g.strokeStyle = '#ffffff';
    g.lineWidth = 2;
    g.beginPath();
    g.ellipse(0, 0, r * 0.72, r * 1.05, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    // Shoulder epaulettes
    g.fillStyle = '#ffd54f';
    g.beginPath();
    g.arc(0, -r * 0.85, r * 0.2, 0, Math.PI * 2);
    g.arc(0, r * 0.85, r * 0.2, 0, Math.PI * 2);
    g.fill();

    // Distinct instrument per member
    if (m.id === 'drum') {
      // Snare drum strapped in front
      g.fillStyle = '#ffffff';
      g.strokeStyle = '#0d47a1';
      g.lineWidth = 2.2;
      g.beginPath();
      g.arc(r * 0.72, 0, r * 0.46, 0, Math.PI * 2);
      g.fill();
      g.stroke();
      g.strokeStyle = '#ef5350';
      g.lineWidth = 1.5;
      g.beginPath();
      g.arc(r * 0.72, 0, r * 0.28, 0, Math.PI * 2);
      g.stroke();
    } else if (m.id === 'trombone') {
      // Long golden trombone slide extending forward
      g.strokeStyle = '#ffd54f';
      g.lineWidth = Math.max(2.5, r * 0.14);
      g.beginPath();
      g.moveTo(r * 0.35, -r * 0.16);
      g.lineTo(r * 1.48, -r * 0.16);
      g.arc(r * 1.48, 0, r * 0.16, -Math.PI / 2, Math.PI / 2);
      g.lineTo(r * 0.35, r * 0.16);
      g.stroke();
      g.fillStyle = '#ffca28';
      g.beginPath();
      g.moveTo(r * 0.9, -r * 0.16);
      g.lineTo(r * 1.15, -r * 0.38);
      g.lineTo(r * 1.15, r * 0.06);
      g.closePath();
      g.fill();
    } else {
      // Yellow trumpet with flared bell
      g.fillStyle = '#ffd54f';
      g.strokeStyle = '#e65100';
      g.lineWidth = 1.2;
      g.fillRect(r * 0.45, -r * 0.12, r * 0.65, r * 0.24);
      g.beginPath();
      g.moveTo(r * 1.05, 0);
      g.lineTo(r * 1.38, -r * 0.34);
      g.lineTo(r * 1.38, r * 0.34);
      g.closePath();
      g.fill();
      g.stroke();
    }
    g.restore();

    // Compact shako hat + matching colored plume
    g.fillStyle = '#1f3436';
    g.beginPath();
    g.arc(0, 0, r * 0.46, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#ffd54f';
    g.lineWidth = 1.8;
    g.stroke();

    const pBob = Math.sin(st.tickT * 4) * 1.8;
    g.fillStyle = m.color === '#e53935' ? '#fff' : '#ffd54f';
    g.beginPath();
    g.ellipse(-r * 0.12, -r * 0.35 + pBob, r * 0.18, r * 0.36, -0.35, 0, Math.PI * 2);
    g.fill();

    g.restore();
  }

  function drawTigerFur(fx, fy, cell, swayX) {
    // Draw a row of orange-and-black tiger fur stripes above and below the trumpeter's path
    const rows = [1, 3];
    for (const ry of rows) {
      const stripX = fx + 2.15 * cell + swayX;
      const stripY = fy + (ry + 0.16) * cell;
      const stripW = 3.7 * cell;
      const stripH = cell * 0.68;

      g.save();
      g.beginPath();
      g.roundRect(stripX, stripY, stripW, stripH, 10);
      g.fillStyle = '#ff9800';
      g.fill();
      g.lineWidth = 2;
      g.strokeStyle = '#e65100';
      g.stroke();
      g.clip();

      // Tiger black stripes
      g.fillStyle = '#212121';
      for (let i = 0; i < 6; i++) {
        const bx = stripX + (i + 0.45) * (stripW / 6);
        g.beginPath();
        g.moveTo(bx - 6, stripY);
        g.lineTo(bx + 6, stripY);
        g.lineTo(bx + 1, stripY + stripH * 0.65);
        g.closePath();
        g.fill();

        g.beginPath();
        g.moveTo(bx + 12, stripY + stripH);
        g.lineTo(bx + 24, stripY + stripH);
        g.lineTo(bx + 18, stripY + stripH * 0.35);
        g.closePath();
        g.fill();
      }
      g.restore();

      g.fillStyle = '#fff';
      g.strokeStyle = '#3e2723';
      g.lineWidth = 3;
      g.font = `900 ${Math.max(13, Math.round(cell * 0.25))}px system-ui, sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      const label = '🐯 老虎毛皮';
      g.strokeText(label, stripX + stripW / 2, stripY + stripH / 2);
      g.fillText(label, stripX + stripW / 2, stripY + stripH / 2);
    }
  }

  function draw() {
    const w = st.cssW, h = st.cssH;
    g.clearRect(0, 0, w, h);

    // Compact stadium sky header
    const skyH = 20;
    const sky = g.createLinearGradient(0, 0, 0, skyH);
    sky.addColorStop(0, '#cce8f4');
    sky.addColorStop(1, '#e8f5e9');
    g.fillStyle = sky;
    g.fillRect(0, 0, w, skyH);

    g.fillStyle = 'rgba(255,255,255,0.8)';
    for (let i = 0; i < 3; i++) {
      const cx = ((st.tickT * 10 + i * 160) % (w + 80)) - 40;
      g.beginPath();
      g.arc(cx, 10, 8, 0, Math.PI * 2);
      g.arc(cx + 9, 9, 10, 0, Math.PI * 2);
      g.arc(cx + 19, 10, 7, 0, Math.PI * 2);
      g.fill();
    }

    // Maximize 8x6 square-cell football field inside scene card
    const padX = 6, topY = skyH + 4, botPad = 6;
    const cell = Math.min((w - padX * 2) / COLS, (h - topY - botPad) / ROWS);
    const fx = (w - cell * COLS) / 2;
    const fy = topY + (h - topY - botPad - cell * ROWS) / 2;

    for (let c = 0; c < COLS; c++) {
      g.fillStyle = c % 2 === 0 ? '#388e3c' : '#43a047';
      g.fillRect(fx + c * cell, fy, cell, cell * ROWS);
    }

    // Endzone accents
    g.fillStyle = 'rgba(31, 85, 92, 0.25)';
    g.fillRect(fx, fy, cell * 0.22, cell * ROWS);
    g.fillRect(fx + cell * COLS - cell * 0.22, fy, cell * 0.22, cell * ROWS);

    // White yard lines & subtle 8x6 grid
    g.strokeStyle = 'rgba(255,255,255,0.48)';
    g.lineWidth = 1.5;
    for (let c = 0; c <= COLS; c++) {
      g.beginPath();
      g.moveTo(fx + c * cell, fy);
      g.lineTo(fx + c * cell, fy + cell * ROWS);
      g.stroke();
    }
    g.strokeStyle = 'rgba(255,255,255,0.24)';
    g.lineWidth = 1;
    for (let r = 0; r <= ROWS; r++) {
      g.beginPath();
      g.moveTo(fx, fy + r * cell);
      g.lineTo(fx + cell * COLS, fy + r * cell);
      g.stroke();
    }

    // Yard hash marks
    g.fillStyle = 'rgba(255,255,255,0.6)';
    for (let c = 1; c < COLS; c++) {
      g.fillRect(fx + c * cell - 3, fy + cell * 2 - 1, 6, 2);
      g.fillRect(fx + c * cell - 3, fy + cell * 4 - 1, 6, 2);
    }

    // Step 2 Challenge: swaying tiger fur stripes alongside trumpeter
    if (st.step === 2 && st.challengeMode) {
      const m0 = st.members[0];
      let curX = m0 ? m0.x : 3;
      if (st.phase === 'running' && m0 && st.stepFrom[m0.id] && st.stepTo[m0.id]) {
        const progT = Math.min(1, st.runTimer / STEP_MS);
        curX = st.stepFrom[m0.id].x + (st.stepTo[m0.id].x - st.stepFrom[m0.id].x) * progT;
      }
      const moveSway = (curX - 3) * cell * 0.45;
      const idleSway = st.challengeDone ? Math.sin(st.tickT * 5) * cell * 0.24 : 0;
      drawTigerFur(fx, fy, cell, moveSway + idleSway);
    }

    // Step 3 "T" guide outline
    if (st.step === 3) {
      g.strokeStyle = 'rgba(255, 241, 118, 0.55)';
      g.lineWidth = 3;
      g.strokeRect(fx + 3 * cell + 3, fy + 1 * cell + 3, cell * 3 - 6, cell - 6);
      g.strokeRect(fx + 4 * cell + 3, fy + 2 * cell + 3, cell - 6, cell - 6);
    }

    // Yellow target cells
    for (const m of st.members) {
      const tx = fx + m.tx * cell, ty = fy + m.ty * cell;
      g.fillStyle = 'rgba(255, 245, 157, 0.72)';
      g.fillRect(tx + 2, ty + 2, cell - 4, cell - 4);
      g.strokeStyle = '#fbc02d';
      g.lineWidth = 2;
      g.strokeRect(tx + 2, ty + 2, cell - 4, cell - 4);

      g.fillStyle = '#5d4037';
      g.font = `700 ${Math.max(13, Math.round(cell * 0.25))}px system-ui, sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('目標', tx + cell / 2, ty + cell / 2);
    }

    // Footprints
    for (const fp of st.footprints) {
      const px = fx + (fp.x + 0.5) * cell;
      const py = fy + (fp.y + 0.5) * cell;
      g.fillStyle = 'rgba(255, 255, 255, 0.42)';
      g.beginPath();
      g.ellipse(px - 4, py - 2, 3, 5, 0.2, 0, Math.PI * 2);
      g.ellipse(px + 4, py + 3, 3, 5, 0.2, 0, Math.PI * 2);
      g.fill();
    }

    // Band members
    const progT = st.phase === 'running' ? Math.min(1, st.runTimer / STEP_MS) : 1;
    const sway = Math.sin(st.tickT * 3) * 1.5;
    for (const m of st.members) {
      let gx = m.x, gy = m.y;
      if (st.phase === 'running' && st.stepFrom[m.id] && st.stepTo[m.id]) {
        const f = st.stepFrom[m.id], t = st.stepTo[m.id];
        gx = f.x + (t.x - f.x) * progT;
        gy = f.y + (t.y - f.y) * progT;
      }
      drawMember(fx + (gx + 0.5) * cell, fy + (gy + 0.5) * cell, cell, m, sway);
    }

    // Particles
    for (const p of st.particles) {
      const px = fx + (p.gx + 0.5 + p.vx * p.age) * cell;
      const py = fy + (p.gy + 0.5 + p.vy * p.age) * cell;
      g.globalAlpha = Math.max(0, 1 - p.age);
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(px, py, 4, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;

    // Onomatopoeia popups
    for (const pop of st.popups) {
      const px = fx + (pop.gx + 0.5) * cell;
      const py = fy + (pop.gy + 0.3 - pop.age * 0.4) * cell;
      g.globalAlpha = Math.max(0, 1 - pop.age);
      g.fillStyle = '#fff';
      g.strokeStyle = pop.color;
      g.lineWidth = 3;
      g.font = `900 ${Math.max(15, Math.round(cell * 0.34))}px system-ui, sans-serif`;
      g.textAlign = 'center';
      g.strokeText(pop.text, px, py);
      g.fillText(pop.text, px, py);
    }
    g.globalAlpha = 1;
  }

  ctx.onTick((dt) => {
    const sec = dt / 1000;
    st.tickT += sec;
    st.popups = st.popups.filter(p => (p.age += sec * 1.1) < 1);
    st.particles = st.particles.filter(p => (p.age += sec * 1.4) < 1);

    if (st.phase === 'running') {
      st.runTimer += dt;
      if (st.runTimer >= STEP_MS) {
        st.runTimer = 0;
        let hitOob = false;
        for (const m of st.members) {
          const t = st.stepTo[m.id];
          if (!t) continue;
          if (t.oob) {
            hitOob = true;
            addPopup(m.x, m.y - 0.3, '哎呀！出界了', '#b71c1c');
          } else if (t.op) {
            if (t.op === 'move') {
              st.footprints.push({ x: m.x, y: m.y });
              tone(330, 0.05, 'sine', 0.05);
            } else {
              tone(440, 0.05, 'triangle', 0.05);
            }
            m.x = t.x;
            m.y = t.y;
            m.dir = t.dir;
          }
        }
        if (hitOob) {
          tone(140, 0.22, 'sawtooth', 0.09);
          st.phase = 'build';
          st.feedback = '撞出球場邊線了！調整步驟後按「再試一次」。';
          st.feedbackType = 'warn';
          render();
        } else {
          st.stepIdx++;
          prepareNextTick();
        }
      }
    }
    draw();
  });

  // Event delegation
  root.addEventListener('click', (e) => {
    const t = e.target.closest('[data-step],[data-mute],[data-prev],[data-next],[data-choice],[data-add],[data-del],[data-sel-rep],[data-rep-delta],[data-mem],[data-run],[data-demo],[data-clear],[data-retry],[data-challenge]');
    if (!t) return;
    if (t.dataset.step) return setStep(Number(t.dataset.step));
    if (t.hasAttribute('data-mute')) {
      if (ctx.audio) ctx.audio.setEnabled(!ctx.audio.enabled);
      return render();
    }
    if (t.hasAttribute('data-prev')) return setStep(st.step - 1);
    if (t.hasAttribute('data-next')) return setStep(st.step + 1);
    if (t.dataset.choice) {
      st.guess = t.dataset.choice;
      if (st.phase === 'guess') st.phase = 'build';
      tone(600, 0.06);
      return render();
    }
    if (t.dataset.mem) {
      st.activeMember = t.dataset.mem;
      st.selectedRepeatId = null;
      return render();
    }
    if (t.dataset.add) return addBlock(t.dataset.add);
    if (t.dataset.repDelta) {
      if (!isEditable()) return;
      const rep = currentProg().find(b => b.id === Number(t.dataset.repId));
      if (rep) rep.count = Math.max(2, Math.min(8, rep.count + Number(t.dataset.repDelta)));
      tone(560, 0.05);
      return render();
    }
    if (t.dataset.del) {
      if (!isEditable()) return;
      const id = Number(t.dataset.del);
      removeBlockById(currentProg(), id);
      if (st.selectedRepeatId === id) st.selectedRepeatId = null;
      tone(320, 0.05);
      return render();
    }
    if (t.dataset.selRep) {
      if (!isEditable()) return;
      const id = Number(t.dataset.selRep);
      st.selectedRepeatId = (st.selectedRepeatId === id) ? null : id;
      return render();
    }
    if (t.hasAttribute('data-run')) return startRun();
    if (t.hasAttribute('data-demo')) return runDemo();
    if (t.hasAttribute('data-clear')) {
      if (!isEditable()) return;
      currentProg().length = 0;
      st.selectedRepeatId = null;
      st.challengeDone = false;
      resetPositions();
      st.feedback = '';
      return render();
    }
    if (t.hasAttribute('data-retry')) {
      st.challengeDone = false;
      resetPositions();
      st.feedback = '';
      return render();
    }
    if (t.hasAttribute('data-challenge')) {
      st.challengeMode = !st.challengeMode;
      st.challengeDone = false;
      st.programs.trumpet = [];
      st.selectedRepeatId = null;
      st.feedback = '';
      resetPositions();
      return render();
    }
  }, { signal: ctx.signal });

  // Keyboard shortcuts
  root.addEventListener('keydown', (e) => {
    if (st.phase === 'guess' || st.phase === 'running') return;
    if (e.key === 'ArrowUp') { e.preventDefault(); addBlock('move'); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); addBlock('left'); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); addBlock('right'); }
    else if (e.key === 'l' || e.key === 'L') { if (st.step >= 2) { e.preventDefault(); addBlock('repeat'); } }
    else if (e.key === 'Backspace') {
      if (!isEditable()) return;
      const p = currentProg();
      if (p.length) { p.pop(); render(); }
    } else if (e.key === 'Enter') { e.preventDefault(); startRun(); }
    else if (e.key === 'r' || e.key === 'R') { e.preventDefault(); st.challengeDone = false; resetPositions(); st.feedback = ''; render(); }
  }, { signal: ctx.signal });

  const ro = new ResizeObserver(() => { resize(); draw(); });
  ro.observe(canvas.parentElement);

  setStep(1, ctx.shot === 'poster');
  if (ctx.shot === 'poster') {
    st.programs.trumpet = cloneProg([{ type: 'move' }, { type: 'move' }, { type: 'move' }, { type: 'right' }, { type: 'move' }]);
    st.members[0].x = 4;
    st.members[0].y = 2;
    st.members[0].dir = 1;
    st.footprints = [{ x: 1, y: 1 }, { x: 2, y: 1 }, { x: 3, y: 1 }, { x: 4, y: 1 }];
    render();
  }
  resize();
  draw();

  function state() {
    const m0 = st.members[0] || { x: 0, y: 0, dir: 0 };
    const prog = currentProg();
    return {
      step: st.step,
      phase: st.phase,
      program: prog.map(b => b.type === 'repeat' ? { type: 'repeat', count: b.count, body: b.body.map(x => x.type) } : b.type),
      blocks: countBlocks(prog),
      pos: { x: m0.x, y: m0.y, dir: m0.dir },
      reached: st.step === 3 ? st.members.every(m => m.done) : Boolean(m0.done && st.phase === 'done'),
      members: st.members.map(m => ({ id: m.id, x: m.x, y: m.y, done: Boolean(m.done) })),
      whistle: st.whistle
    };
  }

  (window.__labs ||= {})['L3_marching'] = {
    setStep: (n) => setStep(n),
    setParam: (k, v) => {
      if (k === 'phase') { st.phase = v; if (v !== 'guess' && !st.guess) st.guess = STEPS[st.step].correctChoice; }
      else if (k === 'challengeMode') { st.challengeMode = Boolean(v); st.challengeDone = false; resetPositions(); }
      else if (k === 'program') { st.programs.trumpet = cloneProg(v); }
      render();
    },
    run: () => runDemo(),
    state
  };

  return {
    reset: () => setStep(1, false),
    destroy: () => { ro.disconnect(); }
  };
}
