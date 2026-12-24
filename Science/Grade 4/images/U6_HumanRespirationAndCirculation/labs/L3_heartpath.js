export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;max-width:820px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex:1;min-width:0;gap:6px}.ck-ui-tab{flex:1;min-width:0;min-height:44px;padding:0 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:inline-flex;align-items:center;justify-content:center}.ck-ui-icon{flex:0 0 44px;width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;border-radius:var(--radius);overflow:hidden;border:1px solid var(--border);background:#fbfdfd;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-canvas:focus-visible{outline:3px solid var(--primary);outline-offset:-3px}.lab-zones{position:absolute;inset:0;pointer-events:none}.lab-zone{position:absolute;min-width:44px;min-height:44px;border-radius:12px;cursor:pointer;pointer-events:auto;outline:none;background:transparent}.lab-zone:focus-visible{outline:3px solid #1f555c;box-shadow:0 0 0 5px rgba(230,245,247,0.9)}.lab-zone[aria-disabled=\"true\"]{cursor:default}.lab-lower{display:grid;grid-template-columns:1.35fr 1fr;gap:10px;margin-bottom:10px}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px 14px;display:flex;flex-direction:column;justify-content:center;gap:8px}.lab-q{margin:0;font-size:16px;font-weight:700;line-height:1.45;color:var(--text)}.lab-sub{margin:0;font-size:14px;line-height:1.5;color:var(--muted)}.lab-res{margin:0;font-size:15px;font-weight:700;line-height:1.5;color:var(--primary)}.lab-book{margin:0;padding:8px 10px;border-radius:10px;background:var(--primary-soft);font-size:14px;line-height:1.5;color:var(--text)}.ck-ui-choices{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{flex:1 1 auto;min-width:88px;min-height:44px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center}.lab-ops{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-op,.ck-ui-sec{flex:1 1 auto;min-width:92px;min-height:44px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center}.lab-ctrl-hint{margin:0;font-size:13px;color:var(--muted);line-height:1.4}.ck-ui-nav{display:flex;justify-content:flex-end;align-items:center;gap:8px;width:100%}.ck-ui-prev,.ck-ui-next{min-height:44px;min-width:108px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center}.lab.is-narrow .lab-lower{grid-template-columns:1fr}.lab.is-narrow .ck-ui-tab{font-size:12px;padding:0 4px}@media (max-width:559px){.lab-lower{grid-template-columns:1fr}}@media (max-width:520px){.lab{padding:8px}.ck-ui-tabs{gap:5px}.ck-ui-tab{font-size:12px;padding:0 4px}.ck-ui-choices{flex-wrap:nowrap}.ck-ui-choice{min-width:0}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 回到心臟</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 去肺換氣</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 送到全身</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"4\">④ 瓣膜工作</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"聲音開關\" title=\"聲音開關\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"心臟血液循環互動圖，可用 Tab 鍵選擇腔室或肺，按 Enter 鍵收縮\"></canvas><div class=\"lab-zones\"><div class=\"lab-zone\" role=\"button\" tabindex=\"0\" data-zone=\"RA\" aria-label=\"右心房\"></div><div class=\"lab-zone\" role=\"button\" tabindex=\"0\" data-zone=\"RV\" aria-label=\"右心室\"></div><div class=\"lab-zone\" role=\"button\" tabindex=\"0\" data-zone=\"lungs\" aria-label=\"肺\"></div><div class=\"lab-zone\" role=\"button\" tabindex=\"0\" data-zone=\"LA\" aria-label=\"左心房\"></div><div class=\"lab-zone\" role=\"button\" tabindex=\"0\" data-zone=\"LV\" aria-label=\"左心室\"></div></div></div><div class=\"lab-lower\"><div class=\"lab-card\" data-msg-card></div><div class=\"lab-card\" data-ctrl-card></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div>";
export function mount(root, ctx) {
  const lab = root.querySelector('.lab');
  const stage = root.querySelector('.lab-stage');
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const msgCard = root.querySelector('[data-msg-card]');
  const ctrlCard = root.querySelector('[data-ctrl-card]');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  const zoneEls = Array.from(root.querySelectorAll('.lab-zone'));

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STEPS = {
    1: {
      title: '① 回到心臟',
      shortTitle: '①回心',
      question: '血液會先進入哪一個腔室？',
      choices: ['右心房', '左心房', '左心室'],
      answer: '右心房',
      actHint: '點一點「右心房」，讓血液進來！',
      result: '血液先進入右心房，這時它含氧量低、二氧化碳多。',
      book: '課本說：「血液進入心臟的第一個腔室，稱為右心房。」'
    },
    2: {
      title: '② 去肺換氣',
      shortTitle: '②換氣',
      question: '右心室收縮時，血液會被送到哪裡？',
      choices: ['肺', '全身'],
      answer: '肺',
      actHint: '依序點：右心房 → 右心室 → 肺。',
      result: '右心室把血送到肺，在肺裡放出二氧化碳、拿到氧氣，血變成鮮紅色！',
      book: '課本說：「當血液穿過肺部時，排出二氧化碳並吸收氧氣。」'
    },
    3: {
      title: '③ 送到全身',
      shortTitle: '③全身',
      question: '拿到氧氣的血回到心臟後，最後從哪裡出去？',
      choices: ['主動脈', '腔靜脈'],
      answer: '主動脈',
      actHint: '依序點：左心房 → 左心室，把血推進主動脈！',
      result: '左心室把含氧多的血推進主動脈，送到全身。',
      book: '課本說：「左心室將富含氧氣的血液透過瓣膜推向主動脈。」'
    },
    4: {
      title: '④ 瓣膜工作',
      shortTitle: '④瓣膜',
      question: '如果瓣膜不見了，腔室收縮時血會？',
      choices: ['只往前走', '有些往回跑'],
      answer: '有些往回跑',
      actHint: '切換「有瓣膜／沒有瓣膜」，再點「右心室」比比看！',
      result: '瓣膜像單向門，讓血只能往前走，不會倒流。',
      book: '課本說：「心臟中的瓣膜只允許血液朝單一方向流動。它們能防止血液倒流。」'
    }
  };

  const STATIONS = [
    { id: 'RA', num: '①', label: '①右心房' },
    { id: 'RV', num: '②', label: '②右心室' },
    { id: 'lungs', num: '③', label: '③肺' },
    { id: 'LA', num: '④', label: '④左心房' },
    { id: 'LV', num: '⑤', label: '⑤左心室' },
    { id: 'aorta', num: '⑥', label: '⑥主動脈' }
  ];

  const st = {
    step: 1,
    phase: 'guess',
    at: 'body',
    oxygenated: false,
    valves: true,
    backflow: false,
    laps: 0,
    visited: []
  };

  let guessChoice = null;
  let noticeText = '';
  let noticeTimer = 0;
  let triedWithValve = false;
  let triedWithoutValve = false;
  let autoDemoQueue = [];
  let autoDemoDelay = 0;

  let cssW = 640;
  let cssH = 460;
  let layout = {};
  let time = 0;

  const squeeze = { RA: 0, RV: 0, lungs: 0, LA: 0, LV: 0 };
  const valveOpen = { tricuspid: 0, pulmonary: 0, mitral: 0, aortic: 0 };
  const particles = [];
  const popups = [];

  const cells = Array.from({ length: 7 }, (_, i) => ({
    idx: i,
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,
    oxFrac: 0,
    backflowCell: false
  }));

  function addVisited(id) {
    if (id && !st.visited.includes(id)) st.visited.push(id);
  }

  function playTone(type) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain);
    gain.connect(ac.destination);

    if (type === 'beat') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(65, now + 0.16);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.19);
    } else if (type === 'valve') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.08);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === 'breath') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(560, now + 0.25);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (type === 'wrong') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.linearRampToValueAtTime(145, now + 0.16);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.19);
    } else if (type === 'backflow') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.linearRampToValueAtTime(130, now + 0.24);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      osc.start(now);
      osc.stop(now + 0.27);
    }
  }

  function spawnPopup(x, y, text, color = '#1f555c') {
    if (reducedMotion) return;
    popups.push({ x, y, text, color, life: 1.0 });
  }

  function spawnGasParticles(lx, ly) {
    if (reducedMotion) return;
    for (let i = 0; i < 6; i++) {
      particles.push({
        x: lx + (Math.random() - 0.5) * 40,
        y: ly + (Math.random() - 0.5) * 16,
        vx: (Math.random() - 0.5) * 16,
        vy: -24 - Math.random() * 14,
        r: 6.5 + Math.random() * 2.5,
        type: 'CO2',
        life: 1.05
      });
      particles.push({
        x: lx + (Math.random() - 0.5) * 48,
        y: ly - 30 - Math.random() * 14,
        vx: (Math.random() - 0.5) * 12,
        vy: 24 + Math.random() * 14,
        r: 6 + Math.random() * 2.5,
        type: 'O2',
        life: 1.05
      });
    }
  }

  function spawnSparkles(x, y, color) {
    if (reducedMotion) return;
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8;
      particles.push({
        x,
        y,
        vx: Math.cos(a) * 42,
        vy: Math.sin(a) * 42,
        r: 4,
        type: 'spark',
        color,
        life: 0.65
      });
    }
  }

  function updateTabLabels() {
    const narrowTabs = cssW < 520;
    tabBtns.forEach((btn) => {
      const s = Number(btn.dataset.step);
      const spec = STEPS[s];
      if (spec) {
        btn.textContent = narrowTabs ? spec.shortTitle : spec.title;
      }
    });
  }

  function computeLayout() {
    const narrow = cssW < 520;
    lab.classList.toggle('is-narrow', narrow);
    updateTabLabels();

    const ratio = narrow ? 1.12 : 0.72;
    cssH = Math.max(300, Math.min(540, Math.round(cssW * ratio)));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.height = cssH + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = cssW * 0.5;
    const topBarH = 40;
    const subTop = topBarH + (narrow ? 44 : 24);

    const lungRx = narrow
      ? Math.max(38, Math.min(54, cssW * 0.135))
      : Math.max(46, Math.min(68, cssW * 0.11));
    const lungRy = narrow
      ? Math.max(25, Math.min(34, cssH * 0.075))
      : Math.max(28, Math.min(40, cssH * 0.082));
    const lungSep = narrow
      ? Math.max(62, Math.min(92, cssW * 0.215))
      : Math.max(82, Math.min(130, cssW * 0.19));
    const lungY = subTop + lungRy + (narrow ? 14 : 18);

    const heartTop = lungY + lungRy + (narrow ? 28 : 34);
    const heartBottom = cssH - (narrow ? 26 : 28);
    const heartH = Math.max(150, Math.min(255, heartBottom - heartTop));
    const heartW = narrow
      ? Math.max(204, Math.min(270, cssW * 0.62))
      : Math.max(240, Math.min(350, cssW * 0.48));
    const heartCy = heartTop + heartH * 0.5;

    const cW = heartW * 0.44;
    const atriumH = heartH * 0.40;
    const ventH = heartH * 0.52;
    const gapX = heartW * 0.05;
    const gapY = heartH * 0.05;

    const ra = { x: cx - gapX * 0.5 - cW, y: heartTop + 6, w: cW, h: atriumH };
    const rv = { x: cx - gapX * 0.5 - cW, y: ra.y + atriumH + gapY, w: cW, h: ventH };
    const la = { x: cx + gapX * 0.5, y: heartTop + 6, w: cW, h: atriumH };
    const lv = { x: cx + gapX * 0.5, y: la.y + atriumH + gapY, w: cW, h: ventH };

    const lungs = {
      x: cx - lungSep - lungRx,
      y: lungY - lungRy,
      w: (lungSep + lungRx) * 2,
      h: lungRy * 2,
      cx,
      cy: lungY,
      lx: cx - lungSep,
      rx: cx + lungSep,
      rxSize: lungRx,
      rySize: lungRy
    };

    const sideMarginLeft = ra.x;
    const sideMarginRight = cssW - (la.x + la.w);

    const bodyPt = {
      x: Math.max(30, sideMarginLeft * 0.48),
      y: ra.y + ra.h * 0.62
    };
    const bodyLabelPt = {
      x: bodyPt.x,
      y: bodyPt.y - 26
    };

    const aortaPt = {
      x: Math.min(cssW - 30, la.x + la.w + sideMarginRight * 0.54),
      y: ra.y + ra.h * 0.34
    };
    const aortaLabelPt = {
      x: aortaPt.x,
      y: aortaPt.y - 26
    };

    layout = {
      narrow,
      cx,
      topBarH,
      subTop,
      heartCy,
      heartW,
      heartH,
      ra,
      rv,
      la,
      lv,
      lungs,
      bodyPt,
      bodyLabelPt,
      aortaPt,
      aortaLabelPt
    };

    const zones = {
      RA: { x: ra.x - 4, y: ra.y - 4, w: ra.w + 8, h: ra.h + 8 },
      RV: { x: rv.x - 4, y: rv.y - 4, w: rv.w + 8, h: rv.h + 8 },
      lungs: { x: lungs.x, y: lungs.y - 4, w: lungs.w, h: lungs.h + 8 },
      LA: { x: la.x - 4, y: la.y - 4, w: la.w + 8, h: la.h + 8 },
      LV: { x: lv.x - 4, y: lv.y - 4, w: lv.w + 8, h: lv.h + 8 }
    };

    zoneEls.forEach((el) => {
      const z = zones[el.dataset.zone];
      if (!z) return;
      const w = Math.max(44, z.w);
      const h = Math.max(44, z.h);
      const dx = (w - z.w) * 0.5;
      const dy = (h - z.h) * 0.5;
      el.style.left = Math.round(z.x - dx) + 'px';
      el.style.top = Math.round(z.y - dy) + 'px';
      el.style.width = Math.round(w) + 'px';
      el.style.height = Math.round(h) + 'px';
    });

    syncTargets(true);
  }

  function getStationPoint(atId) {
    const { ra, rv, la, lv, lungs, bodyPt, aortaPt } = layout;
    if (!ra) return { x: 100, y: 100 };
    switch (atId) {
      case 'body': return { x: bodyPt.x, y: bodyPt.y };
      case 'RA': return { x: ra.x + ra.w * 0.5, y: ra.y + ra.h * 0.56 };
      case 'RV': return { x: rv.x + rv.w * 0.5, y: rv.y + rv.h * 0.52 };
      case 'lungs': return { x: lungs.cx, y: lungs.cy + 4 };
      case 'LA': return { x: la.x + la.w * 0.5, y: la.y + la.h * 0.56 };
      case 'LV': return { x: lv.x + lv.w * 0.5, y: lv.y + lv.h * 0.52 };
      case 'aorta': return { x: aortaPt.x, y: aortaPt.y };
      default: return { x: ra.x + ra.w * 0.5, y: ra.y + ra.h * 0.5 };
    }
  }

  function syncTargets(snap = false) {
    const pt = getStationPoint(st.at);
    const raPt = getStationPoint('RA');
    cells.forEach((c, i) => {
      const angle = (i / cells.length) * Math.PI * 2 + i * 0.4;
      const rad = i === 0 ? 0 : (st.at === 'lungs' ? 22 : (st.at === 'body' ? 9 : 12));
      const spreadX = st.at === 'lungs' ? (i % 2 === 0 ? -layout.lungs.rxSize * 0.72 : layout.lungs.rxSize * 0.72) : 0;
      c.tx = pt.x + spreadX + Math.cos(angle) * rad;
      c.ty = pt.y + Math.sin(angle) * rad * 0.75;
      if (st.backflow && st.step === 4 && i >= 4) {
        c.backflowCell = true;
        c.tx = raPt.x + Math.cos(angle) * 10;
        c.ty = raPt.y + Math.sin(angle) * 8;
      } else {
        c.backflowCell = false;
      }
      if (snap) {
        c.x = c.tx;
        c.y = c.ty;
        c.oxFrac = st.oxygenated ? 1 : 0;
      }
    });
  }

  function initStep(stepNum, preserveVisited = true) {
    st.step = stepNum;
    st.phase = 'guess';
    st.backflow = false;
    guessChoice = null;
    noticeText = '';
    noticeTimer = 0;
    autoDemoQueue = [];
    triedWithValve = false;
    triedWithoutValve = false;

    if (!preserveVisited) {
      st.visited = [];
      st.laps = 0;
    }

    if (stepNum === 1) {
      st.at = 'body';
      st.oxygenated = false;
      st.valves = true;
    } else if (stepNum === 2) {
      st.at = 'RA';
      st.oxygenated = false;
      st.valves = true;
      addVisited('RA');
    } else if (stepNum === 3) {
      st.at = 'LA';
      st.oxygenated = true;
      st.valves = true;
      addVisited('LA');
    } else if (stepNum === 4) {
      st.at = 'RV';
      st.oxygenated = false;
      st.valves = true;
      addVisited('RV');
    }
    syncTargets(true);
    renderUI();
  }

  function handleGuess(choice) {
    guessChoice = choice;
    noticeText = '';
    if (st.step === 1) {
      st.at = 'RA';
      st.oxygenated = false;
      addVisited('RA');
      st.phase = 'done';
      playTone('beat');
      const pt = getStationPoint('RA');
      spawnPopup(pt.x, pt.y - 18, '進入右心房！', '#1f555c');
      spawnSparkles(pt.x, pt.y, '#9e355b');
      syncTargets(false);
    } else {
      st.phase = 'act';
      playTone('valve');
    }
    renderUI();
  }

  function expectedTargetForStep() {
    if (st.phase !== 'act' && !(st.step === 4 && st.phase === 'done')) return null;
    if (st.step === 2) {
      if (st.at === 'RA') return 'RA';
      if (st.at === 'RV') return 'RV';
      if (st.at === 'lungs') return 'lungs';
    } else if (st.step === 3) {
      if (st.at === 'LA') return 'LA';
      if (st.at === 'LV') return 'LV';
    } else if (st.step === 4) {
      return 'RV';
    }
    return null;
  }

  function interactZone(zone) {
    if (st.phase === 'guess') {
      noticeText = '請先在下方猜一猜答案喔！';
      noticeTimer = 2.2;
      playTone('wrong');
      return;
    }

    const pt = getStationPoint(zone);
    squeeze[zone] = 1.0;

    if (st.step === 1) {
      if (zone === 'RA') {
        st.at = 'RA';
        addVisited('RA');
        playTone('beat');
        spawnPopup(pt.x, pt.y - 20, '噗通！', '#1f555c');
        syncTargets(false);
      } else {
        noticeText = '血液不在這裡喔！';
        noticeTimer = 2.2;
        playTone('wrong');
        spawnPopup(pt.x, pt.y - 18, '血液不在這裡喔！', '#b83232');
      }
      renderUI();
      return;
    }

    if (st.step === 4) {
      if (zone !== 'RV') {
        noticeText = '血液不在這裡喔！';
        noticeTimer = 2.2;
        playTone('wrong');
        spawnPopup(pt.x, pt.y - 18, '血液不在這裡喔！', '#b83232');
        return;
      }
      noticeText = '';
      playTone('beat');
      if (st.valves) {
        st.backflow = false;
        st.at = 'RV';
        valveOpen.pulmonary = 1.0;
        triedWithValve = true;
        spawnPopup(pt.x, pt.y - 24, '噗通！全部往前走！', '#1f555c');
        spawnSparkles(pt.x, pt.y - 28, '#1f555c');
        cells.forEach((c) => {
          c.backflowCell = false;
          c.y -= 26;
        });
      } else {
        st.backflow = true;
        st.at = 'RV';
        triedWithoutValve = true;
        playTone('backflow');
        spawnPopup(pt.x - 10, pt.y - 36, '糟糕！血液倒流了！', '#c92a2a');
      }
      syncTargets(false);
      if (triedWithValve && triedWithoutValve) {
        st.phase = 'done';
      }
      renderUI();
      return;
    }

    if (st.at !== zone) {
      noticeText = '血液不在這裡喔！';
      noticeTimer = 2.2;
      playTone('wrong');
      spawnPopup(pt.x, pt.y - 18, '血液不在這裡喔！', '#b83232');
      return;
    }

    noticeText = '';
    if (zone === 'RA') {
      st.at = 'RV';
      addVisited('RV');
      valveOpen.tricuspid = 1.0;
      playTone('beat');
      spawnPopup(pt.x, pt.y - 18, '噗通！流進右心室', '#1f555c');
      syncTargets(false);
    } else if (zone === 'RV') {
      st.at = 'lungs';
      addVisited('lungs');
      valveOpen.pulmonary = 1.0;
      playTone('beat');
      spawnPopup(pt.x, pt.y - 22, '咻～送到肺部！', '#1f555c');
      syncTargets(false);
    } else if (zone === 'lungs') {
      st.oxygenated = true;
      playTone('breath');
      spawnGasParticles(layout.lungs.lx, layout.lungs.cy);
      spawnGasParticles(layout.lungs.rx, layout.lungs.cy);
      spawnPopup(layout.lungs.cx, layout.lungs.cy - 24, '呼～吸！變鮮紅了！', '#d62839');
      if (st.step === 2) {
        st.phase = 'done';
      }
      syncTargets(false);
    } else if (zone === 'LA') {
      st.at = 'LV';
      addVisited('LV');
      valveOpen.mitral = 1.0;
      playTone('beat');
      spawnPopup(pt.x, pt.y - 18, '噗通！流進左心室', '#d62839');
      syncTargets(false);
    } else if (zone === 'LV') {
      st.at = 'aorta';
      addVisited('aorta');
      valveOpen.aortic = 1.0;
      st.laps += 1;
      playTone('beat');
      spawnPopup(pt.x, pt.y - 22, '推進主動脈！完成一圈！', '#d62839');
      spawnSparkles(layout.aortaPt.x, layout.aortaPt.y, '#e62e3d');
      if (st.step === 3) {
        st.phase = 'done';
      }
      syncTargets(false);
    }
    renderUI();
  }

  function runDemo() {
    if (st.phase === 'guess') {
      handleGuess(STEPS[st.step].answer);
      if (st.step === 1) return;
    }
    autoDemoQueue = [];
    if (st.step === 1) {
      st.at = 'body';
      syncTargets(true);
      handleGuess(guessChoice || STEPS[1].answer);
    } else if (st.step === 2) {
      if (st.phase === 'done') {
        st.at = 'RA';
        st.oxygenated = false;
        st.phase = 'act';
        syncTargets(true);
        renderUI();
      }
      if (st.at === 'RA') autoDemoQueue.push('RA', 'RV', 'lungs');
      else if (st.at === 'RV') autoDemoQueue.push('RV', 'lungs');
      else if (st.at === 'lungs') autoDemoQueue.push('lungs');
      autoDemoDelay = 0.05;
    } else if (st.step === 3) {
      if (st.phase === 'done') {
        st.at = 'LA';
        st.oxygenated = true;
        st.phase = 'act';
        syncTargets(true);
        renderUI();
      }
      if (st.at === 'LA') autoDemoQueue.push('LA', 'LV');
      else if (st.at === 'LV') autoDemoQueue.push('LV');
      autoDemoDelay = 0.05;
    } else if (st.step === 4) {
      st.valves = true;
      st.backflow = false;
      st.at = 'RV';
      syncTargets(true);
      interactZone('RV');
      autoDemoQueue.push('STEP4_NO_VALVE');
      autoDemoDelay = 0.85;
    }
  }

  function renderUI() {
    tabBtns.forEach((btn) => {
      const s = Number(btn.dataset.step);
      btn.classList.toggle('is-active', s === st.step);
      btn.setAttribute('aria-selected', s === st.step ? 'true' : 'false');
    });

    prevBtn.disabled = st.step <= 1;
    nextBtn.disabled = st.step >= 4;

    if (ctx.audio) {
      muteBtn.textContent = ctx.audio.enabled ? '🔊' : '🔇';
    }

    const expected = expectedTargetForStep();
    zoneEls.forEach((el) => {
      const z = el.dataset.zone;
      el.setAttribute('aria-disabled', st.phase === 'guess' ? 'true' : 'false');
      el.setAttribute('aria-current', expected === z ? 'step' : 'false');
    });

    const spec = STEPS[st.step];
    msgCard.innerHTML = '';
    ctrlCard.innerHTML = '';

    if (st.phase === 'guess') {
      const q = document.createElement('p');
      q.className = 'lab-q';
      q.textContent = '先猜一猜：' + spec.question;
      msgCard.appendChild(q);

      const box = document.createElement('div');
      box.className = 'ck-ui-choices';
      spec.choices.forEach((ch) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (guessChoice === ch ? ' is-selected' : '');
        b.textContent = ch;
        b.addEventListener('click', () => handleGuess(ch), { signal: ctx.signal });
        box.appendChild(b);
      });
      msgCard.appendChild(box);

      const waitHint = document.createElement('p');
      waitHint.className = 'lab-sub';
      waitHint.textContent = '選一個答案，就能開始操作心臟喔！';
      ctrlCard.appendChild(waitHint);
      return;
    }

    if (st.phase === 'act') {
      const q = document.createElement('p');
      q.className = 'lab-q';
      q.textContent = '動手做做看：' + spec.actHint;
      msgCard.appendChild(q);

      if (st.step === 4) {
        const sub = document.createElement('p');
        sub.className = 'lab-sub';
        const t1 = triedWithValve ? '✓ 有瓣膜' : '○ 有瓣膜';
        const t2 = triedWithoutValve ? '✓ 沒有瓣膜' : '○ 沒有瓣膜';
        sub.textContent = `兩種都試過：${t1} ${t2}`;
        msgCard.appendChild(sub);
      } else {
        const sub = document.createElement('p');
        sub.className = 'lab-sub';
        sub.textContent = '點一點發光的腔室或肺，讓血液往前走。';
        msgCard.appendChild(sub);
      }
    } else {
      const isRight = guessChoice === spec.answer;
      const prefix = guessChoice
        ? (isRight ? `你猜「${guessChoice}」，答對了！` : `你猜「${guessChoice}」，其實是「${spec.answer}」喔！`)
        : '';
      const res = document.createElement('p');
      res.className = 'lab-res';
      res.textContent = prefix + spec.result;
      msgCard.appendChild(res);

      const bk = document.createElement('p');
      bk.className = 'lab-book';
      bk.textContent = spec.book;
      msgCard.appendChild(bk);
    }

    const opsRow = document.createElement('div');
    opsRow.className = 'lab-ops';

    if (st.step === 4) {
      const btnOn = document.createElement('button');
      btnOn.type = 'button';
      btnOn.className = 'ck-ui-op' + (st.valves ? ' is-on' : '');
      btnOn.textContent = '有瓣膜';
      btnOn.addEventListener('click', () => {
        st.valves = true;
        st.backflow = false;
        st.at = 'RV';
        noticeText = '';
        syncTargets(false);
        playTone('valve');
        renderUI();
      }, { signal: ctx.signal });

      const btnOff = document.createElement('button');
      btnOff.type = 'button';
      btnOff.className = 'ck-ui-op' + (!st.valves ? ' is-on' : '');
      btnOff.textContent = '沒有瓣膜';
      btnOff.addEventListener('click', () => {
        st.valves = false;
        st.backflow = false;
        st.at = 'RV';
        noticeText = '';
        syncTargets(false);
        playTone('valve');
        renderUI();
      }, { signal: ctx.signal });

      opsRow.appendChild(btnOn);
      opsRow.appendChild(btnOff);
    }

    const demoBtn = document.createElement('button');
    demoBtn.type = 'button';
    demoBtn.className = 'ck-ui-op';
    demoBtn.textContent = '示範';
    demoBtn.addEventListener('click', () => runDemo(), { signal: ctx.signal });
    opsRow.appendChild(demoBtn);

    const retryBtn = document.createElement('button');
    retryBtn.type = 'button';
    retryBtn.className = 'ck-ui-sec';
    retryBtn.textContent = '再試一次';
    retryBtn.addEventListener('click', () => initStep(st.step, true), { signal: ctx.signal });
    opsRow.appendChild(retryBtn);

    ctrlCard.appendChild(opsRow);

    const kHint = document.createElement('p');
    kHint.className = 'lab-ctrl-hint';
    kHint.textContent = '提示：直接點圖上的腔室或肺，或按「示範」。';
    ctrlCard.appendChild(kHint);
  }

  function roundRect(ctx2, x, y, w, h, r) {
    const rr = Math.min(r, w * 0.5, h * 0.5);
    ctx2.beginPath();
    ctx2.moveTo(x + rr, y);
    ctx2.arcTo(x + w, y, x + w, y + h, rr);
    ctx2.arcTo(x + w, y + h, x, y + h, rr);
    ctx2.arcTo(x, y + h, x, y, rr);
    ctx2.arcTo(x, y, x + w, y, rr);
    ctx2.closePath();
  }

  function drawValve(x1, y1, x2, y2, openAmt, present) {
    if (!present) {
      g.save();
      g.strokeStyle = '#d94848';
      g.lineWidth = 2;
      g.setLineDash([4, 4]);
      g.beginPath();
      g.moveTo(x1, y1);
      g.lineTo(x2, y2);
      g.stroke();
      g.restore();
      return;
    }
    const mx = (x1 + x2) * 0.5;
    const my = (y1 + y2) * 0.5;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const swing = openAmt * 13;

    g.save();
    g.strokeStyle = '#fff5d6';
    g.lineWidth = 4.5;
    g.lineCap = 'round';

    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(mx - dx * 0.08 + nx * swing, my - dy * 0.08 + ny * swing);
    g.stroke();

    g.beginPath();
    g.moveTo(x2, y2);
    g.lineTo(mx + dx * 0.08 + nx * swing, my + dy * 0.08 + ny * swing);
    g.stroke();

    g.fillStyle = '#f59f00';
    g.beginPath();
    g.arc(x1, y1, 3.2, 0, Math.PI * 2);
    g.arc(x2, y2, 3.2, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawScene() {
    if (!layout.ra) return;
    const {
      narrow,
      cx,
      topBarH,
      heartW,
      heartH,
      ra,
      rv,
      la,
      lv,
      lungs,
      bodyPt,
      bodyLabelPt,
      aortaPt,
      aortaLabelPt
    } = layout;
    const expected = expectedTargetForStep();

    // Background
    const bgGrad = g.createLinearGradient(0, 0, 0, cssH);
    bgGrad.addColorStop(0, '#eef7f8');
    bgGrad.addColorStop(1, '#fcfaf5');
    g.fillStyle = bgGrad;
    g.fillRect(0, 0, cssW, cssH);

    // Subtle decorative circles
    g.fillStyle = 'rgba(31, 85, 92, 0.035)';
    g.beginPath();
    g.arc(cssW * 0.14, cssH * 0.78, 65, 0, Math.PI * 2);
    g.arc(cssW * 0.88, cssH * 0.65, 78, 0, Math.PI * 2);
    g.fill();

    // Top Progress Bar
    g.fillStyle = 'rgba(255, 255, 255, 0.94)';
    g.fillRect(0, 0, cssW, topBarH);
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(0, topBarH);
    g.lineTo(cssW, topBarH);
    g.stroke();

    const padX = narrow ? 14 : 14;
    const stepW = (cssW - padX * 2) / STATIONS.length;
    g.font = '700 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';

    STATIONS.forEach((s, idx) => {
      const sx = padX + stepW * (idx + 0.5);
      const sy = topBarH * 0.5;
      const isVis = st.visited.includes(s.id);
      const isCur = st.at === s.id;

      if (idx < STATIONS.length - 1) {
        g.strokeStyle = isVis ? '#3b8d96' : '#cbd9db';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(sx + (narrow ? 14 : stepW * 0.34), sy);
        g.lineTo(sx + stepW - (narrow ? 14 : stepW * 0.34), sy);
        g.stroke();
      }

      if (narrow) {
        g.beginPath();
        g.arc(sx, sy, 14, 0, Math.PI * 2);
        g.fillStyle = isCur ? '#1f555c' : (isVis ? '#d6eff2' : '#eef3f4');
        g.fill();
        if (isCur) {
          g.strokeStyle = '#f2a28a';
          g.lineWidth = 2.5;
          g.stroke();
        }
        g.fillStyle = isCur ? '#ffffff' : (isVis ? '#18494f' : '#6c8083');
        g.fillText(s.num, sx, sy + 0.5);
      } else {
        const pillW = stepW - 8;
        const pillH = 26;
        roundRect(g, sx - pillW * 0.5, sy - pillH * 0.5, pillW, pillH, 13);
        g.fillStyle = isCur ? '#1f555c' : (isVis ? '#d6eff2' : '#eef3f4');
        g.fill();
        if (isCur) {
          g.strokeStyle = '#f2a28a';
          g.lineWidth = 2;
          g.stroke();
        }
        g.fillStyle = isCur ? '#ffffff' : (isVis ? '#18494f' : '#6c8083');
        g.fillText(s.label, sx, sy + 0.5);
      }
    });

    // Narrow screen: second line showing current station full name
    const curStation = STATIONS.find((s) => s.id === st.at);
    if (narrow) {
      const curLabel = curStation ? `目前位置：${curStation.label}` : '目前位置：全身（準備進入 ①右心房）';
      g.fillStyle = '#1f555c';
      g.font = '700 13px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      g.textAlign = st.laps > 0 ? 'left' : 'center';
      g.fillText(curLabel, st.laps > 0 ? 12 : cx, topBarH + 15);

      g.fillStyle = '#5e7376';
      g.font = '700 13px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.fillText('面對面看：他的右邊在你的左邊', cx, topBarH + 34);
    } else {
      g.fillStyle = '#3b5659';
      g.font = '700 13px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.fillText('面對面看：他的右邊在你的左邊', cx, topBarH + 14);
    }

    // Lap counter badge
    if (st.laps > 0) {
      const bx = cssW - 10;
      const by = topBarH + (narrow ? 15 : 14);
      g.textAlign = 'right';
      g.fillStyle = '#c92a2a';
      g.font = '700 13px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      const hearts = '♥'.repeat(Math.min(st.laps, 3));
      g.fillText(`${hearts} 第 ${st.laps} 圈`, bx, by);
    }

    // Vessels (Cleanly separated, zero crossings on both 375px and 820px)
    g.lineCap = 'round';
    g.lineJoin = 'round';

    // 1. Vena Cava (from left "全身" into outer-left RA)
    g.strokeStyle = '#7b3e68';
    g.lineWidth = narrow ? 14 : 18;
    g.beginPath();
    g.moveTo(bodyPt.x, bodyPt.y);
    g.lineTo(ra.x + 8, bodyPt.y);
    g.moveTo(ra.x + ra.w * 0.28, ra.y - 14);
    g.lineTo(ra.x + ra.w * 0.28, ra.y + 8);
    g.moveTo(ra.x + ra.w * 0.28, rv.y + rv.h + 12);
    g.lineTo(ra.x + ra.w * 0.28, ra.y + ra.h * 0.72);
    g.stroke();

    // 2. Pulmonary Artery (dark purplish-red): rises straight up center channel from RV to inner-bottom of both lungs
    const paTrunkX = cx - 4;
    const paSplitY = lungs.cy + lungs.rySize + 14;
    g.strokeStyle = '#8b4674';
    g.lineWidth = narrow ? 12 : 15;
    g.beginPath();
    g.moveTo(rv.x + rv.w * 0.72, rv.y + 10);
    g.quadraticCurveTo(paTrunkX, rv.y - 16, paTrunkX, paSplitY);
    g.moveTo(paTrunkX, paSplitY);
    g.quadraticCurveTo(paTrunkX - 10, lungs.cy + 18, lungs.lx + lungs.rxSize * 0.35, lungs.cy + 10);
    g.moveTo(paTrunkX, paSplitY);
    g.quadraticCurveTo(paTrunkX + 10, lungs.cy + 18, lungs.rx - lungs.rxSize * 0.35, lungs.cy + 10);
    g.stroke();

    // 3. Pulmonary Veins (bright red): arch around the OUTSIDE/TOP of the lungs into top-middle of LA (never crossing pulmonary artery!)
    const laInX = la.x + la.w * 0.48;
    const topArchY = lungs.cy - lungs.rySize - (narrow ? 12 : 16);
    const outerRightX = lungs.rx + lungs.rxSize + (narrow ? 10 : 16);
    g.strokeStyle = '#e04f5f';
    g.lineWidth = narrow ? 11 : 13;
    g.beginPath();
    // From viewer's left lung: top-outer edge -> arch over both lungs -> down outer-right -> into LA
    g.moveTo(lungs.lx - lungs.rxSize * 0.1, lungs.cy - lungs.rySize * 0.78);
    g.bezierCurveTo(
      lungs.lx + 10, topArchY,
      outerRightX, topArchY,
      outerRightX, lungs.cy + 4
    );
    g.quadraticCurveTo(outerRightX, lungs.cy + lungs.rySize + 14, laInX, la.y + 8);
    // From viewer's right lung: bottom-outer edge -> merge smoothly into LA
    g.moveTo(lungs.rx + lungs.rxSize * 0.32, lungs.cy + lungs.rySize * 0.76);
    g.quadraticCurveTo(lungs.rx + 16, lungs.cy + lungs.rySize + 16, laInX, la.y + 8);
    g.stroke();

    // 4. Aorta (bright red): exits outer-right of LV, hugs right side of heart, and points right to "全身" (below LA pulmonary vein)
    const aortaHugX = la.x + la.w + (narrow ? 10 : 15);
    g.strokeStyle = '#e62e3d';
    g.lineWidth = narrow ? 14 : 18;
    g.beginPath();
    g.moveTo(lv.x + lv.w * 0.72, lv.y + 12);
    g.bezierCurveTo(
      aortaHugX, lv.y - 6,
      aortaHugX, aortaPt.y,
      aortaPt.x, aortaPt.y
    );
    g.stroke();

    // Aorta Arrow
    g.fillStyle = '#e62e3d';
    g.beginPath();
    g.moveTo(aortaPt.x + 11, aortaPt.y);
    g.lineTo(aortaPt.x - 3, aortaPt.y - 8);
    g.lineTo(aortaPt.x - 3, aortaPt.y + 8);
    g.closePath();
    g.fill();

    // Body Labels (positioned above endpoints, never touching heart or blood cells)
    g.fillStyle = '#4a314d';
    g.font = '700 13px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.fillText('全身', bodyLabelPt.x, bodyLabelPt.y);
    g.fillStyle = '#a61e2c';
    g.fillText('全身', aortaLabelPt.x, aortaLabelPt.y);

    // Lungs (Cartoon Lobes)
    const lungPulse = 1 + Math.sin(time * 2.4) * 0.02 + squeeze.lungs * 0.14;
    [
      { x: lungs.lx, y: lungs.cy, side: -1 },
      { x: lungs.rx, y: lungs.cy, side: 1 }
    ].forEach((l) => {
      g.save();
      g.translate(l.x, l.y);
      g.scale(lungPulse, lungPulse);
      const lg = g.createRadialGradient(0, -6, 6, 0, 0, lungs.rxSize);
      lg.addColorStop(0, '#ffd6de');
      lg.addColorStop(1, '#f497aa');
      g.fillStyle = lg;
      g.strokeStyle = expected === 'lungs' ? '#1f555c' : '#d96b82';
      g.lineWidth = expected === 'lungs' ? 3.5 : 2;
      g.beginPath();
      g.ellipse(0, 0, lungs.rxSize, lungs.rySize, l.side * -0.15, 0, Math.PI * 2);
      g.fill();
      g.stroke();
      g.restore();
    });

    g.fillStyle = '#6e2334';
    g.font = '700 15px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.fillText('肺', lungs.lx, lungs.cy);
    g.fillText('肺', lungs.rx, lungs.cy);

    // Heart Outer Silhouette
    g.save();
    g.shadowColor = 'rgba(31, 52, 54, 0.12)';
    g.shadowBlur = 14;
    g.shadowOffsetY = 6;
    const hg = g.createLinearGradient(cx - heartW * 0.5, ra.y, cx + heartW * 0.5, rv.y + rv.h);
    hg.addColorStop(0, '#f7b2b7');
    hg.addColorStop(1, '#e87a84');
    g.fillStyle = hg;
    roundRect(g, cx - heartW * 0.52, ra.y - 10, heartW * 1.04, heartH + 14, 38);
    g.fill();
    g.restore();

    // Septum (Middle wall separating right & left heart)
    g.fillStyle = '#d96873';
    roundRect(g, cx - 5, ra.y - 2, 10, heartH - 2, 5);
    g.fill();

    // Draw 4 Chambers
    const chambers = [
      { id: 'RA', rect: ra, name: '右心房', c1: '#8c3b64', c2: '#6b2548', text: '#ffffff' },
      { id: 'RV', rect: rv, name: '右心室', c1: '#85355e', c2: '#5e1e3e', text: '#ffffff' },
      { id: 'LA', rect: la, name: '左心房', c1: '#eb5766', c2: '#c93242', text: '#ffffff' },
      { id: 'LV', rect: lv, name: '左心室', c1: '#e04353', c2: '#b52231', text: '#ffffff' }
    ];

    chambers.forEach((ch) => {
      const sq = squeeze[ch.id] || 0;
      const idle = Math.sin(time * 3 + (ch.id.endsWith('V') ? 1.2 : 0)) * 0.012;
      const sx = 1 - sq * 0.12 + idle;
      const sy = 1 + sq * 0.08 - idle;
      const mx = ch.rect.x + ch.rect.w * 0.5;
      const my = ch.rect.y + ch.rect.h * 0.5;

      g.save();
      g.translate(mx, my);
      g.scale(sx, sy);
      g.translate(-mx, -my);

      const cg = g.createLinearGradient(ch.rect.x, ch.rect.y, ch.rect.x, ch.rect.y + ch.rect.h);
      cg.addColorStop(0, ch.c1);
      cg.addColorStop(1, ch.c2);
      g.fillStyle = cg;
      roundRect(g, ch.rect.x, ch.rect.y, ch.rect.w, ch.rect.h, 16);
      g.fill();

      const isTarget = expected === ch.id;
      g.lineWidth = isTarget ? 3.5 : 2;
      g.strokeStyle = isTarget ? '#ffe066' : 'rgba(255,255,255,0.45)';
      g.stroke();

      g.fillStyle = ch.text;
      g.font = `700 ${narrow ? 14 : 15}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(ch.name, mx, ch.rect.y + 17);
      g.restore();
    });

    // 4 Valves
    drawValve(ra.x + 12, ra.y + ra.h + 2, ra.x + ra.w - 12, ra.y + ra.h + 2, valveOpen.tricuspid, st.valves);
    drawValve(rv.x + rv.w * 0.45, rv.y + 2, rv.x + rv.w * 0.85, rv.y + 2, valveOpen.pulmonary, st.valves);
    drawValve(la.x + 12, la.y + la.h + 2, la.x + la.w - 12, la.y + la.h + 2, valveOpen.mitral, st.valves);
    drawValve(lv.x + lv.w * 0.45, lv.y + 2, lv.x + lv.w * 0.85, lv.y + 2, valveOpen.aortic, st.valves);

    // Valve label
    g.fillStyle = '#3b5659';
    g.font = '700 13px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.fillText(st.valves ? '瓣膜（單向門）' : '沒有瓣膜！', cx, rv.y + rv.h + 16);

    // Backflow arrows in Step 4 when valves === false and backflow === true
    if (st.step === 4 && st.backflow) {
      g.save();
      g.strokeStyle = '#ff2a2a';
      g.fillStyle = '#ff2a2a';
      g.lineWidth = 3;
      const ax = ra.x + ra.w * 0.5;
      const ay1 = rv.y + 14;
      const ay2 = ra.y + ra.h - 10;
      g.beginPath();
      g.moveTo(ax, ay1);
      g.lineTo(ax, ay2);
      g.stroke();
      g.beginPath();
      g.moveTo(ax, ay2 - 6);
      g.lineTo(ax - 7, ay2 + 5);
      g.lineTo(ax + 7, ay2 + 5);
      g.closePath();
      g.fill();
      g.restore();
    }

    // Blood Droplet Squad (7 cute red blood cells)
    const cellR = narrow ? 6.5 : 7.5;
    cells.forEach((c) => {
      const wobbleX = Math.sin(time * 2.8 + c.idx * 1.3) * 1.8;
      const wobbleY = Math.cos(time * 2.3 + c.idx * 1.7) * 1.8;
      const px = c.x + wobbleX;
      const py = c.y + wobbleY;

      const t = c.oxFrac;
      const r = Math.round(107 + (230 - 107) * t);
      const gr = Math.round(29 + (46 - 29) * t);
      const b = Math.round(58 + (61 - 58) * t);

      g.save();
      g.fillStyle = `rgb(${r},${gr},${b})`;
      g.strokeStyle = t > 0.5 ? '#ff9aa2' : '#b85c82';
      g.lineWidth = 1.6;
      g.beginPath();
      g.arc(px, py, cellR, 0, Math.PI * 2);
      g.fill();
      g.stroke();

      g.fillStyle = 'rgba(255,255,255,0.65)';
      g.beginPath();
      g.arc(px - 2, py - 2, 1.9, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });

    // Gas & Sparkle Particles
    particles.forEach((p) => {
      g.save();
      g.globalAlpha = Math.max(0, Math.min(1, p.life));
      if (p.type === 'CO2') {
        g.fillStyle = '#7d8a8c';
        g.beginPath();
        g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#ffffff';
        g.font = '700 13px system-ui, sans-serif';
        g.textAlign = 'center';
        g.fillText('CO₂', p.x, p.y - p.r - 3);
      } else if (p.type === 'O2') {
        g.fillStyle = '#4dabf7';
        g.beginPath();
        g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#1864ab';
        g.font = '700 13px system-ui, sans-serif';
        g.textAlign = 'center';
        g.fillText('O₂', p.x, p.y - p.r - 3);
      } else {
        g.fillStyle = p.color || '#ffd43b';
        g.beginPath();
        g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        g.fill();
      }
      g.restore();
    });

    // Popups (Onomatopoeia)
    popups.forEach((pop) => {
      g.save();
      const alpha = Math.min(1, pop.life * 1.4);
      const scale = 0.9 + (1 - pop.life) * 0.25;
      g.globalAlpha = alpha;
      g.translate(pop.x, pop.y);
      g.scale(scale, scale);
      g.font = '700 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      const tw = g.measureText(pop.text).width + 18;
      roundRect(g, -tw * 0.5, -14, tw, 26, 13);
      g.fillStyle = 'rgba(255,255,255,0.95)';
      g.fill();
      g.strokeStyle = pop.color;
      g.lineWidth = 2;
      g.stroke();
      g.fillStyle = pop.color;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(pop.text, 0, 0);
      g.restore();
    });

    // Notice banner
    if (noticeText && noticeTimer > 0) {
      g.save();
      g.font = '700 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      const nw = g.measureText(noticeText).width + 24;
      const ny = cssH - 24;
      roundRect(g, cx - nw * 0.5, ny - 15, nw, 30, 15);
      g.fillStyle = '#c92a2a';
      g.fill();
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(noticeText, cx, ny);
      g.restore();
    }
  }

  function tick(dtMs) {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    time += dt;

    if (noticeTimer > 0) {
      noticeTimer = Math.max(0, noticeTimer - dt);
      if (noticeTimer === 0) noticeText = '';
    }

    if (autoDemoQueue.length > 0) {
      autoDemoDelay -= dt;
      if (autoDemoDelay <= 0) {
        const nextAct = autoDemoQueue.shift();
        if (nextAct === 'STEP4_NO_VALVE') {
          st.valves = false;
          st.at = 'RV';
          syncTargets(true);
          interactZone('RV');
        } else {
          interactZone(nextAct);
        }
        autoDemoDelay = 0.65;
      }
    }

    Object.keys(squeeze).forEach((k) => {
      if (squeeze[k] > 0) squeeze[k] = Math.max(0, squeeze[k] - dt * 3.2);
    });
    Object.keys(valveOpen).forEach((k) => {
      if (valveOpen[k] > 0) valveOpen[k] = Math.max(0, valveOpen[k] - dt * 1.9);
    });

    const targetOx = st.oxygenated ? 1 : 0;
    cells.forEach((c) => {
      c.x += (c.tx - c.x) * Math.min(1, dt * 8.5);
      c.y += (c.ty - c.y) * Math.min(1, dt * 8.5);
      c.oxFrac += (targetOx - c.oxFrac) * Math.min(1, dt * 4.5);
    });

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }

    for (let i = popups.length - 1; i >= 0; i--) {
      const pop = popups[i];
      pop.y -= 16 * dt;
      pop.life -= dt * 0.95;
      if (pop.life <= 0) popups.splice(i, 1);
    }

    drawScene();
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      initStep(Number(btn.dataset.step), true);
    }, { signal: ctx.signal });
  });

  prevBtn.addEventListener('click', () => {
    if (st.step > 1) initStep(st.step - 1, true);
  }, { signal: ctx.signal });

  nextBtn.addEventListener('click', () => {
    if (st.step < 4) initStep(st.step + 1, true);
  }, { signal: ctx.signal });

  muteBtn.addEventListener('click', () => {
    if (ctx.audio) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      renderUI();
    }
  }, { signal: ctx.signal });

  zoneEls.forEach((el) => {
    el.addEventListener('click', () => interactZone(el.dataset.zone), { signal: ctx.signal });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        interactZone(el.dataset.zone);
      }
    }, { signal: ctx.signal });
  });

  canvas.addEventListener('pointerdown', (e) => {
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const { ra, rv, la, lv, lungs } = layout;
    if (!ra) return;
    const hit = (r) => px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h;
    if (hit(ra)) interactZone('RA');
    else if (hit(rv)) interactZone('RV');
    else if (hit(lungs)) interactZone('lungs');
    else if (hit(la)) interactZone('LA');
    else if (hit(lv)) interactZone('LV');
  }, { signal: ctx.signal });

  lab.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'BUTTON')) return;
    if (e.key === 'd' || e.key === 'D') {
      e.preventDefault();
      runDemo();
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      initStep(st.step, true);
    } else if ((e.key === 'Enter' || e.key === ' ') && e.target === canvas) {
      e.preventDefault();
      const target = expectedTargetForStep() || (st.at === 'body' ? 'RA' : st.at);
      if (target && target !== 'aorta') interactZone(target);
    }
  }, { signal: ctx.signal });

  const ro = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const w = Math.floor(entry.contentRect.width);
      if (w > 0 && w !== cssW) {
        cssW = w;
        computeLayout();
        drawScene();
      }
    }
  });
  ro.observe(stage);

  cssW = Math.max(300, Math.floor(stage.getBoundingClientRect().width || lab.getBoundingClientRect().width || 640));
  computeLayout();

  if (ctx.shot === 'poster') {
    st.step = 3;
    st.phase = 'act';
    st.at = 'LV';
    st.oxygenated = true;
    st.valves = true;
    st.backflow = false;
    st.laps = 1;
    st.visited = ['RA', 'RV', 'lungs', 'LA', 'LV'];
    valveOpen.aortic = 0.85;
    squeeze.LV = 0.5;
    syncTargets(true);
    spawnGasParticles(layout.lungs.lx, layout.lungs.cy);
    renderUI();
    drawScene();
  } else {
    initStep(1, false);
    drawScene();
  }

  ctx.onTick(tick);

  function reset() {
    initStep(1, false);
    drawScene();
  }

  function destroy() {
    ro.disconnect();
    autoDemoQueue = [];
  }

  (window.__labs ||= {})['L3_heartpath'] = {
    setStep(n) {
      const stepNum = Math.max(1, Math.min(4, Number(n) || 1));
      initStep(stepNum, true);
      drawScene();
    },
    setParam(key, value) {
      if (key === 'step') {
        initStep(Math.max(1, Math.min(4, Number(value) || 1)), true);
      } else if (key === 'phase') {
        st.phase = String(value);
        renderUI();
      } else if (key === 'at') {
        st.at = String(value);
        addVisited(st.at);
        syncTargets(true);
        renderUI();
      } else if (key === 'oxygenated') {
        st.oxygenated = Boolean(value);
        syncTargets(true);
        renderUI();
      } else if (key === 'valves') {
        st.valves = Boolean(value);
        st.backflow = false;
        if (st.step === 4) st.at = 'RV';
        syncTargets(true);
        renderUI();
      } else if (key === 'backflow') {
        st.backflow = Boolean(value);
        syncTargets(true);
        renderUI();
      } else if (key === 'laps') {
        st.laps = Number(value) || 0;
      } else if (key === 'visited' && Array.isArray(value)) {
        st.visited = [...value];
      }
      drawScene();
    },
    run() {
      runDemo();
    },
    state() {
      return {
        step: st.step,
        phase: st.phase,
        at: st.at,
        oxygenated: st.oxygenated,
        valves: st.valves,
        backflow: st.backflow,
        laps: st.laps,
        visited: [...st.visited]
      };
    }
  };

  return { reset, destroy };
}
