export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;gap:8px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex:1 1 auto;flex-wrap:nowrap;gap:6px;min-width:0}.lab .ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lab .ck-ui-icon{flex:0 0 auto;width:44px;min-height:44px}.lab-stage{width:100%;border-radius:var(--radius);overflow:hidden;border:1px solid var(--border);background:#dff2fb;margin-bottom:10px}.lab canvas{display:block;width:100%;touch-action:none;outline:none}.lab-grid{display:grid;grid-template-columns:1fr;gap:10px;margin-bottom:10px}@media (min-width:560px){.lab-grid.has-ctrl{grid-template-columns:1.5fr 1fr;align-items:stretch}}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px 14px;display:flex;flex-direction:column;justify-content:center;gap:10px}.lab-prompt{margin:0;font-size:16px;font-weight:700;line-height:1.45;color:var(--text)}.lab-sub{margin:0;font-size:15px;line-height:1.5;color:var(--text)}.lab-quote{margin:0;padding:8px 10px;background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:6px;font-size:14px;line-height:1.45;color:var(--primary)}.lab-choices{display:flex;flex-wrap:nowrap;gap:8px}.lab .ck-ui-choice{flex:1 1 0;min-width:0;min-height:44px;white-space:nowrap}.lab-ctrl{display:flex;flex-direction:column;gap:8px;justify-content:center}.lab-ctrl[hidden]{display:none}.lab .ck-ui-op,.lab .ck-ui-sec{width:100%;min-height:44px;white-space:nowrap}.lab .ck-ui-nav{display:flex;justify-content:flex-end;gap:8px;width:100%}.lab .ck-ui-prev,.lab .ck-ui-next{min-height:44px;white-space:nowrap}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 哪一邊</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 換位置</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 找光源</button></div><button type=\"button\" class=\"ck-ui-icon\" id=\"muteBtn\" aria-label=\"切換音效\" title=\"切換音效\">🔊</button></div><div class=\"lab-stage\" id=\"stageWrap\"><canvas id=\"scene\" tabindex=\"0\" aria-label=\"公園影子實驗場景，可用滑鼠拖動太陽或按左右方向鍵移動\"></canvas></div><div class=\"lab-grid\" id=\"panelGrid\"><div class=\"lab-card\" id=\"msgCard\"></div><div class=\"lab-card lab-ctrl\" id=\"ctrlCard\" hidden><button type=\"button\" class=\"ck-ui-op\" id=\"demoBtn\">示範</button><button type=\"button\" class=\"ck-ui-sec\" id=\"retryBtn\">再試一次</button></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" id=\"prevBtn\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" id=\"nextBtn\">下一步 →</button></div></div>";
export function mount(root, ctx) {
  const canvas = root.querySelector('#scene');
  const stageWrap = root.querySelector('#stageWrap');
  const g = canvas.getContext('2d');
  const tabs = [...root.querySelectorAll('.ck-ui-tab')];
  const muteBtn = root.querySelector('#muteBtn');
  const panelGrid = root.querySelector('#panelGrid');
  const msgCard = root.querySelector('#msgCard');
  const ctrlCard = root.querySelector('#ctrlCard');
  const demoBtn = root.querySelector('#demoBtn');
  const retryBtn = root.querySelector('#retryBtn');
  const prevBtn = root.querySelector('#prevBtn');
  const nextBtn = root.querySelector('#nextBtn');

  const reducedMotion = false;

  const STEPS = {
    1: {
      q: '太陽在左邊時，影子會在哪裡？',
      opts: ['左邊', '右邊', '正下方'],
      ans: 1,
      hint: '把太陽拖到左邊的天空試試看！',
      res: '太陽在左邊，影子在右邊——背對光源的那一側！',
      quote: '課本說：「陰影總是形成在物體背對光源的那一側。」'
    },
    2: {
      q: '把太陽移到右邊，影子會？',
      opts: ['也在右邊', '換到左邊', '消失'],
      ans: 1,
      hint: '把太陽拖到右邊，再拖到頭頂放開，插下觀察小旗！',
      res: '光源換位置，影子就跟著換到另一邊。太陽在頭頂時，影子最短。',
      quote: '課本說：「自然或科學定律是在經過大量觀察之後才被描述出來的。」'
    },
    3: {
      q: '光源在哪裡？',
      opts: ['左邊高高的', '右邊低低的', '正上方'],
      ans: 1,
      hint: '拖動半透明的太陽，讓影子和綠線目標重合！',
      res: '影子在左邊又長，所以光源在右邊、而且很低。這條定律到哪裡都適用！',
      quote: '課本說：「光源必須位於何處，才能投射出這位女士和狗的影子呢？」'
    }
  };

  const TARGET_ANGLE = 158;
  let step = 1;
  let phase = 'guess'; // 'guess' | 'act' | 'done'
  let picked = null;
  let sunAngle = 82;
  let dragging = false;
  let demo = null;
  let flags = [];
  let particles = [];
  let popups = [];
  let time = 0;
  let cssW = 640;
  let cssH = 360;

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  function getShadowInfo(angle) {
    const rad = (angle * Math.PI) / 180;
    const cos = Math.cos(rad);
    const side = angle < 80 ? 'right' : angle > 100 ? 'left' : 'under';
    const len = Number((Math.abs(cos) * 2.4 + 0.18).toFixed(2));
    return { side, len, cos };
  }

  function isMatched() {
    return step === 3 && sunAngle >= 150 && sunAngle <= 165;
  }

  function playTone(freq, dur = 0.12, type = 'sine', gainVal = 0.08) {
    const au = ctx && ctx.audio;
    if (!au || !au.enabled || !au.context) return;
    try {
      const ac = au.context;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + dur);
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur);
    } catch {}
  }

  function spawnFeedback(x, y, label, color = '#1f555c') {
    popups.push({ x, y, label, color, t: 0 });
    if (reducedMotion) return;
    for (let i = 0; i < 10; i++) {
      const a = (Math.PI * 2 * i) / 10;
      particles.push({
        x, y,
        vx: Math.cos(a) * (35 + Math.random() * 40),
        vy: Math.sin(a) * (35 + Math.random() * 40) - 20,
        color,
        t: 0
      });
    }
  }

  function getLayout() {
    const groundY = cssH * 0.78;
    const cx = cssW * 0.5;
    const arcRx = Math.min(cssW * 0.41, cssH * 0.66);
    const arcRy = Math.min(cssH * 0.62, groundY - 34);
    const rad = (sunAngle * Math.PI) / 180;
    const sunX = cx - Math.cos(rad) * arcRx;
    const sunY = groundY - Math.sin(rad) * arcRy;
    return { groundY, cx, arcRx, arcRy, sunX, sunY };
  }

  function tipXForAngle(angle, cx, groundY) {
    const rad = (angle * Math.PI) / 180;
    const cos = Math.cos(rad);
    const maxReach = cssW * 0.42;
    return cx + cos * maxReach;
  }

  function plantFlag(angle) {
    const { cx, groundY } = getLayout();
    const zone = angle < 80 ? 'left' : angle > 100 ? 'right' : 'mid';
    const color = zone === 'left' ? '#f2784b' : zone === 'mid' ? '#1f8a96' : '#8e6cef';
    const tag = zone === 'left' ? '左' : zone === 'mid' ? '中' : '右';
    const tx = clamp(tipXForAngle(angle, cx, groundY), 24, cssW - 24);
    // Avoid duplicate flag in exact same spot
    const existing = flags.find(f => f.zone === zone && Math.abs(f.x - tx) < 18);
    if (existing) {
      existing.x = tx;
      existing.angle = angle;
    } else {
      flags.push({ x: tx, zone, color, tag, angle });
    }
    spawnFeedback(tx, groundY - 22, '插旗！', color);
    playTone(520, 0.14, 'triangle', 0.09);
  }

  function checkStepCompletion(fromRelease = false) {
    if (phase === 'guess') return;
    if (step === 1) {
      if (sunAngle <= 60 && phase !== 'done') {
        phase = 'done';
        const { cx, groundY } = getLayout();
        spawnFeedback(tipXForAngle(sunAngle, cx, groundY), groundY - 24, '答對啦！', '#1f555c');
        playTone(660, 0.18, 'sine', 0.1);
        renderUI();
      }
    } else if (step === 2) {
      if (fromRelease) {
        plantFlag(sunAngle);
      }
      const hasRight = flags.some(f => f.zone === 'right');
      const hasMid = flags.some(f => f.zone === 'mid');
      if (hasRight && hasMid && phase !== 'done') {
        phase = 'done';
        playTone(720, 0.2, 'sine', 0.1);
        renderUI();
      }
    } else if (step === 3) {
      if (isMatched() && phase !== 'done') {
        phase = 'done';
        const { sunX, sunY } = getLayout();
        spawnFeedback(sunX, sunY, '找到了！', '#1f8a4c');
        playTone(780, 0.24, 'triangle', 0.11);
        renderUI();
      }
    }
  }

  function initStep(n, keepFlags = true) {
    step = n;
    phase = 'guess';
    picked = null;
    demo = null;
    dragging = false;
    if (!keepFlags) flags = [];
    if (step === 1) sunAngle = 82;
    if (step === 2) sunAngle = 35;
    if (step === 3) sunAngle = 78;
    renderUI();
  }

  function startDemo() {
    if (phase === 'guess') return;
    playTone(440, 0.1, 'sine', 0.06);
    if (step === 1) {
      demo = { t: 0, dur: 1.5, from: 85, to: 32, step: 1 };
    } else if (step === 2) {
      demo = { t: 0, dur: 2.6, stage: 0, step: 2 };
    } else if (step === 3) {
      demo = { t: 0, dur: 1.7, from: sunAngle, to: TARGET_ANGLE, step: 3 };
    }
    renderUI();
  }

  function retryStep() {
    demo = null;
    dragging = false;
    if (step === 2) flags = [];
    phase = 'act';
    if (step === 1) sunAngle = 82;
    if (step === 2) sunAngle = 35;
    if (step === 3) sunAngle = 78;
    renderUI();
  }

  function renderUI() {
    tabs.forEach(t => {
      t.classList.toggle('is-active', Number(t.dataset.step) === step);
    });
    const au = ctx && ctx.audio;
    const enabled = au ? au.enabled : true;
    muteBtn.textContent = enabled ? '🔊' : '🔇';

    prevBtn.disabled = step === 1;
    nextBtn.disabled = step === 3;

    const info = STEPS[step];
    const showCtrl = phase !== 'guess';
    ctrlCard.hidden = !showCtrl;
    panelGrid.classList.toggle('has-ctrl', showCtrl);
    demoBtn.classList.toggle('is-on', Boolean(demo));

    msgCard.innerHTML = '';
    const qEl = document.createElement('p');
    qEl.className = 'lab-prompt';
    qEl.textContent = info.q;
    msgCard.appendChild(qEl);

    const choicesDiv = document.createElement('div');
    choicesDiv.className = 'lab-choices';
    info.opts.forEach((label, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ck-ui-choice' + (picked === idx ? ' is-selected' : '');
      btn.textContent = label;
      btn.addEventListener('click', () => {
        picked = idx;
        if (phase === 'guess') phase = 'act';
        playTone(idx === info.ans ? 580 : 360, 0.11, 'sine', 0.08);
        renderUI();
      }, { signal: ctx.signal });
      choicesDiv.appendChild(btn);
    });
    msgCard.appendChild(choicesDiv);

    if (phase === 'act') {
      const hintEl = document.createElement('p');
      hintEl.className = 'lab-sub';
      const prefix = picked === info.ans ? '猜對了！' : '來驗證看看！';
      hintEl.textContent = prefix + info.hint;
      msgCard.appendChild(hintEl);
    } else if (phase === 'done') {
      const resEl = document.createElement('p');
      resEl.className = 'lab-sub';
      const prefix = picked === info.ans ? '猜對了！' : '看這裡：';
      resEl.textContent = prefix + info.res;
      msgCard.appendChild(resEl);

      const quoteEl = document.createElement('p');
      quoteEl.className = 'lab-quote';
      quoteEl.textContent = info.quote;
      msgCard.appendChild(quoteEl);
    }
  }

  function drawRoundedRect(x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }

  function drawBackground(groundY) {
    // Sky gradient
    const sky = g.createLinearGradient(0, 0, 0, groundY);
    sky.addColorStop(0, '#bfe8fb');
    sky.addColorStop(0.7, '#e5f6fd');
    sky.addColorStop(1, '#fff6df');
    g.fillStyle = sky;
    g.fillRect(0, 0, cssW, groundY);

    // Drifting clouds
    const shift = reducedMotion ? 0 : (time * 8) % (cssW + 180);
    g.fillStyle = 'rgba(255,255,255,0.82)';
    [0.18, 0.72].forEach((rx, i) => {
      const cx = ((cssW * rx + shift * (i === 0 ? 1 : 0.7)) % (cssW + 140)) - 70;
      const cy = cssH * (i === 0 ? 0.16 : 0.23);
      g.beginPath();
      g.arc(cx, cy, 18, 0, Math.PI * 2);
      g.arc(cx + 16, cy - 5, 22, 0, Math.PI * 2);
      g.arc(cx + 35, cy, 16, 0, Math.PI * 2);
      g.fill();
    });

    // Distant soft hills
    g.fillStyle = '#c4e6c3';
    g.beginPath();
    g.moveTo(0, groundY);
    g.quadraticCurveTo(cssW * 0.25, groundY - 46, cssW * 0.55, groundY - 14);
    g.quadraticCurveTo(cssW * 0.82, groundY - 52, cssW, groundY - 18);
    g.lineTo(cssW, groundY);
    g.closePath();
    g.fill();

    // Cute park trees
    [0.11, 0.89].forEach(rx => {
      const tx = cssW * rx;
      g.fillStyle = '#8c6239';
      g.fillRect(tx - 4, groundY - 34, 8, 34);
      g.fillStyle = '#6ec071';
      g.beginPath();
      g.arc(tx, groundY - 42, 20, 0, Math.PI * 2);
      g.arc(tx - 12, groundY - 34, 14, 0, Math.PI * 2);
      g.arc(tx + 12, groundY - 34, 14, 0, Math.PI * 2);
      g.fill();
    });

    // Grassy ground
    const grass = g.createLinearGradient(0, groundY, 0, cssH);
    grass.addColorStop(0, '#8ad46e');
    grass.addColorStop(1, '#68b651');
    g.fillStyle = grass;
    g.fillRect(0, groundY, cssW, cssH - groundY);

    g.strokeStyle = '#5ca446';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(0, groundY);
    g.lineTo(cssW, groundY);
    g.stroke();
  }

  function drawShadow(cx, groundY, angle, isTarget = false, isGreen = false) {
    const tipX = tipXForAngle(angle, cx, groundY);
    const dx = tipX - cx;
    const minW = 24;
    const w = Math.abs(dx) < minW ? (dx >= 0 ? minW : -minW) : dx;

    g.save();
    if (isTarget) {
      g.fillStyle = isGreen ? 'rgba(34, 168, 88, 0.42)' : 'rgba(31, 52, 54, 0.34)';
      g.strokeStyle = isGreen ? '#1b9e50' : '#4a6265';
      g.lineWidth = 2;
      g.setLineDash(isGreen ? [] : [5, 4]);
    } else {
      g.fillStyle = 'rgba(31, 52, 54, 0.42)';
    }

    // Woman shadow polygon on ground
    g.beginPath();
    g.ellipse(cx, groundY + 6, 11, 6, 0, 0, Math.PI * 2);
    g.moveTo(cx, groundY);
    g.lineTo(cx + w, groundY + 3);
    g.lineTo(cx + w, groundY + 10);
    g.lineTo(cx, groundY + 12);
    g.closePath();
    g.fill();
    if (isTarget) g.stroke();

    // Dog shadow beside woman
    const dogX = cx + 26;
    const dogW = w * 0.48;
    g.beginPath();
    g.moveTo(dogX, groundY + 2);
    g.lineTo(dogX + dogW, groundY + 4);
    g.lineTo(dogX + dogW, groundY + 8);
    g.lineTo(dogX, groundY + 10);
    g.closePath();
    g.fill();
    if (isTarget) g.stroke();

    g.restore();
    return cx + w;
  }

  function drawCharacters(cx, groundY) {
    const breathe = reducedMotion ? 0 : Math.sin(time * 3) * 1.4;
    const blink = !reducedMotion && Math.sin(time * 2.3) > 0.96;

    // Leash
    g.strokeStyle = '#d96b43';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(cx + 10, groundY - 34 + breathe);
    g.quadraticCurveTo(cx + 18, groundY - 18, cx + 24, groundY - 16);
    g.stroke();

    // Woman legs
    g.strokeStyle = '#394b59';
    g.lineWidth = 4;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(cx - 4, groundY - 22);
    g.lineTo(cx - 5, groundY - 2);
    g.moveTo(cx + 4, groundY - 22);
    g.lineTo(cx + 5, groundY - 2);
    g.stroke();

    // Dress
    g.fillStyle = '#f28b74';
    g.beginPath();
    g.moveTo(cx - 8, groundY - 46 + breathe);
    g.lineTo(cx + 8, groundY - 46 + breathe);
    g.lineTo(cx + 14, groundY - 20);
    g.lineTo(cx - 14, groundY - 20);
    g.closePath();
    g.fill();

    // Head
    const headY = groundY - 56 + breathe;
    g.fillStyle = '#ffd6b8';
    g.beginPath();
    g.arc(cx, headY, 10, 0, Math.PI * 2);
    g.fill();

    // Hair & Sunhat
    g.fillStyle = '#5a3a29';
    g.beginPath();
    g.arc(cx, headY - 2, 10.5, Math.PI, Math.PI * 2);
    g.fill();
    g.fillStyle = '#f6d365';
    g.beginPath();
    g.ellipse(cx, headY - 8, 16, 4, 0, 0, Math.PI * 2);
    g.fill();

    // Eyes
    g.fillStyle = '#1f3436';
    if (blink) {
      g.fillRect(cx - 5, headY - 1, 3, 1.5);
      g.fillRect(cx + 2, headY - 1, 3, 1.5);
    } else {
      g.beginPath();
      g.arc(cx - 3.5, headY - 1, 1.4, 0, Math.PI * 2);
      g.arc(cx + 3.5, headY - 1, 1.4, 0, Math.PI * 2);
      g.fill();
    }

    // Cute Dog
    const dx = cx + 28;
    const wag = reducedMotion ? 0 : Math.sin(time * 9) * 3;
    g.strokeStyle = '#c4864b';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(dx + 8, groundY - 12);
    g.lineTo(dx + 14, groundY - 18 + wag);
    g.moveTo(dx - 5, groundY - 8);
    g.lineTo(dx - 5, groundY - 2);
    g.moveTo(dx + 5, groundY - 8);
    g.lineTo(dx + 5, groundY - 2);
    g.stroke();

    g.fillStyle = '#d99b52';
    drawRoundedRect(dx - 8, groundY - 16, 16, 10, 5);
    g.fill();
    g.beginPath();
    g.arc(dx - 7, groundY - 18, 6.5, 0, Math.PI * 2);
    g.fill();
    // Ear
    g.fillStyle = '#9c632b';
    g.beginPath();
    g.ellipse(dx - 4, groundY - 17, 2.5, 4.5, 0.2, 0, Math.PI * 2);
    g.fill();

    return headY;
  }

  function drawSunAndArc(layout, headY) {
    const { groundY, cx, arcRx, arcRy, sunX, sunY } = layout;

    // Semicircular path
    g.save();
    g.strokeStyle = 'rgba(31, 85, 92, 0.28)';
    g.lineWidth = 2;
    g.setLineDash([6, 6]);
    g.beginPath();
    g.ellipse(cx, groundY, arcRx, arcRy, 0, Math.PI, 0, false);
    g.stroke();
    g.restore();

    // Step 3 mystery badge in sky
    if (step === 3 && phase !== 'done') {
      const qx = cx + arcRx * 0.55;
      const qy = groundY - arcRy * 0.82;
      g.fillStyle = 'rgba(255,255,255,0.9)';
      g.strokeStyle = '#1f555c';
      g.lineWidth = 2;
      g.beginPath();
      g.arc(qx, qy, 16, 0, Math.PI * 2);
      g.fill();
      g.stroke();
      g.fillStyle = '#1f555c';
      g.font = 'bold 16px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('？', qx, qy + 1);
    }

    // Light ray dashed line from sun -> woman head -> shadow tip
    const tipX = tipXForAngle(sunAngle, cx, groundY);
    g.save();
    g.strokeStyle = step === 3 && !isMatched() ? 'rgba(245, 166, 35, 0.35)' : 'rgba(245, 166, 35, 0.65)';
    g.lineWidth = 2;
    g.setLineDash([5, 5]);
    g.beginPath();
    g.moveTo(sunX, sunY);
    g.lineTo(cx, headY);
    g.lineTo(tipX, groundY + 6);
    g.stroke();
    g.restore();

    // Sun body (translucent in step 3 until matched)
    const ghost = step === 3 && phase !== 'done';
    g.save();
    g.globalAlpha = ghost ? 0.58 : 1;

    // Glow
    const glow = g.createRadialGradient(sunX, sunY, 8, sunX, sunY, 34);
    glow.addColorStop(0, 'rgba(255, 214, 70, 0.85)');
    glow.addColorStop(1, 'rgba(255, 214, 70, 0)');
    g.fillStyle = glow;
    g.beginPath();
    g.arc(sunX, sunY, 34, 0, Math.PI * 2);
    g.fill();

    // Rays
    g.strokeStyle = '#f59e0b';
    g.lineWidth = 2.5;
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8 + (reducedMotion ? 0 : time * 0.5);
      g.beginPath();
      g.moveTo(sunX + Math.cos(a) * 20, sunY + Math.sin(a) * 20);
      g.lineTo(sunX + Math.cos(a) * 26, sunY + Math.sin(a) * 26);
      g.stroke();
    }

    // Core
    g.fillStyle = '#fbbf24';
    g.strokeStyle = '#d97706';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(sunX, sunY, 17, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    if (ghost) {
      g.fillStyle = '#78350f';
      g.font = 'bold 15px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('？', sunX, sunY + 1);
    }
    g.restore();
  }

  function drawFlags(groundY) {
    flags.forEach((f, idx) => {
      const stagger = (idx % 2) * 14;
      const poleTop = groundY - 26 - stagger;
      g.strokeStyle = '#1f3436';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(f.x, groundY + 4);
      g.lineTo(f.x, poleTop);
      g.stroke();

      g.fillStyle = f.color;
      g.beginPath();
      g.moveTo(f.x, poleTop);
      g.lineTo(f.x + 22, poleTop + 7);
      g.lineTo(f.x, poleTop + 14);
      g.closePath();
      g.fill();

      g.fillStyle = '#ffffff';
      g.font = 'bold 14px system-ui, sans-serif';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.fillText(f.tag, f.x + 3, poleTop + 7);
    });
  }

  function drawLabelsAndFX(layout) {
    const { groundY, cx } = layout;
    const info = getShadowInfo(sunAngle);
    const sideText = info.side === 'right' ? '影子在右邊' : info.side === 'left' ? '影子在左邊' : '影子在正下方';

    // Top-left status badge (font >= 14px)
    g.fillStyle = 'rgba(255, 255, 255, 0.88)';
    drawRoundedRect(12, 12, 134, 32, 10);
    g.fill();
    g.fillStyle = '#1f3436';
    g.font = 'bold 14px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(sideText, 79, 28);

    // Direction labels on ground
    g.fillStyle = '#1f3436';
    g.font = 'bold 14px system-ui, sans-serif';
    g.textAlign = 'left';
    g.fillText('← 左邊', 14, cssH - 14);
    g.textAlign = 'right';
    g.fillText('右邊 →', cssW - 14, cssH - 14);

    if (step === 3) {
      g.textAlign = 'center';
      g.fillStyle = isMatched() ? '#15803d' : '#1f555c';
      g.fillText(isMatched() ? '找到了！影子完全重合' : '目標影子（又長又往左）', cx - 65, groundY + 26);
    }

    // Particles & popups
    particles.forEach(p => {
      g.fillStyle = p.color;
      g.globalAlpha = Math.max(0, 1 - p.t / 0.7);
      g.beginPath();
      g.arc(p.x, p.y, 4, 0, Math.PI * 2);
      g.fill();
      g.globalAlpha = 1;
    });

    popups.forEach(pop => {
      const alpha = Math.max(0, 1 - pop.t / 1.1);
      g.save();
      g.globalAlpha = alpha;
      g.fillStyle = pop.color;
      g.font = 'bold 16px system-ui, sans-serif';
      g.textAlign = 'center';
      g.fillText(pop.label, pop.x, pop.y - pop.t * 24);
      g.restore();
    });
  }

  function renderScene() {
    const layout = getLayout();
    drawBackground(layout.groundY);

    if (step === 3) {
      drawShadow(layout.cx, layout.groundY, TARGET_ANGLE, true, isMatched());
      if (!isMatched()) {
        drawShadow(layout.cx, layout.groundY, sunAngle, false, false);
      }
    } else {
      drawShadow(layout.cx, layout.groundY, sunAngle, false, false);
    }

    drawFlags(layout.groundY);
    const headY = drawCharacters(layout.cx, layout.groundY);
    drawSunAndArc(layout, headY);
    drawLabelsAndFX(layout);
  }

  function updateAngleFromPointer(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    const { groundY, cx, arcRx, arcRy } = getLayout();
    const nx = clamp((cx - px) / arcRx, -1, 1);
    const ny = clamp((groundY - py) / arcRy, 0.05, 1);
    const deg = (Math.atan2(ny, nx) * 180) / Math.PI;
    sunAngle = Math.round(clamp(deg, 8, 172));
    checkStepCompletion(false);
  }

  canvas.addEventListener('pointerdown', e => {
    if (phase === 'guess') return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const { sunX, sunY } = getLayout();
    if (Math.hypot(px - sunX, py - sunY) <= 46 || py < getLayout().groundY) {
      dragging = true;
      demo = null;
      canvas.setPointerCapture(e.pointerId);
      updateAngleFromPointer(e.clientX, e.clientY);
      renderUI();
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', e => {
    if (!dragging) return;
    updateAngleFromPointer(e.clientX, e.clientY);
  }, { signal: ctx.signal });

  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    if (e && canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
    checkStepCompletion(true);
  }
  canvas.addEventListener('pointerup', endDrag, { signal: ctx.signal });
  canvas.addEventListener('pointercancel', endDrag, { signal: ctx.signal });

  // Keyboard support
  root.addEventListener('keydown', e => {
    if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') {
      if (phase === 'guess') return;
      e.preventDefault();
      demo = null;
      sunAngle = clamp(sunAngle + (e.code === 'ArrowLeft' ? -5 : 5), 8, 172);
      checkStepCompletion(true);
    } else if (e.code === 'Space') {
      if (phase !== 'guess') {
        e.preventDefault();
        startDemo();
      }
    } else if (e.code === 'KeyR') {
      if (phase !== 'guess') {
        e.preventDefault();
        retryStep();
      }
    }
  }, { signal: ctx.signal });

  tabs.forEach(t => {
    t.addEventListener('click', () => initStep(Number(t.dataset.step), true), { signal: ctx.signal });
  });
  muteBtn.addEventListener('click', () => {
    if (ctx && ctx.audio) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      renderUI();
    }
  }, { signal: ctx.signal });
  demoBtn.addEventListener('click', startDemo, { signal: ctx.signal });
  retryBtn.addEventListener('click', retryStep, { signal: ctx.signal });
  prevBtn.addEventListener('click', () => {
    if (step > 1) initStep(step - 1, true);
  }, { signal: ctx.signal });
  nextBtn.addEventListener('click', () => {
    if (step < 3) initStep(step + 1, true);
  }, { signal: ctx.signal });

  // ResizeObserver for responsive 16:9 canvas
  function resize() {
    const w = Math.max(300, Math.floor(stageWrap.clientWidth || 640));
    const h = clamp(Math.round((w * 9) / 16), 240, 520);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cssW = w;
    cssH = h;
    canvas.style.height = h + 'px';
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    renderScene();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(stageWrap);

  // Tick loop via ctx.onTick
  ctx.onTick(dtMs => {
    const dt = (dtMs || 16.67) / 1000;
    time += dt;

    if (demo) {
      demo.t += dt;
      if (demo.step === 1 || demo.step === 3) {
        const p = clamp(demo.t / demo.dur, 0, 1);
        const ease = p * (2 - p);
        sunAngle = Math.round(demo.from + (demo.to - demo.from) * ease);
        checkStepCompletion(false);
        if (p >= 1) {
          demo = null;
          checkStepCompletion(true);
          renderUI();
        }
      } else if (demo.step === 2) {
        // 0..1.1s: move to right (145), plant flag; 1.1..2.3s: move to overhead (90), plant flag
        if (demo.t < 1.1) {
          const p = demo.t / 1.1;
          sunAngle = Math.round(35 + (145 - 35) * p);
        } else {
          if (demo.stage === 0) {
            demo.stage = 1;
            sunAngle = 145;
            plantFlag(145);
          }
          const p = clamp((demo.t - 1.1) / 1.2, 0, 1);
          sunAngle = Math.round(145 + (90 - 145) * p);
          if (p >= 1) {
            sunAngle = 90;
            demo = null;
            checkStepCompletion(true);
            renderUI();
          }
        }
      }
    }

    particles.forEach(p => {
      p.t += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 120 * dt;
    });
    particles = particles.filter(p => p.t < 0.7);

    popups.forEach(pop => { pop.t += dt; });
    popups = popups.filter(pop => pop.t < 1.1);

    renderScene();
  });

  // Poster snapshot mode
  if (ctx.shot === 'poster') {
    step = 2;
    phase = 'done';
    picked = 1;
    sunAngle = 42;
    resize();
    plantFlag(35);
    plantFlag(90);
    plantFlag(145);
    popups = [];
    particles = [];
    renderUI();
    renderScene();
  } else {
    initStep(1, false);
    resize();
  }

  // Test hook
  (window.__labs ||= {})['L1_shadow'] = {
    setStep(n) {
      initStep(clamp(Number(n) || 1, 1, 3), true);
    },
    setParam(key, value) {
      if (key === 'sunAngle') {
        if (phase === 'guess') phase = 'act';
        sunAngle = clamp(Number(value), 0, 180);
        checkStepCompletion(true);
        renderUI();
      }
    },
    run() {
      if (phase === 'guess') {
        picked = STEPS[step].ans;
        phase = 'act';
      }
      startDemo();
    },
    state() {
      const sh = getShadowInfo(sunAngle);
      return {
        step,
        phase,
        sunAngle,
        shadowSide: sh.side,
        shadowLen: sh.len,
        flags: flags.length,
        matched: isMatched()
      };
    }
  };

  return {
    reset() {
      initStep(1, false);
    },
    destroy() {
      ro.disconnect();
      demo = null;
    }
  };
}
