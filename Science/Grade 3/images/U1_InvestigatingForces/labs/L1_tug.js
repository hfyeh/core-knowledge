export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--force:#2f7fc1;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap}.lab-top .ck-ui-tabs{display:flex;flex-wrap:wrap;gap:6px;flex:1}.lab-top .ck-ui-tab{min-height:44px}.lab-top .ck-ui-icon{min-width:44px;min-height:44px;flex-shrink:0}.scene-wrap{width:100%;background:var(--card);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;margin-bottom:12px;position:relative}.scene-svg{display:block;width:100%;height:auto;min-height:240px;max-height:520px;touch-action:none;user-select:none;outline:none}.scene-svg:focus-visible{box-shadow:inset 0 0 0 3px var(--force)}.team-hit{cursor:pointer}.team-hit.is-locked{cursor:default}.bottom-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:stretch}.lab.is-narrow .bottom-grid{grid-template-columns:1fr}.msg-card,.ctrl-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:14px;display:flex;flex-direction:column;gap:10px}.ctrl-card{justify-content:space-between}.step-badge{display:inline-block;align-self:flex-start;background:var(--primary-soft);color:var(--primary);font-size:14px;font-weight:700;padding:4px 10px;border-radius:999px}.prompt-text{margin:0;font-size:17px;line-height:1.5;font-weight:700;color:var(--text)}.sub-text{margin:0;font-size:15px;line-height:1.5;color:var(--text)}.quote-box{margin:0;padding:10px 12px;background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:8px;font-size:14px;line-height:1.5;color:var(--primary)}.choice-row{display:flex;flex-wrap:wrap;gap:8px}.choice-row .ck-ui-choice{flex:1 1 90px;min-height:44px}.roster-box{display:flex;flex-direction:column;gap:8px;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:10px}.roster-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.roster-label{font-size:15px;font-weight:700;display:flex;align-items:center;gap:6px}.roster-heads{display:flex;align-items:center;gap:4px;min-height:28px}.team-btns{display:grid;grid-template-columns:1fr 1fr;gap:6px}.team-btns .ck-ui-op{min-height:44px;width:100%}.op-group{display:flex;flex-direction:column;gap:8px}.op-group .ck-ui-op,.sec-group .ck-ui-sec{min-height:44px;width:100%}.sec-group{display:flex;flex-direction:column;gap:8px}.ck-ui-nav{display:flex;justify-content:flex-end;gap:8px;margin-top:auto;padding-top:6px}.ck-ui-nav .ck-ui-prev,.ck-ui-nav .ck-ui-next{min-height:44px;flex:1}.is-hidden{display:none !important}@media (prefers-reduced-motion:reduce){.lab *{transition:none !important;animation:none !important}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 一樣多人</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 右隊多一人</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 你來排排看</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\">🔊</button></div><div class=\"scene-wrap\"><svg class=\"scene-svg\" viewBox=\"0 0 800 400\" tabindex=\"0\" role=\"img\" aria-label=\"學校操場拔河實驗場景：左右兩隊小朋友拉著同一條繩子，上方藍色箭頭表示拉力大小與方向\"></svg></div><div class=\"bottom-grid\"><div class=\"msg-card\"><span class=\"step-badge\" data-badge>步驟 ① · 先猜一猜</span><p class=\"prompt-text\" data-prompt></p><div class=\"choice-row\" data-choices></div><p class=\"sub-text is-hidden\" data-result></p><p class=\"quote-box is-hidden\" data-quote></p></div><div class=\"ctrl-card\"><div class=\"op-group is-hidden\" data-ops><div class=\"roster-box\"><div class=\"roster-row\"><span class=\"roster-label\" style=\"color:#c85a32\">左隊（橘衣）</span><span class=\"roster-heads\" data-heads-left></span></div><div class=\"roster-row\"><span class=\"roster-label\" style=\"color:#1f6f78\">右隊（綠衣）</span><span class=\"roster-heads\" data-heads-right></span></div></div><div class=\"team-btns is-hidden\" data-team-btns><button type=\"button\" class=\"ck-ui-op\" data-act=\"left+\">左隊 +1</button><button type=\"button\" class=\"ck-ui-op\" data-act=\"right+\">右隊 +1</button><button type=\"button\" class=\"ck-ui-op\" data-act=\"left-\">左隊 −1</button><button type=\"button\" class=\"ck-ui-op\" data-act=\"right-\">右隊 −1</button></div><button type=\"button\" class=\"ck-ui-op\" data-act=\"pull\">開始拉！</button></div><div class=\"sec-group is-hidden\" data-secs><button type=\"button\" class=\"ck-ui-sec\" data-act=\"retry\">再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-act=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-act=\"next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const lab = root.querySelector('.lab');
  const svg = root.querySelector('.scene-svg');
  const tabs = [...root.querySelectorAll('.ck-ui-tab')];
  const muteBtn = root.querySelector('[data-mute]');
  const badgeEl = root.querySelector('[data-badge]');
  const promptEl = root.querySelector('[data-prompt]');
  const choicesEl = root.querySelector('[data-choices]');
  const resultEl = root.querySelector('[data-result]');
  const quoteEl = root.querySelector('[data-quote]');
  const opsEl = root.querySelector('[data-ops]');
  const teamBtnsEl = root.querySelector('[data-team-btns]');
  const secsEl = root.querySelector('[data-secs]');
  const headsLeftEl = root.querySelector('[data-heads-left]');
  const headsRightEl = root.querySelector('[data-heads-right]');
  const prevBtn = root.querySelector('[data-act="prev"]');
  const nextBtn = root.querySelector('[data-act="next"]');
  const pullBtn = root.querySelector('[data-act="pull"]');
  const retryBtn = root.querySelector('[data-act="retry"]');
  const teamBtnMap = {
    'left+': root.querySelector('[data-act="left+"]'),
    'left-': root.querySelector('[data-act="left-"]'),
    'right+': root.querySelector('[data-act="right+"]'),
    'right-': root.querySelector('[data-act="right-"]')
  };

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PULL_DURATION = 3.0;
  const SPEED_FACTOR = 0.045;
  const MAX_OFFSET = 0.12;

  const STEP_CONFIG = {
    1: {
      title: '步驟 ① · 一樣多人',
      question: '兩隊一樣多人，繩子會怎樣？',
      choices: [
        { id: 'left', label: '⬅️ 往左' },
        { id: 'none', label: '⏸️ 不動' },
        { id: 'right', label: '➡️ 往右' }
      ],
      answer: 'none',
      left: 2,
      right: 2,
      editable: false,
      hint: '按「開始拉！」，觀察中間的紅布條和藍色箭頭。',
      resultText: () => '兩邊的力一樣大，方向相反——這是平衡力，繩子不動。',
      quote: '課本說：「當實力相當的兩支隊伍進行拔河比賽時，繩子可能完全不動……作用在繩子上的力就是平衡力。」'
    },
    2: {
      title: '步驟 ② · 右隊多一人',
      question: '右隊多一個人，繩子會往哪邊動？',
      choices: [
        { id: 'left', label: '⬅️ 往左' },
        { id: 'none', label: '⏸️ 不動' },
        { id: 'right', label: '➡️ 往右' }
      ],
      answer: 'right',
      left: 2,
      right: 3,
      editable: false,
      hint: '按「開始拉！」，比較兩邊藍色箭頭的長短。',
      resultText: () => '右邊的拉力比較大——這是不平衡力，繩子往右動。',
      quote: '課本說：「當其中一側以大於另一側的力拉繩時……不平衡力會導致物體的運動狀態發生改變，其中一隊將開始贏得這場拔河比賽。」'
    },
    3: {
      title: '步驟 ③ · 你來排排看',
      question: '任務：讓左隊贏！',
      choices: null,
      answer: null,
      left: 2,
      right: 2,
      editable: true,
      hint: '改變兩隊的人數（也可以直接點操場上的隊伍），再按「開始拉！」。',
      resultText: (w) => {
        if (w === 'left') return '左隊人數比較多，左邊拉力比較大，左隊贏了！';
        if (w === 'right') return '右隊人數比較多，右邊拉力比較大，右隊贏了！';
        return '兩隊人數一樣多，拉力平衡，繩子不動。';
      },
      quote: '課本說：「誰的力比較大，東西就往那邊動。」「理解力的一種方法是畫箭頭來表示它們的方向。」'
    }
  };

  let state = {
    step: 1,
    phase: 'guess', // 'guess' | 'ready' | 'pulling' | 'done'
    guess: null,
    left: 2,
    right: 2,
    ropeOffset: 0,
    winner: null,
    selectedTeam: 'left',
    pullElapsed: 0,
    idleTime: 0,
    isNarrow: false
  };

  let lastChantStep = -1;

  function playTone(freq, dur, type = 'sine', vol = 0.08, slideTo = null) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function playWinSound(winner) {
    if (winner === 'none') {
      playTone(440, 0.14, 'triangle', 0.07);
      setTimeout(() => playTone(440, 0.22, 'triangle', 0.07), 150);
    } else {
      playTone(523.25, 0.12, 'triangle', 0.08);
      setTimeout(() => playTone(659.25, 0.12, 'triangle', 0.08), 110);
      setTimeout(() => playTone(783.99, 0.28, 'triangle', 0.09), 220);
    }
  }

  function updateMuteIcon() {
    const on = ctx.audio ? ctx.audio.enabled : true;
    muteBtn.textContent = on ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-label', on ? '關閉聲音' : '開啟聲音');
  }

  function renderHeadIcons(container, count, color) {
    let html = '';
    for (let i = 0; i < count; i++) {
      html += `<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="13" r="8" fill="#ffd9b3" stroke="#5a3e2b" stroke-width="1.5"/>
        <path d="M5 11 C5 5, 19 5, 19 11 C17 8, 7 8, 5 11 Z" fill="#3a2a21"/>
        <circle cx="9.5" cy="13" r="1.1" fill="#2b1e16"/>
        <circle cx="14.5" cy="13" r="1.1" fill="#2b1e16"/>
        <path d="M10 16 Q12 17.6 14 16" fill="none" stroke="#a64b35" stroke-width="1.3" stroke-linecap="round"/>
        <rect x="7" y="20" width="10" height="3" rx="1.5" fill="${color}"/>
      </svg>`;
    }
    container.innerHTML = html;
  }

  function initStep(n) {
    const cfg = STEP_CONFIG[n];
    state.step = n;
    state.left = cfg.left;
    state.right = cfg.right;
    state.ropeOffset = 0;
    state.winner = null;
    state.guess = null;
    state.pullElapsed = 0;
    state.phase = cfg.choices ? 'guess' : 'ready';
    lastChantStep = -1;
    syncUI();
    renderScene();
  }

  function selectGuess(choiceId) {
    if (state.phase !== 'guess') return;
    state.guess = choiceId;
    state.phase = 'ready';
    playTone(580, 0.08, 'sine', 0.06);
    syncUI();
    renderScene();
  }

  function changeTeam(side, delta) {
    const cfg = STEP_CONFIG[state.step];
    if (!cfg.editable) return;
    if (state.phase === 'pulling') return;
    if (state.phase === 'done') {
      state.phase = 'ready';
      state.ropeOffset = 0;
      state.winner = null;
      state.pullElapsed = 0;
    }
    state.selectedTeam = side;
    const nextVal = Math.max(1, Math.min(4, state[side] + delta));
    if (nextVal !== state[side]) {
      state[side] = nextVal;
      playTone(delta > 0 ? 520 : 390, 0.07, 'sine', 0.06);
      syncUI();
      renderScene();
    }
  }

  function startPull() {
    if (state.phase === 'guess') {
      const cfg = STEP_CONFIG[state.step];
      if (cfg.answer) state.guess = cfg.answer;
      state.phase = 'ready';
    }
    if (state.phase === 'done') {
      state.ropeOffset = 0;
      state.winner = null;
    }
    state.phase = 'pulling';
    state.pullElapsed = 0;
    state.ropeOffset = 0;
    state.winner = null;
    lastChantStep = -1;
    playTone(330, 0.12, 'triangle', 0.08, 440);
    syncUI();
    renderScene();
  }

  function retryStep() {
    const cfg = STEP_CONFIG[state.step];
    if (!cfg.editable) {
      state.left = cfg.left;
      state.right = cfg.right;
    }
    state.ropeOffset = 0;
    state.winner = null;
    state.pullElapsed = 0;
    state.phase = 'ready';
    lastChantStep = -1;
    playTone(420, 0.08, 'sine', 0.05);
    syncUI();
    renderScene();
  }

  function syncUI() {
    const cfg = STEP_CONFIG[state.step];

    tabs.forEach(t => {
      const s = Number(t.dataset.step);
      t.classList.toggle('is-active', s === state.step);
      t.setAttribute('aria-selected', s === state.step ? 'true' : 'false');
    });

    if (state.phase === 'guess') {
      badgeEl.textContent = `${cfg.title} · 先猜一猜`;
    } else if (state.phase === 'ready') {
      badgeEl.textContent = `${cfg.title} · 動手拉拉看`;
    } else if (state.phase === 'pulling') {
      badgeEl.textContent = `${cfg.title} · 用力拉！`;
    } else {
      badgeEl.textContent = `${cfg.title} · 看結果`;
    }

    promptEl.textContent = cfg.question;

    if (cfg.choices) {
      choicesEl.classList.remove('is-hidden');
      choicesEl.innerHTML = cfg.choices.map(c => {
        const sel = state.guess === c.id ? ' is-selected' : '';
        const dis = state.phase !== 'guess' ? ' disabled' : '';
        return `<button type="button" class="ck-ui-choice${sel}" data-choice="${c.id}"${dis}>${c.label}</button>`;
      }).join('');
    } else {
      choicesEl.classList.add('is-hidden');
      choicesEl.innerHTML = '';
    }

    if (state.phase === 'done') {
      let guessFeedback = '';
      if (cfg.answer && state.guess) {
        guessFeedback = state.guess === cfg.answer ? '你猜對了！' : '和猜的不一樣喔！';
      }
      resultEl.textContent = `${guessFeedback}${cfg.resultText(state.winner)}`;
      resultEl.classList.remove('is-hidden');
      quoteEl.textContent = cfg.quote;
      quoteEl.classList.remove('is-hidden');
    } else if (state.phase === 'ready' || state.phase === 'pulling') {
      resultEl.textContent = cfg.hint;
      resultEl.classList.remove('is-hidden');
      quoteEl.classList.add('is-hidden');
    } else {
      resultEl.classList.add('is-hidden');
      quoteEl.classList.add('is-hidden');
    }

    if (state.phase === 'guess') {
      opsEl.classList.add('is-hidden');
      secsEl.classList.add('is-hidden');
    } else {
      opsEl.classList.remove('is-hidden');
      renderHeadIcons(headsLeftEl, state.left, '#e86f44');
      renderHeadIcons(headsRightEl, state.right, '#248f96');

      if (cfg.editable) {
        teamBtnsEl.classList.remove('is-hidden');
        const busy = state.phase === 'pulling';
        teamBtnMap['left+'].disabled = busy || state.left >= 4;
        teamBtnMap['left-'].disabled = busy || state.left <= 1;
        teamBtnMap['right+'].disabled = busy || state.right >= 4;
        teamBtnMap['right-'].disabled = busy || state.right <= 1;
      } else {
        teamBtnsEl.classList.add('is-hidden');
      }

      pullBtn.disabled = state.phase === 'pulling';
      pullBtn.classList.toggle('is-on', state.phase === 'pulling');
      pullBtn.textContent = state.phase === 'pulling' ? '用力拉扯中…' : '開始拉！';

      if (state.phase === 'done') {
        secsEl.classList.remove('is-hidden');
        retryBtn.disabled = false;
      } else {
        secsEl.classList.add('is-hidden');
      }
    }

    prevBtn.disabled = state.step <= 1 || state.phase === 'pulling';
    nextBtn.disabled = state.step >= 3 || state.phase === 'pulling';
  }

  function drawKid(x, y, scale, side, idx, phase, pullElapsed, idleTime, isWinner, isLoser) {
    const dir = side === 'left' ? -1 : 1;
    const shirt = side === 'left' ? '#f2784b' : '#2a9d8f';
    const shirtDark = side === 'left' ? '#c95328' : '#1d7368';
    const shorts = side === 'left' ? '#3d5a80' : '#264653';

    let leanDeg = 0;
    let shakeX = 0;
    let shakeY = 0;
    let bounceY = 0;

    if (phase === 'pulling') {
      leanDeg = side === 'left' ? -22 : 22;
      if (!reduceMotion) {
        shakeX = Math.sin(pullElapsed * 38 + idx * 1.7) * 2.4;
        shakeY = Math.cos(pullElapsed * 44 + idx * 2.1) * 1.5;
      }
    } else if (phase === 'done') {
      if (isWinner) {
        leanDeg = side === 'left' ? -12 : 12;
        bounceY = reduceMotion ? 0 : -Math.abs(Math.sin(idleTime * 6 + idx)) * 7;
      } else if (isLoser) {
        leanDeg = side === 'left' ? 14 : -14;
      } else {
        leanDeg = side === 'left' ? -8 : 8;
      }
    } else {
      leanDeg = side === 'left' ? -10 : 10;
      bounceY = reduceMotion ? 0 : Math.sin(idleTime * 2.2 + idx * 1.2) * 1.5;
    }

    const blink = !reduceMotion && ((idleTime + idx * 1.3) % 4.2 > 4.02);
    const px = x + shakeX;
    const py = y + shakeY + bounceY;

    let sweat = '';
    if (phase === 'pulling' && !reduceMotion) {
      const sy = -54 - ((pullElapsed * 28 + idx * 9) % 14);
      const sx = side === 'left' ? 18 : -18;
      sweat = `<path d="M${sx} ${sy} Q${sx + 4} ${sy + 7} ${sx} ${sy + 10} Q${sx - 4} ${sy + 7} ${sx} ${sy} Z" fill="#6ec6ff" opacity="0.9"/>`;
    }

    let mouth = `<path d="M-4 -36 Q0 -32 4 -36" fill="none" stroke="#8c3b2b" stroke-width="2" stroke-linecap="round"/>`;
    if (phase === 'pulling') {
      mouth = `<ellipse cx="0" cy="-35" rx="4.5" ry="3.2" fill="#fff" stroke="#8c3b2b" stroke-width="1.6"/>
               <line x1="-4" y1="-35" x2="4" y2="-35" stroke="#8c3b2b" stroke-width="1.2"/>`;
    } else if (isWinner) {
      mouth = `<path d="M-5 -37 Q0 -29 5 -37 Z" fill="#d94e4e" stroke="#8c3b2b" stroke-width="1.5"/>`;
    } else if (isLoser) {
      mouth = `<path d="M-4 -33 Q0 -38 4 -33" fill="none" stroke="#8c3b2b" stroke-width="2" stroke-linecap="round"/>`;
    }

    const eyeLook = side === 'left' ? 1.5 : -1.5;
    const eyes = blink
      ? `<line x1="${-6 + eyeLook}" y1="-44" x2="${-2 + eyeLook}" y2="-44" stroke="#2b1e16" stroke-width="2" stroke-linecap="round"/>
         <line x1="${2 + eyeLook}" y1="-44" x2="${6 + eyeLook}" y2="-44" stroke="#2b1e16" stroke-width="2" stroke-linecap="round"/>`
      : `<circle cx="${-4 + eyeLook}" cy="-44" r="2.1" fill="#2b1e16"/>
         <circle cx="${4 + eyeLook}" cy="-44" r="2.1" fill="#2b1e16"/>
         <circle cx="${-4.6 + eyeLook}" cy="-44.7" r="0.7" fill="#fff"/>
         <circle cx="${3.4 + eyeLook}" cy="-44.7" r="0.7" fill="#fff"/>`;

    const handX = side === 'left' ? 18 : -18;
    const shoulderX = side === 'left' ? 4 : -4;

    return `<g transform="translate(${px.toFixed(1)}, ${py.toFixed(1)}) scale(${scale})">
      <ellipse cx="0" cy="30" rx="18" ry="5" fill="rgba(25,55,30,0.22)"/>
      <line x1="-5" y1="6" x2="${side === 'left' ? -13 : -7}" y2="27" stroke="#f7cba0" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="5" y1="6" x2="${side === 'left' ? 9 : 14}" y2="27" stroke="#f7cba0" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="${side === 'left' ? -13 : -7}" cy="28" rx="7" ry="4" fill="#ffffff" stroke="#3d5a80" stroke-width="1.6"/>
      <ellipse cx="${side === 'left' ? 10 : 15}" cy="28" rx="7" ry="4" fill="#ffffff" stroke="#3d5a80" stroke-width="1.6"/>
      <g transform="rotate(${leanDeg}, 0, 8)">
        <rect x="-11" y="-22" width="22" height="24" rx="8" fill="${shirt}" stroke="${shirtDark}" stroke-width="1.8"/>
        <path d="M-10 -2 L10 -2 L11 9 L2 9 L0 3 L-2 9 L-11 9 Z" fill="${shorts}"/>
        <line x1="${-shoulderX}" y1="-15" x2="${handX - dir * 4}" y2="-13" stroke="#e8b88a" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="0" cy="-42" r="15" fill="#ffd9b3" stroke="#7a5238" stroke-width="1.8"/>
        <path d="M-15 -44 C-15 -59, 15 -59, 15 -44 C11 -50, -11 -50, -15 -44 Z" fill="#3b281e"/>
        <circle cx="${side === 'left' ? -12 : 12}" cy="-50" r="5" fill="#3b281e"/>
        <circle cx="-8" cy="-39" r="2.6" fill="#f28b82" opacity="0.55"/>
        <circle cx="8" cy="-39" r="2.6" fill="#f28b82" opacity="0.55"/>
        ${eyes}
        ${mouth}
        ${sweat}
      </g>
      <line x1="${shoulderX}" y1="-13" x2="${handX}" y2="-14" stroke="#ffd9b3" stroke-width="6" stroke-linecap="round"/>
      <circle cx="${handX}" cy="-14" r="4.5" fill="#ffd9b3" stroke="#7a5238" stroke-width="1.5"/>
    </g>`;
  }

  function drawForceArrow(x1, x2, y, label) {
    const dir = x2 >= x1 ? 1 : -1;
    const len = Math.abs(x2 - x1);
    const headLen = Math.min(20, len * 0.36);
    const shaftEnd = x2 - dir * headLen;
    const shaftH = 12;
    const headH = 24;
    const labelOffset = Math.max(len / 2, 54);
    const labelX = x1 + dir * labelOffset;

    return `<g>
      <rect x="${Math.min(x1, shaftEnd).toFixed(1)}" y="${(y - shaftH / 2).toFixed(1)}" width="${Math.abs(shaftEnd - x1).toFixed(1)}" height="${shaftH}" rx="4" fill="#2f7fc1" stroke="#ffffff" stroke-width="2"/>
      <polygon points="${x2.toFixed(1)},${y} ${(shaftEnd).toFixed(1)},${y - headH / 2} ${(shaftEnd).toFixed(1)},${y + headH / 2}" fill="#2f7fc1" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/>
      <rect x="${(labelX - 38).toFixed(1)}" y="${(y - 34).toFixed(1)}" width="76" height="22" rx="11" fill="#ffffff" stroke="#2f7fc1" stroke-width="2"/>
      <text x="${labelX.toFixed(1)}" y="${(y - 19).toFixed(1)}" text-anchor="middle" font-size="14" font-weight="700" fill="#1f555c">${label}</text>
    </g>`;
  }

  function renderScene() {
    const W = state.isNarrow ? 560 : 800;
    const H = 400;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

    const cx = W / 2;
    const kidScale = state.isNarrow ? 1.12 : 1.33;
    const kidBaseY = 282;
    const ropeY = kidBaseY - 14 * kidScale;
    const jitter = (state.phase === 'pulling' && !reduceMotion)
      ? Math.sin(state.pullElapsed * 45) * 2.5
      : 0;
    const clothX = cx + state.ropeOffset * W + jitter;

    const unitArrow = state.isNarrow ? 34 : 46;
    const leftArrowLen = state.left * unitArrow;
    const rightArrowLen = state.right * unitArrow;
    const arrowY = 142;

    const kidSpacing = state.isNarrow ? 33 : 44;
    const innerGap = state.isNarrow ? 32 : 40;

    const cloudShift1 = ((state.idleTime * 6) % (W + 160)) - 80;
    const cloudShift2 = (((state.idleTime * 4) + W * 0.55) % (W + 160)) - 80;
    const treeSway = reduceMotion ? 0 : Math.sin(state.idleTime * 1.6) * 2;

    const treePositions = state.isNarrow ? [65, 195, 375, 495] : [80, 230, 560, 715];
    const treesSvg = treePositions.map((tx, i) => {
      const sc = i % 2 === 0 ? 1 : 0.85;
      return `<g transform="translate(${tx}, 248) scale(${sc})">
        <rect x="-6" y="-12" width="12" height="34" rx="4" fill="#8d6346"/>
        <g transform="rotate(${treeSway * (i % 2 === 0 ? 1 : -1)}, 0, -15)">
          <circle cx="0" cy="-34" r="26" fill="#6ab06e"/>
          <circle cx="-18" cy="-22" r="20" fill="#5a9e5e"/>
          <circle cx="18" cy="-22" r="20" fill="#77bd7b"/>
        </g>
      </g>`;
    }).join('');

    const leftKids = [];
    for (let i = 0; i < state.left; i++) {
      const kx = clothX - innerGap - i * kidSpacing;
      leftKids.push(drawKid(
        kx, kidBaseY, kidScale, 'left', i, state.phase, state.pullElapsed, state.idleTime,
        state.winner === 'left', state.winner === 'right'
      ));
    }
    const rightKids = [];
    for (let i = 0; i < state.right; i++) {
      const kx = clothX + innerGap + i * kidSpacing;
      rightKids.push(drawKid(
        kx, kidBaseY, kidScale, 'right', i, state.phase, state.pullElapsed, state.idleTime,
        state.winner === 'right', state.winner === 'left'
      ));
    }

    const handReach = 18 * kidScale;
    const ropeLeftEnd = clothX - innerGap - (state.left - 1) * kidSpacing - handReach * 0.6;
    const ropeRightEnd = clothX + innerGap + (state.right - 1) * kidSpacing + handReach * 0.6;

    const editable = STEP_CONFIG[state.step].editable && state.phase !== 'pulling';
    const boxPad = 24 * kidScale;
    const leftBoxLeft = clothX - innerGap - (state.left - 1) * kidSpacing - boxPad;
    const leftBoxW = (state.left - 1) * kidSpacing + boxPad * 2;
    const rightBoxLeft = clothX + innerGap - boxPad;
    const rightBoxW = (state.right - 1) * kidSpacing + boxPad * 2;

    const leftHighlight = (editable && state.selectedTeam === 'left')
      ? `<rect x="${leftBoxLeft.toFixed(1)}" y="196" width="${leftBoxW.toFixed(1)}" height="128" rx="14" fill="rgba(242,120,75,0.12)" stroke="#f2784b" stroke-width="2" stroke-dasharray="6 4"/>`
      : '';
    const rightHighlight = (editable && state.selectedTeam === 'right')
      ? `<rect x="${rightBoxLeft.toFixed(1)}" y="196" width="${rightBoxW.toFixed(1)}" height="128" rx="14" fill="rgba(42,157,143,0.12)" stroke="#2a9d8f" stroke-width="2" stroke-dasharray="6 4"/>`
      : '';

    let bannerSvg = '';
    if (state.phase === 'done' && state.winner) {
      const msg = state.winner === 'left' ? '🎉 左隊贏了！'
        : state.winner === 'right' ? '🎉 右隊贏了！'
        : '⚖️ 平衡，繩子不動！';
      const bColor = state.winner === 'left' ? '#e86f44'
        : state.winner === 'right' ? '#248f96'
        : '#1f555c';
      bannerSvg = `<g transform="translate(${cx}, 44)">
        <rect x="-118" y="-22" width="236" height="44" rx="22" fill="#ffffff" stroke="${bColor}" stroke-width="3"/>
        <text x="0" y="7" text-anchor="middle" font-size="20" font-weight="800" fill="${bColor}">${msg}</text>
      </g>`;
    }

    const net = state.right - state.left;
    let motionSvg = '';
    if (state.phase === 'pulling' && net !== 0 && !reduceMotion) {
      const mDir = net > 0 ? 1 : -1;
      for (let k = 0; k < 3; k++) {
        const ly = ropeY - 12 + k * 12;
        const lx1 = clothX - mDir * (24 + k * 10);
        const lx2 = lx1 - mDir * (22 + Math.abs(net) * 14);
        motionSvg += `<line x1="${lx1.toFixed(1)}" y1="${ly}" x2="${lx2.toFixed(1)}" y2="${ly}" stroke="#2f7fc1" stroke-width="2.5" stroke-linecap="round" opacity="0.65"/>`;
      }
    }

    svg.innerHTML = `
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#cdebf9"/>
          <stop offset="100%" stop-color="#eef9fd"/>
        </linearGradient>
        <linearGradient id="grassGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#9ad67a"/>
          <stop offset="100%" stop-color="#76b856"/>
        </linearGradient>
        <linearGradient id="trackGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f2dfb8"/>
          <stop offset="100%" stop-color="#e3c996"/>
        </linearGradient>
      </defs>

      <!-- Sky -->
      <rect x="0" y="0" width="${W}" height="260" fill="url(#skyGrad)"/>

      <!-- Sun -->
      <circle cx="${W - 64}" cy="54" r="26" fill="#ffe169" opacity="0.9"/>
      <circle cx="${W - 64}" cy="54" r="34" fill="#ffe169" opacity="0.28"/>

      <!-- Clouds -->
      <g transform="translate(${cloudShift1.toFixed(1)}, 48)" fill="#ffffff" opacity="0.88">
        <circle cx="0" cy="0" r="18"/><circle cx="18" cy="-4" r="22"/><circle cx="38" cy="2" r="16"/>
      </g>
      <g transform="translate(${cloudShift2.toFixed(1)}, 78)" fill="#ffffff" opacity="0.78">
        <circle cx="0" cy="0" r="14"/><circle cx="15" cy="-3" r="18"/><circle cx="30" cy="1" r="13"/>
      </g>

      <!-- Distant Hills -->
      <path d="M0 250 Q${W * 0.25} 195 ${W * 0.52} 245 Q${W * 0.78} 200 ${W} 242 L${W} 265 L0 265 Z" fill="#b4df9e"/>

      <!-- Trees -->
      ${treesSvg}

      <!-- Grass & Dirt Track -->
      <rect x="0" y="250" width="${W}" height="150" fill="url(#grassGrad)"/>
      <rect x="0" y="284" width="${W}" height="74" fill="url(#trackGrad)"/>
      <line x1="0" y1="284" x2="${W}" y2="284" stroke="#d4b47c" stroke-width="2"/>
      <line x1="0" y1="358" x2="${W}" y2="358" stroke="#d4b47c" stroke-width="2"/>

      <!-- White Chalk Center Line -->
      <line x1="${cx}" y1="286" x2="${cx}" y2="356" stroke="#ffffff" stroke-width="6" stroke-linecap="round" stroke-dasharray="10 6"/>
      <rect x="${cx - 32}" y="364" width="64" height="24" rx="12" fill="#ffffff" stroke="#5e7376" stroke-width="1.5"/>
      <text x="${cx}" y="381" text-anchor="middle" font-size="14" font-weight="700" fill="#1f3436">中線</text>

      ${leftHighlight}
      ${rightHighlight}

      <!-- Tug Rope -->
      <line x1="${ropeLeftEnd.toFixed(1)}" y1="${ropeY.toFixed(1)}" x2="${ropeRightEnd.toFixed(1)}" y2="${ropeY.toFixed(1)}" stroke="#8c6239" stroke-width="9" stroke-linecap="round"/>
      <line x1="${ropeLeftEnd.toFixed(1)}" y1="${ropeY.toFixed(1)}" x2="${ropeRightEnd.toFixed(1)}" y2="${ropeY.toFixed(1)}" stroke="#cfa063" stroke-width="5" stroke-linecap="round" stroke-dasharray="10 6"/>

      ${motionSvg}

      <!-- Kids -->
      ${leftKids.join('')}
      ${rightKids.join('')}

      <!-- Red Center Cloth -->
      <g transform="translate(${clothX.toFixed(1)}, ${ropeY.toFixed(1)})">
        <rect x="-7" y="-8" width="14" height="16" rx="4" fill="#d9383a" stroke="#8a1c1e" stroke-width="1.5"/>
        <path d="M-4 8 L-10 34 L-1 28 L0 8 Z" fill="#e64547" stroke="#8a1c1e" stroke-width="1.3"/>
        <path d="M4 8 L10 34 L1 28 L0 8 Z" fill="#d9383a" stroke="#8a1c1e" stroke-width="1.3"/>
      </g>

      <!-- Force Arrows above Rope -->
      <line x1="${clothX.toFixed(1)}" y1="${arrowY - 16}" x2="${clothX.toFixed(1)}" y2="${(ropeY - 12).toFixed(1)}" stroke="#2f7fc1" stroke-width="2" stroke-dasharray="4 4" opacity="0.7"/>
      ${drawForceArrow(clothX, clothX - leftArrowLen, arrowY, '左邊拉力')}
      ${drawForceArrow(clothX, clothX + rightArrowLen, arrowY, '右邊拉力')}

      <!-- Interactive Click Zones on Teams -->
      <rect class="team-hit${editable ? '' : ' is-locked'}" data-team-hit="left" x="0" y="185" width="${cx - 10}" height="155" fill="transparent"/>
      <rect class="team-hit${editable ? '' : ' is-locked'}" data-team-hit="right" x="${cx + 10}" y="185" width="${cx - 10}" height="155" fill="transparent"/>

      ${bannerSvg}
    `;
  }

  const offTick = ctx.onTick((dtMs) => {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    state.idleTime += dt;

    if (state.phase === 'pulling') {
      state.pullElapsed += dt;
      const net = state.right - state.left;

      const chantStep = Math.floor(state.pullElapsed / 0.75);
      if (chantStep > lastChantStep && state.pullElapsed < PULL_DURATION) {
        lastChantStep = chantStep;
        playTone(chantStep % 2 === 0 ? 290 : 340, 0.09, 'sine', 0.045);
      }

      if (net === 0) {
        state.ropeOffset = 0;
      } else {
        const dir = net > 0 ? 1 : -1;
        const raw = dir * SPEED_FACTOR * Math.abs(net) * state.pullElapsed;
        state.ropeOffset = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, raw));
      }

      if (state.pullElapsed >= PULL_DURATION) {
        state.pullElapsed = PULL_DURATION;
        state.phase = 'done';
        state.winner = net > 0 ? 'right' : net < 0 ? 'left' : 'none';
        playWinSound(state.winner);
        syncUI();
      }
    }

    renderScene();
  });

  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      const s = Number(btn.dataset.step);
      if (s !== state.step) initStep(s);
    }, { signal: ctx.signal });
  });

  muteBtn.addEventListener('click', () => {
    if (ctx.audio && ctx.audio.setEnabled) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      updateMuteIcon();
    }
  }, { signal: ctx.signal });

  choicesEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-choice]');
    if (btn) selectGuess(btn.dataset.choice);
  }, { signal: ctx.signal });

  Object.entries(teamBtnMap).forEach(([key, btn]) => {
    btn.addEventListener('click', () => {
      const side = key.startsWith('left') ? 'left' : 'right';
      const delta = key.endsWith('+') ? 1 : -1;
      changeTeam(side, delta);
    }, { signal: ctx.signal });
  });

  pullBtn.addEventListener('click', () => startPull(), { signal: ctx.signal });
  retryBtn.addEventListener('click', () => retryStep(), { signal: ctx.signal });

  prevBtn.addEventListener('click', () => {
    if (state.step > 1) initStep(state.step - 1);
  }, { signal: ctx.signal });

  nextBtn.addEventListener('click', () => {
    if (state.step < 3) initStep(state.step + 1);
  }, { signal: ctx.signal });

  svg.addEventListener('pointerdown', (e) => {
    svg.focus();
    const hit = e.target.closest('[data-team-hit]');
    if (!hit) return;
    const side = hit.dataset.teamHit;
    if (STEP_CONFIG[state.step].editable && state.phase !== 'pulling') {
      state.selectedTeam = side;
      const nextCount = state[side] >= 4 ? 1 : state[side] + 1;
      const delta = nextCount - state[side];
      changeTeam(side, delta);
    }
  }, { signal: ctx.signal });

  lab.addEventListener('keydown', (e) => {
    if (e.target && e.target.tagName === 'BUTTON' && e.key === ' ') return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      state.selectedTeam = 'left';
      renderScene();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      state.selectedTeam = 'right';
      renderScene();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      changeTeam(state.selectedTeam, 1);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      changeTeam(state.selectedTeam, -1);
    } else if (e.key === ' ') {
      e.preventDefault();
      if (state.phase !== 'guess' && state.phase !== 'pulling') startPull();
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      if (state.phase === 'done') retryStep();
    }
  }, { signal: ctx.signal });

  const ro = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const w = entry.contentRect.width;
      const narrow = w < 560;
      if (narrow !== state.isNarrow) {
        state.isNarrow = narrow;
        lab.classList.toggle('is-narrow', narrow);
        renderScene();
      }
    }
  });
  ro.observe(lab);

  updateMuteIcon();
  if (ctx.shot === 'poster') {
    state.step = 2;
    state.guess = 'right';
    state.left = 2;
    state.right = 3;
    state.phase = 'pulling';
    state.pullElapsed = 1.6;
    state.ropeOffset = 0.072;
    state.winner = null;
    syncUI();
    renderScene();
  } else {
    initStep(1);
  }

  (window.__labs ||= {})['L1_tug'] = {
    setStep(n) {
      const target = Math.max(1, Math.min(3, Number(n) || 1));
      initStep(target);
    },
    setParam(key, value) {
      if (key === 'left' || key === 'right') {
        state[key] = Math.max(1, Math.min(4, Number(value) || 1));
        if (state.phase === 'guess') state.phase = 'ready';
        syncUI();
        renderScene();
      } else if (key === 'guess') {
        selectGuess(value);
      }
    },
    run() {
      startPull();
    },
    state() {
      return {
        step: state.step,
        phase: state.phase,
        left: state.left,
        right: state.right,
        net: state.right - state.left,
        ropeOffset: Number(state.ropeOffset.toFixed(4)),
        winner: state.winner
      };
    }
  };

  function reset() {
    initStep(1);
  }

  function destroy() {
    ro.disconnect();
    if (typeof offTick === 'function') offTick();
  }

  return { reset, destroy };
}
