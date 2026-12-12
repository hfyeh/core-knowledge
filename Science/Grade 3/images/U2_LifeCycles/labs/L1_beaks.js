export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--sub:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:10px;user-select:none;-webkit-user-select:none}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:6px}.ck-ui-tabs{display:flex;gap:4px;flex-wrap:nowrap;flex:1;min-width:0}.ck-ui-tab{min-height:44px;padding:6px 10px;font-size:15px;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lab.is-narrow .ck-ui-tab{padding:4px 4px;font-size:13px}.ck-ui-icon{min-width:44px;min-height:44px;padding:6px 8px;font-size:18px;flex-shrink:0}.lab-stage-wrap{display:flex;gap:10px;align-items:stretch}.lab-stage-col{flex:1;min-width:0;display:flex;flex-direction:column;gap:8px}.lab-canvas-box{position:relative;width:100%;border:1px solid var(--border);border-radius:14px;overflow:hidden;background:#dff2fb}.lab-canvas{display:block;width:100%;height:auto;touch-action:none;outline:none}.lab-birds{display:flex;gap:6px;width:100%}.lab-birds .ck-ui-op{flex:1;min-width:0;min-height:44px;padding:6px 8px;font-size:14px;display:inline-flex;align-items:center;justify-content:center;gap:5px;white-space:nowrap}.lab.is-narrow .lab-birds{gap:4px}.lab.is-narrow .lab-birds .ck-ui-op{padding:6px 4px;font-size:13px;gap:3px}.lab-beak-ico{width:24px;height:16px;flex-shrink:0}.lab-score{width:215px;flex-shrink:0;background:var(--card);border:1px solid var(--border);border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:8px}.lab-score-title{font-size:15px;font-weight:700;color:var(--primary);display:flex;align-items:center;justify-content:space-between}.lab-score-head{display:grid;grid-template-columns:44px 1fr 1fr 1fr;gap:4px;font-size:13px;font-weight:700;color:var(--sub);text-align:center;padding-bottom:4px;border-bottom:1px solid var(--border)}.lab-score-head span:first-child{text-align:left}.lab-score-rows{display:flex;flex-direction:column;gap:6px}.lab-srow{display:grid;grid-template-columns:44px 1fr 1fr 1fr;gap:4px;align-items:center;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:5px 6px}.lab-srow.is-now{background:var(--primary-soft);border-color:var(--primary)}.lab-srow-lbl{font-size:13px;font-weight:700;color:var(--text);line-height:1.2}.lab-scell{min-height:28px;background:var(--card);border:1px solid var(--border);border-radius:7px;display:flex;align-items:center;justify-content:center;gap:2px;padding:2px;flex-wrap:wrap}.lab-bottom{display:grid;grid-template-columns:1.35fr 1fr;gap:10px;align-items:stretch}.lab-msg-card,.lab-ctrl-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:10px}.lab-msg-card{justify-content:space-between}.lab-ctrl-card{justify-content:space-between}.lab-prompt{font-size:17px;font-weight:700;line-height:1.45;color:var(--text);margin:0}.lab-sub{font-size:15px;line-height:1.45;color:var(--text);margin:0}.lab-quote{font-size:14px;line-height:1.45;color:var(--primary);background:var(--primary-soft);border-left:4px solid var(--primary);padding:8px 10px;border-radius:8px;margin:0}.lab-choices{display:flex;gap:8px;flex-wrap:wrap}.ck-ui-choice{flex:1;min-width:84px;min-height:46px;padding:8px 10px;font-size:15px;display:inline-flex;align-items:center;justify-content:center;gap:6px}.lab-ops,.lab-secs{display:flex;gap:8px;flex-wrap:wrap}.lab-ops .ck-ui-op,.lab-secs .ck-ui-sec{flex:1;min-height:44px;padding:8px 12px;font-size:15px}.ck-ui-nav{display:flex;gap:8px;justify-content:flex-end;margin-top:auto}.ck-ui-prev,.ck-ui-next{min-height:44px;padding:8px 14px;font-size:15px;flex:1}.is-hidden{display:none !important}.lab.is-narrow .lab-stage-wrap{flex-direction:column}.lab.is-narrow .lab-score{width:100%}.lab.is-narrow .lab-bottom{grid-template-columns:1fr}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 堅硬的種子</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 小洞裡的小蟲</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 樹皮深處的幼蟲</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\">🔊</button></div><div class=\"lab-stage-wrap\"><div class=\"lab-stage-col\"><div class=\"lab-canvas-box\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"加拉巴哥群島雀鳥覓食場景，按空白鍵啄下一個食物\"></canvas></div><div class=\"lab-birds\" role=\"group\" aria-label=\"選鳥\"><button type=\"button\" class=\"ck-ui-op is-on\" data-bird=\"thick\"><svg class=\"lab-beak-ico\" viewBox=\"0 0 28 18\" aria-hidden=\"true\"><circle cx=\"6\" cy=\"9\" r=\"5.5\" fill=\"#877666\"/><path d=\"M10 3 Q22 4 25 9 L10 9 Z\" fill=\"#2c2826\"/><path d=\"M10 9 L24 9 Q20 15 10 15 Z\" fill=\"#4f4945\"/></svg><span data-bird-lbl=\"thick\">大地雀（厚喙）</span></button><button type=\"button\" class=\"ck-ui-op\" data-bird=\"pointed\"><svg class=\"lab-beak-ico\" viewBox=\"0 0 28 18\" aria-hidden=\"true\"><circle cx=\"6\" cy=\"9\" r=\"5.5\" fill=\"#877666\"/><path d=\"M11 7 L20 9 L11 11 Z\" fill=\"#3a3532\"/></svg><span data-bird-lbl=\"pointed\">鶯雀（尖喙）</span></button><button type=\"button\" class=\"ck-ui-op\" data-bird=\"long\"><svg class=\"lab-beak-ico\" viewBox=\"0 0 28 18\" aria-hidden=\"true\"><circle cx=\"5\" cy=\"9\" r=\"5\" fill=\"#877666\"/><path d=\"M9 6.5 L22 8.5 L9 10.5 Z\" fill=\"#3a3532\"/><line x1=\"12\" y1=\"9\" x2=\"27\" y2=\"11\" stroke=\"#7c4d25\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg><span data-bird-lbl=\"long\">啄木雀（長喙）</span></button></div></div><aside class=\"lab-score\" aria-label=\"成績列\"><div class=\"lab-score-title\"><span>成績列</span></div><div class=\"lab-score-head\"><span>食物</span><span>厚喙</span><span>尖喙</span><span>長喙</span></div><div class=\"lab-score-rows\" data-score-rows></div></aside></div><div class=\"lab-bottom\"><div class=\"lab-msg-card\"><p class=\"lab-prompt\" data-prompt></p><div class=\"lab-choices\" data-choices><button type=\"button\" class=\"ck-ui-choice\" data-choice=\"thick\"><svg class=\"lab-beak-ico\" viewBox=\"0 0 28 18\" aria-hidden=\"true\"><circle cx=\"6\" cy=\"9\" r=\"5.5\" fill=\"#877666\"/><path d=\"M10 3 Q22 4 25 9 L10 9 Z\" fill=\"#2c2826\"/><path d=\"M10 9 L24 9 Q20 15 10 15 Z\" fill=\"#4f4945\"/></svg><span>厚喙</span></button><button type=\"button\" class=\"ck-ui-choice\" data-choice=\"pointed\"><svg class=\"lab-beak-ico\" viewBox=\"0 0 28 18\" aria-hidden=\"true\"><circle cx=\"6\" cy=\"9\" r=\"5.5\" fill=\"#877666\"/><path d=\"M11 7 L20 9 L11 11 Z\" fill=\"#3a3532\"/></svg><span>尖喙</span></button><button type=\"button\" class=\"ck-ui-choice\" data-choice=\"long\"><svg class=\"lab-beak-ico\" viewBox=\"0 0 28 18\" aria-hidden=\"true\"><circle cx=\"5\" cy=\"9\" r=\"5\" fill=\"#877666\"/><path d=\"M9 6.5 L22 8.5 L9 10.5 Z\" fill=\"#3a3532\"/><line x1=\"12\" y1=\"9\" x2=\"27\" y2=\"11\" stroke=\"#7c4d25\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg><span>長喙</span></button></div><p class=\"lab-sub is-hidden\" data-sub></p><p class=\"lab-quote is-hidden\" data-quote></p></div><div class=\"lab-ctrl-card\"><div class=\"lab-ops is-hidden\" data-ops><button type=\"button\" class=\"ck-ui-op\" data-demo>▶ 示範</button></div><div class=\"lab-secs is-hidden\" data-secs><button type=\"button\" class=\"ck-ui-sec\" data-retry>↺ 再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const labEl = root.querySelector('.lab');
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const tabBtns = [...root.querySelectorAll('.ck-ui-tab')];
  const muteBtn = root.querySelector('[data-mute]');
  const birdsWrap = root.querySelector('.lab-birds');
  const birdBtns = [...root.querySelectorAll('[data-bird]')];
  const birdLbls = {
    thick: root.querySelector('[data-bird-lbl="thick"]'),
    pointed: root.querySelector('[data-bird-lbl="pointed"]'),
    long: root.querySelector('[data-bird-lbl="long"]')
  };
  const scoreRowsEl = root.querySelector('[data-score-rows]');
  const promptEl = root.querySelector('[data-prompt]');
  const choicesEl = root.querySelector('[data-choices]');
  const choiceBtns = [...root.querySelectorAll('[data-choice]')];
  const subEl = root.querySelector('[data-sub]');
  const quoteEl = root.querySelector('[data-quote]');
  const opsEl = root.querySelector('[data-ops]');
  const demoBtn = root.querySelector('[data-demo]');
  const secsEl = root.querySelector('[data-secs]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const reduceMotion = typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  const BIRDS = ['thick', 'pointed', 'long'];
  const BIRD_NAMES = { thick: '厚喙', pointed: '尖喙', long: '長喙' };
  const STEPS = {
    1: {
      fullTab: '① 堅硬的種子',
      shortTab: '① 種子',
      short: '硬種子',
      question: '先猜：哪一種喙最能吃到硬種子？',
      answer: 'thick',
      actHint: '選一隻鳥，點地上的硬種子讓牠啄看看！',
      winText: '厚喙咬得開硬種子！',
      quote: '課本說：「大地雀之所以能夠咬開堅硬的種子，是因為牠擁有如此巨大而強健的喙。」'
    },
    2: {
      fullTab: '② 小洞裡的小蟲',
      shortTab: '② 小蟲',
      short: '小洞蟲',
      question: '先猜：哪一種喙最能抓到小洞裡的蟲？',
      answer: 'pointed',
      actHint: '選一隻鳥，點枯木上的小洞讓牠啄蟲！',
      winText: '尖喙伸得進小洞，抓蟲最快！',
      quote: '課本說：「他發現鶯雀長著小得多的尖喙。這種喙形有助於鶯雀在狹小的洞穴中捕捉昆蟲。」'
    },
    3: {
      fullTab: '③ 樹皮深處的幼蟲',
      shortTab: '③ 幼蟲',
      short: '深處幼蟲',
      question: '先猜：哪一種喙最能吃到樹皮深處的幼蟲？',
      answer: 'long',
      actHint: '選一隻鳥，點樹皮隧道裡的白幼蟲試試看！',
      winText: '長喙加小樹枝，搆得到最深的幼蟲！每一種喙，在自己的環境裡都有優勢。',
      quote: '課本說：「不同種類的雀鳥有著不同種類的喙。但每個物種在各自的環境中都比其他雀鳥更具優勢。」'
    }
  };

  let st = {
    step: 1,
    phase: 'guess',
    bird: 'thick',
    guess: null,
    tries: { thick: 0, pointed: 0, long: 0 },
    eaten: { thick: 0, pointed: 0, long: 0 },
    rows: [
      { step: 1, thick: null, pointed: null, long: null },
      { step: 2, thick: null, pointed: null, long: null },
      { step: 3, thick: null, pointed: null, long: null }
    ]
  };

  let cssW = 540;
  let cssH = 360;
  let isNarrow = false;
  let time = 0;
  let items = [];
  let particles = [];
  let popups = [];
  let demoQueue = [];
  let demoTimer = 0;

  let birdAnim = {
    homeX: 0.24,
    homeY: 0.72,
    x: 0.24,
    y: 0.72,
    tx: 0.24,
    ty: 0.72,
    timer: 0,
    dur: 0.42,
    probePhase: 0,
    probeDepth: 0,
    qTimer: 0,
    stickExt: 0,
    caughtLarva: false
  };

  function playTone(type) {
    const ac = ctx.audio && ctx.audio.context;
    if (!ac || !ctx.audio.enabled) return;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain);
    gain.connect(ac.destination);
    if (type === 'crack') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(90, now + 0.08);
      osc.frequency.setValueAtTime(520, now + 0.09);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.18);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.21);
    } else if (type === 'clack') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.07);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.09);
    } else if (type === 'catch') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.14);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.start(now);
      osc.stop(now + 0.17);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.06);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.start(now);
      osc.stop(now + 0.08);
    }
  }

  function makeItems(step) {
    items = [];
    if (step === 1) {
      const pts = [
        [0.44, 0.79], [0.55, 0.84], [0.66, 0.78],
        [0.76, 0.84], [0.85, 0.78], [0.91, 0.84]
      ];
      pts.forEach((p, idx) => {
        items.push({
          id: idx, x: p[0], y: p[1],
          eaten: false, hits: 0, wobble: 0, peek: 0
        });
      });
    } else if (step === 2) {
      const pts = [
        [0.49, 0.64], [0.57, 0.70], [0.65, 0.62],
        [0.73, 0.69], [0.81, 0.63], [0.89, 0.70]
      ];
      pts.forEach((p, idx) => {
        items.push({
          id: idx, x: p[0], y: p[1],
          eaten: false, hits: 0, wobble: 0, peek: (idx * 1.1) % 6.28
        });
      });
    } else {
      // Three deep winding tunnels on the right cutaway branch cross-section
      const pts = [
        [0.85, 0.56], [0.87, 0.67], [0.84, 0.77]
      ];
      pts.forEach((p, idx) => {
        items.push({
          id: idx, x: p[0], y: p[1],
          eaten: false, hits: 0, wobble: 0, peek: idx * 1.2
        });
      });
    }
  }

  function resetBirdPos() {
    if (st.step === 1) {
      birdAnim.homeX = 0.23;
      birdAnim.homeY = 0.74;
    } else if (st.step === 2) {
      birdAnim.homeX = 0.23;
      birdAnim.homeY = 0.64;
    } else {
      // Bird perches on the branch left of the cutaway face
      birdAnim.homeX = 0.42;
      birdAnim.homeY = 0.54;
    }
    birdAnim.x = birdAnim.homeX;
    birdAnim.y = birdAnim.homeY;
    birdAnim.tx = birdAnim.homeX;
    birdAnim.ty = birdAnim.homeY;
    birdAnim.timer = 0;
    birdAnim.probePhase = 0;
    birdAnim.probeDepth = 0;
    birdAnim.qTimer = 0;
    birdAnim.stickExt = 0;
    birdAnim.caughtLarva = false;
  }

  function spawnParticles(nx, ny, color, count) {
    if (reduceMotion) count = Math.min(count, 2);
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const spd = 40 + Math.random() * 75;
      particles.push({
        x: nx * cssW,
        y: ny * cssH,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        r: 3 + Math.random() * 3,
        color,
        life: 0.45 + Math.random() * 0.2,
        maxLife: 0.65
      });
    }
  }

  function spawnPopup(nx, ny, text, color) {
    popups.push({
      x: Math.max(68, Math.min(cssW - 68, nx * cssW)),
      y: Math.max(36, ny * cssH - 18),
      text,
      color,
      life: 0.85,
      maxLife: 0.85
    });
  }

  function syncRow() {
    const row = st.rows[st.step - 1];
    BIRDS.forEach(b => {
      if (st.tries[b] > 0) {
        row[b] = st.eaten[b];
      }
    });
    const allDone = BIRDS.every(b => st.tries[b] >= 3);
    if (allDone && st.phase === 'act') {
      st.phase = 'result';
    }
  }

  function svgMiniIcon(kind) {
    if (kind === 'seed') {
      return '<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><ellipse cx="8" cy="8" rx="6" ry="4.5" fill="#7c4a27" stroke="#4a2912" stroke-width="1.2"/><path d="M4 8c2.5-1.5 5.5-1.5 8 0" stroke="#b9835a" stroke-width="1" fill="none"/></svg>';
    }
    if (kind === 'bug') {
      return '<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><ellipse cx="8" cy="9" rx="4.5" ry="4" fill="#5da646" stroke="#2f5e21" stroke-width="1.2"/><circle cx="8" cy="4.5" r="2.4" fill="#3b752a"/></svg>';
    }
    if (kind === 'larva') {
      return '<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 12c-1-3 1-7 5-8" stroke="#fff7df" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M5 12c-1-3 1-7 5-8" stroke="#c8ab6e" stroke-width="1.2" stroke-linecap="round" fill="none"/><circle cx="10.5" cy="4" r="1.8" fill="#8b5a2b"/></svg>';
    }
    return '<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="#9aa8aa" stroke-width="2.2" stroke-linecap="round"/></svg>';
  }

  function renderScoreboard() {
    const icons = { 1: 'seed', 2: 'bug', 3: 'larva' };
    scoreRowsEl.innerHTML = st.rows.map(r => {
      const isNow = r.step === st.step;
      const cells = BIRDS.map(b => {
        const val = r[b];
        if (val === null) {
          return '<div class="lab-scell"></div>';
        }
        if (val === 0) {
          return `<div class="lab-scell">${svgMiniIcon('x')}</div>`;
        }
        let str = '';
        for (let i = 0; i < val; i++) str += svgMiniIcon(icons[r.step]);
        return `<div class="lab-scell">${str}</div>`;
      }).join('');
      return `<div class="lab-srow${isNow ? ' is-now' : ''}"><span class="lab-srow-lbl">${STEPS[r.step].short}</span>${cells}</div>`;
    }).join('');
  }

  function renderUI() {
    const info = STEPS[st.step];
    tabBtns.forEach(btn => {
      const s = Number(btn.dataset.step);
      btn.classList.toggle('is-active', s === st.step);
      btn.textContent = isNarrow ? STEPS[s].shortTab : STEPS[s].fullTab;
    });
    birdLbls.thick.textContent = isNarrow ? '大地雀' : '大地雀（厚喙）';
    birdLbls.pointed.textContent = isNarrow ? '鶯雀' : '鶯雀（尖喙）';
    birdLbls.long.textContent = isNarrow ? '啄木雀' : '啄木雀（長喙）';

    birdBtns.forEach(btn => {
      btn.classList.toggle('is-on', btn.dataset.bird === st.bird);
    });
    choiceBtns.forEach(btn => {
      btn.classList.toggle('is-selected', btn.dataset.choice === st.guess);
    });

    const isGuess = st.phase === 'guess';
    birdsWrap.classList.toggle('is-hidden', isGuess);
    choicesEl.classList.toggle('is-hidden', !isGuess);
    opsEl.classList.toggle('is-hidden', isGuess);
    secsEl.classList.toggle('is-hidden', isGuess);

    if (st.phase === 'guess') {
      promptEl.textContent = info.question;
      subEl.classList.add('is-hidden');
      quoteEl.classList.add('is-hidden');
    } else if (st.phase === 'act') {
      const bName = BIRD_NAMES[st.bird];
      const rem = Math.max(0, 3 - st.tries[st.bird]);
      const remTxt = rem > 0 ? `（目前選${bName}，還可以試幾次）` : `（${bName}試完了，換別隻鳥試試看！）`;
      promptEl.textContent = info.actHint;
      subEl.textContent = `你猜的是「${BIRD_NAMES[st.guess]}」。${remTxt}`;
      subEl.classList.remove('is-hidden');
      quoteEl.classList.add('is-hidden');
    } else {
      const right = st.guess === info.answer;
      promptEl.textContent = (right ? '答對了！' : '看看結果：') + info.winText;
      subEl.textContent = `你原本猜「${BIRD_NAMES[st.guess]}」，比較右邊成績列就能發現誰最適合！`;
      subEl.classList.remove('is-hidden');
      quoteEl.textContent = info.quote;
      quoteEl.classList.remove('is-hidden');
    }

    prevBtn.disabled = st.step <= 1;
    nextBtn.disabled = st.step >= 3;
    demoBtn.disabled = demoQueue.length > 0;
    muteBtn.textContent = (ctx.audio && ctx.audio.enabled) ? '🔊' : '🔇';
    renderScoreboard();
  }

  function peckItem(item) {
    if (st.phase === 'guess' || !item || item.eaten) return;
    const b = st.bird;
    if (st.tries[b] >= 3) {
      spawnPopup(birdAnim.x, birdAnim.y - 0.1, '換隻鳥試試！', '#1f555c');
      playTone('tap');
      return;
    }

    birdAnim.timer = birdAnim.dur;
    birdAnim.stickExt = 0;
    birdAnim.caughtLarva = false;
    birdAnim.probePhase = 0;
    birdAnim.probeDepth = 0;

    if (st.step === 1) {
      birdAnim.tx = item.x - 0.13;
      birdAnim.ty = item.y - 0.06;
      st.tries[b] += 1;
      if (b === 'thick') {
        item.eaten = true;
        st.eaten[b] += 1;
        playTone('crack');
        spawnParticles(item.x, item.y, '#a4693d', 9);
        spawnPopup(item.x, item.y, '喀！吃到了', '#2e7d32');
      } else {
        item.wobble = 0.45;
        birdAnim.qTimer = 1.0;
        playTone('clack');
        spawnParticles(item.x, item.y, '#e0d2c0', 4);
        spawnPopup(item.x, item.y, '叩叩！咬不開', '#b25928');
      }
    } else if (st.step === 2) {
      birdAnim.tx = item.x - 0.13;
      birdAnim.ty = item.y - 0.05;
      if (b === 'thick') {
        st.tries[b] += 1;
        item.wobble = 0.35;
        birdAnim.qTimer = 1.0;
        playTone('clack');
        spawnPopup(item.x, item.y, '卡！太粗了', '#b25928');
      } else if (b === 'pointed') {
        st.tries[b] += 1;
        item.eaten = true;
        st.eaten[b] += 1;
        playTone('catch');
        spawnParticles(item.x, item.y, '#7ac75e', 8);
        spawnPopup(item.x, item.y, '啄！抓到了', '#2e7d32');
      } else {
        item.hits += 1;
        if (item.hits < 2) {
          item.wobble = 0.4;
          playTone('tap');
          spawnPopup(item.x, item.y, '差一點！再啄一下', '#1f555c');
        } else {
          st.tries[b] += 1;
          item.eaten = true;
          st.eaten[b] += 1;
          playTone('catch');
          spawnParticles(item.x, item.y, '#7ac75e', 8);
          spawnPopup(item.x, item.y, '啄！終於抓到', '#2e7d32');
        }
      }
    } else {
      // Step 3: Bird stands on branch just left of the cutaway tunnel entrance
      birdAnim.tx = 0.56;
      birdAnim.ty = item.y - 0.03;
      birdAnim.probePhase = 1.0;
      st.tries[b] += 1;
      if (b === 'long') {
        item.eaten = true;
        st.eaten[b] += 1;
        birdAnim.probeDepth = 1.0;
        birdAnim.stickExt = 1;
        birdAnim.caughtLarva = true;
        playTone('catch');
        spawnParticles(item.x, item.y, '#fff5cf', 9);
        spawnPopup(item.x - 0.05, item.y, '勾出來了！', '#2e7d32');
      } else {
        item.wobble = 0.35;
        birdAnim.probeDepth = 0.48;
        birdAnim.qTimer = 1.0;
        playTone('clack');
        spawnPopup(item.x - 0.06, item.y, '只到一半，搆不到！', '#b25928');
      }
    }

    syncRow();
    renderUI();
  }

  function peckNextAvailable() {
    if (st.phase === 'guess') return;
    if (st.tries[st.bird] >= 3) {
      const nextB = BIRDS.find(b => st.tries[b] < 3);
      if (nextB) st.bird = nextB;
    }
    const target = items.find(it => !it.eaten);
    if (target) peckItem(target);
    renderUI();
  }

  function startDemo() {
    if (st.phase === 'guess') {
      st.guess = STEPS[st.step].answer;
      st.phase = 'act';
    }
    demoQueue = [];
    st.tries = { thick: 0, pointed: 0, long: 0 };
    st.eaten = { thick: 0, pointed: 0, long: 0 };
    st.rows[st.step - 1] = { step: st.step, thick: null, pointed: null, long: null };
    makeItems(st.step);
    resetBirdPos();

    // Queue exact pecks needed so each of the 3 birds completes 3 tries
    BIRDS.forEach(b => {
      const pecksPerTry = (st.step === 2 && b === 'long') ? 2 : 1;
      for (let t = 0; t < 3; t++) {
        for (let p = 0; p < pecksPerTry; p++) {
          demoQueue.push(b);
        }
      }
    });
    demoTimer = 0.05;
    renderUI();
  }

  function initStep(stepNum, keepRow) {
    st.step = stepNum;
    demoQueue = [];
    particles = [];
    popups = [];
    st.tries = { thick: 0, pointed: 0, long: 0 };
    st.eaten = { thick: 0, pointed: 0, long: 0 };
    if (!keepRow) {
      st.rows[stepNum - 1] = { step: stepNum, thick: null, pointed: null, long: null };
    }
    st.guess = null;
    st.phase = 'guess';
    st.bird = 'thick';
    makeItems(stepNum);
    resetBirdPos();
    renderUI();
  }

  function retryStep() {
    demoQueue = [];
    particles = [];
    popups = [];
    st.tries = { thick: 0, pointed: 0, long: 0 };
    st.eaten = { thick: 0, pointed: 0, long: 0 };
    st.rows[st.step - 1] = { step: st.step, thick: null, pointed: null, long: null };
    st.phase = 'act';
    makeItems(st.step);
    resetBirdPos();
    renderUI();
  }

  function reset() {
    st.rows = [
      { step: 1, thick: null, pointed: null, long: null },
      { step: 2, thick: null, pointed: null, long: null },
      { step: 3, thick: null, pointed: null, long: null }
    ];
    initStep(1, true);
  }

  function destroy() {
    demoQueue = [];
  }

  // Event bindings
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      initStep(Number(btn.dataset.step), true);
    }, { signal: ctx.signal });
  });

  birdBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (st.phase === 'guess') return;
      st.bird = btn.dataset.bird;
      birdAnim.qTimer = 0;
      birdAnim.stickExt = 0;
      birdAnim.caughtLarva = false;
      birdAnim.probePhase = 0;
      playTone('tap');
      renderUI();
    }, { signal: ctx.signal });
  });

  choiceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      st.guess = btn.dataset.choice;
      st.phase = 'act';
      playTone('tap');
      renderUI();
    }, { signal: ctx.signal });
  });

  demoBtn.addEventListener('click', () => startDemo(), { signal: ctx.signal });
  retryBtn.addEventListener('click', () => retryStep(), { signal: ctx.signal });

  prevBtn.addEventListener('click', () => {
    if (st.step > 1) initStep(st.step - 1, true);
  }, { signal: ctx.signal });

  nextBtn.addEventListener('click', () => {
    if (st.step < 3) initStep(st.step + 1, true);
  }, { signal: ctx.signal });

  muteBtn.addEventListener('click', () => {
    if (ctx.audio) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      renderUI();
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointerdown', e => {
    if (st.phase === 'guess' || demoQueue.length > 0) return;
    const rect = canvas.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    let best = null;
    let bestD = 0.16;
    items.forEach(it => {
      if (it.eaten) return;
      const d = Math.hypot(it.x - nx, it.y - ny);
      if (d < bestD) {
        bestD = d;
        best = it;
      }
    });
    if (best) {
      peckItem(best);
    } else {
      const anyLeft = items.find(it => !it.eaten);
      if (anyLeft && nx > 0.36) peckItem(anyLeft);
    }
  }, { signal: ctx.signal });

  labEl.addEventListener('keydown', e => {
    if (e.key === '1') {
      if (st.phase !== 'guess') { st.bird = 'thick'; renderUI(); }
    } else if (e.key === '2') {
      if (st.phase !== 'guess') { st.bird = 'pointed'; renderUI(); }
    } else if (e.key === '3') {
      if (st.phase !== 'guess') { st.bird = 'long'; renderUI(); }
    } else if (e.key === ' ') {
      e.preventDefault();
      if (st.phase !== 'guess' && demoQueue.length === 0) peckNextAvailable();
    } else if (e.key === 'r' || e.key === 'R') {
      if (st.phase !== 'guess') retryStep();
    }
  }, { signal: ctx.signal });

  const box = root.querySelector('.lab-canvas-box');
  const ro = new ResizeObserver(entries => {
    for (const entry of entries) {
      const fullW = labEl.clientWidth || 600;
      const nextNarrow = fullW < 560;
      if (nextNarrow !== isNarrow) {
        isNarrow = nextNarrow;
        labEl.classList.toggle('is-narrow', isNarrow);
        renderUI();
      }
      const w = Math.max(280, Math.floor(entry.contentRect.width));
      const h = Math.max(240, Math.min(520, Math.round(w * 0.62)));
      cssW = w;
      cssH = h;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.height = h + 'px';
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  });
  ro.observe(labEl);
  ro.observe(box);

  // Drawing helpers
  function drawBackground() {
    const sky = g.createLinearGradient(0, 0, 0, cssH * 0.65);
    sky.addColorStop(0, '#bfe8fb');
    sky.addColorStop(1, '#eaf7fd');
    g.fillStyle = sky;
    g.fillRect(0, 0, cssW, cssH);

    // Sun
    g.fillStyle = 'rgba(255, 241, 178, 0.85)';
    g.beginPath();
    g.arc(cssW * 0.86, cssH * 0.16, 26, 0, Math.PI * 2);
    g.fill();

    // Clouds
    const drift = reduceMotion ? 0 : Math.sin(time * 0.35) * 14;
    g.fillStyle = 'rgba(255,255,255,0.82)';
    [[0.22, 0.17, 22], [0.55, 0.13, 18]].forEach(([cx, cy, r], i) => {
      const x = cssW * cx + drift * (i === 0 ? 1 : -0.7);
      const y = cssH * cy;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.arc(x + r * 0.85, y - 3, r * 0.8, 0, Math.PI * 2);
      g.arc(x + r * 1.6, y + 2, r * 0.7, 0, Math.PI * 2);
      g.fill();
    });

    // Distant Galapagos sea
    const seaY = cssH * 0.48;
    const sea = g.createLinearGradient(0, seaY, 0, seaY + cssH * 0.14);
    sea.addColorStop(0, '#5bb4d8');
    sea.addColorStop(1, '#3b8fb5');
    g.fillStyle = sea;
    g.fillRect(0, seaY, cssW, cssH * 0.14);

    // Distant volcanic islands
    g.fillStyle = '#7e939c';
    g.beginPath();
    g.moveTo(cssW * 0.04, seaY + 4);
    g.quadraticCurveTo(cssW * 0.18, seaY - 34, cssW * 0.34, seaY + 4);
    g.fill();

    g.fillStyle = '#6c828c';
    g.beginPath();
    g.moveTo(cssW * 0.62, seaY + 4);
    g.quadraticCurveTo(cssW * 0.78, seaY - 42, cssW * 0.96, seaY + 4);
    g.fill();

    // Foreground sandy volcanic ground
    const groundY = cssH * 0.58;
    const grd = g.createLinearGradient(0, groundY, 0, cssH);
    grd.addColorStop(0, '#dfd0b4');
    grd.addColorStop(1, '#c5b08d');
    g.fillStyle = grd;
    g.fillRect(0, groundY, cssW, cssH - groundY);

    // Volcanic dark rocks
    g.fillStyle = '#5c5855';
    [
      [0.08, 0.63, 24, 13],
      [0.14, 0.65, 15, 9],
      [0.90, 0.61, 20, 11]
    ].forEach(([rx, ry, rw, rh]) => {
      g.beginPath();
      g.ellipse(cssW * rx, cssH * ry, rw, rh, 0, Math.PI, Math.PI * 2);
      g.fill();
    });

    // Prickly pear cactus
    const cx = cssW * 0.10;
    const cy = cssH * 0.57;
    g.fillStyle = '#5c9c4e';
    g.strokeStyle = '#3b6b31';
    g.lineWidth = 1.5;
    g.beginPath();
    g.roundRect(cx - 7, cy - 38, 14, 40, 7);
    g.fill();
    g.stroke();
    g.beginPath();
    g.ellipse(cx - 12, cy - 26, 8, 12, -0.4, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.beginPath();
    g.ellipse(cx + 12, cy - 20, 8, 11, 0.4, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    // Dry grass tufts swaying
    const sway = reduceMotion ? 0 : Math.sin(time * 2.2) * 3;
    g.strokeStyle = '#b49a52';
    g.lineWidth = 2;
    [[0.34, 0.64], [0.18, 0.88]].forEach(([gx, gy]) => {
      const bx = cssW * gx;
      const by = cssH * gy;
      [-6, 0, 6].forEach(dx => {
        g.beginPath();
        g.moveTo(bx, by);
        g.quadraticCurveTo(bx + dx, by - 10, bx + dx * 1.5 + sway, by - 18);
        g.stroke();
      });
    });
  }

  function drawPlumpLarva(x, y, angle) {
    g.save();
    g.translate(x, y);
    g.rotate(angle);
    // C-shaped plump segmented white grub
    const segs = [
      [-6, 5, 4.4],
      [-7, 0, 4.8],
      [-5, -5, 4.8],
      [0, -7, 4.6],
      [5, -5, 4.2]
    ];
    segs.forEach(([sx, sy, sr]) => {
      g.fillStyle = '#fff9e6';
      g.strokeStyle = '#cbb37a';
      g.lineWidth = 1.2;
      g.beginPath();
      g.arc(sx, sy, sr, 0, Math.PI * 2);
      g.fill();
      g.stroke();
    });
    // Amber head capsule at tip
    g.fillStyle = '#9c5a25';
    g.beginPath();
    g.arc(8, -2, 3.2, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawStageProps() {
    if (st.step === 1) {
      items.forEach(it => {
        if (it.eaten) return;
        const wob = it.wobble > 0 ? Math.sin(it.wobble * 35) * 4 : 0;
        const x = cssW * it.x + wob;
        const y = cssH * it.y;
        g.fillStyle = 'rgba(60,40,20,0.22)';
        g.beginPath();
        g.ellipse(x, y + 8, 15, 5, 0, 0, Math.PI * 2);
        g.fill();

        const sg = g.createRadialGradient(x - 4, y - 4, 2, x, y, 16);
        sg.addColorStop(0, '#a66b3f');
        sg.addColorStop(1, '#5c3317');
        g.fillStyle = sg;
        g.beginPath();
        g.ellipse(x, y, 15, 11, -0.15, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = '#3b1e0b';
        g.lineWidth = 1.5;
        g.stroke();

        g.strokeStyle = 'rgba(235,195,155,0.55)';
        g.lineWidth = 1.2;
        g.beginPath();
        g.moveTo(x - 8, y - 2);
        g.quadraticCurveTo(x, y - 6, x + 8, y - 1);
        g.moveTo(x - 6, y + 3);
        g.quadraticCurveTo(x, y, x + 7, y + 3);
        g.stroke();
      });
    } else if (st.step === 2) {
      const lx = cssW * 0.43;
      const ly = cssH * 0.56;
      const lw = cssW * 0.52;
      const lh = cssH * 0.22;

      g.fillStyle = 'rgba(50,35,20,0.24)';
      g.beginPath();
      g.ellipse(lx + lw * 0.5, ly + lh + 4, lw * 0.5, 10, 0, 0, Math.PI * 2);
      g.fill();

      const lg = g.createLinearGradient(0, ly, 0, ly + lh);
      lg.addColorStop(0, '#9c7856');
      lg.addColorStop(0.5, '#7c5b3d');
      lg.addColorStop(1, '#593e27');
      g.fillStyle = lg;
      g.beginPath();
      g.roundRect(lx, ly, lw, lh, 18);
      g.fill();
      g.strokeStyle = '#47301c';
      g.lineWidth = 2;
      g.stroke();

      g.fillStyle = '#cfa97e';
      g.beginPath();
      g.ellipse(lx + 12, ly + lh * 0.5, 12, lh * 0.46, 0, 0, Math.PI * 2);
      g.fill();
      g.stroke();

      items.forEach(it => {
        const wob = it.wobble > 0 ? Math.sin(it.wobble * 35) * 3 : 0;
        const hx = cssW * it.x + wob;
        const hy = cssH * it.y;
        g.fillStyle = '#26170c';
        g.beginPath();
        g.ellipse(hx, hy, 7, 10, 0, 0, Math.PI * 2);
        g.fill();

        if (!it.eaten) {
          const out = reduceMotion ? 3 : Math.max(0, Math.sin(time * 2.5 + it.peek)) * 5;
          if (out > 0.5) {
            g.fillStyle = '#6ec253';
            g.beginPath();
            g.arc(hx, hy - out * 0.5, 4.5, 0, Math.PI * 2);
            g.fill();
            g.fillStyle = '#1f3436';
            g.beginPath();
            g.arc(hx - 1.5, hy - out * 0.5 - 1, 1, 0, Math.PI * 2);
            g.arc(hx + 1.5, hy - out * 0.5 - 1, 1, 0, Math.PI * 2);
            g.fill();
          }
        }
      });
    } else {
      // Step 3: Horizontal thick branch on right with cutaway cross-section exposing deep tunnels
      const bx = cssW * 0.34;
      const by = cssH * 0.62;
      const bw = cssW * 0.34;
      const bh = cssH * 0.24;

      // Ground shadow under horizontal branch
      g.fillStyle = 'rgba(50,35,20,0.22)';
      g.beginPath();
      g.ellipse(cssW * 0.64, cssH * 0.87, cssW * 0.31, 10, 0, 0, Math.PI * 2);
      g.fill();

      // Left intact bark cylinder where bird perches
      const barkGrad = g.createLinearGradient(0, by, 0, by + bh);
      barkGrad.addColorStop(0, '#7d593a');
      barkGrad.addColorStop(0.5, '#61432a');
      barkGrad.addColorStop(1, '#47301c');
      g.fillStyle = barkGrad;
      g.beginPath();
      g.roundRect(bx, by, bw, bh, [18, 0, 0, 18]);
      g.fill();
      g.strokeStyle = '#3a2514';
      g.lineWidth = 2;
      g.stroke();

      // Bark texture lines
      g.strokeStyle = 'rgba(42, 24, 10, 0.45)';
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(bx + 14, by + bh * 0.32);
      g.lineTo(bx + bw - 18, by + bh * 0.32);
      g.moveTo(bx + 20, by + bh * 0.72);
      g.lineTo(bx + bw - 12, by + bh * 0.72);
      g.stroke();

      // Right front cutaway cross-section exposing deep inner wood & tunnels
      const cx = cssW * 0.65;
      const cy = cssH * 0.49;
      const cw = cssW * 0.31;
      const ch = cssH * 0.37;

      // Outer bark rim of cutaway
      g.fillStyle = '#5c3f26';
      g.beginPath();
      g.roundRect(cx, cy, cw, ch, 20);
      g.fill();
      g.strokeStyle = '#3a2514';
      g.lineWidth = 2;
      g.stroke();

      // Light inner wood face
      g.fillStyle = '#ebd4aa';
      g.beginPath();
      g.roundRect(cx + 8, cy + 8, cw - 16, ch - 16, 14);
      g.fill();

      // Deep winding tunnels from left opening (cx + 8) to deep pocket (it.x)
      items.forEach(it => {
        const wob = it.wobble > 0 ? Math.sin(it.wobble * 35) * 3 : 0;
        const tx = cssW * it.x + wob;
        const ty = cssH * it.y;
        const openX = cx + 8;
        const openY = ty - 6;

        // Tunnel outer wall
        g.strokeStyle = '#9c7147';
        g.lineWidth = 15;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(openX, openY);
        g.bezierCurveTo(openX + cw * 0.25, openY - 12, tx - cw * 0.25, ty + 14, tx, ty);
        g.stroke();

        // Dark deep tunnel interior
        g.strokeStyle = '#4f3319';
        g.lineWidth = 10;
        g.beginPath();
        g.moveTo(openX, openY);
        g.bezierCurveTo(openX + cw * 0.25, openY - 12, tx - cw * 0.25, ty + 14, tx, ty);
        g.stroke();

        // Tunnel entrance notch on left wall
        g.fillStyle = '#36210e';
        g.beginPath();
        g.ellipse(openX, openY, 5, 7, 0, 0, Math.PI * 2);
        g.fill();

        if (!it.eaten) {
          const wiggle = reduceMotion ? 0 : Math.sin(time * 4 + it.peek) * 0.18;
          drawPlumpLarva(tx - 2, ty, wiggle);
        }
      });
    }
  }

  function drawBird() {
    const hop = birdAnim.timer > 0 ? Math.sin((birdAnim.timer / birdAnim.dur) * Math.PI) * 16 : 0;
    const breath = reduceMotion ? 0 : Math.sin(time * 3.2) * 1.6;
    const bx = cssW * birdAnim.x;
    const by = cssH * birdAnim.y - hop + breath;
    const sc = isNarrow ? 1.08 : 1.24;

    g.save();
    g.translate(bx, by);
    g.scale(sc, sc);

    // Ground/branch shadow
    g.fillStyle = 'rgba(40,30,20,0.22)';
    g.beginPath();
    g.ellipse(0, 26 + hop / sc, 21, 6, 0, 0, Math.PI * 2);
    g.fill();

    // Tail
    g.fillStyle = '#6f5f52';
    g.beginPath();
    g.moveTo(-16, 4);
    g.lineTo(-35, -5);
    g.lineTo(-31, 9);
    g.closePath();
    g.fill();

    // Legs
    g.strokeStyle = '#4a3c31';
    g.lineWidth = 2.4;
    g.beginPath();
    g.moveTo(-4, 16);
    g.lineTo(-6, 25);
    g.moveTo(6, 16);
    g.lineTo(8, 25);
    g.stroke();

    // Greyish-brown body (identical across all 3 species)
    const bodyGrad = g.createRadialGradient(-4, -4, 4, 0, 4, 25);
    bodyGrad.addColorStop(0, '#9e8c7a');
    bodyGrad.addColorStop(1, '#6c5c4d');
    g.fillStyle = bodyGrad;
    g.beginPath();
    g.ellipse(0, 4, 22, 16.5, -0.15, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#4a3d31';
    g.lineWidth = 1.6;
    g.stroke();

    // Belly highlight
    g.fillStyle = '#c7b7a5';
    g.beginPath();
    g.ellipse(3, 8, 13.5, 9.5, -0.1, 0, Math.PI * 2);
    g.fill();

    // Wing
    g.fillStyle = '#5c4d40';
    g.beginPath();
    g.ellipse(-3, 4, 12.5, 7.5, -0.25, 0, Math.PI * 2);
    g.fill();

    // Head (leans forward/down when pecking or probing)
    const peckRatio = birdAnim.timer > 0 ? Math.sin((birdAnim.timer / birdAnim.dur) * Math.PI) : 0;
    const nod = st.step === 3 ? peckRatio * 0.22 : peckRatio * 0.45;
    const thrustX = st.step === 3 ? peckRatio * 10 : peckRatio * 4;

    g.save();
    g.translate(13 + thrustX, -8);
    g.rotate(nod);

    g.fillStyle = '#8a7969';
    g.beginPath();
    g.arc(0, 0, 13, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#4a3d31';
    g.lineWidth = 1.6;
    g.stroke();

    // Eye
    const isBlink = !reduceMotion && (time % 4.2 > 4.05);
    g.fillStyle = '#1d1b1a';
    if (isBlink) {
      g.fillRect(1, -3, 5, 1.6);
    } else {
      g.beginPath();
      g.arc(3.5, -2.5, 2.7, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(4.3, -3.3, 1.0, 0, Math.PI * 2);
      g.fill();
    }

    // Exaggerated distinct beaks
    if (st.bird === 'thick') {
      // Huge, thick triangular nutcracker beak
      g.fillStyle = '#2e2a28';
      g.strokeStyle = '#1b1817';
      g.lineWidth = 1.3;
      g.beginPath();
      g.moveTo(8, -11);
      g.quadraticCurveTo(25, -9, 29, 0);
      g.lineTo(8, 1);
      g.closePath();
      g.fill();
      g.stroke();

      g.fillStyle = '#57514d';
      g.beginPath();
      g.moveTo(8, 1);
      g.lineTo(28, 0);
      g.quadraticCurveTo(22, 11, 8, 10);
      g.closePath();
      g.fill();
      g.stroke();
    } else if (st.bird === 'pointed') {
      // Tiny, slender, sharp needle beak
      g.fillStyle = '#3b3532';
      g.strokeStyle = '#1f1c1a';
      g.lineWidth = 1.1;
      g.beginPath();
      g.moveTo(11, -2.6);
      g.lineTo(23, 0);
      g.lineTo(11, 2.6);
      g.closePath();
      g.fill();
      g.stroke();
    } else {
      // Long straight beak + clearly visible twig held in mouth
      g.fillStyle = '#3b3532';
      g.strokeStyle = '#1f1c1a';
      g.lineWidth = 1.2;
      g.beginPath();
      g.moveTo(10, -4.5);
      g.lineTo(33, -0.5);
      g.lineTo(10, 3.5);
      g.closePath();
      g.fill();
      g.stroke();

      // Twig held in beak (extends deep into tunnel during Step 3)
      const reachExtra = birdAnim.stickExt > 0 ? peckRatio * 48 : 0;
      const twigEndX = 52 + reachExtra;
      const twigEndY = 4 + (birdAnim.stickExt > 0 ? peckRatio * 4 : 0);

      g.strokeStyle = '#7c4d25';
      g.lineWidth = 3.4;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(14, 0.5);
      g.lineTo(twigEndX, twigEndY);
      g.stroke();

      // Small side shoot on twig so it unmistakably looks like a tree twig
      g.lineWidth = 2.2;
      g.beginPath();
      g.moveTo(36, 2.5);
      g.lineTo(41, -3);
      g.stroke();

      // Plump white larva hooked on the tip of the twig
      if (birdAnim.caughtLarva) {
        drawPlumpLarva(twigEndX + 2, twigEndY, 0.2);
      }
    }

    g.restore();

    // Question mark bubble when bird fails
    if (birdAnim.qTimer > 0) {
      g.fillStyle = '#ffffff';
      g.strokeStyle = '#1f555c';
      g.lineWidth = 1.5;
      g.beginPath();
      g.arc(16, -33, 11, 0, Math.PI * 2);
      g.fill();
      g.stroke();
      g.fillStyle = '#1f555c';
      g.font = 'bold 15px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('？', 16, -32);
    }

    g.restore();
  }

  function drawEffects() {
    particles.forEach(p => {
      g.globalAlpha = Math.max(0, p.life / p.maxLife);
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
    });
    g.globalAlpha = 1;

    popups.forEach(pop => {
      const alpha = Math.min(1, pop.life / 0.35);
      const scale = 1 + (1 - pop.life / pop.maxLife) * 0.14;
      g.save();
      g.globalAlpha = alpha;
      g.translate(pop.x, pop.y);
      g.scale(scale, scale);
      g.font = 'bold 15px system-ui, "Noto Sans TC", sans-serif';
      const tw = g.measureText(pop.text).width + 16;
      g.fillStyle = 'rgba(255,255,255,0.94)';
      g.strokeStyle = pop.color;
      g.lineWidth = 1.5;
      g.beginPath();
      g.roundRect(-tw * 0.5, -13, tw, 24, 12);
      g.fill();
      g.stroke();
      g.fillStyle = pop.color;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(pop.text, 0, 0);
      g.restore();
    });
  }

  function drawScene() {
    g.clearRect(0, 0, cssW, cssH);
    drawBackground();
    drawStageProps();
    drawBird();
    drawEffects();
  }

  ctx.onTick(dtMs => {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    time += dt;

    if (demoQueue.length > 0) {
      demoTimer -= dt;
      if (demoTimer <= 0) {
        const nextBird = demoQueue.shift();
        st.bird = nextBird;
        const target = items.find(it => !it.eaten);
        if (target) peckItem(target);
        demoTimer = 0.50;
        if (demoQueue.length === 0) {
          syncRow();
          renderUI();
        }
      }
    }

    if (birdAnim.timer > 0) {
      birdAnim.timer = Math.max(0, birdAnim.timer - dt);
      birdAnim.x += (birdAnim.tx - birdAnim.x) * Math.min(1, dt * 14);
      birdAnim.y += (birdAnim.ty - birdAnim.y) * Math.min(1, dt * 14);
    } else {
      birdAnim.x += (birdAnim.homeX - birdAnim.x) * Math.min(1, dt * 7);
      birdAnim.y += (birdAnim.homeY - birdAnim.y) * Math.min(1, dt * 7);
      if (birdAnim.stickExt > 0) {
        birdAnim.stickExt = Math.max(0, birdAnim.stickExt - dt * 1.4);
      }
    }

    if (birdAnim.qTimer > 0) {
      birdAnim.qTimer = Math.max(0, birdAnim.qTimer - dt);
    }

    items.forEach(it => {
      if (it.wobble > 0) it.wobble = Math.max(0, it.wobble - dt);
    });

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 190 * dt;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }

    for (let i = popups.length - 1; i >= 0; i--) {
      const pop = popups[i];
      pop.y -= 22 * dt;
      pop.life -= dt;
      if (pop.life <= 0) popups.splice(i, 1);
    }

    drawScene();
  });

  // Initial setup & poster mode
  initStep(1, true);
  if (ctx.shot === 'poster') {
    st.guess = 'thick';
    st.phase = 'act';
    st.bird = 'thick';
    st.tries = { thick: 2, pointed: 0, long: 0 };
    st.eaten = { thick: 2, pointed: 0, long: 0 };
    st.rows[0] = { step: 1, thick: 2, pointed: null, long: null };
    items[0].eaten = true;
    items[1].eaten = true;
    birdAnim.x = items[2].x - 0.13;
    birdAnim.y = items[2].y - 0.06;
    birdAnim.timer = 0.22;
    spawnPopup(items[2].x, items[2].y, '喀！吃到了', '#2e7d32');
    renderUI();
    drawScene();
  }

  (window.__labs ||= {})['L1_beaks'] = {
    setStep(n) {
      const clamped = Math.max(1, Math.min(3, Number(n) || 1));
      initStep(clamped, true);
    },
    setParam(key, value) {
      if (key === 'bird' && BIRDS.includes(value)) {
        st.bird = value;
        renderUI();
      } else if (key === 'guess' && BIRDS.includes(value)) {
        st.guess = value;
        st.phase = 'act';
        renderUI();
      }
    },
    run() {
      startDemo();
    },
    state() {
      return {
        step: st.step,
        phase: st.phase,
        bird: st.bird,
        tries: { ...st.tries },
        eaten: { ...st.eaten },
        rows: st.rows.map(r => ({ ...r }))
      };
    }
  };

  return { reset, destroy };
}
