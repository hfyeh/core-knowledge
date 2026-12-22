export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--accent:#1f555c;--accent-soft:#e6f5f7;--warm:#f2a28a;--radius:14px;--font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;font-family:var(--font);color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap}.lab-title-row{display:flex;align-items:center;gap:8px}.lab-title{font-size:18px;font-weight:700;margin:0;color:var(--accent)}.ck-ui-tabs{display:flex;gap:6px;flex-wrap:wrap}.ck-ui-tab{min-height:44px;padding:6px 12px}.ck-ui-icon{min-width:44px;min-height:44px;padding:0 10px}.lab-stage-wrap{position:relative;width:100%;border-radius:12px;overflow:hidden;border:1px solid var(--border);background:#faf5ea;margin-bottom:10px;touch-action:none}.lab-canvas{display:block;width:100%;height:100%;touch-action:none}.lab-bottom{display:grid;grid-template-columns:1.35fr 1fr;gap:10px;align-items:stretch}@media (max-width:559px){.lab-bottom{grid-template-columns:1fr}}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px;display:flex;flex-direction:column;gap:10px;min-width:0}.lab-msg-badge{display:inline-block;align-self:flex-start;padding:3px 10px;border-radius:999px;background:var(--accent-soft);color:var(--accent);font-size:13px;font-weight:700}.lab-msg-text{margin:0;font-size:16px;line-height:1.5;color:var(--ink)}.lab-msg-sub{margin:0;font-size:14px;line-height:1.45;color:var(--muted)}.lab-quote{margin:0;padding:8px 10px;border-left:4px solid var(--warm);background:#fff8f5;border-radius:6px;font-size:14px;line-height:1.45;color:var(--ink)}.lab-choices{display:flex;flex-direction:column;gap:8px}.ck-ui-choice{width:100%;min-height:44px;padding:8px 12px;text-align:left;display:flex;align-items:center;gap:8px}.lab-ctrl{justify-content:space-between}.lab-ops{display:flex;flex-direction:column;gap:8px}.ck-ui-op,.ck-ui-sec{width:100%;min-height:44px;padding:8px 12px}.ck-ui-nav{display:flex;gap:8px;margin-top:auto}.ck-ui-prev,.ck-ui-next{flex:1 1 0;min-height:44px;padding:8px 10px}.lab-status-row{font-size:14px;color:var(--muted);min-height:20px}.lab-hidden{display:none !important}";
export const html = "<div class=\"lab\" tabindex=\"0\" aria-label=\"化石小偵探互動實驗\"><div class=\"lab-top\"><div class=\"lab-title-row\"><h2 class=\"lab-title\">化石小偵探</h2></div><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 看牙齒</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 看身體</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 量體重</button></div><button type=\"button\" class=\"ck-ui-icon\" data-role=\"mute\" aria-label=\"切換聲音\">🔊</button></div><div class=\"lab-stage-wrap\" data-role=\"stage-wrap\"><canvas class=\"lab-canvas\" data-role=\"canvas\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-card\" data-role=\"msg-card\"><span class=\"lab-msg-badge\" data-role=\"phase-badge\">先猜一猜</span><p class=\"lab-msg-text\" data-role=\"msg-main\"></p><p class=\"lab-msg-sub lab-hidden\" data-role=\"msg-sub\"></p><p class=\"lab-quote lab-hidden\" data-role=\"msg-quote\"></p><div class=\"lab-choices\" data-role=\"choices\"></div></div><div class=\"lab-card lab-ctrl\" data-role=\"ctrl-card\"><div class=\"lab-ops\" data-role=\"ops\"><button type=\"button\" class=\"ck-ui-op\" data-role=\"btn-primary\"></button><button type=\"button\" class=\"ck-ui-op lab-hidden\" data-role=\"btn-demo\">示範</button><button type=\"button\" class=\"ck-ui-sec lab-hidden\" data-role=\"btn-retry\">再試一次</button><div class=\"lab-status-row\" data-role=\"status-text\"></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-role=\"btn-prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-role=\"btn-next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx = {}) {
      const signal = ctx.signal;
      const audio = ctx.audio || { enabled: true, setEnabled() {}, context: null };
      const lab = root.querySelector('.lab');
      const stageWrap = root.querySelector('[data-role="stage-wrap"]');
      const canvas = root.querySelector('[data-role="canvas"]');
      const c = canvas.getContext('2d');

      const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
      const muteBtn = root.querySelector('[data-role="mute"]');
      const phaseBadge = root.querySelector('[data-role="phase-badge"]');
      const msgMain = root.querySelector('[data-role="msg-main"]');
      const msgSub = root.querySelector('[data-role="msg-sub"]');
      const msgQuote = root.querySelector('[data-role="msg-quote"]');
      const choicesEl = root.querySelector('[data-role="choices"]');
      const btnPrimary = root.querySelector('[data-role="btn-primary"]');
      const btnDemo = root.querySelector('[data-role="btn-demo"]');
      const btnRetry = root.querySelector('[data-role="btn-retry"]');
      const statusText = root.querySelector('[data-role="status-text"]');
      const btnPrev = root.querySelector('[data-role="btn-prev"]');
      const btnNext = root.querySelector('[data-role="btn-next"]');
      const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const STEP_DATA = {
        1: {
          question: '長著又長又尖牙齒的劍齒貓，最可能吃什麼？',
          choices: [{ id: 'meat', icon: '🥩', label: '獵捕其他動物' }, { id: 'plant', icon: '🌿', label: '只吃樹葉和青草' }],
          correct: 'meat',
          primaryLabel: '🔍 檢查牙齒',
          resultOk: '猜對了！長又尖的牙齒是用來抓獵物的喔！',
          resultNo: '再看一次喔！長又尖的牙齒是用來抓獵物的。',
          finding: '劍齒貓有長尖牙，箭齒獸有吃植物的牙齒，牙齒是飲食的好線索。',
          quote: '課本說：透過觀察牠們的骨骼和牙齒，塔伊絲可以了解到牠們吃些什麼。'
        },
        2: {
          question: '雕齒獸背著厚重堅硬的外殼，主要是用來做什麼？',
          choices: [{ id: 'shield', icon: '🛡️', label: '保護自己不受傷' }, { id: 'fly', icon: '✈️', label: '飛到天空中' }],
          correct: 'shield',
          primaryLabel: '✨ 看看構造',
          resultOk: '猜對了！厚重的外殼是用來保護自己的喔！',
          resultNo: '其實不是喔！厚重的外殼是用來保護自己的。',
          finding: '硬殼能防禦、長牙能挖食物、長脖子能摘樹葉，身體構造藏著生活秘密！',
          quote: '課本說：牠們擁有厚重堅硬的外殼，保護牠們免受危險。'
        },
        3: {
          question: '遠古的巨型地懶，體重大約和幾輛汽車一樣重？',
          choices: [{ id: 'one', icon: '🚗', label: '一輛汽車' }, { id: 'two', icon: '🚗🚗', label: '兩輛汽車' }],
          correct: 'two',
          primaryLabel: '🚗 放上一輛汽車',
          resultOk: '猜對了！哇，要兩輛汽車才跟牠一樣重！',
          resultNo: '哇，不只一輛喔！要兩輛汽車才跟牠一樣重。',
          finding: '兩輛汽車才和一隻巨型地懶一樣重，遠古巨型動物真的好龐大！',
          quote: '課本說：巨型地懶可以長到二十英尺長，體重可以相當於兩輛汽車那麼重。'
        }
      };

      const st = {
        step: 1, phase: 'guess', guess: { 1: null, 2: null, 3: null },
        skullsChecked: { saber: false, toxo: false },
        featuresFound: { armadillo: false, gompho: false, macra: false },
        carsPlaced: 0, balanced: false, muted: audio.enabled === false,
        w: 600, h: 400, dpr: 1, time: 0,
        magX: 0.5, magY: 0.45, magTargetX: 0.5, magTargetY: 0.45,
        activeAnimal: null, animalAnim: 0,
        beamAngle: -0.22, beamTarget: -0.22, carDrop: [0, 0],
        demoTimer: 0, demoMode: false, sparkles: [], dust: []
      };

      for (let i = 0; i < 18; i++) st.dust.push({ x: Math.random(), y: Math.random(), r: 1.5 + Math.random() * 2.5, vx: (Math.random() - 0.5) * 0.015, vy: -0.005 - Math.random() * 0.01, a: 0.25 + Math.random() * 0.35 });

      if (ctx.shot === 'poster') {
        st.step = 3; st.phase = 'result'; st.guess[3] = 'two';
        st.carsPlaced = 2; st.balanced = true; st.beamAngle = 0; st.beamTarget = 0; st.carDrop = [1, 1];
      }

      function playTone(freq, dur, type = 'sine', vol = 0.08, delay = 0) {
        if (st.muted || audio.enabled === false) return;
        try {
          const ac = audio.context;
          if (!ac) return;
          if (ac.state === 'suspended') ac.resume().catch(() => {});
          const o = ac.createOscillator(), g = ac.createGain();
          const t0 = ac.currentTime + delay;
          o.type = type; o.frequency.setValueAtTime(freq, t0);
          g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
          o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + dur);
        } catch (e) {}
      }

      function playChime() {
        playTone(523, 0.14, 'triangle', 0.09, 0);
        playTone(659, 0.14, 'triangle', 0.09, 0.09);
        playTone(784, 0.24, 'triangle', 0.09, 0.18);
      }

      function spawnSparkles(nx, ny, count = 12) {
        if (reducedMotion) return;
        for (let i = 0; i < count; i++) {
          const a = (Math.PI * 2 * i) / count + Math.random() * 0.4, sp = 0.06 + Math.random() * 0.12;
          st.sparkles.push({ x: nx, y: ny, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 0.04, life: 1, size: 5 + Math.random() * 6, color: i % 2 === 0 ? '#f6c445' : '#f2a28a' });
        }
      }

      function resize() {
        const cw = Math.max(280, Math.floor(stageWrap.clientWidth || lab.clientWidth - 24 || 600));
        const ratio = cw < 560 ? 1.15 : 1.5;
        const ch = Math.max(240, Math.min(480, Math.round(cw / ratio)));
        st.w = cw; st.h = ch; st.dpr = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(cw * st.dpr); canvas.height = Math.round(ch * st.dpr);
        stageWrap.style.height = ch + 'px';
        draw();
      }

      let ro = null;
      if (window.ResizeObserver) { ro = new ResizeObserver(resize); ro.observe(stageWrap); }
      window.addEventListener('resize', resize, { signal });

      function updateUI() {
        const d = STEP_DATA[st.step];
        tabBtns.forEach((btn) => {
          const n = Number(btn.dataset.step), active = n === st.step;
          btn.classList.toggle('is-active', active); btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        muteBtn.textContent = st.muted ? '🔇' : '🔊';
        btnPrev.disabled = st.step === 1;
        btnNext.disabled = st.step === 3;

        if (st.phase === 'guess') {
          phaseBadge.textContent = '先猜一猜'; msgMain.textContent = d.question;
          msgSub.classList.add('lab-hidden'); msgQuote.classList.add('lab-hidden'); choicesEl.classList.remove('lab-hidden');
          choicesEl.innerHTML = '';
          d.choices.forEach((ch) => {
            const b = document.createElement('button');
            b.type = 'button'; b.className = 'ck-ui-choice' + (st.guess[st.step] === ch.id ? ' is-selected' : '');
            b.textContent = ch.icon + ' ' + ch.label;
            b.addEventListener('click', () => { st.guess[st.step] = ch.id; st.phase = 'act'; playTone(440, 0.1, 'sine', 0.07); updateUI(); }, { signal });
            choicesEl.appendChild(b);
          });
          btnPrimary.classList.add('lab-hidden'); btnDemo.classList.add('lab-hidden'); btnRetry.classList.add('lab-hidden');
          statusText.textContent = '請先在左邊選一個答案';
        } else if (st.phase === 'act') {
          phaseBadge.textContent = '動手試試看'; choicesEl.classList.add('lab-hidden'); msgSub.classList.add('lab-hidden'); msgQuote.classList.add('lab-hidden');
          btnPrimary.classList.remove('lab-hidden'); btnDemo.classList.remove('lab-hidden'); btnRetry.classList.remove('lab-hidden');
          btnPrimary.textContent = d.primaryLabel;
          if (st.step === 1) {
            const cnt = (st.skullsChecked.saber ? 1 : 0) + (st.skullsChecked.toxo ? 1 : 0);
            msgMain.textContent = '點兩顆頭骨，或按「🔍 檢查牙齒」比較牙齒！'; statusText.textContent = '已檢查 ' + cnt + ' / 2 顆頭骨';
          } else if (st.step === 2) {
            const cnt = (st.featuresFound.armadillo ? 1 : 0) + (st.featuresFound.gompho ? 1 : 0) + (st.featuresFound.macra ? 1 : 0);
            msgMain.textContent = '點點看三隻動物的特別部位，或按「示範」！'; statusText.textContent = '已發現 ' + cnt + ' / 3 個本領';
          } else {
            msgMain.textContent = '按「🚗 放上一輛汽車」，看看幾輛才會平衡！'; statusText.textContent = '已放上 ' + st.carsPlaced + ' 輛汽車';
          }
        } else {
          phaseBadge.textContent = '看結果'; choicesEl.classList.add('lab-hidden');
          const ok = st.guess[st.step] === d.correct;
          msgMain.textContent = ok ? d.resultOk : d.resultNo;
          msgSub.textContent = d.finding; msgSub.classList.remove('lab-hidden');
          msgQuote.textContent = d.quote; msgQuote.classList.remove('lab-hidden');
          btnPrimary.classList.add('lab-hidden'); btnDemo.classList.add('lab-hidden'); btnRetry.classList.remove('lab-hidden');
          statusText.textContent = st.step < 3 ? '完成囉！可以點右下角「下一步 →」' : '全部完成囉！';
        }
      }

      function checkStep1Done() {
        if (st.skullsChecked.saber && st.skullsChecked.toxo && st.phase === 'act') {
          st.phase = 'result'; playChime(); spawnSparkles(0.5, 0.45, 16); updateUI();
        }
      }
      function checkStep2Done() {
        if (st.featuresFound.armadillo && st.featuresFound.gompho && st.featuresFound.macra && st.phase === 'act') {
          st.phase = 'result'; playChime(); spawnSparkles(0.5, 0.42, 16); updateUI();
        }
      }

      function inspectSkull(which) {
        if (st.phase === 'guess') return;
        if (which === 'saber') { st.skullsChecked.saber = true; st.magTargetX = 0.28; st.magTargetY = 0.56; playTone(520, 0.12, 'triangle', 0.08); spawnSparkles(0.28, 0.58, 8); }
        else { st.skullsChecked.toxo = true; st.magTargetX = 0.72; st.magTargetY = 0.56; playTone(390, 0.12, 'sine', 0.08); spawnSparkles(0.72, 0.58, 8); }
        updateUI(); checkStep1Done();
      }

      function triggerAnimal(which) {
        if (st.phase === 'guess') return;
        st.featuresFound[which] = true; st.activeAnimal = which; st.animalAnim = 1;
        const pos = which === 'armadillo' ? [0.2, 0.5] : which === 'gompho' ? [0.5, 0.48] : [0.8, 0.48];
        playTone(which === 'armadillo' ? 320 : which === 'gompho' ? 280 : 460, 0.14, 'triangle', 0.08);
        spawnSparkles(pos[0], pos[1], 10); updateUI(); checkStep2Done();
      }

      function placeCar() {
        if (st.phase === 'guess' || st.carsPlaced >= 2) return;
        st.carsPlaced += 1; playTone(st.carsPlaced === 1 ? 300 : 520, 0.16, 'triangle', 0.09);
        if (st.carsPlaced === 1) { st.beamTarget = -0.11; st.carDrop[0] = 0.01; updateUI(); }
        else if (st.carsPlaced === 2) {
          st.beamTarget = 0; st.carDrop[1] = 0.01; st.balanced = true; st.phase = 'result';
          playChime(); spawnSparkles(0.5, 0.35, 22); spawnSparkles(0.74, 0.46, 14); updateUI();
        }
      }

      function runPrimaryAction() {
        if (st.phase !== 'act') return;
        if (st.step === 1) { if (!st.skullsChecked.saber) inspectSkull('saber'); else inspectSkull('toxo'); }
        else if (st.step === 2) { if (!st.featuresFound.armadillo) triggerAnimal('armadillo'); else if (!st.featuresFound.gompho) triggerAnimal('gompho'); else triggerAnimal('macra'); }
        else if (st.step === 3) placeCar();
      }

      function runDemo() {
        if (st.phase !== 'act') return;
        st.demoMode = true; st.demoTimer = 0;
        if (st.step === 1) inspectSkull('saber');
        else if (st.step === 2) triggerAnimal('armadillo');
        else if (st.step === 3) placeCar();
      }

      function resetStep(n = st.step) {
        st.demoMode = false; st.demoTimer = 0; st.phase = 'guess'; st.guess[n] = null;
        if (n === 1) { st.skullsChecked = { saber: false, toxo: false }; st.magTargetX = 0.5; st.magTargetY = 0.42; }
        else if (n === 2) { st.featuresFound = { armadillo: false, gompho: false, macra: false }; st.activeAnimal = null; st.animalAnim = 0; }
        else if (n === 3) { st.carsPlaced = 0; st.balanced = false; st.beamTarget = -0.22; st.beamAngle = -0.22; st.carDrop = [0, 0]; }
        updateUI();
      }

      function setStep(n) {
        st.step = Math.max(1, Math.min(3, Number(n) || 1)); st.demoMode = false; st.demoTimer = 0;
        st.phase = 'guess'; st.guess[st.step] = null; updateUI();
      }

      tabBtns.forEach((btn) => { btn.addEventListener('click', () => { playTone(400, 0.06, 'sine', 0.05); setStep(Number(btn.dataset.step)); }, { signal }); });
      muteBtn.addEventListener('click', () => { st.muted = !st.muted; if (typeof audio.setEnabled === 'function') audio.setEnabled(!st.muted); muteBtn.textContent = st.muted ? '🔇' : '🔊'; }, { signal });
      btnPrimary.addEventListener('click', runPrimaryAction, { signal });
      btnDemo.addEventListener('click', runDemo, { signal });
      btnRetry.addEventListener('click', () => { playTone(350, 0.08, 'sine', 0.06); resetStep(st.step); }, { signal });
      btnPrev.addEventListener('click', () => { if (st.step > 1) setStep(st.step - 1); }, { signal });
      btnNext.addEventListener('click', () => { if (st.step < 3) setStep(st.step + 1); }, { signal });
      lab.addEventListener('keydown', (e) => { if (e.code === 'Space' && st.phase === 'act') { e.preventDefault(); runPrimaryAction(); } }, { signal });

      canvas.addEventListener('pointerdown', (e) => {
        if (st.phase === 'guess') return;
        const rect = canvas.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        if (st.step === 1) { if (px < 0.5) inspectSkull('saber'); else inspectSkull('toxo'); }
        else if (st.step === 2) { if (px < 0.34) triggerAnimal('armadillo'); else if (px < 0.67) triggerAnimal('gompho'); else triggerAnimal('macra'); }
        else if (st.step === 3 && st.carsPlaced < 2) placeCar();
      }, { signal });

      function roundRect(ctx2, x, y, w, h, r) {
        ctx2.beginPath(); ctx2.moveTo(x + r, y); ctx2.arcTo(x + w, y, x + w, y + h, r); ctx2.arcTo(x + w, y + h, x, y + h, r); ctx2.arcTo(x, y + h, x, y, r); ctx2.arcTo(x, y, x + w, y, r); ctx2.closePath();
      }

      function drawBackground() {
        const w = st.w, h = st.h;
        const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#eef7f7'); g.addColorStop(0.62, '#faf5ea'); g.addColorStop(1, '#e8dcc6');
        c.fillStyle = g; c.fillRect(0, 0, w, h);
        c.fillStyle = 'rgba(255,255,255,0.55)';
        for (let i = 0; i < 3; i++) { const ax = w * (0.2 + i * 0.3); c.beginPath(); c.arc(ax, h * 0.24, w * 0.08, Math.PI, 0); c.lineTo(ax + w * 0.08, h * 0.62); c.lineTo(ax - w * 0.08, h * 0.62); c.closePath(); c.fill(); }
        c.fillStyle = '#d9c19d'; c.fillRect(0, h * 0.68, w, h * 0.32); c.fillStyle = '#c4a67d'; c.fillRect(0, h * 0.68, w, 6);
        st.dust.forEach((d) => { c.fillStyle = 'rgba(255, 248, 220, ' + d.a.toFixed(2) + ')'; c.beginPath(); c.arc(d.x * w, d.y * h, d.r, 0, Math.PI * 2); c.fill(); });
      }

      function drawLabel(text, x, y, bg = 'rgba(255,255,255,0.92)', fg = '#1f3436') {
        c.save(); c.font = 'bold 15px system-ui, -apple-system, "Noto Sans TC", sans-serif';
        const bw = c.measureText(text).width + 20, bh = 28;
        c.fillStyle = bg; c.strokeStyle = '#c7dcdf'; c.lineWidth = 1.5; roundRect(c, x - bw / 2, y - bh / 2, bw, bh, 14); c.fill(); c.stroke();
        c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, x, y + 1); c.restore();
      }

      function drawStep1() {
        const w = st.w, h = st.h, ly = h * 0.56, lx = w * 0.28, rx = w * 0.72, bob = reducedMotion ? 0 : Math.sin(st.time * 1.8) * 3;
        [lx, rx].forEach((tx, idx) => {
          const checked = idx === 0 ? st.skullsChecked.saber : st.skullsChecked.toxo;
          c.fillStyle = checked ? '#d7f0eb' : '#ede4d3'; c.strokeStyle = checked ? '#1f555c' : '#cbb899'; c.lineWidth = 2.5;
          roundRect(c, tx - w * 0.19, ly - h * 0.22, w * 0.38, h * 0.44, 16); c.fill(); c.stroke();
        });
        c.save(); c.translate(lx, ly - 10 + bob);
        c.fillStyle = 'rgba(0,0,0,0.08)'; c.beginPath(); c.ellipse(0, 48, 54, 12, 0, 0, Math.PI * 2); c.fill();
        const sg = c.createRadialGradient(-10, -20, 6, 0, 0, 55); sg.addColorStop(0, '#fffdf7'); sg.addColorStop(1, '#e6dcc8');
        c.fillStyle = sg; c.strokeStyle = '#6f5e48'; c.lineWidth = 2.5;
        c.beginPath(); c.ellipse(0, -14, 48, 34, 0, 0, Math.PI * 2); c.fill(); c.stroke();
        c.beginPath(); c.roundRect(-24, 0, 48, 22, 8); c.fill(); c.stroke();
        c.fillStyle = '#4a3d2e'; c.beginPath(); c.ellipse(-18, -14, 11, 10, -0.2, 0, Math.PI * 2); c.fill(); c.beginPath(); c.ellipse(18, -14, 11, 10, 0.2, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#fffef9'; c.strokeStyle = '#5a4a37'; c.lineWidth = 2;
        [-18, 18].forEach((fx) => { c.beginPath(); c.moveTo(fx - 7, 18); c.quadraticCurveTo(fx + (fx < 0 ? -4 : 4), 48, fx, 58); c.quadraticCurveTo(fx + (fx < 0 ? 6 : -6), 44, fx + 7, 18); c.closePath(); c.fill(); c.stroke(); });
        c.restore();

        c.save(); c.translate(rx, ly - 10 - bob);
        c.fillStyle = 'rgba(0,0,0,0.08)'; c.beginPath(); c.ellipse(0, 48, 56, 12, 0, 0, Math.PI * 2); c.fill();
        const tg = c.createRadialGradient(-10, -18, 6, 0, 0, 58); tg.addColorStop(0, '#fffdf7'); tg.addColorStop(1, '#dfd6c1');
        c.fillStyle = tg; c.strokeStyle = '#6f5e48'; c.lineWidth = 2.5;
        c.beginPath(); c.ellipse(0, -14, 52, 30, 0, 0, Math.PI * 2); c.fill(); c.stroke();
        c.beginPath(); c.roundRect(-34, 4, 68, 22, 10); c.fill(); c.stroke();
        c.fillStyle = '#4a3d2e'; c.beginPath(); c.ellipse(-22, -16, 9, 8, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.ellipse(22, -16, 9, 8, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#f6f3e8'; c.strokeStyle = '#5a4a37'; c.lineWidth = 1.8;
        for (let i = -2; i <= 2; i++) { c.beginPath(); c.roundRect(i * 12 - 5, 22, 10, 12, 3); c.fill(); c.stroke(); }
        c.restore();

        drawLabel(st.skullsChecked.saber ? '劍齒貓・長尖牙 🥩' : '劍齒貓', lx, h * 0.86);
        drawLabel(st.skullsChecked.toxo ? '箭齒獸・平牙 🌿' : '箭齒獸', rx, h * 0.86);
        c.save(); c.translate(st.magX * w, st.magY * h);
        c.strokeStyle = '#8b5a3c'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(22, 22); c.lineTo(50, 52); c.stroke();
        c.fillStyle = 'rgba(205, 240, 245, 0.36)'; c.strokeStyle = '#1f555c'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 32, 0, Math.PI * 2); c.fill(); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 3; c.beginPath(); c.arc(-4, -4, 22, -2.5, -1.5); c.stroke();
        c.restore();
      }

      function drawStep2() {
        const w = st.w, h = st.h, baseY = h * 0.68, xs = [w * 0.2, w * 0.5, w * 0.8];
        const a1Active = st.featuresFound.armadillo, a1Pulse = st.activeAnimal === 'armadillo' ? Math.sin(st.animalAnim * Math.PI) * 10 : 0;
        c.save(); c.translate(xs[0], baseY - 20 - a1Pulse);
        c.fillStyle = 'rgba(0,0,0,0.1)'; c.beginPath(); c.ellipse(0, 22 + a1Pulse, 52, 10, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = a1Active ? '#f2a28a' : '#b89f82'; c.strokeStyle = '#5a4a37'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(32, -8); c.quadraticCurveTo(60, -4, 68, -24); c.quadraticCurveTo(56, 6, 28, 6); c.closePath(); c.fill(); c.stroke();
        const shg = c.createRadialGradient(-10, -34, 8, 0, -18, 48); shg.addColorStop(0, a1Active ? '#ffd6a5' : '#d8c3a5'); shg.addColorStop(1, a1Active ? '#d98a5f' : '#9c8367');
        c.fillStyle = shg; c.beginPath(); c.arc(0, 0, 42, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
        c.strokeStyle = 'rgba(90,74,55,0.45)'; c.lineWidth = 1.5; for (let i = -20; i <= 20; i += 14) { c.beginPath(); c.moveTo(i, -34); c.lineTo(i, 0); c.stroke(); }
        c.fillStyle = '#c9b091'; c.strokeStyle = '#5a4a37'; c.lineWidth = 2; c.beginPath(); c.ellipse(-44, -6, 15, 11, -0.2, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#2d241c'; c.beginPath(); c.arc(-48, -9, 2.5, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#9c8367'; [-22, 18].forEach((lx) => { c.beginPath(); c.roundRect(lx - 7, 0, 14, 18, 5); c.fill(); c.stroke(); });
        c.restore();

        const a2Active = st.featuresFound.gompho, a2Pulse = st.activeAnimal === 'gompho' ? Math.sin(st.animalAnim * Math.PI) * 10 : 0;
        c.save(); c.translate(xs[1], baseY - 22 - a2Pulse);
        c.fillStyle = 'rgba(0,0,0,0.1)'; c.beginPath(); c.ellipse(0, 24 + a2Pulse, 52, 10, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = a2Active ? '#8fb3b8' : '#a8b0b2'; c.strokeStyle = '#435254'; c.lineWidth = 2;
        c.beginPath(); c.ellipse(4, -22, 42, 28, 0, 0, Math.PI * 2); c.fill(); c.stroke();
        [-20, 20].forEach((lx) => { c.beginPath(); c.roundRect(lx - 8, -2, 16, 24, 6); c.fill(); c.stroke(); });
        c.beginPath(); c.arc(-32, -32, 22, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = a2Active ? '#7aa0a6' : '#96a0a3'; c.beginPath(); c.ellipse(-18, -32, 12, 18, 0.2, 0, Math.PI * 2); c.fill(); c.stroke();
        c.strokeStyle = a2Active ? '#7aa0a6' : '#96a0a3'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(-48, -26); c.quadraticCurveTo(-58, -6, -46, 6); c.stroke();
        c.strokeStyle = '#fffdf7'; c.lineWidth = 5; c.beginPath(); c.moveTo(-40, -16); c.lineTo(-68, 4); c.stroke(); c.beginPath(); c.moveTo(-36, -12); c.lineTo(-60, 10); c.stroke();
        c.fillStyle = '#2d241c'; c.beginPath(); c.arc(-39, -36, 2.5, 0, Math.PI * 2); c.fill();
        c.restore();

        const a3Active = st.featuresFound.macra, a3Pulse = st.activeAnimal === 'macra' ? Math.sin(st.animalAnim * Math.PI) * 10 : 0;
        c.save(); c.translate(xs[2], baseY - 22 - a3Pulse);
        c.fillStyle = 'rgba(0,0,0,0.1)'; c.beginPath(); c.ellipse(0, 24 + a3Pulse, 46, 10, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = a3Active ? '#e3b878' : '#d2c29d'; c.strokeStyle = '#5a4a37'; c.lineWidth = 2;
        c.beginPath(); c.ellipse(6, -18, 36, 22, -0.05, 0, Math.PI * 2); c.fill(); c.stroke();
        [-12, 22].forEach((lx) => { c.beginPath(); c.roundRect(lx - 5, -2, 10, 24, 4); c.fill(); c.stroke(); });
        c.beginPath(); c.moveTo(-16, -24); c.quadraticCurveTo(-24, -68, -28, -90); c.lineTo(-10, -88); c.quadraticCurveTo(-4, -64, 2, -26); c.closePath(); c.fill(); c.stroke();
        c.beginPath(); c.ellipse(-28, -90, 18, 11, -0.1, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#5e9e6d'; c.beginPath(); c.ellipse(-48, -88, 9, 5, -0.4, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#2d241c'; c.beginPath(); c.arc(-22, -93, 2.5, 0, Math.PI * 2); c.fill();
        c.restore();

        drawLabel(a1Active ? '雕齒獸・硬殼 🛡️' : '雕齒獸', xs[0], h * 0.85);
        drawLabel(a2Active ? '嵌齒象・長牙' : '嵌齒象', xs[1], h * 0.85);
        drawLabel(a3Active ? '後弓獸・長脖子 🌿' : '後弓獸', xs[2], h * 0.85);
      }

      function drawCar(x, y, color = '#e06d53') {
        c.save(); c.translate(x, y); c.fillStyle = color; c.strokeStyle = '#4a2b23'; c.lineWidth = 2;
        c.beginPath(); c.roundRect(-28, -16, 56, 18, 6); c.fill(); c.stroke();
        c.fillStyle = '#ffd7cc'; c.beginPath(); c.roundRect(-16, -28, 30, 14, 6); c.fill(); c.stroke();
        c.fillStyle = '#2f3a3c'; [-16, 16].forEach((wx) => { c.beginPath(); c.arc(wx, 4, 7, 0, Math.PI * 2); c.fill(); });
        c.restore();
      }

      function drawStep3() {
        const w = st.w, h = st.h, pivotX = w * 0.5, pivotY = h * 0.66, beamHalf = Math.min(w * 0.36, 210);
        c.fillStyle = '#1f555c'; c.strokeStyle = '#143b40'; c.lineWidth = 2.5;
        c.beginPath(); c.moveTo(pivotX - 36, h * 0.82); c.lineTo(pivotX + 36, h * 0.82); c.lineTo(pivotX, pivotY - 4); c.closePath(); c.fill(); c.stroke();
        c.save(); c.translate(pivotX, pivotY); c.rotate(st.beamAngle);
        c.fillStyle = '#c48f5a'; c.strokeStyle = '#5a3e22'; c.lineWidth = 2.5; roundRect(c, -beamHalf, -8, beamHalf * 2, 16, 8); c.fill(); c.stroke();
        c.save(); c.translate(-beamHalf + 26, -8); c.rotate(-st.beamAngle);
        c.fillStyle = '#9e7c5a'; c.strokeStyle = '#4d3a28'; c.lineWidth = 2.5;
        c.beginPath(); c.ellipse(0, -44, 48, 38, -0.1, 0, Math.PI * 2); c.fill(); c.stroke();
        c.beginPath(); c.arc(28, -76, 24, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#e8d7be'; c.beginPath(); c.ellipse(32, -76, 15, 13, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#2d241c'; c.beginPath(); c.arc(28, -78, 2.8, 0, Math.PI * 2); c.arc(38, -78, 2.8, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#4d3a28'; c.lineWidth = 2; c.beginPath(); c.arc(33, -72, 5, 0.2, Math.PI - 0.2); c.stroke();
        c.fillStyle = '#876747'; [-22, 18].forEach((lx) => { c.beginPath(); c.roundRect(lx - 10, -18, 20, 22, 8); c.fill(); c.stroke(); });
        c.restore();

        c.save(); c.translate(beamHalf - 26, -8); c.rotate(-st.beamAngle);
        if (st.carsPlaced >= 1) drawCar(0, -10 + (1 - Math.min(1, st.carDrop[0])) * -70, '#e06d53');
        if (st.carsPlaced >= 2) drawCar(0, -44 + (1 - Math.min(1, st.carDrop[1])) * -90, '#3b8ea5');
        c.restore(); c.restore();

        c.fillStyle = '#f6c445'; c.strokeStyle = '#5a3e22'; c.lineWidth = 2; c.beginPath(); c.arc(pivotX, pivotY, 8, 0, Math.PI * 2); c.fill(); c.stroke();
        const badgeText = st.balanced ? '剛好平衡！兩輛汽車一樣重 ⭐' : st.carsPlaced === 1 ? '再放一輛汽車試試看！' : '左邊的巨型地懶比較重！';
        drawLabel(badgeText, pivotX, h * 0.16, st.balanced ? '#fff6d6' : 'rgba(255,255,255,0.92)', '#1f3436');
        drawLabel('巨型地懶', pivotX - beamHalf + 26, h * 0.9);
        drawLabel('汽車 × ' + st.carsPlaced, pivotX + beamHalf - 26, h * 0.9);
      }

      function drawSparkles() {
        st.sparkles.forEach((p) => {
          c.save(); c.globalAlpha = Math.max(0, p.life); c.fillStyle = p.color; c.translate(p.x * st.w, p.y * st.h); c.beginPath();
          for (let i = 0; i < 5; i++) { const a = (i * Math.PI * 2) / 5 - Math.PI / 2; c.lineTo(Math.cos(a) * p.size, Math.sin(a) * p.size); c.lineTo(Math.cos(a + Math.PI / 5) * p.size * 0.45, Math.sin(a + Math.PI / 5) * p.size * 0.45); }
          c.closePath(); c.fill(); c.restore();
        });
      }

      function draw() {
        c.save(); c.scale(st.dpr, st.dpr); drawBackground();
        if (st.step === 1) drawStep1(); else if (st.step === 2) drawStep2(); else drawStep3();
        drawSparkles(); c.restore();
      }

      function tick(dt) {
        const s = Math.min(0.05, (dt > 1 ? dt / 1000 : dt) || 0.016);
        st.time += s;
        st.dust.forEach((d) => { d.x += d.vx * s; d.y += d.vy * s; if (d.y < 0) d.y = 0.98; if (d.x < 0) d.x = 1; if (d.x > 1) d.x = 0; });
        st.magX += (st.magTargetX - st.magX) * Math.min(1, s * 8); st.magY += (st.magTargetY - st.magY) * Math.min(1, s * 8);
        if (st.animalAnim > 0) st.animalAnim = Math.max(0, st.animalAnim - s * 2.2);
        st.beamAngle += (st.beamTarget - st.beamAngle) * Math.min(1, s * 6);
        for (let i = 0; i < 2; i++) if (st.carDrop[i] > 0 && st.carDrop[i] < 1) st.carDrop[i] = Math.min(1, st.carDrop[i] + s * 4);
        if (st.demoMode && st.phase === 'act') {
          st.demoTimer += s;
          if (st.step === 1 && st.demoTimer > 0.7) { st.demoMode = false; inspectSkull('toxo'); }
          else if (st.step === 2) {
            if (st.demoTimer > 0.6 && !st.featuresFound.gompho) triggerAnimal('gompho');
            else if (st.demoTimer > 1.2 && !st.featuresFound.macra) { st.demoMode = false; triggerAnimal('macra'); }
          } else if (st.step === 3 && st.demoTimer > 0.7 && st.carsPlaced < 2) { st.demoMode = false; placeCar(); }
        }
        for (let i = st.sparkles.length - 1; i >= 0; i--) {
          const p = st.sparkles[i]; p.x += p.vx * s; p.y += p.vy * s; p.vy += 0.16 * s; p.life -= s * 1.1;
          if (p.life <= 0) st.sparkles.splice(i, 1);
        }
        draw();
      }

      if (typeof ctx.onTick === 'function') ctx.onTick(tick);
      resize(); updateUI();

      (window.__labs ||= {}).fossil_clues = {
        setStep(n) { setStep(n); },
        setParam(key, value) {
          if (key === 'phase') st.phase = value;
          else if (key === 'carsPlaced') {
            st.carsPlaced = Math.max(0, Math.min(2, Number(value) || 0)); st.balanced = st.carsPlaced === 2;
            st.beamTarget = st.carsPlaced === 0 ? -0.22 : st.carsPlaced === 1 ? -0.11 : 0; st.beamAngle = st.beamTarget;
            st.carDrop = [st.carsPlaced >= 1 ? 1 : 0, st.carsPlaced >= 2 ? 1 : 0];
          }
          updateUI();
        },
        run() { if (st.phase === 'guess') { st.guess[st.step] = STEP_DATA[st.step].correct; st.phase = 'act'; } runDemo(); },
        state() { return { step: st.step, phase: st.phase, skullsChecked: { ...st.skullsChecked }, featuresFound: { ...st.featuresFound }, carsPlaced: st.carsPlaced, balanced: st.balanced }; }
      };

      return { reset() { resetStep(1); setStep(1); }, destroy() { if (ro) ro.disconnect(); } };
    }
