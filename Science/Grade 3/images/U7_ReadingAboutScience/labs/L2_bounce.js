export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--ctrl-bar:#94a3b8;--exp-cedric:#8b5cf6;--exp-spring:#0284c7;--exp-leaf:#ea580c;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;max-width:800px;margin:0 auto;box-sizing:border-box;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex:1;min-width:0;gap:6px}.lab .ck-ui-tab{flex:1;min-width:0;min-height:44px;padding:6px 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px}.lab .ck-ui-icon{flex:0 0 44px;width:44px;height:44px;min-width:44px;min-height:44px;padding:0;display:inline-flex;align-items:center;justify-content:center;font-size:18px}.lab-stage{display:flex;flex-direction:row;gap:12px;margin-bottom:12px}.lab-canvas-wrap{flex:1.1;min-width:0;background:var(--card);border:1px solid var(--border);border-radius:14px;overflow:hidden;position:relative}.lab-canvas{display:block;width:100%;touch-action:none}.lab-board{flex:1;min-width:0;background:var(--card);border:1px solid var(--border);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;justify-content:space-between}.board-head{display:flex;align-items:center;justify-content:space-between;gap:6px;padding-bottom:6px;border-bottom:1px solid var(--border);font-size:14px;font-weight:700;color:var(--primary)}.board-legend{display:flex;gap:8px;font-size:12px;font-weight:500;color:var(--muted)}.legend-dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:3px;vertical-align:middle}.board-rows{display:flex;flex-direction:column;gap:8px;margin:8px 0}.board-row{padding:6px 8px;border-radius:10px;border:1px solid transparent;background:#f9fcfc;transition:transform 0.25s ease,background-color 0.2s ease,border-color 0.2s ease}.board-row.is-current{background:var(--primary-soft);border-color:#9ecbd1}.row-top{display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:13px;margin-bottom:4px}.row-name{font-weight:700;display:flex;align-items:center;gap:5px;white-space:nowrap}.row-tag{font-size:11px;padding:1px 6px;border-radius:999px;font-weight:600}.row-tag.is-ctrl{background:#e2e8f0;color:#475569}.row-tag.is-exp{background:#ffedd5;color:#9a3412}.row-avg-num{font-weight:700;font-size:13px;color:var(--text);white-space:nowrap}.row-dots{display:flex;flex-wrap:wrap;align-items:center;gap:3px;min-height:12px;margin-bottom:5px}.trial-dot{width:7px;height:7px;border-radius:50%;background:var(--primary);opacity:0.8}.trial-dot.is-latest{transform:scale(1.3);background:#dc2626;opacity:1}.dots-empty{font-size:12px;color:var(--muted)}.row-bar-track{width:100%;height:10px;background:#e8f0f1;border-radius:999px;overflow:hidden}.row-bar-fill{height:100%;width:0%;border-radius:999px;transition:width 0.25s ease}.board-foot{display:flex;justify-content:space-between;font-size:12px;color:var(--muted);border-top:1px solid var(--border);padding-top:6px}.lab-bottom{display:flex;flex-direction:row;gap:12px;align-items:stretch}.lab-msg-card{flex:1.05;min-width:0;background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;justify-content:space-between;gap:10px}.msg-prompt{font-size:15px;font-weight:700;line-height:1.5;margin:0}.msg-choices{display:flex;gap:8px;flex-wrap:wrap}.lab .ck-ui-choice{flex:1;min-width:100px;min-height:44px;white-space:nowrap}.msg-feedback{background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:8px;padding:8px 10px;font-size:14px;line-height:1.5}.msg-feedback p{margin:0 0 4px 0}.msg-feedback p:last-child{margin-bottom:0}.msg-quote{font-size:13px;color:var(--muted);background:#f8fbfb;border:1px dashed var(--border);border-radius:8px;padding:7px 10px;line-height:1.45}.lab-ctrl-card{flex:1;min-width:0;background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;gap:10px}.ctrl-section-label{font-size:13px;font-weight:700;color:var(--muted);margin-bottom:5px;display:flex;justify-content:space-between;align-items:center}.sole-grid{display:flex;flex-wrap:wrap;gap:6px}.lab .sole-btn{flex:1 1 calc(33.33% - 6px);min-width:92px;min-height:44px;padding:6px 8px;font-size:13px;white-space:nowrap}.height-box{background:#f8fbfb;border:1px solid var(--border);border-radius:10px;padding:8px 10px}.height-row{display:flex;align-items:center;gap:10px}.height-slider{flex:1;min-width:0;height:28px;accent-color:var(--primary);cursor:pointer}.height-slider:disabled{cursor:not-allowed;opacity:0.65}.height-val{font-size:14px;font-weight:700;color:var(--primary);white-space:nowrap}.drop-row{display:flex;gap:8px}.lab .drop-btn{flex:1;min-height:44px;font-size:14px;white-space:nowrap}.sec-row{display:flex;gap:8px}.lab .ck-ui-sec{flex:1;min-height:44px;white-space:nowrap}.lab .ck-ui-nav{display:flex;gap:8px;margin-top:auto}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1;min-height:44px;white-space:nowrap}.is-hidden{display:none !important}@media (max-width:559px){.lab{padding:8px}.lab-stage{flex-direction:column}.lab-bottom{flex-direction:column}}@media (max-width:520px){.lab .ck-ui-tabs{gap:4px}.lab .ck-ui-tab{font-size:12px;padding:4px 2px}.lab .sole-btn{flex:1 1 auto;min-width:0;font-size:12px;padding:4px 6px}}@media (prefers-reduced-motion:reduce){.board-row,.row-bar-fill{transition:none}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\">① 公平嗎？</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\">② 每種都測</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\">③ 誰贏了？</button></div><button type=\"button\" class=\"ck-ui-icon\" data-act=\"mute\" aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"lab-stage\"><div class=\"lab-canvas-wrap\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"中底落球測試台，按空白鍵落下金屬球\"></canvas></div><div class=\"lab-board\" aria-label=\"落球測試記錄表\"><div class=\"board-head\"><span>測試記錄表（單位：公分）</span><span class=\"board-legend\"><span><i class=\"legend-dot\" style=\"background:#94a3b8\"></i>控制組</span><span><i class=\"legend-dot\" style=\"background:#ea580c\"></i>實驗組</span></span></div><div class=\"board-rows\" data-board-rows></div><div class=\"board-foot\"><span>紅點＝最新一次</span><span data-progress-text>每種至少測 5 次</span></div></div></div><div class=\"lab-bottom\"><div class=\"lab-msg-card\"><p class=\"msg-prompt\" data-prompt></p><div class=\"msg-choices\" data-choices><button type=\"button\" class=\"ck-ui-choice\" data-choice=\"fair\">👍 公平</button><button type=\"button\" class=\"ck-ui-choice\" data-choice=\"unfair\">✋ 不公平</button></div><div class=\"msg-feedback is-hidden\" data-feedback></div><div class=\"msg-quote\" data-quote></div></div><div class=\"lab-ctrl-card\"><div><div class=\"ctrl-section-label\"><span>1. 選擇中底（變因）</span><span data-sole-group-label>控制組</span></div><div class=\"sole-grid\" data-sole-grid></div></div><div class=\"height-box\"><div class=\"ctrl-section-label\"><span>2. 落下高度</span><span class=\"height-val\" data-height-val>90 公分</span></div><div class=\"height-row\"><input type=\"range\" class=\"height-slider\" data-height-slider min=\"30\" max=\"90\" step=\"5\" value=\"90\" aria-label=\"落下高度（公分）\"></div></div><div><div class=\"ctrl-section-label\"><span>3. 放開金屬球</span><span data-trial-count>目前 0 次</span></div><div class=\"drop-row\"><button type=\"button\" class=\"ck-ui-op drop-btn\" data-act=\"drop1\">⬇️ 落下 1 次</button><button type=\"button\" class=\"ck-ui-op drop-btn\" data-act=\"drop10\">⚡ 落下 10 次</button></div></div><div class=\"sec-row\"><button type=\"button\" class=\"ck-ui-sec\" data-act=\"reset\">🔄 再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-act=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-act=\"next\">下一步 →</button></div></div></div></div>";
const SOLES = [
  { key: 'eva', name: 'EVA 泡棉', short: 'EVA泡棉', group: 'control', groupLabel: '控制組', base: 9.0, color: '#64748b' },
  { key: 'air', name: '塑膠氣囊', short: '塑膠氣囊', group: 'control', groupLabel: '控制組', base: 9.5, color: '#64748b' },
  { key: 'cedric', name: '「塞德利亞」泡棉', short: '塞德利亞', group: 'exp', groupLabel: '實驗組', base: 12.0, color: '#8b5cf6' },
  { key: 'spring', name: '螺旋彈簧', short: '螺旋彈簧', group: 'exp', groupLabel: '實驗組', base: 11.0, color: '#0284c7' },
  { key: 'leaf', name: '板簧', short: '板簧', group: 'exp', groupLabel: '實驗組', base: 15.0, color: '#ea580c' }
];

const QUOTES = {
  1: '課本說：「一次應該只研究一個變因。」',
  2: '課本說：「對每個鞋底測試了五十次。他們計算出金屬球在每款中底模型上的平均回彈高度。」',
  3: '課本說：「他們將金屬球從三英尺（約 90 公分）的高度落到五款中底上。」'
};

export function mount(root, ctx) {
  const signal = ctx?.signal;
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const boardRowsEl = root.querySelector('[data-board-rows]');
  const progressTextEl = root.querySelector('[data-progress-text]');
  const promptEl = root.querySelector('[data-prompt]');
  const choicesEl = root.querySelector('[data-choices]');
  const feedbackEl = root.querySelector('[data-feedback]');
  const quoteEl = root.querySelector('[data-quote]');
  const soleGridEl = root.querySelector('[data-sole-grid]');
  const soleGroupLabelEl = root.querySelector('[data-sole-group-label]');
  const heightSlider = root.querySelector('[data-height-slider]');
  const heightValEl = root.querySelector('[data-height-val]');
  const trialCountEl = root.querySelector('[data-trial-count]');
  const muteBtn = root.querySelector('[data-act="mute"]');
  const prevBtn = root.querySelector('[data-act="prev"]');
  const nextBtn = root.querySelector('[data-act="next"]');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const choiceBtns = Array.from(root.querySelectorAll('.ck-ui-choice'));

  let state = {
    step: 1,
    phase: 'guess',
    height: 90,
    sole: 'eva',
    choice: null,
    trials: { eva: [], air: [], cedric: [], spring: [], leaf: [] },
    averages: { eva: null, air: null, cedric: null, spring: null, leaf: null }
  };

  let anim = {
    active: false,
    ballCm: 90,
    targetPeakCm: 9,
    startCm: 90,
    stage: 'idle', // idle | fall | squish | rise | settle
    t: 0,
    squish: 0,
    peakMarkerCm: null,
    flashAlpha: 0,
    camFlash: 0,
    burstQueue: 0,
    particles: [],
    popups: [],
    ambientT: 0
  };

  let cssW = 360;
  let cssH = 340;

  // Build sole selector buttons
  const soleBtns = {};
  SOLES.forEach((s, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ck-ui-op sole-btn';
    b.dataset.sole = s.key;
    b.textContent = `${idx + 1}. ${s.short}`;
    b.title = `${s.name}（${s.groupLabel}）`;
    soleGridEl.appendChild(b);
    soleBtns[s.key] = b;
  });

  function round1(n) {
    return Math.round(n * 10) / 10;
  }

  function calcBounceCm(soleKey, dropHeight) {
    const info = SOLES.find(s => s.key === soleKey) || SOLES[0];
    const scaled = info.base * (dropHeight / 90);
    // Bounded triangular jitter in [-1.5, +1.5] with 0 mean for tight sample averages
    const jitter = (Math.random() + Math.random() - 1) * 1.5;
    return Math.max(0.5, round1(scaled + jitter));
  }

  function recomputeAverages() {
    for (const s of SOLES) {
      const arr = state.trials[s.key];
      if (!arr || arr.length === 0) {
        state.averages[s.key] = null;
      } else {
        const sum = arr.reduce((a, b) => a + b, 0);
        state.averages[s.key] = round1(sum / arr.length);
      }
    }
  }

  function playBounceSound(soleKey, peakCm) {
    const audio = ctx?.audio;
    if (!audio || !audio.enabled || !audio.context) return;
    const ac = audio.context;
    if (ac.state === 'suspended') {
      ac.resume().catch(() => {});
    }
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    const ratio = Math.min(1.5, Math.max(0.3, peakCm / 15));

    if (soleKey === 'eva') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(140 + ratio * 40, now);
      osc.frequency.exponentialRampToValueAtTime(65, now + 0.14);
    } else if (soleKey === 'air') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220 + ratio * 70, now);
      osc.frequency.exponentialRampToValueAtTime(130, now + 0.18);
    } else if (soleKey === 'cedric') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(260 + ratio * 90, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.22);
    } else if (soleKey === 'spring') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(320 + ratio * 120, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.12);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.28);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(380 + ratio * 150, now);
      osc.frequency.exponentialRampToValueAtTime(620, now + 0.1);
      osc.frequency.exponentialRampToValueAtTime(290, now + 0.26);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14 * ratio, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  function spawnEffects(x, y, soleKey, peakCm) {
    anim.camFlash = 1;
    if (reducedMotion) return;
    const colorMap = {
      eva: '#facc15',
      air: '#38bdf8',
      cedric: '#a855f7',
      spring: '#0284c7',
      leaf: '#f97316'
    };
    const c = colorMap[soleKey] || '#1f555c';
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI + (Math.PI * (i + 0.5)) / 10 + (Math.random() - 0.5) * 0.2;
      const spd = 45 + Math.random() * 65;
      anim.particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 20,
        life: 1,
        color: c,
        r: 2.5 + Math.random() * 2.5
      });
    }
    const word = peakCm >= 13.5 ? '咻彈！' : peakCm >= 11 ? '彈！' : '咚！';
    anim.popups.push({ x: x + 28, y: y - 14, text: word, life: 1, color: c });
  }

  function recordSingleTrial(soleKey, dropHeight, animate) {
    const val = calcBounceCm(soleKey, dropHeight);
    state.trials[soleKey].push(val);
    recomputeAverages();
    anim.peakMarkerCm = val;
    anim.flashAlpha = 1;

    if (animate) {
      anim.active = true;
      anim.stage = 'fall';
      anim.t = 0;
      anim.startCm = dropHeight;
      anim.ballCm = dropHeight;
      anim.targetPeakCm = val;
      anim.squish = 0;
    } else {
      anim.active = false;
      anim.stage = 'idle';
      anim.ballCm = state.height;
      anim.squish = 0;
      playBounceSound(soleKey, val);
    }
    checkStep2Completion();
    renderUI();
  }

  function triggerDrop(count) {
    if (count === 1) {
      anim.burstQueue = 0;
      recordSingleTrial(state.sole, state.height, true);
    } else {
      // Fast sequential burst of 10 trials
      recordSingleTrial(state.sole, state.height, true);
      anim.burstQueue = 9;
    }
  }

  function checkStep2Completion() {
    const allReady = SOLES.every(s => state.trials[s.key].length >= 5);
    if (state.step === 2 && allReady) {
      state.phase = 'result';
    }
    if (state.step === 3 && SOLES.every(s => state.trials[s.key].length >= 1)) {
      state.phase = 'result';
    }
  }

  function clearAllTrials() {
    for (const s of SOLES) {
      state.trials[s.key] = [];
      state.averages[s.key] = null;
    }
    anim.peakMarkerCm = null;
    anim.active = false;
    anim.stage = 'idle';
    anim.burstQueue = 0;
    anim.ballCm = state.height;
    anim.squish = 0;
  }

  function setStep(n) {
    const nextStep = Math.max(1, Math.min(3, Number(n) || 1));
    state.step = nextStep;
    anim.burstQueue = 0;
    anim.active = false;
    anim.stage = 'idle';

    if (nextStep === 1) {
      state.phase = state.choice ? 'result' : 'guess';
      if (state.choice) {
        state.height = 90;
      }
      anim.ballCm = state.height;
    } else if (nextStep === 2) {
      // Lock height at 90 cm; clear any unfair non-90 trials from Step 1
      if (state.height !== 90) {
        state.height = 90;
        clearAllTrials();
      } else if (state.choice && Object.values(state.trials).some(arr => arr.length > 0 && arr.length < 5)) {
        // Keep valid 90cm trials if user already started testing at 90cm
      }
      state.height = 90;
      anim.ballCm = 90;
      const allReady = SOLES.every(s => state.trials[s.key].length >= 5);
      state.phase = allReady ? 'result' : 'act';
    } else if (nextStep === 3) {
      state.height = 90;
      anim.ballCm = 90;
      // Ensure every sole has at least 5 trials so ranking is meaningful if jumped directly
      for (const s of SOLES) {
        while (state.trials[s.key].length < 5) {
          state.trials[s.key].push(calcBounceCm(s.key, 90));
        }
      }
      recomputeAverages();
      const topSole = SOLES.slice().sort((a, b) => (state.averages[b.key] || 0) - (state.averages[a.key] || 0))[0];
      state.sole = topSole ? topSole.key : 'leaf';
      anim.peakMarkerCm = state.averages[state.sole];
      state.phase = 'result';
    }
    renderUI();
  }

  function renderBoard() {
    const isRanked = state.step === 3;
    const ordered = SOLES.slice();
    if (isRanked) {
      ordered.sort((a, b) => (state.averages[b.key] ?? -1) - (state.averages[a.key] ?? -1));
    }

    boardRowsEl.innerHTML = '';
    ordered.forEach((s, idx) => {
      const trials = state.trials[s.key];
      const avg = state.averages[s.key];
      const row = document.createElement('div');
      row.className = 'board-row' + (state.sole === s.key ? ' is-current' : '');

      const top = document.createElement('div');
      top.className = 'row-top';

      const nameWrap = document.createElement('span');
      nameWrap.className = 'row-name';
      const rankPrefix = isRanked ? `${idx + 1}. ` : '';
      nameWrap.textContent = `${rankPrefix}${s.name}`;

      const tag = document.createElement('span');
      tag.className = 'row-tag ' + (s.group === 'control' ? 'is-ctrl' : 'is-exp');
      tag.textContent = s.groupLabel;
      nameWrap.appendChild(tag);

      const avgEl = document.createElement('span');
      avgEl.className = 'row-avg-num';
      avgEl.textContent = avg !== null ? `平均 ${avg.toFixed(1)} 公分` : '尚未測試';

      top.appendChild(nameWrap);
      top.appendChild(avgEl);

      const dots = document.createElement('div');
      dots.className = 'row-dots';
      if (trials.length === 0) {
        const empty = document.createElement('span');
        empty.className = 'dots-empty';
        empty.textContent = '還沒有紀錄';
        dots.appendChild(empty);
      } else {
        const showTrials = trials.slice(-20);
        showTrials.forEach((val, i) => {
          const d = document.createElement('span');
          d.className = 'trial-dot' + (i === showTrials.length - 1 ? ' is-latest' : '');
          d.title = `${val.toFixed(1)} 公分`;
          dots.appendChild(d);
        });
        if (trials.length > 20) {
          const more = document.createElement('span');
          more.className = 'dots-empty';
          more.textContent = `共${trials.length}次`;
          dots.appendChild(more);
        }
      }

      const track = document.createElement('div');
      track.className = 'row-bar-track';
      const fill = document.createElement('div');
      fill.className = 'row-bar-fill';
      const pct = avg !== null ? Math.min(100, Math.max(4, (avg / 18) * 100)) : 0;
      fill.style.width = `${pct}%`;
      if (isRanked) {
        fill.style.background = s.group === 'control' ? '#94a3b8' : s.color;
      } else {
        fill.style.background = s.group === 'control' ? '#64748b' : '#1f555c';
      }
      track.appendChild(fill);

      row.appendChild(top);
      row.appendChild(dots);
      row.appendChild(track);
      boardRowsEl.appendChild(row);
    });

    const readyCount = SOLES.filter(s => state.trials[s.key].length >= 5).length;
    if (state.step === 1) {
      progressTextEl.textContent = state.choice ? '高度已鎖定 90 公分' : '可試拉高度滑桿觀察';
    } else if (state.step === 2) {
      progressTextEl.textContent = `已完成 ${readyCount} / 5 款（每款 ≥ 5 次）`;
    } else {
      progressTextEl.textContent = '灰條＝控制組｜彩條＝實驗組';
    }
  }

  function renderUI() {
    tabBtns.forEach(btn => {
      const s = Number(btn.dataset.step);
      btn.classList.toggle('is-active', s === state.step);
    });

    if (muteBtn) {
      muteBtn.textContent = ctx?.audio?.enabled === false ? '🔇' : '🔊';
    }

    const curSoleObj = SOLES.find(s => s.key === state.sole) || SOLES[0];
    soleGroupLabelEl.textContent = `${curSoleObj.name}（${curSoleObj.groupLabel}）`;
    Object.entries(soleBtns).forEach(([k, btn]) => {
      btn.classList.toggle('is-on', k === state.sole);
    });

    const heightLocked = state.step >= 2 || (state.step === 1 && state.choice !== null);
    heightSlider.value = String(state.height);
    heightSlider.disabled = heightLocked;
    heightValEl.textContent = heightLocked ? `${state.height} 公分（已固定）` : `${state.height} 公分`;

    const curCount = state.trials[state.sole].length;
    trialCountEl.textContent = `此款已測 ${curCount} 次`;

    // Step-specific pedagogical copy
    choicesEl.classList.toggle('is-hidden', state.step !== 1);
    choiceBtns.forEach(btn => {
      btn.classList.toggle('is-selected', state.choice === btn.dataset.choice);
    });

    if (state.step === 1) {
      promptEl.textContent = '如果泡棉從 90 公分、彈簧從 30 公分落下，比較公平嗎？';
      if (state.choice) {
        feedbackEl.classList.remove('is-hidden');
        const prefix = state.choice === 'unfair' ? '答對了！' : '想想看喔！';
        feedbackEl.innerHTML = `<p><strong>${prefix}不公平！</strong>一次只能改變一個變因。</p><p>我們把高度固定在 <strong>90 公分</strong>，只換不同的中底。</p>`;
      } else {
        feedbackEl.classList.add('is-hidden');
      }
    } else if (state.step === 2) {
      promptEl.textContent = '高度固定 90 公分！請把五種中底都測過，每種至少 5 次。';
      const allReady = SOLES.every(s => state.trials[s.key].length >= 5);
      if (allReady) {
        feedbackEl.classList.remove('is-hidden');
        feedbackEl.innerHTML = `<p><strong>五種都測完囉！</strong></p><p>為什麼要測很多次？因為每次結果都有一點不一樣，算<strong>平均</strong>比較準。</p>`;
      } else {
        feedbackEl.classList.add('is-hidden');
      }
    } else {
      promptEl.textContent = '五種中底的平均回彈高度排名出爐！哪一種彈得最高？';
      feedbackEl.classList.remove('is-hidden');
      feedbackEl.innerHTML = `<p><strong>板簧彈得最高（約 15 公分）！</strong></p><p>三種新設計（實驗組）都比市面上的控制組彈得高！</p>`;
    }

    quoteEl.textContent = QUOTES[state.step] || QUOTES[1];

    prevBtn.disabled = state.step === 1;
    nextBtn.disabled = state.step === 3;

    renderBoard();
  }

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    cssW = Math.max(260, Math.floor(rect.width));
    cssH = Math.max(270, Math.min(440, Math.round(cssW * 0.92)));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.height = `${cssH}px`;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawMidsole(cx, baseY, soleKey, squish) {
    const sq = Math.max(0, Math.min(1, squish));
    g.save();
    if (soleKey === 'eva') {
      const w = 88 + sq * 10;
      const h = 30 - sq * 9;
      const x = cx - w / 2;
      const y = baseY - h;
      const grad = g.createLinearGradient(x, y, x, baseY);
      grad.addColorStop(0, '#fef08a');
      grad.addColorStop(1, '#eab308');
      g.fillStyle = grad;
      g.strokeStyle = '#a16207';
      g.lineWidth = 2;
      g.beginPath();
      g.roundRect(x, y, w, h, 7);
      g.fill();
      g.stroke();
      // Foam pores
      g.fillStyle = 'rgba(255,255,255,0.65)';
      for (let i = 0; i < 9; i++) {
        const px = x + 12 + (i % 5) * 16;
        const py = y + 8 + Math.floor(i / 5) * 11 * (1 - sq * 0.25);
        g.beginPath();
        g.arc(px, py, 2, 0, Math.PI * 2);
        g.fill();
      }
    } else if (soleKey === 'air') {
      const w = 92 + sq * 10;
      const h = 32 - sq * 10;
      const x = cx - w / 2;
      const y = baseY - h;
      const grad = g.createLinearGradient(x, y, x, baseY);
      grad.addColorStop(0, 'rgba(186, 230, 253, 0.92)');
      grad.addColorStop(1, 'rgba(56, 189, 248, 0.85)');
      g.fillStyle = grad;
      g.strokeStyle = '#0284c7';
      g.lineWidth = 2;
      g.beginPath();
      g.roundRect(x, y, w, h, 14);
      g.fill();
      g.stroke();
      // Internal air chambers
      g.strokeStyle = 'rgba(255,255,255,0.85)';
      g.lineWidth = 2;
      [-24, 0, 24].forEach(dx => {
        g.beginPath();
        g.moveTo(cx + dx, y + 4);
        g.lineTo(cx + dx, baseY - 4);
        g.stroke();
      });
    } else if (soleKey === 'cedric') {
      const w = 90 + sq * 12;
      const h = 32 - sq * 11;
      const x = cx - w / 2;
      const y = baseY - h;
      const grad = g.createLinearGradient(x, y, x, baseY);
      grad.addColorStop(0, '#c084fc');
      grad.addColorStop(1, '#7e22ce');
      g.fillStyle = grad;
      g.strokeStyle = '#581c87';
      g.lineWidth = 2;
      g.beginPath();
      g.roundRect(x, y, w, h, 9);
      g.fill();
      g.stroke();
      // Special elastic beads
      g.fillStyle = 'rgba(243, 232, 255, 0.6)';
      for (let i = 0; i < 8; i++) {
        g.beginPath();
        g.arc(x + 14 + (i % 4) * 20, y + 9 + Math.floor(i / 4) * 12, 3, 0, Math.PI * 2);
        g.fill();
      }
    } else if (soleKey === 'spring') {
      const h = 36 - sq * 15;
      const topY = baseY - h;
      // Top and bottom plates
      g.fillStyle = '#475569';
      g.fillRect(cx - 34, baseY - 4, 68, 4);
      g.fillRect(cx - 34, topY, 68, 4);
      // Coils
      g.strokeStyle = '#0ea5e9';
      g.lineWidth = 3.5;
      g.lineCap = 'round';
      g.beginPath();
      const turns = 4;
      for (let i = 0; i <= turns; i++) {
        const ty = topY + 2 + ((h - 4) * i) / turns;
        const tx = i === 0 || i === turns ? cx : cx + (i % 2 === 0 ? -24 : 24);
        if (i === 0) g.moveTo(tx, ty);
        else g.lineTo(tx, ty);
      }
      g.stroke();
    } else {
      // Curved leaf spring
      const h = 34 - sq * 15;
      const span = 46 + sq * 8;
      g.strokeStyle = '#ea580c';
      g.lineWidth = 6;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(cx - span, baseY - 3);
      g.quadraticCurveTo(cx, baseY - h * 1.85, cx + span, baseY - 3);
      g.stroke();
      // Rubber feet
      g.fillStyle = '#334155';
      g.fillRect(cx - span - 5, baseY - 5, 10, 5);
      g.fillRect(cx + span - 5, baseY - 5, 10, 5);
    }
    g.restore();
  }

  function drawScene() {
    const w = cssW;
    const h = cssH;
    g.clearRect(0, 0, w, h);

    // Wall background gradient
    const wallGrad = g.createLinearGradient(0, 0, 0, h);
    wallGrad.addColorStop(0, '#eef6f7');
    wallGrad.addColorStop(0.82, '#e2eff1');
    wallGrad.addColorStop(1, '#d3e4e6');
    g.fillStyle = wallGrad;
    g.fillRect(0, 0, w, h);

    // Subtle classroom window light on top-right
    g.save();
    g.fillStyle = 'rgba(255,255,255,0.45)';
    g.beginPath();
    g.moveTo(w * 0.55, 0);
    g.lineTo(w, 0);
    g.lineTo(w, h * 0.55);
    g.lineTo(w * 0.72, h * 0.55);
    g.closePath();
    g.fill();
    g.restore();

    // Workbench surface at bottom
    const benchTop = h - 36;
    const benchGrad = g.createLinearGradient(0, benchTop, 0, h);
    benchGrad.addColorStop(0, '#d9a066');
    benchGrad.addColorStop(1, '#b57941');
    g.fillStyle = benchGrad;
    g.fillRect(0, benchTop, w, 36);
    g.strokeStyle = '#8c5828';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(0, benchTop);
    g.lineTo(w, benchTop);
    g.stroke();

    // Testing stand base & sole top reference (0 cm on meter stick = top of sole)
    const soleTopY = benchTop - 32;
    const meterTopY = 30;
    const meterSpanPx = soleTopY - meterTopY; // represents 0..100 cm
    const cmToY = cm => soleTopY - (cm / 100) * meterSpanPx;

    // Stand column & base
    const standX = Math.max(108, w * 0.48);
    g.fillStyle = '#475569';
    g.fillRect(standX - 58, benchTop - 6, 116, 6);

    // Upright Meter Stick (0 to 100 cm) on the wall behind
    const rulerX = Math.max(22, standX - 96);
    const rulerW = 44;
    g.fillStyle = '#fffbeb';
    g.strokeStyle = '#b45309';
    g.lineWidth = 1.5;
    g.beginPath();
    g.roundRect(rulerX, meterTopY - 8, rulerW, meterSpanPx + 14, 4);
    g.fill();
    g.stroke();

    g.font = 'bold 12px system-ui, sans-serif';
    g.textAlign = 'right';
    g.textBaseline = 'middle';
    for (let cm = 0; cm <= 100; cm += 5) {
      const y = cmToY(cm);
      const isMajor = cm % 10 === 0;
      g.strokeStyle = isMajor ? '#78350f' : '#d97706';
      g.lineWidth = isMajor ? 1.5 : 1;
      g.beginPath();
      g.moveTo(rulerX + rulerW, y);
      g.lineTo(rulerX + rulerW - (isMajor ? 12 : 7), y);
      g.stroke();
      if (isMajor && cm % 20 === 0) {
        g.fillStyle = '#78350f';
        g.fillText(`${cm}`, rulerX + rulerW - 14, y);
      }
    }
    g.fillStyle = '#92400e';
    g.font = 'bold 12px system-ui, sans-serif';
    g.textAlign = 'center';
    g.fillText('公分', rulerX + rulerW / 2, meterTopY - 16);

    // Draw selected midsole
    drawMidsole(standX, benchTop - 6, state.sole, anim.squish);

    // Sole label below bench
    const soleObj = SOLES.find(s => s.key === state.sole) || SOLES[0];
    g.fillStyle = '#ffffff';
    g.font = 'bold 13px system-ui, sans-serif';
    g.textAlign = 'center';
    g.fillText(soleObj.name, standX, benchTop + 18);

    // Drop height marker line & label
    const dropY = cmToY(state.height);
    g.save();
    g.setLineDash([4, 4]);
    g.strokeStyle = '#64748b';
    g.lineWidth = 1.2;
    g.beginPath();
    g.moveTo(rulerX + rulerW + 4, dropY);
    g.lineTo(standX + 46, dropY);
    g.stroke();
    g.restore();

    g.fillStyle = '#1f555c';
    g.font = 'bold 13px system-ui, sans-serif';
    g.textAlign = 'left';
    g.fillText(`落下高度 ${state.height} 公分`, Math.min(w - 122, standX + 22), dropY - 10);

    // Camera icon on top-right
    const camX = w - 42;
    const camY = 26;
    g.save();
    g.fillStyle = anim.camFlash > 0.1 ? '#fef08a' : '#ffffff';
    g.strokeStyle = '#1f555c';
    g.lineWidth = 1.5;
    g.beginPath();
    g.roundRect(camX - 16, camY - 11, 32, 22, 6);
    g.fill();
    g.stroke();
    g.beginPath();
    g.arc(camX, camY, 6, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = '#dc2626';
    g.beginPath();
    g.arc(camX + 10, camY - 6, 2.2, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#5e7376';
    g.font = '11px system-ui, sans-serif';
    g.textAlign = 'center';
    g.fillText('高速拍攝', camX, camY + 20);
    g.restore();

    // Peak rebound red dashed line & number
    if (anim.peakMarkerCm !== null) {
      const peakY = cmToY(anim.peakMarkerCm);
      g.save();
      g.setLineDash([5, 4]);
      g.strokeStyle = '#dc2626';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(rulerX + rulerW + 2, peakY);
      g.lineTo(Math.min(w - 10, standX + 86), peakY);
      g.stroke();
      g.restore();

      const badgeText = `${anim.peakMarkerCm.toFixed(1)} 公分`;
      g.font = 'bold 13px system-ui, sans-serif';
      const tw = g.measureText(badgeText).width + 12;
      const bx = Math.min(w - tw - 6, standX + 24);
      const by = Math.max(meterTopY + 14, peakY - 22);
      g.fillStyle = '#dc2626';
      g.beginPath();
      g.roundRect(bx, by, tw, 20, 6);
      g.fill();
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(badgeText, bx + tw / 2, by + 10);
    }

    // Metal ball
    const ballR = 12;
    const ballCenterY = cmToY(anim.ballCm) - ballR + anim.squish * 8;
    // Speed lines when moving fast
    if (anim.active && (anim.stage === 'fall' || anim.stage === 'rise')) {
      g.save();
      g.strokeStyle = 'rgba(31, 85, 92, 0.25)';
      g.lineWidth = 2;
      const dir = anim.stage === 'fall' ? -1 : 1;
      [-8, 0, 8].forEach(dx => {
        g.beginPath();
        g.moveTo(standX + dx, ballCenterY + dir * 16);
        g.lineTo(standX + dx, ballCenterY + dir * 34);
        g.stroke();
      });
      g.restore();
    }

    const ballGrad = g.createRadialGradient(standX - 4, ballCenterY - 4, 2, standX, ballCenterY, ballR);
    ballGrad.addColorStop(0, '#ffffff');
    ballGrad.addColorStop(0.35, '#cbd5e1');
    ballGrad.addColorStop(0.85, '#475569');
    ballGrad.addColorStop(1, '#1e293b');
    g.fillStyle = ballGrad;
    g.beginPath();
    g.arc(standX, ballCenterY, ballR, 0, Math.PI * 2);
    g.fill();

    // Particles & onomatopoeia popups
    anim.particles.forEach(p => {
      g.save();
      g.globalAlpha = Math.max(0, p.life);
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });

    anim.popups.forEach(pop => {
      g.save();
      g.globalAlpha = Math.max(0, pop.life);
      g.font = 'bold 16px system-ui, sans-serif';
      g.fillStyle = pop.color;
      g.textAlign = 'left';
      g.fillText(pop.text, pop.x, pop.y);
      g.restore();
    });
  }

  function tick(dtMs) {
    const dt = (dtMs || 16.67) / 1000;
    anim.ambientT += dt;
    if (anim.camFlash > 0) anim.camFlash = Math.max(0, anim.camFlash - dt * 2.5);

    // Update particles & popups
    for (let i = anim.particles.length - 1; i >= 0; i--) {
      const p = anim.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 180 * dt;
      p.life -= dt * 2.2;
      if (p.life <= 0) anim.particles.splice(i, 1);
    }
    for (let i = anim.popups.length - 1; i >= 0; i--) {
      const pop = anim.popups[i];
      pop.y -= 28 * dt;
      pop.life -= dt * 1.8;
      if (pop.life <= 0) anim.popups.splice(i, 1);
    }

    if (anim.active) {
      const speedMult = anim.burstQueue > 0 ? 2.8 : 1.0;
      anim.t += dt * speedMult;

      if (anim.stage === 'fall') {
        const dur = 0.24;
        const u = Math.min(1, anim.t / dur);
        anim.ballCm = anim.startCm * (1 - u * u);
        if (u >= 1) {
          anim.stage = 'squish';
          anim.t = 0;
          anim.squish = 1;
          playBounceSound(state.sole, anim.targetPeakCm);
          const soleTopY = cssH - 68;
          spawnEffects(Math.max(108, cssW * 0.48), soleTopY, state.sole, anim.targetPeakCm);
        }
      } else if (anim.stage === 'squish') {
        const dur = 0.08;
        const u = Math.min(1, anim.t / dur);
        anim.squish = 1 - u * 0.4;
        if (u >= 1) {
          anim.stage = 'rise';
          anim.t = 0;
          anim.squish = 0;
        }
      } else if (anim.stage === 'rise') {
        const dur = 0.26;
        const u = Math.min(1, anim.t / dur);
        const ease = 1 - (1 - u) * (1 - u);
        anim.ballCm = anim.targetPeakCm * ease;
        if (u >= 1) {
          anim.stage = 'settle';
          anim.t = 0;
        }
      } else if (anim.stage === 'settle') {
        const dur = 0.22;
        const u = Math.min(1, anim.t / dur);
        if (u >= 1) {
          anim.active = false;
          anim.stage = 'idle';
          anim.ballCm = state.height;
          if (anim.burstQueue > 0) {
            anim.burstQueue -= 1;
            recordSingleTrial(state.sole, state.height, true);
          }
        }
      }
    } else {
      // Gentle idle hover breathing
      const hover = reducedMotion ? 0 : Math.sin(anim.ambientT * 2.5) * 0.8;
      anim.ballCm = state.height + hover;
    }

    drawScene();
  }

  // Event listeners
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => setStep(Number(btn.dataset.step)), { signal });
  });

  choiceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (state.step !== 1) return;
      state.choice = btn.dataset.choice;
      state.phase = 'result';
      if (state.height !== 90) {
        state.height = 90;
        clearAllTrials();
      }
      anim.ballCm = 90;
      renderUI();
    }, { signal });
  });

  Object.entries(soleBtns).forEach(([k, btn]) => {
    btn.addEventListener('click', () => {
      state.sole = k;
      anim.burstQueue = 0;
      anim.active = false;
      anim.stage = 'idle';
      anim.ballCm = state.height;
      const last = state.trials[k][state.trials[k].length - 1];
      anim.peakMarkerCm = last !== undefined ? last : null;
      renderUI();
    }, { signal });
  });

  heightSlider.addEventListener('input', () => {
    if (heightSlider.disabled) return;
    state.height = Number(heightSlider.value);
    anim.ballCm = state.height;
    renderUI();
  }, { signal });

  root.querySelector('[data-act="drop1"]').addEventListener('click', () => triggerDrop(1), { signal });
  root.querySelector('[data-act="drop10"]').addEventListener('click', () => triggerDrop(10), { signal });

  function resetAll() {
    state.step = 1;
    state.phase = 'guess';
    state.height = 90;
    state.sole = 'eva';
    state.choice = null;
    clearAllTrials();
    renderUI();
  }

  root.querySelector('[data-act="reset"]').addEventListener('click', resetAll, { signal });
  prevBtn.addEventListener('click', () => setStep(state.step - 1), { signal });
  nextBtn.addEventListener('click', () => setStep(state.step + 1), { signal });

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      if (ctx?.audio) {
        ctx.audio.setEnabled(!ctx.audio.enabled);
        renderUI();
      }
    }, { signal });
  }

  canvas.addEventListener('pointerdown', () => {
    canvas.focus();
    triggerDrop(1);
  }, { signal });

  window.addEventListener('keydown', e => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (e.key >= '1' && e.key <= '5') {
      const idx = Number(e.key) - 1;
      state.sole = SOLES[idx].key;
      anim.ballCm = state.height;
      renderUI();
    } else if (e.key === ' ') {
      e.preventDefault();
      triggerDrop(1);
    } else if (e.key === 't' || e.key === 'T') {
      triggerDrop(10);
    } else if (e.key === 'r' || e.key === 'R') {
      resetAll();
    }
  }, { signal });

  const ro = new ResizeObserver(() => {
    resizeCanvas();
    drawScene();
  });
  ro.observe(canvas.parentElement);
  signal?.addEventListener('abort', () => ro.disconnect(), { once: true });

  resizeCanvas();

  // Poster shot state
  if (ctx?.shot === 'poster') {
    SOLES.forEach(s => {
      for (let i = 0; i < 6; i++) {
        state.trials[s.key].push(round1(s.base + ((i % 3) - 1) * 0.4));
      }
    });
    recomputeAverages();
    state.step = 3;
    state.phase = 'result';
    state.sole = 'leaf';
    anim.ballCm = 15.2;
    anim.peakMarkerCm = 15.2;
    anim.camFlash = 0.6;
  }

  renderUI();
  drawScene();

  if (ctx?.onTick) {
    ctx.onTick(tick);
  }

  // Global test hook
  (window.__labs ||= {})['L2_bounce'] = {
    setStep(n) {
      setStep(n);
    },
    setParam(key, value) {
      if (key === 'height') {
        const locked = state.step >= 2 || (state.step === 1 && state.choice !== null);
        if (!locked) {
          state.height = Math.max(30, Math.min(90, Number(value)));
          anim.ballCm = state.height;
        }
      } else if (key === 'sole') {
        if (typeof value === 'number' && SOLES[value - 1]) {
          state.sole = SOLES[value - 1].key;
        } else if (SOLES.some(s => s.key === value)) {
          state.sole = value;
        }
      } else if (key === 'choice' && state.step === 1) {
        state.choice = value;
        state.phase = 'result';
        state.height = 90;
      }
      renderUI();
    },
    run() {
      if (state.step === 1) {
        state.choice = 'unfair';
        state.phase = 'result';
        state.height = 90;
        recordSingleTrial(state.sole, 90, false);
      } else if (state.step === 2) {
        for (const s of SOLES) {
          while (state.trials[s.key].length < 5) {
            state.trials[s.key].push(calcBounceCm(s.key, 90));
          }
        }
        recomputeAverages();
        checkStep2Completion();
        renderUI();
      } else {
        setStep(3);
      }
    },
    state() {
      return JSON.parse(JSON.stringify({
        step: state.step,
        phase: state.phase,
        height: state.height,
        sole: state.sole,
        trials: state.trials,
        averages: state.averages
      }));
    }
  };

  return {
    reset: resetAll,
    destroy() {
      ro.disconnect();
    }
  };
}
