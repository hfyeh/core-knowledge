export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--cube:#2b8cbe;--sphere:#e67e22;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;max-width:800px;margin:0 auto;box-sizing:border-box;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab button{min-height:44px;padding:8px 12px;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;cursor:pointer}.lab button:disabled{cursor:not-allowed;opacity:0.5}.topbar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex:1;gap:6px;min-width:0}.ck-ui-tab{flex:1;min-width:0;padding:6px 6px;font-size:13px}.ck-ui-icon{flex:0 0 44px;width:44px;padding:0}.stage{display:flex;flex-direction:column;gap:10px;margin-bottom:10px}.canvas-wrap{position:relative;width:100%;background:var(--card);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden}.lab canvas{display:block;width:100%;touch-action:none}.data-panel{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:10px;display:flex;flex-direction:column;gap:8px}.panel-title{font-size:14px;font-weight:700;color:var(--primary);display:flex;justify-content:space-between;align-items:center}.data-table{width:100%;border-collapse:collapse;font-size:13px;text-align:center}.data-table th,.data-table td{border:1px solid var(--border);padding:6px 4px}.data-table th{background:var(--primary-soft);color:var(--primary);font-weight:700}.th-dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:4px}.cell-btn{width:100%;min-height:44px;font-size:14px;font-weight:700}.cell-filled{display:inline-flex;align-items:center;justify-content:center;min-height:36px;font-weight:700;font-size:15px;color:var(--primary)}.cell-locked{color:var(--muted);font-size:13px}.picker-box{background:var(--primary-soft);border:1px solid var(--border);border-radius:10px;padding:8px}.picker-label{font-size:13px;font-weight:700;margin-bottom:6px;color:var(--ink)}.picker-btns{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.picker-btns button{width:100%;padding:6px 4px;font-size:15px}.picker-hint{margin-top:6px;font-size:13px;font-weight:700;color:#b83b2b}.chart-box{border-top:1px solid var(--border);padding-top:8px}.chart-title{font-size:13px;font-weight:700;margin-bottom:6px;color:var(--primary)}.chart-rows{display:flex;flex-direction:column;gap:6px}.chart-row{display:grid;grid-template-columns:46px 1fr;align-items:center;gap:6px;font-size:13px}.bars{display:flex;flex-direction:column;gap:3px}.bar-line{display:flex;align-items:center;gap:6px}.bar-fill{height:11px;border-radius:6px;transition:width 0.35s ease}.bar-val{font-size:12px;font-weight:700}.cards{display:flex;flex-direction:column;gap:10px;margin-bottom:10px}.msg-card,.ctrl-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px}.msg-q{font-size:15px;font-weight:700;margin:0 0 8px;line-height:1.45}.choices{display:flex;flex-wrap:wrap;gap:8px}.choices .ck-ui-choice{flex:1 1 auto;font-size:14px}.msg-body{font-size:14px;line-height:1.5;margin:0}.msg-quote{margin:8px 0 0;padding:6px 10px;background:var(--primary-soft);border-left:3px solid var(--primary);border-radius:6px;font-size:13px;color:var(--primary)}.ctrl-card{display:flex;flex-direction:column;justify-content:center;gap:8px}.ctrl-card.is-hidden{display:none}.ctrl-card button{width:100%;font-size:15px}.ck-ui-nav{display:flex;justify-content:flex-end;gap:8px;width:100%}.ck-ui-nav button{min-width:112px;font-size:14px}@media (min-width:560px){.stage{flex-direction:row;align-items:flex-start}.canvas-wrap{flex:1 1 60%;align-self:flex-start}.data-panel{flex:1 1 40%;min-width:245px}.cards{flex-direction:row;align-items:stretch}.msg-card{flex:1 1 64%}.ctrl-card{flex:1 1 36%}}@media (max-width:520px){.lab{padding:8px}.ck-ui-tab{font-size:12px;padding:6px 2px}}";
export const html = "<div class=\"lab\"><div class=\"topbar\"><div class=\"ck-ui-tabs\" role=\"tablist\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 提出主張</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 蒐集資料</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 檢查證據</button></div><button type=\"button\" class=\"ck-ui-icon\" id=\"muteBtn\" aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"stage\"><div class=\"canvas-wrap\" id=\"canvasWrap\"><canvas id=\"scene\" tabindex=\"0\" aria-label=\"廚房桌上立方體冰與球形冰融化實驗場景\"></canvas></div><div class=\"data-panel\"><div class=\"panel-title\"><span>融化的水（毫升）</span><span id=\"fillCount\">0 / 6 格</span></div><table class=\"data-table\"><thead><tr><th>時間</th><th><span class=\"th-dot\" style=\"background:var(--cube)\"></span>立方體</th><th><span class=\"th-dot\" style=\"background:var(--sphere)\"></span>球體</th></tr></thead><tbody id=\"tableBody\"></tbody></table><div class=\"picker-box\" id=\"pickerBox\" hidden><div class=\"picker-label\" id=\"pickerLabel\">看量杯刻度選數字：</div><div class=\"picker-btns\" id=\"pickerBtns\"></div><div class=\"picker-hint\" id=\"pickerHint\" hidden>再看一次量杯的刻度</div></div><div class=\"chart-box\" id=\"chartBox\" hidden><div class=\"chart-title\">長條圖比較（立方體 vs 球體）</div><div class=\"chart-rows\" id=\"chartRows\"></div></div></div></div><div class=\"cards\"><div class=\"msg-card\" id=\"msgCard\"></div><div class=\"ctrl-card is-hidden\" id=\"ctrlCard\"><button type=\"button\" class=\"ck-ui-op\" id=\"fastBtn\">⏩ 快轉 10 分鐘</button><button type=\"button\" class=\"ck-ui-sec\" id=\"resetBtn\">↻ 再試一次</button></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" id=\"prevBtn\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" id=\"nextBtn\">下一步 →</button></div></div>";
export function mount(root, ctx) {
  const DATA = { 0: { cube: 0, sphere: 0 }, 10: { cube: 20, sphere: 10 }, 20: { cube: 45, sphere: 25 }, 30: { cube: 70, sphere: 40 } };
  const TIMES = [10, 20, 30];
  const KEYS = ['10-cube', '10-sphere', '20-cube', '20-sphere', '30-cube', '30-sphere'];
  const CHOICES_MAP = {
    '10-cube': [10, 15, 20, 25],
    '10-sphere': [5, 10, 15, 20],
    '20-cube': [35, 40, 45, 50],
    '20-sphere': [15, 20, 25, 30],
    '30-cube': [60, 65, 70, 75],
    '30-sphere': [30, 35, 40, 45]
  };
  const STEPS = {
    1: {
      q: '林說：立方體的冰會融化得比較快。你覺得呢？',
      opts: ['立方體比較快', '球體比較快', '一樣快'],
      act: '按「快轉 10 分鐘」一次，看量杯刻度填進第 1 列。',
      res: '把看到的數字寫進資料表，就是在蒐集資料！',
      quote: '課本說：林每十分鐘拍一張照片，將觀察結果記錄在資料表中。'
    },
    2: {
      q: '再過 10 分鐘，量杯裡的水會？',
      opts: ['變多', '變少', '不變'],
      act: '再按兩次「快轉 10 分鐘」，把第 2、3 列都填完。',
      res: '資料表把數字排整齊，很容易比較。',
      quote: '課本說：這讓林更容易尋找規律。'
    },
    3: {
      q: '資料支持林的主張嗎？',
      opts: ['支持', '不支持'],
      act: '',
      res: '每個時間點，立方體融化的水都比較多。資料是證據，支持林的主張！',
      quote: '如果資料不支持主張，也沒關係——資料告訴我們真相。'
    }
  };

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s) => root.querySelector(s);
  const canvas = $('#scene');
  const g = canvas.getContext('2d');
  const wrap = $('#canvasWrap');
  const tableBody = $('#tableBody');
  const pickerBox = $('#pickerBox');
  const pickerLabel = $('#pickerLabel');
  const pickerBtns = $('#pickerBtns');
  const pickerHint = $('#pickerHint');
  const chartBox = $('#chartBox');
  const chartRows = $('#chartRows');
  const msgCard = $('#msgCard');
  const ctrlCard = $('#ctrlCard');
  const fastBtn = $('#fastBtn');
  const resetBtn = $('#resetBtn');
  const prevBtn = $('#prevBtn');
  const nextBtn = $('#nextBtn');
  const muteBtn = $('#muteBtn');
  const fillCountEl = $('#fillCount');
  const tabBtns = [...root.querySelectorAll('.ck-ui-tab')];

  let st = {
    step: 1,
    phase: 'guess',
    minutes: 0,
    guesses: { 1: null, 2: null, 3: null },
    table: {},
    activeCell: null,
    wrongHint: false,
    photos: []
  };

  let anim = {
    t: 0,
    dispCube: 0,
    dispSphere: 0,
    flash: 0,
    popText: '',
    popT: 0,
    drops: []
  };

  let cssW = 480, cssH = 270;

  function beep(freq, dur = 0.08, type = 'sine', gainVal = 0.08) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    try {
      const ac = ctx.audio.context;
      if (ac.state === 'suspended') ac.resume();
      const o = ac.createOscillator();
      const gn = ac.createGain();
      o.type = type;
      o.frequency.value = freq;
      gn.gain.setValueAtTime(gainVal, ac.currentTime);
      gn.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
      o.connect(gn);
      gn.connect(ac.destination);
      o.start();
      o.stop(ac.currentTime + dur);
    } catch (_) {}
  }

  function updateMuteIcon() {
    const on = !ctx.audio || ctx.audio.enabled;
    muteBtn.textContent = on ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-label', on ? '聲音開啟，按一下靜音' : '已靜音，按一下開啟聲音');
  }

  function filledCount() {
    return KEYS.filter((k) => st.table[k] !== undefined).length;
  }

  function syncPhase() {
    const s = st.step;
    if (!st.guesses[s]) {
      st.phase = 'guess';
      return;
    }
    if (s === 1) {
      const ok = st.minutes >= 10 && st.table['10-cube'] === 20 && st.table['10-sphere'] === 10;
      st.phase = ok ? 'result' : 'act';
    } else if (s === 2) {
      const ok = st.minutes === 30 && filledCount() === 6;
      st.phase = ok ? 'result' : 'act';
    } else {
      st.phase = 'result';
    }
  }

  function nextUnfilledCell() {
    for (const m of TIMES) {
      if (m > st.minutes) break;
      for (const side of ['cube', 'sphere']) {
        const k = `${m}-${side}`;
        if (st.table[k] === undefined) return k;
      }
    }
    return null;
  }

  function ensurePrereqs(targetStep) {
    if (targetStep >= 2) {
      if (!st.guesses[1]) st.guesses[1] = STEPS[1].opts[0];
      if (st.minutes < 10) {
        st.minutes = 10;
        anim.dispCube = 20;
        anim.dispSphere = 10;
        if (!st.photos.includes(10)) st.photos.push(10);
      }
      st.table['10-cube'] = 20;
      st.table['10-sphere'] = 10;
    }
    if (targetStep === 3) {
      if (!st.guesses[2]) st.guesses[2] = STEPS[2].opts[0];
      st.minutes = 30;
      anim.dispCube = 70;
      anim.dispSphere = 40;
      st.photos = [10, 20, 30];
      st.table = { '10-cube': 20, '10-sphere': 10, '20-cube': 45, '20-sphere': 25, '30-cube': 70, '30-sphere': 40 };
      st.activeCell = null;
    }
  }

  function fastForward() {
    if (st.phase === 'guess') return;
    const maxMin = st.step === 1 ? 10 : 30;
    if (st.minutes >= maxMin) return;
    st.minutes += 10;
    if (!st.photos.includes(st.minutes)) st.photos.push(st.minutes);
    if (!reduceMotion) {
      anim.flash = 1;
      anim.popText = '喀擦！';
      anim.popT = 1;
      for (let i = 0; i < 8; i++) {
        anim.drops.push({
          side: i % 2 === 0 ? 'cube' : 'sphere',
          p: (i % 4) * 0.22,
          spd: 0.9 + (i % 3) * 0.25
        });
      }
    } else {
      anim.dispCube = DATA[st.minutes].cube;
      anim.dispSphere = DATA[st.minutes].sphere;
    }
    beep(680, 0.06, 'triangle', 0.09);
    setTimeout(() => beep(920, 0.09, 'sine', 0.07), 55);
    st.activeCell = nextUnfilledCell();
    st.wrongHint = false;
    syncPhase();
    renderUI();
  }

  function selectCell(key) {
    const [mStr] = key.split('-');
    if (Number(mStr) > st.minutes || st.table[key] !== undefined) return;
    st.activeCell = key;
    st.wrongHint = false;
    beep(520, 0.05, 'sine', 0.05);
    renderUI();
  }

  function pickNumber(val) {
    if (!st.activeCell) return;
    const [mStr, side] = st.activeCell.split('-');
    const correct = DATA[Number(mStr)][side];
    if (val === correct) {
      st.table[st.activeCell] = val;
      st.wrongHint = false;
      beep(587, 0.07, 'sine', 0.08);
      setTimeout(() => beep(880, 0.11, 'sine', 0.08), 70);
      st.activeCell = nextUnfilledCell();
      syncPhase();
    } else {
      st.wrongHint = true;
      beep(210, 0.16, 'sawtooth', 0.06);
    }
    renderUI();
  }

  function renderTable() {
    fillCountEl.textContent = `${filledCount()} / 6 格`;
    tableBody.innerHTML = '';
    for (const m of TIMES) {
      const tr = document.createElement('tr');
      const tdT = document.createElement('td');
      tdT.textContent = `${m} 分鐘`;
      tr.appendChild(tdT);

      for (const side of ['cube', 'sphere']) {
        const key = `${m}-${side}`;
        const td = document.createElement('td');
        const val = st.table[key];
        if (val !== undefined) {
          const sp = document.createElement('span');
          sp.className = 'cell-filled';
          sp.textContent = `${val}`;
          td.appendChild(sp);
        } else if (m <= st.minutes && st.phase !== 'guess') {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ck-ui-choice cell-btn' + (st.activeCell === key ? ' is-selected' : '');
          btn.dataset.cell = key;
          btn.textContent = st.activeCell === key ? '看量杯 ?' : '點我填';
          btn.setAttribute('aria-label', `${m}分鐘${side === 'cube' ? '立方體' : '球體'}空格`);
          td.appendChild(btn);
        } else {
          const sp = document.createElement('span');
          sp.className = 'cell-locked';
          sp.textContent = '—';
          td.appendChild(sp);
        }
        tr.appendChild(td);
      }
      tableBody.appendChild(tr);
    }

    if (st.activeCell && st.table[st.activeCell] === undefined) {
      const [mStr, side] = st.activeCell.split('-');
      pickerBox.hidden = false;
      pickerLabel.textContent = `${mStr} 分鐘（${side === 'cube' ? '立方體' : '球體'}量杯）是多少毫升？`;
      pickerBtns.innerHTML = '';
      CHOICES_MAP[st.activeCell].forEach((num, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice';
        b.dataset.num = String(num);
        b.textContent = `${num}`;
        b.setAttribute('aria-label', `選項 ${idx + 1}：${num} 毫升`);
        pickerBtns.appendChild(b);
      });
      pickerHint.hidden = !st.wrongHint;
    } else {
      pickerBox.hidden = true;
    }
  }

  function renderChart() {
    if (st.step !== 3 || filledCount() < 6) {
      chartBox.hidden = true;
      return;
    }
    chartBox.hidden = false;
    chartRows.innerHTML = '';
    for (const m of TIMES) {
      const cVal = st.table[`${m}-cube`] || 0;
      const sVal = st.table[`${m}-sphere`] || 0;
      const row = document.createElement('div');
      row.className = 'chart-row';
      row.innerHTML = `<div><strong>${m}分</strong></div>
        <div class="bars">
          <div class="bar-line"><div class="bar-fill" style="width:${(cVal / 80) * 100}%;background:var(--cube)"></div><span class="bar-val">${cVal}</span></div>
          <div class="bar-line"><div class="bar-fill" style="width:${(sVal / 80) * 100}%;background:var(--sphere)"></div><span class="bar-val">${sVal}</span></div>
        </div>`;
      chartRows.appendChild(row);
    }
  }

  function renderCards() {
    const info = STEPS[st.step];
    const gVal = st.guesses[st.step];
    let html = `<p class="msg-q">${info.q}</p><div class="choices">`;
    for (const opt of info.opts) {
      const sel = gVal === opt ? ' is-selected' : '';
      html += `<button type="button" class="ck-ui-choice${sel}" data-guess="${opt}">${opt}</button>`;
    }
    html += `</div>`;

    if (st.phase === 'act') {
      html += `<p class="msg-body" style="margin-top:8px">${info.act}</p>`;
    } else if (st.phase === 'result') {
      let prefix = '';
      if (st.step === 1) prefix = gVal === '立方體比較快' ? '你猜對了！' : '看看資料怎麼說：';
      if (st.step === 2) prefix = gVal === '變多' ? '你猜對了，水真的變多了！' : '水變多了喔！';
      if (st.step === 3) prefix = gVal === '支持' ? '你判斷正確！' : '再比比看資料表：';
      html += `<p class="msg-body" style="margin-top:8px"><strong>${prefix}</strong>${info.res}</p>`;
      html += `<p class="msg-quote">${info.quote}</p>`;
    }
    msgCard.innerHTML = html;

    if (st.phase === 'guess') {
      ctrlCard.classList.add('is-hidden');
    } else {
      ctrlCard.classList.remove('is-hidden');
      const maxMin = st.step === 1 ? 10 : 30;
      fastBtn.hidden = st.step === 3;
      fastBtn.disabled = st.minutes >= maxMin;
      fastBtn.textContent = st.minutes >= maxMin ? '✓ 已完成快轉' : '⏩ 快轉 10 分鐘';
    }

    tabBtns.forEach((b) => {
      const n = Number(b.dataset.step);
      b.classList.toggle('is-active', n === st.step);
    });
    prevBtn.disabled = st.step === 1;
    nextBtn.disabled = st.step === 3 || st.phase !== 'result';
  }

  function renderUI() {
    renderTable();
    renderChart();
    renderCards();
  }

  function rrect(x, y, w, h, r) {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
  }

  function drawBeaker(cx, topY, w, h, waterMl, color, label, highlight) {
    // Glass body
    const grad = g.createLinearGradient(cx - w / 2, topY, cx + w / 2, topY);
    grad.addColorStop(0, 'rgba(255,255,255,0.75)');
    grad.addColorStop(0.5, 'rgba(230,248,252,0.45)');
    grad.addColorStop(1, 'rgba(200,232,240,0.75)');
    rrect(cx - w / 2, topY, w, h, [2, 2, 10, 10]);
    g.fillStyle = grad;
    g.fill();

    // Water fill
    const ratio = Math.max(0, Math.min(1, waterMl / 100));
    if (ratio > 0) {
      const wh = (h - 10) * ratio;
      const wy = topY + h - 4 - wh;
      rrect(cx - w / 2 + 3, wy, w - 6, wh, [0, 0, 8, 8]);
      g.fillStyle = color;
      g.fill();
      g.beginPath();
      g.ellipse(cx, wy, w / 2 - 3, 3, 0, 0, Math.PI * 2);
      g.fillStyle = 'rgba(255,255,255,0.55)';
      g.fill();
    }

    // Outline
    rrect(cx - w / 2, topY, w, h, [2, 2, 10, 10]);
    g.lineWidth = highlight ? 3 : 2;
    g.strokeStyle = highlight ? '#f2a28a' : '#587b82';
    g.stroke();

    // Ticks every 5 mL, numbers every 10 mL
    g.font = 'bold 11px system-ui, sans-serif';
    g.textBaseline = 'middle';
    for (let ml = 10; ml <= 90; ml += 5) {
      const ty = topY + h - 4 - ((h - 10) * ml) / 100;
      const major = ml % 10 === 0;
      const tw = major ? 11 : 6;
      g.beginPath();
      g.moveTo(cx - w / 2 + 2, ty);
      g.lineTo(cx - w / 2 + 2 + tw, ty);
      g.lineWidth = major ? 1.6 : 1;
      g.strokeStyle = '#1f3436';
      g.stroke();
      if (major && (ml % 20 === 0 || highlight || cssH > 290)) {
        g.fillStyle = '#1f3436';
        g.textAlign = 'left';
        g.fillText(String(ml), cx - w / 2 + 15, ty);
      }
    }

    g.font = 'bold 13px system-ui, sans-serif';
    g.textAlign = 'center';
    g.fillStyle = '#1f3436';
    g.fillText(label, cx, topY + h + 13);
  }

  function drawCubeIce(cx, baseY, size, roundness) {
    const half = size / 2;
    const d = size * 0.24;
    const r = roundness * size * 0.25;
    // Shadow
    g.beginPath();
    g.ellipse(cx + d * 0.3, baseY, half * 1.05, 6, 0, 0, Math.PI * 2);
    g.fillStyle = 'rgba(31,52,54,0.14)';
    g.fill();

    // Top face
    g.beginPath();
    g.moveTo(cx - half, baseY - size);
    g.lineTo(cx - half + d, baseY - size - d * 0.7);
    g.lineTo(cx + half + d, baseY - size - d * 0.7);
    g.lineTo(cx + half, baseY - size);
    g.closePath();
    g.fillStyle = '#d8f4ff';
    g.fill();
    g.strokeStyle = '#6fb8d6';
    g.lineWidth = 1.5;
    g.stroke();

    // Right face
    g.beginPath();
    g.moveTo(cx + half, baseY - size);
    g.lineTo(cx + half + d, baseY - size - d * 0.7);
    g.lineTo(cx + half + d, baseY - d * 0.7);
    g.lineTo(cx + half, baseY);
    g.closePath();
    g.fillStyle = '#8ad0ed';
    g.fill();
    g.stroke();

    // Front face
    const fg = g.createLinearGradient(cx - half, baseY - size, cx + half, baseY);
    fg.addColorStop(0, '#c7eeff');
    fg.addColorStop(1, '#7fc7e8');
    rrect(cx - half, baseY - size, size, size, r);
    g.fillStyle = fg;
    g.fill();
    g.stroke();

    // Specular highlight
    g.beginPath();
    g.moveTo(cx - half + 6, baseY - size + 8);
    g.lineTo(cx - half + 6, baseY - size * 0.45);
    g.strokeStyle = 'rgba(255,255,255,0.8)';
    g.lineWidth = 2.5;
    g.lineCap = 'round';
    g.stroke();
  }

  function drawSphereIce(cx, baseY, radius) {
    g.beginPath();
    g.ellipse(cx + 3, baseY, radius * 1.02, 6, 0, 0, Math.PI * 2);
    g.fillStyle = 'rgba(31,52,54,0.14)';
    g.fill();

    const sg = g.createRadialGradient(cx - radius * 0.35, baseY - radius * 1.35, radius * 0.15, cx, baseY - radius, radius);
    sg.addColorStop(0, '#ffffff');
    sg.addColorStop(0.35, '#bce9fc');
    sg.addColorStop(1, '#6bb8dc');
    g.beginPath();
    g.arc(cx, baseY - radius, radius, 0, Math.PI * 2);
    g.fillStyle = sg;
    g.fill();
    g.strokeStyle = '#5da9cc';
    g.lineWidth = 1.5;
    g.stroke();
  }

  function drawScene() {
    const w = cssW, h = cssH;
    g.clearRect(0, 0, w, h);

    // Kitchen wall
    const wall = g.createLinearGradient(0, 0, 0, h * 0.68);
    wall.addColorStop(0, '#eef6f7');
    wall.addColorStop(1, '#dcebed');
    g.fillStyle = wall;
    g.fillRect(0, 0, w, h * 0.68);

    // Kitchen window (left-top)
    const winW = Math.min(115, w * 0.25), winH = Math.min(82, h * 0.28);
    rrect(16, 14, winW, winH, 8);
    g.fillStyle = '#d4f0ff';
    g.fill();
    g.strokeStyle = '#ffffff';
    g.lineWidth = 4;
    g.stroke();
    // Drifting cloud inside window
    const cloudX = 32 + ((anim.t * 6) % (winW - 36));
    g.fillStyle = 'rgba(255,255,255,0.85)';
    g.beginPath();
    g.arc(cloudX, 38, 10, 0, Math.PI * 2);
    g.arc(cloudX + 11, 36, 12, 0, Math.PI * 2);
    g.arc(cloudX + 22, 39, 9, 0, Math.PI * 2);
    g.fill();

    // Wooden kitchen table
    const tableY = h * 0.56;
    const wood = g.createLinearGradient(0, tableY, 0, h);
    wood.addColorStop(0, '#e8c396');
    wood.addColorStop(1, '#cfa06b');
    g.fillStyle = wood;
    g.fillRect(0, tableY, w, h - tableY);
    g.strokeStyle = '#b98752';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(0, tableY);
    g.lineTo(w, tableY);
    g.stroke();

    // Timer & Camera at top-right
    const timerW = 104, timerH = 38;
    const timerX = w - timerW - 14, timerY = 14;
    rrect(timerX, timerY, timerW, timerH, 10);
    g.fillStyle = '#1f3436';
    g.fill();
    g.strokeStyle = '#7fa3a8';
    g.lineWidth = 2;
    g.stroke();
    g.fillStyle = '#7ef2c8';
    g.font = 'bold 16px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(`${st.minutes} 分鐘`, timerX + timerW / 2, timerY + timerH / 2);

    // Cute cartoon camera beside timer
    const camX = timerX - 54, camY = 16;
    rrect(camX, camY + 5, 42, 28, 6);
    g.fillStyle = '#3c4f52';
    g.fill();
    rrect(camX + 12, camY, 18, 7, 3);
    g.fillStyle = '#5e7376';
    g.fill();
    g.beginPath();
    g.arc(camX + 21, camY + 19, 9, 0, Math.PI * 2);
    g.fillStyle = '#9be3ff';
    g.fill();
    g.strokeStyle = '#ffffff';
    g.lineWidth = 2;
    g.stroke();

    // Photo filmstrip thumbnails right below camera & timer (top-right, clear of ice/plate/beakers)
    const thumbW = 44, thumbH = 30, thumbGap = 5;
    const stripW = thumbW * 3 + thumbGap * 2;
    const stripStartX = w - 14 - stripW;
    const stripY = timerY + timerH + 6;
    st.photos.forEach((m, idx) => {
      const px = stripStartX + idx * (thumbW + thumbGap);
      const py = stripY;
      rrect(px, py, thumbW, thumbH, 5);
      g.fillStyle = '#ffffff';
      g.fill();
      g.strokeStyle = '#1f555c';
      g.lineWidth = 1.5;
      g.stroke();
      g.fillStyle = '#d9f1f7';
      g.fillRect(px + 3, py + 3, thumbW - 6, 13);
      // Mini bars in photo preview showing melted difference
      const d = DATA[m];
      g.fillStyle = '#2b8cbe';
      g.fillRect(px + 8, py + 15 - (d.cube / 80) * 10, 10, (d.cube / 80) * 10);
      g.fillStyle = '#e67e22';
      g.fillRect(px + 25, py + 15 - (d.sphere / 80) * 10, 10, (d.sphere / 80) * 10);
      g.fillStyle = '#1f3436';
      g.font = 'bold 11px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(`${m}分`, px + thumbW / 2, py + 23);
    });

    // Shallow tray / plate on table
    const centerX = w * 0.44;
    const plateY = tableY + 14;
    const plateW = Math.min(260, w * 0.60);
    g.beginPath();
    g.ellipse(centerX, plateY, plateW / 2, 16, 0, 0, Math.PI * 2);
    g.fillStyle = '#ffffff';
    g.fill();
    g.strokeStyle = '#b9d2d6';
    g.lineWidth = 2.5;
    g.stroke();

    // Ice sizes shrink with melted water (cube shrinks faster than sphere, both visibly shrink)
    const cubeFrac = Math.max(0.25, (100 - anim.dispCube) / 100);
    const sphereScale = Math.max(0.45, 1 - anim.dispSphere / 115);
    const leftX = centerX - plateW * 0.24;
    const rightX = centerX + plateW * 0.24;

    drawCubeIce(leftX, plateY + 2, 46 * Math.cbrt(cubeFrac), 1 - cubeFrac);
    drawSphereIce(rightX, plateY + 2, 27 * sphereScale);

    // Funnel spouts from tray to graduated beakers
    const beakerTop = plateY + 28;
    const beakerH = Math.max(82, h - beakerTop - 32);
    const beakerW = Math.min(62, w * 0.15);

    g.strokeStyle = '#94b8bf';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(leftX, plateY + 12);
    g.lineTo(leftX, beakerTop);
    g.moveTo(rightX, plateY + 12);
    g.lineTo(rightX, beakerTop);
    g.stroke();

    // Falling water droplets
    for (const d of anim.drops) {
      const dx = d.side === 'cube' ? leftX : rightX;
      const dy = plateY + 12 + d.p * (beakerTop + beakerH * 0.5 - plateY);
      g.beginPath();
      g.arc(dx, dy, 3.2, 0, Math.PI * 2);
      g.fillStyle = d.side === 'cube' ? '#2b8cbe' : '#e67e22';
      g.fill();
    }

    const hlCube = st.activeCell && st.activeCell.endsWith('cube');
    const hlSphere = st.activeCell && st.activeCell.endsWith('sphere');
    drawBeaker(leftX, beakerTop, beakerW, beakerH, anim.dispCube, 'rgba(43,140,190,0.58)', '立方體量杯', hlCube);
    drawBeaker(rightX, beakerTop, beakerW, beakerH, anim.dispSphere, 'rgba(230,126,34,0.55)', '球體量杯', hlSphere);

    // Camera flash & onomatopoeia
    if (anim.flash > 0) {
      g.fillStyle = `rgba(255,255,240,${anim.flash * 0.65})`;
      g.fillRect(0, 0, w, h);
    }
    if (anim.popT > 0) {
      g.save();
      g.globalAlpha = Math.min(1, anim.popT * 1.4);
      g.font = 'bold 17px system-ui, sans-serif';
      g.fillStyle = '#1f555c';
      g.textAlign = 'right';
      g.fillText(anim.popText, camX - 6, camY + 22 - (1 - anim.popT) * 10);
      g.restore();
    }
  }

  function resize() {
    const rect = wrap.getBoundingClientRect();
    cssW = Math.max(280, Math.round(rect.width));
    const wide = root.querySelector('.lab').clientWidth >= 560;
    cssH = wide ? Math.max(270, Math.min(420, Math.round(cssW * 0.62))) : Math.max(245, Math.min(340, Math.round(cssW * 0.64)));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = cssW * dpr;
    canvas.height = cssH * dpr;
    canvas.style.height = `${cssH}px`;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawScene();
  }

  const ro = new ResizeObserver(resize);
  ro.observe(wrap);

  ctx.onTick((dt) => {
    const s = dt / 1000;
    anim.t += s;
    const targetC = DATA[st.minutes].cube;
    const targetS = DATA[st.minutes].sphere;
    anim.dispCube += (targetC - anim.dispCube) * Math.min(1, s * 6);
    anim.dispSphere += (targetS - anim.dispSphere) * Math.min(1, s * 6);
    if (anim.flash > 0) anim.flash = Math.max(0, anim.flash - s * 3.5);
    if (anim.popT > 0) anim.popT = Math.max(0, anim.popT - s * 1.4);
    for (let i = anim.drops.length - 1; i >= 0; i--) {
      anim.drops[i].p += s * anim.drops[i].spd;
      if (anim.drops[i].p >= 1) anim.drops.splice(i, 1);
    }
    drawScene();
  });

  function setStep(n) {
    const step = Math.max(1, Math.min(3, Number(n) || 1));
    st.step = step;
    ensurePrereqs(step);
    st.activeCell = nextUnfilledCell();
    st.wrongHint = false;
    syncPhase();
    renderUI();
  }

  function reset() {
    st = {
      step: 1,
      phase: 'guess',
      minutes: 0,
      guesses: { 1: null, 2: null, 3: null },
      table: {},
      activeCell: null,
      wrongHint: false,
      photos: []
    };
    anim.dispCube = 0;
    anim.dispSphere = 0;
    anim.drops = [];
    anim.flash = 0;
    anim.popT = 0;
    renderUI();
  }

  // Event delegation
  root.addEventListener('click', (e) => {
    const tab = e.target.closest('.ck-ui-tab');
    if (tab) { setStep(Number(tab.dataset.step)); return; }

    const guessBtn = e.target.closest('[data-guess]');
    if (guessBtn) {
      st.guesses[st.step] = guessBtn.dataset.guess;
      beep(620, 0.06, 'sine', 0.07);
      st.activeCell = nextUnfilledCell();
      syncPhase();
      renderUI();
      return;
    }

    const cellBtn = e.target.closest('[data-cell]');
    if (cellBtn) { selectCell(cellBtn.dataset.cell); return; }

    const numBtn = e.target.closest('[data-num]');
    if (numBtn) { pickNumber(Number(numBtn.dataset.num)); return; }
  }, { signal: ctx.signal });

  fastBtn.addEventListener('click', fastForward, { signal: ctx.signal });
  resetBtn.addEventListener('click', () => { beep(440, 0.06); reset(); }, { signal: ctx.signal });
  prevBtn.addEventListener('click', () => { if (st.step > 1) setStep(st.step - 1); }, { signal: ctx.signal });
  nextBtn.addEventListener('click', () => { if (st.step < 3 && st.phase === 'result') setStep(st.step + 1); }, { signal: ctx.signal });
  muteBtn.addEventListener('click', () => {
    if (ctx.audio) ctx.audio.setEnabled(!ctx.audio.enabled);
    updateMuteIcon();
  }, { signal: ctx.signal });

  // Keyboard shortcuts: Space/F fast-forward, Arrows move table cell, 1-4 pick number, R reset
  root.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'KeyF') {
      if (!fastBtn.hidden && !fastBtn.disabled && st.phase !== 'guess') {
        e.preventDefault();
        fastForward();
      }
    } else if (e.code === 'KeyR') {
      e.preventDefault();
      reset();
    } else if (['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Numpad1', 'Numpad2', 'Numpad3', 'Numpad4'].includes(e.code)) {
      if (!pickerBox.hidden) {
        const idx = Number(e.code.slice(-1)) - 1;
        const btns = pickerBtns.querySelectorAll('button');
        if (btns[idx]) {
          e.preventDefault();
          pickNumber(Number(btns[idx].dataset.num));
        }
      }
    } else if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
      const openKeys = KEYS.filter((k) => Number(k.split('-')[0]) <= st.minutes && st.table[k] === undefined);
      if (!openKeys.length) return;
      e.preventDefault();
      let idx = st.activeCell ? openKeys.indexOf(st.activeCell) : -1;
      if (e.code === 'ArrowRight' || e.code === 'ArrowDown') idx = (idx + 1) % openKeys.length;
      else idx = (idx - 1 + openKeys.length) % openKeys.length;
      selectCell(openKeys[idx]);
    }
  }, { signal: ctx.signal });

  // Poster mode
  if (ctx.shot === 'poster') {
    st.step = 2;
    st.guesses = { 1: '立方體比較快', 2: '變多', 3: null };
    st.minutes = 20;
    anim.dispCube = 45;
    anim.dispSphere = 25;
    st.photos = [10, 20];
    st.table = { '10-cube': 20, '10-sphere': 10, '20-cube': 45 };
    st.activeCell = '20-sphere';
    syncPhase();
  }

  updateMuteIcon();
  renderUI();
  resize();

  (window.__labs ||= {})['L1_icemelt'] = {
    setStep,
    setParam(key, value) {
      if (key === 'minutes' && DATA[value]) {
        st.minutes = value;
        anim.dispCube = DATA[value].cube;
        anim.dispSphere = DATA[value].sphere;
        st.photos = TIMES.filter((m) => m <= value);
        syncPhase();
        renderUI();
      } else if (key === 'guess') {
        st.guesses[st.step] = value;
        syncPhase();
        renderUI();
      }
    },
    run() {
      if (!st.guesses[st.step]) st.guesses[st.step] = STEPS[st.step].opts[0];
      if (st.step === 1) {
        if (st.minutes < 10) fastForward();
        st.table['10-cube'] = 20;
        st.table['10-sphere'] = 10;
      } else if (st.step === 2) {
        while (st.minutes < 30) fastForward();
        st.table = { '10-cube': 20, '10-sphere': 10, '20-cube': 45, '20-sphere': 25, '30-cube': 70, '30-sphere': 40 };
      }
      st.activeCell = null;
      syncPhase();
      renderUI();
    },
    state() {
      return {
        step: st.step,
        phase: st.phase,
        minutes: st.minutes,
        cube: DATA[st.minutes].cube,
        sphere: DATA[st.minutes].sphere,
        table: { ...st.table },
        filled: filledCount()
      };
    }
  };

  return {
    reset,
    destroy() {
      ro.disconnect();
    }
  };
}
