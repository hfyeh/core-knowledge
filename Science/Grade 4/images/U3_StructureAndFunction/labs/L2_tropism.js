export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;max-width:800px;margin:0 auto;box-sizing:border-box;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex:1;flex-wrap:nowrap;gap:6px;min-width:0}.ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;font-size:14px}.ck-ui-icon{flex:0 0 44px;width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;border-radius:var(--radius);overflow:hidden;border:1px solid var(--border);background:#f8f3e6;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;cursor:pointer}.lab-panels{display:flex;gap:10px;align-items:stretch;margin-bottom:10px}.lab-msg-card{flex:1 1 60%;background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px 14px;display:flex;flex-direction:column;justify-content:center;gap:10px}.lab-ctrl-card{flex:1 1 40%;background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px 14px;display:flex;flex-direction:column;justify-content:center;gap:8px}.lab-ctrl-card.is-hidden{display:none}.lab-prompt{margin:0;font-size:16px;font-weight:700;line-height:1.45;color:var(--text)}.lab-sub{margin:0;font-size:14px;line-height:1.5;color:var(--muted)}.lab-quote{margin:0;padding:8px 10px;background:var(--primary-soft);border-left:3px solid var(--primary);border-radius:6px;font-size:14px;line-height:1.45;color:var(--primary)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{flex:1 1 auto;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;font-size:15px}.ck-ui-op,.ck-ui-sec{width:100%;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;font-size:15px}.ck-ui-nav{display:flex;width:100%;justify-content:flex-end;align-items:center;gap:8px}.ck-ui-prev,.ck-ui-next{min-height:44px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;font-size:15px}@media (max-width:559px){.lab-panels{flex-direction:column}}@media (max-width:520px){.lab{padding:8px}.ck-ui-tabs{gap:4px}.ck-ui-tab{font-size:12px}.lab-choices{flex-wrap:nowrap}.ck-ui-choice{font-size:13px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\">① 光從旁邊</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\">② 盆子橫放</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\">③ 倒過來</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換音效\" title=\"切換音效\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"幼苗向光性與向地性互動實驗場景\"></canvas></div><div class=\"lab-panels\"><div class=\"lab-msg-card\" data-msg-card></div><div class=\"lab-ctrl-card is-hidden\" data-ctrl-card></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div>";
export function mount(root, ctx) {
  const labEl = root.querySelector('.lab');
  const stageEl = root.querySelector('.lab-stage');
  const canvas = root.querySelector('.lab-canvas');
  const c = canvas.getContext('2d');
  const msgCard = root.querySelector('[data-msg-card]');
  const ctrlCard = root.querySelector('[data-ctrl-card]');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STEPS = {
    1: {
      question: '燈在左邊，幼芽會往哪裡長？',
      hint: '拖拉檯燈換位置，再按「🌱 長 5 天」觀察！',
      choices: [
        { id: 'up', label: '⬆️ 往上' },
        { id: 'toward', label: '↖️ 彎向燈' },
        { id: 'away', label: '↗️ 彎離燈' }
      ],
      correct: 'toward',
      resultCorrect: '猜對了！幼芽彎向燈了！',
      resultWrong: '再看一次，幼芽沒有往那邊，而是彎向燈了！',
      quote: '課本說：「植物通常會朝向陽光生長，以更好地滿足其能量需求。」',
      defaultLight: 'left',
      defaultAngle: 0
    },
    2: {
      question: '盆子橫放，根會怎麼長？',
      hint: '可以點盆子旋轉，再按「🌱 長 5 天」觀察！',
      choices: [
        { id: 'straight', label: '➡️ 繼續橫著長' },
        { id: 'down', label: '⤵️ 轉彎往下長' }
      ],
      correct: 'down',
      resultCorrect: '答對了！根轉彎往下，幼芽轉彎往上！',
      resultWrong: '看清楚囉，根轉彎往下，幼芽轉彎往上！',
      quote: '課本說：「假設你把一顆種子橫著播種……很快地，根就會開始向下生長，幼芽則會向上轉向生長。」',
      defaultLight: 'top',
      defaultAngle: 90
    },
    3: {
      question: '倒過來的幼苗會怎麼長？',
      hint: '點盆子轉成倒放，再按「🌱 長 5 天」看看！',
      choices: [
        { id: 'down', label: '⬇️ 往下長' },
        { id: 'uturn', label: '⤴️ 轉一大圈往上長' }
      ],
      correct: 'uturn',
      resultCorrect: '完全正確！它感覺得到上下，彎成 U 形往上長！',
      resultWrong: '哇！它感覺得到上下，彎成 U 形往上長！',
      quote: '課本說：「植物的根向下生長，背離光線並順著重力的拉力延伸。」',
      defaultLight: 'top',
      defaultAngle: 180
    }
  };

  let state = {
    step: 1,
    phase: 'guess',
    guess: null,
    lightPos: 'left',
    potAngle: 0,
    day: 0,
    growing: false,
    shootTipDir: 0,
    rootTipDir: 180
  };

  let visual = {
    w: 640,
    h: 400,
    time: 0,
    lampX: 0,
    lampY: 0,
    potDisplayAngle: 0,
    potDisplayY: 0,
    draggingLamp: false,
    draggingPot: false,
    dragStartAngle: 0,
    dragPointerStart: 0,
    ghosts: [],
    particles: [],
    popups: []
  };

  function normDeg(deg) {
    return ((deg % 360) + 360) % 360;
  }

  function shortestAngleDiff(fromDeg, toDeg) {
    let diff = normDeg(toDeg) - normDeg(fromDeg);
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    return diff;
  }

  function dirToVec(deg) {
    const r = (deg * Math.PI) / 180;
    return { x: Math.sin(r), y: -Math.cos(r) };
  }

  function vecToDir(dx, dy) {
    return normDeg((Math.atan2(dx, -dy) * 180) / Math.PI);
  }

  function playTone(freq, dur = 0.12, type = 'sine', vol = 0.08, delay = 0) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    try {
      const ac = ctx.audio.context;
      const now = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_) {}
  }

  function spawnPopup(text, x, y) {
    if (reducedMotion) return;
    visual.popups.push({ text, x, y, age: 0, life: 1.1 });
  }

  function spawnSparkles(x, y, color = '#ffe066', count = 8) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const sp = 28 + Math.random() * 44;
      visual.particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 15,
        r: 2.5 + Math.random() * 2.5,
        color,
        age: 0,
        life: 0.65 + Math.random() * 0.3
      });
    }
  }

  function getTargetPotY(h, angle) {
    if (angle === 180) return h * 0.46;
    if (angle === 90) return h * 0.59;
    return h * 0.62;
  }

  function getLayoutMetrics(angleOverride) {
    const w = visual.w;
    const h = visual.h;
    const narrow = w < 440;
    const ang = angleOverride !== undefined ? angleOverride : state.potAngle;
    const potX = w * 0.5;
    const potY = getTargetPotY(h, ang);
    const potW = narrow ? 82 : 106;
    const potH = narrow ? 92 : 118;
    const lampAnchors = {
      left: { x: narrow ? Math.max(54, w * 0.16) : w * 0.2, y: h * 0.34, aimDeg: 118 },
      top: { x: potX, y: narrow ? h * 0.15 : h * 0.14, aimDeg: 180 },
      right: { x: narrow ? Math.min(w - 54, w * 0.84) : w * 0.8, y: h * 0.34, aimDeg: 242 }
    };
    return { w, h, narrow, potX, potY, potW, potH, lampAnchors };
  }

  // Compute plant curves strictly constrained against pot walls, stand & bottom
  function computePlantGeometry(dayVal, potDeg, lightPos) {
    const { potX, potY, potW, potH, lampAnchors } = getLayoutMetrics(potDeg);
    const potRad = (potDeg * Math.PI) / 180;
    const cosP = Math.cos(potRad);
    const sinP = Math.sin(potRad);

    const topW = potW * 0.52;
    const botW = potW * 0.38;
    const halfH = potH * 0.5;
    const soilTopY = -halfH * 0.28;

    function halfWidthAtY(ly) {
      const t = Math.max(0, Math.min(1, (ly + halfH) / potH));
      return topW * (1 - t) + botW * t;
    }

    function localToWorld(lx, ly) {
      return {
        x: potX + lx * cosP - ly * sinP,
        y: potY + lx * sinP + ly * cosP
      };
    }

    function worldToLocal(wx, wy) {
      const dx = wx - potX;
      const dy = wy - potY;
      return {
        x: dx * cosP + dy * sinP,
        y: -dx * sinP + dy * cosP
      };
    }

    const seedLocal = { x: 0, y: soilTopY + 5 };
    const seedWorld = localToWorld(seedLocal.x, seedLocal.y);

    let shootDir = normDeg(potDeg);
    let rootDir = normDeg(potDeg + 180);

    const isInverted = potDeg === 180;
    const baseShootSteps = 8;
    const baseRootSteps = 8;
    const extraSteps = Math.round(dayVal * (isInverted ? 13 : 10));
    const totalShootSteps = baseShootSteps + extraSteps;
    const totalRootSteps = baseRootSteps + Math.round(dayVal * 10);
    const stepLen = potH * (isInverted ? 0.0295 : 0.022);

    const shootLocalPts = [{ x: seedLocal.x, y: seedLocal.y }];
    const rootLocalPts = [{ x: seedLocal.x, y: seedLocal.y }];

    let curShootW = { x: seedWorld.x, y: seedWorld.y };
    let curRootW = { x: seedWorld.x, y: seedWorld.y };

    let shootTargetDir = 0;
    if (lightPos && lampAnchors[lightPos]) {
      const la = lampAnchors[lightPos];
      if (lightPos === 'top' || isInverted) {
        shootTargetDir = 0;
      } else {
        shootTargetDir = vecToDir(la.x - seedWorld.x, la.y - seedWorld.y);
      }
    }

    // 1. Grow shoot
    if (isInverted) {
      // Inverted pot (potDeg = 180): opening faces downward at wy = potY + halfH.
      // Shoot exits downward ~1/4 pot height below rim, makes a clear U-turn on the open right side,
      // and climbs straight upward alongside the pot to at least half the pot's height.
      const rimWorldY = potY + halfH;
      const uTurnBottomY = rimWorldY + potH * 0.24;
      const safeRightX = potX + topW + 16;

      for (let i = 0; i < totalShootSteps; i++) {
        if (i < baseShootSteps) {
          shootDir = 180;
        } else if (curShootW.y < rimWorldY + potH * 0.06 && curShootW.x < potX + topW * 0.4) {
          // Grow downward out of the pot opening
          shootDir = 180;
        } else if (curShootW.x < safeRightX && curShootW.y > rimWorldY) {
          // Smooth U-turn below the pot rim toward the open right side
          const turnStep = 14.5;
          if (shootDir >= 90 && shootDir <= 180) {
            shootDir = Math.max(90, shootDir - turnStep);
          } else {
            shootDir = Math.max(0, shootDir - turnStep);
          }
        } else {
          // Climb straight upward outside the right wall of the pot
          const diffUp = shortestAngleDiff(shootDir, 0);
          shootDir = normDeg(shootDir + diffUp * 0.24);
          if (Math.abs(shortestAngleDiff(shootDir, 0)) < 3) shootDir = 0;
        }

        const v = dirToVec(shootDir);
        let nextW = { x: curShootW.x + v.x * stepLen, y: curShootW.y + v.y * stepLen };

        // Prevent touching pot wall or rim lip while climbing outside
        if (nextW.y <= rimWorldY + 6 && nextW.y >= potY - halfH - 10 && nextW.x > potX) {
          nextW.x = Math.max(safeRightX, nextW.x);
        }
        // Keep downward U-turn loop within ~1/4 pot height below rim
        if (nextW.y > uTurnBottomY) {
          nextW.y = uTurnBottomY;
          if (shootDir > 90 && shootDir <= 180) shootDir = 90;
        }

        const stepDx = nextW.x - curShootW.x;
        const stepDy = nextW.y - curShootW.y;
        if (Math.hypot(stepDx, stepDy) > 0.01) {
          shootDir = vecToDir(stepDx, stepDy);
        }
        curShootW = nextW;
        shootLocalPts.push(worldToLocal(curShootW.x, curShootW.y));
      }
    } else {
      const uTurnSign = lightPos === 'left' ? -1 : 1;
      for (let i = 0; i < totalShootSteps; i++) {
        const prevLocal = shootLocalPts[shootLocalPts.length - 1];
        const insidePot = prevLocal.y > -halfH - 5;

        if (i >= baseShootSteps) {
          if (insidePot) {
            const mouthWorldDir = normDeg(potDeg);
            const diffMouth = shortestAngleDiff(shootDir, mouthWorldDir);
            shootDir = normDeg(shootDir + diffMouth * 0.25);
          } else {
            let diff = shortestAngleDiff(shootDir, shootTargetDir);
            if (Math.abs(Math.abs(diff) - 180) < 12) {
              diff = uTurnSign * 170;
            }
            shootDir = normDeg(shootDir + diff * 0.095);
          }
        }

        const v = dirToVec(shootDir);
        let nextW = { x: curShootW.x + v.x * stepLen, y: curShootW.y + v.y * stepLen };
        let nextL = worldToLocal(nextW.x, nextW.y);

        if (nextL.y > -halfH) {
          const maxInnerX = Math.max(2, halfWidthAtY(nextL.y) - 5);
          nextL.x = Math.max(-maxInnerX, Math.min(maxInnerX, nextL.x));
          nextL.y = Math.min(seedLocal.y, nextL.y);
        } else if (nextL.y > -halfH - 9 && Math.abs(nextL.x) > topW - 4) {
          nextL.x = Math.sign(nextL.x) * (topW - 4);
        }

        nextW = localToWorld(nextL.x, nextL.y);
        const stepDx = nextW.x - curShootW.x;
        const stepDy = nextW.y - curShootW.y;
        if (Math.hypot(stepDx, stepDy) > 0.01) {
          shootDir = vecToDir(stepDx, stepDy);
        }
        curShootW = nextW;
        shootLocalPts.push(nextL);
      }
    }

    // 2. Grow root (strictly confined inside soil volume; bends along pot wall/bottom on contact)
    const rootTargetDir = 180;
    const minRootY = soilTopY + 3;
    const maxRootY = halfH - 6;
    const rootStepLen = potH * 0.022;

    for (let i = 0; i < totalRootSteps; i++) {
      if (i >= baseRootSteps) {
        let diff = shortestAngleDiff(rootDir, rootTargetDir);
        if (Math.abs(Math.abs(diff) - 180) < 6) {
          diff = -174;
        }
        rootDir = normDeg(rootDir + diff * 0.095);
      }

      const v = dirToVec(rootDir);
      let nextW = {
        x: curRootW.x + v.x * rootStepLen * 0.88,
        y: curRootW.y + v.y * rootStepLen * 0.88
      };
      let nextL = worldToLocal(nextW.x, nextW.y);

      nextL.y = Math.max(minRootY, Math.min(maxRootY, nextL.y));
      const maxInnerX = Math.max(3, halfWidthAtY(nextL.y) - 5);
      nextL.x = Math.max(-maxInnerX, Math.min(maxInnerX, nextL.x));

      nextW = localToWorld(nextL.x, nextL.y);
      const stepDx = nextW.x - curRootW.x;
      const stepDy = nextW.y - curRootW.y;
      if (Math.hypot(stepDx, stepDy) > 0.01) {
        rootDir = vecToDir(stepDx, stepDy);
      }
      curRootW = nextW;
      rootLocalPts.push(nextL);
    }

    return {
      seedLocal,
      shootLocalPts,
      rootLocalPts,
      shootTipDir: normDeg(Math.round(shootDir)),
      rootTipDir: normDeg(Math.round(rootDir))
    };
  }

  function syncTipDirs() {
    const geom = computePlantGeometry(state.day, state.potAngle, state.lightPos);
    state.shootTipDir = geom.shootTipDir;
    state.rootTipDir = geom.rootTipDir;
  }

  function captureGhost() {
    const geom = computePlantGeometry(state.day, state.potAngle, state.lightPos);
    visual.ghosts.push({
      shootPts: geom.shootLocalPts.map(p => ({ ...p })),
      rootPts: geom.rootLocalPts.map(p => ({ ...p }))
    });
    if (visual.ghosts.length > 4) visual.ghosts.shift();
  }

  function startGrowth(instant = false) {
    if (state.growing && !instant) return;
    if (state.day >= 5) {
      state.day = 0;
    }
    captureGhost();
    if (instant) {
      state.day = 5;
      state.growing = false;
      state.phase = 'result';
      syncTipDirs();
      renderUI();
      return;
    }
    state.growing = true;
    state.phase = 'act';
    playTone(330, 0.14, 'triangle', 0.08, 0);
    playTone(440, 0.16, 'triangle', 0.08, 0.09);
    renderUI();
  }

  function snapLampTo(pos) {
    if (!pos || !['left', 'top', 'right'].includes(pos)) return;
    const changed = state.lightPos !== pos;
    state.lightPos = pos;
    if (state.day > 0 && !state.growing) {
      state.day = 0;
      if (state.phase === 'result') state.phase = 'act';
    }
    syncTipDirs();
    if (changed) {
      playTone(520, 0.08, 'sine', 0.06);
      const { lampAnchors } = getLayoutMetrics();
      spawnSparkles(lampAnchors[pos].x, lampAnchors[pos].y + 24, '#ffe875', 6);
    }
    renderUI();
  }

  function rotatePotTo(angle) {
    const valid = [0, 90, 180].includes(angle) ? angle : 0;
    const changed = state.potAngle !== valid;
    state.potAngle = valid;
    if (state.day > 0 && !state.growing) {
      state.day = 0;
      if (state.phase === 'result') state.phase = 'act';
    }
    syncTipDirs();
    if (changed) {
      playTone(260, 0.09, 'triangle', 0.08);
      const { potX, potY } = getLayoutMetrics();
      spawnPopup('轉！', potX, potY - 60);
    }
    renderUI();
  }

  function cyclePotAngle() {
    if (state.step === 2) {
      rotatePotTo(state.potAngle === 90 ? 0 : 90);
    } else if (state.step === 3) {
      const next = state.potAngle === 0 ? 90 : state.potAngle === 90 ? 180 : 0;
      rotatePotTo(next);
    } else {
      rotatePotTo(state.potAngle === 0 ? 90 : 0);
    }
  }

  function goToStep(stepNum, keepGhosts = true) {
    const s = Math.max(1, Math.min(3, Number(stepNum) || 1));
    const cfg = STEPS[s];
    state.step = s;
    state.phase = 'guess';
    state.guess = null;
    state.lightPos = cfg.defaultLight;
    state.potAngle = cfg.defaultAngle;
    state.day = 0;
    state.growing = false;
    if (!keepGhosts) visual.ghosts = [];
    syncTipDirs();
    renderUI();
  }

  function retryCurrentStep() {
    const cfg = STEPS[state.step];
    state.phase = 'act';
    state.lightPos = cfg.defaultLight;
    state.potAngle = cfg.defaultAngle;
    state.day = 0;
    state.growing = false;
    syncTipDirs();
    playTone(392, 0.1, 'sine', 0.06);
    renderUI();
  }

  function runDemo() {
    const cfg = STEPS[state.step];
    if (!state.guess) state.guess = cfg.correct;
    state.lightPos = cfg.defaultLight;
    state.potAngle = cfg.defaultAngle;
    state.day = 0;
    state.growing = false;
    syncTipDirs();
    startGrowth(false);
  }

  function renderUI() {
    const cfg = STEPS[state.step];

    tabBtns.forEach(btn => {
      const s = Number(btn.dataset.step);
      btn.classList.toggle('is-active', s === state.step);
    });

    if (muteBtn && ctx.audio) {
      muteBtn.textContent = ctx.audio.enabled ? '🔊' : '🔇';
    }

    prevBtn.disabled = state.step <= 1;
    nextBtn.disabled = state.step >= 3;

    let msgHtml = '';
    if (state.phase === 'guess') {
      msgHtml += `<p class="lab-prompt">${cfg.question}</p>`;
      msgHtml += `<div class="lab-choices">`;
      for (const ch of cfg.choices) {
        const sel = state.guess === ch.id ? ' is-selected' : '';
        msgHtml += `<button type="button" class="ck-ui-choice${sel}" data-choice="${ch.id}">${ch.label}</button>`;
      }
      msgHtml += `</div>`;
      ctrlCard.classList.add('is-hidden');
      ctrlCard.innerHTML = '';
    } else if (state.phase === 'act') {
      msgHtml += `<p class="lab-prompt">${cfg.question}</p>`;
      msgHtml += `<p class="lab-sub">${state.growing ? '正在觀察第 1 天到第 5 天的生長變化……' : cfg.hint}</p>`;
      ctrlCard.classList.remove('is-hidden');
      const dis = state.growing ? ' disabled' : '';
      ctrlCard.innerHTML = `
        <button type="button" class="ck-ui-op${state.growing ? ' is-on' : ''}" data-grow${dis}>🌱 長 5 天</button>
        <button type="button" class="ck-ui-op" data-demo${dis}>示範</button>
      `;
    } else {
      const isRight = state.guess === cfg.correct;
      const resLine = isRight ? cfg.resultCorrect : cfg.resultWrong;
      msgHtml += `<p class="lab-prompt">${resLine}</p>`;
      msgHtml += `<p class="lab-quote">${cfg.quote}</p>`;
      ctrlCard.classList.remove('is-hidden');
      ctrlCard.innerHTML = `
        <button type="button" class="ck-ui-op" data-grow>🌱 再長 5 天</button>
        <button type="button" class="ck-ui-sec" data-retry>再試一次</button>
      `;
    }
    msgCard.innerHTML = msgHtml;

    msgCard.querySelectorAll('[data-choice]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.guess = btn.dataset.choice;
        state.phase = 'act';
        playTone(494, 0.1, 'sine', 0.08);
        renderUI();
      }, { signal: ctx.signal });
    });

    const growBtn = ctrlCard.querySelector('[data-grow]');
    if (growBtn) {
      growBtn.addEventListener('click', () => startGrowth(false), { signal: ctx.signal });
    }
    const demoBtn = ctrlCard.querySelector('[data-demo]');
    if (demoBtn) {
      demoBtn.addEventListener('click', () => runDemo(), { signal: ctx.signal });
    }
    const retryBtn = ctrlCard.querySelector('[data-retry]');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => retryCurrentStep(), { signal: ctx.signal });
    }
  }

  function drawRoundedRect(x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rad, y);
    c.arcTo(x + w, y, x + w, y + h, rad);
    c.arcTo(x + w, y + h, x, y + h, rad);
    c.arcTo(x, y + h, x, y, rad);
    c.arcTo(x, y, x + w, y, rad);
    c.closePath();
  }

  function drawBackground(m) {
    const { w, h, narrow } = m;
    const wallGrad = c.createLinearGradient(0, 0, 0, h * 0.82);
    wallGrad.addColorStop(0, '#fbf7ed');
    wallGrad.addColorStop(1, '#efe5d1');
    c.fillStyle = wallGrad;
    c.fillRect(0, 0, w, h);

    const winW = narrow ? 78 : 112;
    const winH = narrow ? 96 : 138;
    const winX = narrow ? 16 : 28;
    const winY = narrow ? 18 : 24;
    c.save();
    drawRoundedRect(winX, winY, winW, winH, 8);
    const skyGrad = c.createLinearGradient(0, winY, 0, winY + winH);
    skyGrad.addColorStop(0, '#d8f0fa');
    skyGrad.addColorStop(1, '#eef9fd');
    c.fillStyle = skyGrad;
    c.fill();
    c.lineWidth = 3;
    c.strokeStyle = '#d6c7ae';
    c.stroke();
    c.beginPath();
    c.moveTo(winX + winW / 2, winY);
    c.lineTo(winX + winW / 2, winY + winH);
    c.moveTo(winX, winY + winH * 0.52);
    c.lineTo(winX + winW, winY + winH * 0.52);
    c.stroke();
    const cloudOffset = Math.sin(visual.time * 0.4) * 5;
    c.fillStyle = 'rgba(255,255,255,0.85)';
    c.beginPath();
    c.arc(winX + winW * 0.35 + cloudOffset, winY + winH * 0.3, 10, 0, Math.PI * 2);
    c.arc(winX + winW * 0.52 + cloudOffset, winY + winH * 0.28, 12, 0, Math.PI * 2);
    c.fill();
    c.restore();

    const tableY = h * 0.77;
    const tableGrad = c.createLinearGradient(0, tableY, 0, h);
    tableGrad.addColorStop(0, '#cfa06e');
    tableGrad.addColorStop(0.18, '#b9834e');
    tableGrad.addColorStop(1, '#8c5b2f');
    c.fillStyle = tableGrad;
    c.fillRect(0, tableY, w, h - tableY);

    c.fillStyle = '#e4be92';
    c.fillRect(0, tableY, w, 4);

    c.strokeStyle = 'rgba(110, 68, 30, 0.16)';
    c.lineWidth = 1.5;
    for (let i = 1; i <= 3; i++) {
      const gy = tableY + i * ((h - tableY) / 4);
      c.beginPath();
      c.moveTo(0, gy);
      c.lineTo(w, gy);
      c.stroke();
    }
  }

  function drawSnapTargets(m) {
    if (state.phase === 'guess' || state.step !== 1) return;
    const { lampAnchors, narrow } = m;
    for (const key of ['left', 'top', 'right']) {
      if (state.lightPos === key) continue;
      const a = lampAnchors[key];
      c.save();
      c.beginPath();
      c.arc(a.x, a.y, narrow ? 16 : 20, 0, Math.PI * 2);
      c.fillStyle = 'rgba(255, 232, 130, 0.25)';
      c.fill();
      c.setLineDash([4, 4]);
      c.strokeStyle = 'rgba(180, 135, 45, 0.65)';
      c.lineWidth = 2;
      c.stroke();
      c.restore();
    }
  }

  function drawPlantCurve(pts, widthStart, widthEnd, strokeStyle) {
    if (pts.length < 2) return;
    c.save();
    c.lineCap = 'round';
    c.lineJoin = 'round';
    for (let i = 0; i < pts.length - 1; i++) {
      const t = i / (pts.length - 1);
      c.beginPath();
      c.moveTo(pts[i].x, pts[i].y);
      c.lineTo(pts[i + 1].x, pts[i + 1].y);
      c.lineWidth = widthStart * (1 - t) + widthEnd * t;
      c.strokeStyle = strokeStyle;
      c.stroke();
    }
    c.restore();
  }

  function drawGhost(ghost, narrow) {
    c.save();
    c.setLineDash([4, 4]);
    drawPlantCurve(ghost.shootPts, narrow ? 5 : 6, narrow ? 2.5 : 3, 'rgba(115, 130, 132, 0.34)');
    drawPlantCurve(ghost.rootPts, narrow ? 4 : 5, 1.5, 'rgba(145, 155, 158, 0.32)');
    c.setLineDash([]);
    c.restore();
  }

  function drawPotStandIfInverted(m, curPotY) {
    if (visual.potDisplayAngle <= 115) return;
    const { potX, potW, h } = m;
    const tableY = h * 0.77;
    const rodX = potX - potW * 0.85;

    c.save();
    drawRoundedRect(rodX - 24, tableY - 6, 48, 8, 4);
    c.fillStyle = '#5e7376';
    c.fill();

    c.fillStyle = '#7e9396';
    c.fillRect(rodX - 3, curPotY - 12, 6, tableY - curPotY + 8);

    c.fillStyle = '#5e7376';
    c.fillRect(rodX, curPotY - 4, potW * 0.44, 8);
    drawRoundedRect(potX - potW * 0.48, curPotY - 9, 12, 18, 4);
    c.fillStyle = '#3c4e50';
    c.fill();
    c.restore();
  }

  function drawPotAndPlant(m) {
    const { potX, potW, potH, narrow } = m;
    const curPotY = visual.potDisplayY || m.potY;
    const rad = (visual.potDisplayAngle * Math.PI) / 180;

    drawPotStandIfInverted(m, curPotY);

    c.save();
    c.beginPath();
    c.ellipse(potX, m.h * 0.785, potW * 0.62, 10, 0, 0, Math.PI * 2);
    c.fillStyle = 'rgba(75, 45, 18, 0.22)';
    c.fill();
    c.restore();

    c.save();
    c.translate(potX, curPotY);
    c.rotate(rad);

    const topW = potW * 0.52;
    const botW = potW * 0.38;
    const halfH = potH * 0.5;

    c.beginPath();
    c.moveTo(-topW, -halfH);
    c.lineTo(topW, -halfH);
    c.lineTo(botW, halfH);
    c.lineTo(-botW, halfH);
    c.closePath();
    c.fillStyle = 'rgba(225, 244, 248, 0.45)';
    c.fill();

    c.save();
    c.clip();

    const soilTopY = -halfH * 0.28;
    const soilGrad = c.createLinearGradient(0, soilTopY, 0, halfH);
    soilGrad.addColorStop(0, '#6e4930');
    soilGrad.addColorStop(0.65, '#593924');
    soilGrad.addColorStop(1, '#432919');
    c.fillStyle = soilGrad;
    c.fillRect(-topW - 5, soilTopY, (topW + 5) * 2, halfH - soilTopY + 5);

    const pebbleColors = ['#9aa6a8', '#b8c3c5', '#839092'];
    for (let i = -3; i <= 3; i++) {
      c.beginPath();
      c.ellipse(i * (botW * 0.24), halfH - 7, 7, 4.5, (i % 2) * 0.3, 0, Math.PI * 2);
      c.fillStyle = pebbleColors[Math.abs(i) % pebbleColors.length];
      c.fill();
    }

    c.fillStyle = 'rgba(35, 18, 8, 0.28)';
    for (let i = 0; i < 14; i++) {
      const sx = Math.sin(i * 19.3) * (botW * 0.78);
      const sy = soilTopY + 12 + ((i * 23) % Math.max(20, halfH - soilTopY - 22));
      c.beginPath();
      c.arc(sx, sy, 1.8, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();

    for (const g of visual.ghosts) {
      drawGhost(g, narrow);
    }

    const geom = computePlantGeometry(state.day, state.potAngle, state.lightPos);

    drawPlantCurve(geom.rootLocalPts, narrow ? 5.5 : 7, 1.8, '#f5efe0');
    c.strokeStyle = 'rgba(245, 239, 224, 0.75)';
    c.lineWidth = 1.2;
    for (let i = 5; i < geom.rootLocalPts.length - 3; i += 5) {
      const p = geom.rootLocalPts[i];
      const prev = geom.rootLocalPts[i - 1];
      const dx = p.x - prev.x;
      const dy = p.y - prev.y;
      const side = i % 10 === 0 ? 1 : -1;
      c.beginPath();
      c.moveTo(p.x, p.y);
      c.lineTo(p.x - dy * 1.4 * side + dx * 0.5, p.y + dx * 1.4 * side + dy * 0.5);
      c.stroke();
    }

    drawPlantCurve(geom.shootLocalPts, narrow ? 6.5 : 8, narrow ? 3.5 : 4.5, '#4da832');
    drawPlantCurve(geom.shootLocalPts, narrow ? 2.5 : 3.2, 1.4, '#83d959');

    c.save();
    c.translate(geom.seedLocal.x, geom.seedLocal.y);
    c.beginPath();
    c.ellipse(0, 0, narrow ? 7.5 : 9.5, narrow ? 5.5 : 7, -0.2, 0, Math.PI * 2);
    c.fillStyle = '#8f4722';
    c.fill();
    c.strokeStyle = '#5c2a11';
    c.lineWidth = 1.2;
    c.stroke();
    c.beginPath();
    c.ellipse(-2, -2, 3, 1.5, -0.2, 0, Math.PI * 2);
    c.fillStyle = 'rgba(255, 215, 185, 0.55)';
    c.fill();
    c.restore();

    const sPts = geom.shootLocalPts;
    const tip = sPts[sPts.length - 1];
    const prevTip = sPts[Math.max(0, sPts.length - 3)];
    const localTipAngle = Math.atan2(tip.y - prevTip.y, tip.x - prevTip.x);
    const sway = Math.sin(visual.time * 2.4) * 0.06;

    c.save();
    c.translate(tip.x, tip.y);
    c.rotate(localTipAngle + sway);
    for (const side of [-1, 1]) {
      c.save();
      c.rotate(side * 0.65);
      c.beginPath();
      c.moveTo(0, 0);
      c.quadraticCurveTo(8, side * 9, 17, side * 3);
      c.quadraticCurveTo(9, -side * 2, 0, 0);
      c.fillStyle = side === -1 ? '#64c43b' : '#53ad2e';
      c.fill();
      c.strokeStyle = '#367d1b';
      c.lineWidth = 1;
      c.stroke();
      c.restore();
    }
    c.restore();

    c.beginPath();
    c.moveTo(-topW, -halfH);
    c.lineTo(topW, -halfH);
    c.lineTo(botW, halfH);
    c.lineTo(-botW, halfH);
    c.closePath();
    c.lineWidth = 2.5;
    c.strokeStyle = 'rgba(130, 185, 196, 0.85)';
    c.stroke();

    drawRoundedRect(-topW - 4, -halfH - 5, (topW + 4) * 2, 8, 4);
    c.fillStyle = 'rgba(215, 242, 247, 0.85)';
    c.fill();
    c.strokeStyle = 'rgba(120, 175, 188, 0.9)';
    c.lineWidth = 1.8;
    c.stroke();

    c.beginPath();
    c.moveTo(-topW * 0.62, -halfH + 10);
    c.lineTo(-botW * 0.55, halfH - 12);
    c.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    c.lineWidth = 4;
    c.lineCap = 'round';
    c.stroke();

    c.restore();

    if (state.phase === 'act' && !state.growing && (state.step === 2 || state.step === 3)) {
      const badgeText = '↻ 點盆子旋轉';
      c.save();
      c.font = `600 ${narrow ? 13 : 14}px system-ui, sans-serif`;
      const bw = c.measureText(badgeText).width + 16;
      const bx = potX - bw / 2;
      const by = Math.min(m.h * 0.77 - 26, curPotY + potH * 0.54);
      drawRoundedRect(bx, by, bw, 24, 12);
      c.fillStyle = 'rgba(255, 255, 255, 0.92)';
      c.fill();
      c.strokeStyle = '#1f555c';
      c.lineWidth = 1.5;
      c.stroke();
      c.fillStyle = '#1f555c';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(badgeText, potX, by + 12);
      c.restore();
    }
  }

  function drawLamp(m) {
    if (!state.lightPos) return;
    const { potX, narrow } = m;
    const curPotY = visual.potDisplayY || m.potY;
    const lx = visual.lampX;
    const ly = visual.lampY;
    const aimAngle = Math.atan2(curPotY - ly, potX - lx);

    c.save();
    c.translate(lx, ly);
    c.rotate(aimAngle);
    const beamLen = Math.hypot(potX - lx, curPotY - ly) + (narrow ? 45 : 65);
    const spread = narrow ? 58 : 78;
    const beamGrad = c.createLinearGradient(14, 0, beamLen, 0);
    const pulse = 0.26 + Math.sin(visual.time * 3.1) * 0.03;
    beamGrad.addColorStop(0, `rgba(255, 238, 145, ${pulse + 0.12})`);
    beamGrad.addColorStop(0.65, `rgba(255, 238, 145, ${pulse * 0.55})`);
    beamGrad.addColorStop(1, 'rgba(255, 238, 145, 0)');
    c.beginPath();
    c.moveTo(12, -16);
    c.lineTo(beamLen, -spread);
    c.lineTo(beamLen, spread);
    c.lineTo(12, 16);
    c.closePath();
    c.fillStyle = beamGrad;
    c.fill();

    if (!reducedMotion) {
      for (let i = 0; i < 4; i++) {
        const dist = 36 + ((visual.time * 18 + i * 37) % (beamLen - 50));
        const off = Math.sin(visual.time * 1.7 + i * 2.1) * (spread * 0.35 * (dist / beamLen));
        c.beginPath();
        c.arc(dist, off, 2, 0, Math.PI * 2);
        c.fillStyle = 'rgba(255, 250, 210, 0.65)';
        c.fill();
      }
    }

    c.beginPath();
    c.arc(14, 0, narrow ? 10 : 12, 0, Math.PI * 2);
    c.fillStyle = '#fff8c9';
    c.fill();

    c.beginPath();
    c.moveTo(-14, -12);
    c.quadraticCurveTo(4, -18, 15, -21);
    c.lineTo(15, 21);
    c.quadraticCurveTo(4, 18, -14, 12);
    c.closePath();
    const shadeGrad = c.createLinearGradient(0, -20, 0, 20);
    shadeGrad.addColorStop(0, '#2d7a84');
    shadeGrad.addColorStop(1, '#1b4d54');
    c.fillStyle = shadeGrad;
    c.fill();
    c.strokeStyle = '#143b40';
    c.lineWidth = 1.8;
    c.stroke();

    c.beginPath();
    c.arc(-15, 0, 6, 0, Math.PI * 2);
    c.fillStyle = '#d9a05b';
    c.fill();
    c.restore();

    if (state.phase === 'act' && !state.growing && state.step === 1) {
      const label = '⇄ 拖拉檯燈';
      c.save();
      c.font = `600 ${narrow ? 13 : 14}px system-ui, sans-serif`;
      const tw = c.measureText(label).width + 14;
      const bx = Math.max(6, Math.min(m.w - tw - 6, lx - tw / 2));
      const by = ly - (narrow ? 38 : 44);
      drawRoundedRect(bx, by, tw, 22, 11);
      c.fillStyle = 'rgba(255, 255, 255, 0.92)';
      c.fill();
      c.strokeStyle = '#1f555c';
      c.lineWidth = 1.4;
      c.stroke();
      c.fillStyle = '#1f555c';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(label, bx + tw / 2, by + 11);
      c.restore();
    }
  }

  function drawGravityBadge(m) {
    const { w, narrow } = m;
    const bw = narrow ? 74 : 84;
    const bh = 30;
    const bx = w - bw - 10;
    const by = 10;
    c.save();
    drawRoundedRect(bx, by, bw, bh, 15);
    c.fillStyle = 'rgba(255, 255, 255, 0.9)';
    c.fill();
    c.strokeStyle = '#c4d8db';
    c.lineWidth = 1.5;
    c.stroke();

    c.font = `700 ${narrow ? 13 : 14}px system-ui, sans-serif`;
    c.fillStyle = '#1f3436';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('重力 ↓', bx + bw / 2, by + bh / 2);
    c.restore();
  }

  function drawTimelineBar(m) {
    const { w, h, narrow } = m;
    const barH = 32;
    const marginX = narrow ? 12 : 24;
    const barY = h - barH - 8;
    const barW = w - marginX * 2;

    c.save();
    drawRoundedRect(marginX, barY, barW, barH, 16);
    c.fillStyle = 'rgba(255, 255, 255, 0.92)';
    c.fill();
    c.strokeStyle = '#d7e6e8';
    c.lineWidth = 1.5;
    c.stroke();

    c.font = `700 ${narrow ? 13 : 14}px system-ui, sans-serif`;
    c.fillStyle = '#1f3436';
    c.textBaseline = 'middle';

    c.textAlign = 'left';
    c.fillText('第 1 天', marginX + 12, barY + barH / 2);
    c.textAlign = 'right';
    c.fillText('第 5 天', marginX + barW - 12, barY + barH / 2);

    const leftPad = narrow ? 62 : 72;
    const rightPad = narrow ? 62 : 72;
    const trackX = marginX + leftPad;
    const trackW = Math.max(40, barW - leftPad - rightPad);
    const trackY = barY + barH / 2 - 4;

    drawRoundedRect(trackX, trackY, trackW, 8, 4);
    c.fillStyle = '#e2eeee';
    c.fill();

    const ratio = Math.max(0, Math.min(1, state.day / 5));
    if (ratio > 0) {
      drawRoundedRect(trackX, trackY, Math.max(8, trackW * ratio), 8, 4);
      c.fillStyle = '#4da832';
      c.fill();
    }

    for (let d = 1; d <= 4; d++) {
      const tx = trackX + (trackW * d) / 5;
      c.beginPath();
      c.arc(tx, barY + barH / 2, 2, 0, Math.PI * 2);
      c.fillStyle = d <= state.day ? '#ffffff' : '#9fb6b9';
      c.fill();
    }

    const thumbX = trackX + trackW * ratio;
    c.beginPath();
    c.arc(thumbX, barY + barH / 2, 7, 0, Math.PI * 2);
    c.fillStyle = '#1f555c';
    c.fill();
    c.strokeStyle = '#ffffff';
    c.lineWidth = 2;
    c.stroke();
    c.restore();
  }

  function drawParticlesAndPopups() {
    for (const p of visual.particles) {
      const alpha = Math.max(0, 1 - p.age / p.life);
      c.save();
      c.globalAlpha = alpha;
      c.beginPath();
      c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      c.fillStyle = p.color;
      c.fill();
      c.restore();
    }

    for (const pop of visual.popups) {
      const t = pop.age / pop.life;
      const alpha = t < 0.2 ? t / 0.2 : Math.max(0, 1 - (t - 0.2) / 0.8);
      const scale = 0.85 + Math.sin(Math.min(1, t * 2) * (Math.PI / 2)) * 0.25;
      c.save();
      c.translate(pop.x, pop.y - t * 26);
      c.scale(scale, scale);
      c.globalAlpha = alpha;
      c.font = '800 16px system-ui, sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.lineWidth = 4;
      c.strokeStyle = '#ffffff';
      c.strokeText(pop.text, 0, 0);
      c.fillStyle = '#1f555c';
      c.fillText(pop.text, 0, 0);
      c.restore();
    }
  }

  function drawScene() {
    const m = getLayoutMetrics();
    c.clearRect(0, 0, m.w, m.h);
    drawBackground(m);
    drawSnapTargets(m);
    drawPotAndPlant(m);
    drawLamp(m);
    drawGravityBadge(m);
    drawTimelineBar(m);
    drawParticlesAndPopups();
  }

  function resizeCanvas() {
    const rect = stageEl.getBoundingClientRect();
    const cssW = Math.max(280, Math.round(rect.width || 640));
    const cssH = Math.max(240, Math.min(520, Math.round(cssW * 0.625)));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    visual.w = cssW;
    visual.h = cssH;
    canvas.style.height = `${cssH}px`;
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);

    const m = getLayoutMetrics();
    if (!visual.draggingLamp && state.lightPos && m.lampAnchors[state.lightPos]) {
      visual.lampX = m.lampAnchors[state.lightPos].x;
      visual.lampY = m.lampAnchors[state.lightPos].y;
    }
    visual.potDisplayY = m.potY;
    drawScene();
  }

  const ro = new ResizeObserver(() => resizeCanvas());
  ro.observe(stageEl);

  function getCanvasPos(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (state.phase === 'guess' || state.growing) return;
    const pos = getCanvasPos(e);
    const m = getLayoutMetrics();
    const curPotY = visual.potDisplayY || m.potY;

    if (state.lightPos) {
      const distLamp = Math.hypot(pos.x - visual.lampX, pos.y - visual.lampY);
      if (distLamp <= 42) {
        visual.draggingLamp = true;
        canvas.setPointerCapture(e.pointerId);
        return;
      }
    }

    if (state.step === 1) {
      for (const key of ['left', 'top', 'right']) {
        const a = m.lampAnchors[key];
        if (Math.hypot(pos.x - a.x, pos.y - a.y) <= 34) {
          snapLampTo(key);
          return;
        }
      }
    }

    const distPot = Math.hypot(pos.x - m.potX, pos.y - curPotY);
    if (distPot <= m.potH * 0.72) {
      visual.draggingPot = true;
      visual.dragPointerStart = Math.atan2(pos.y - curPotY, pos.x - m.potX);
      visual.dragStartAngle = state.potAngle;
      canvas.setPointerCapture(e.pointerId);
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', (e) => {
    if (visual.draggingLamp) {
      const pos = getCanvasPos(e);
      const m = getLayoutMetrics();
      visual.lampX = Math.max(30, Math.min(m.w - 30, pos.x));
      visual.lampY = Math.max(30, Math.min(m.h * 0.65, pos.y));
      return;
    }
    if (visual.draggingPot) {
      const pos = getCanvasPos(e);
      const m = getLayoutMetrics();
      const curPotY = visual.potDisplayY || m.potY;
      const curA = Math.atan2(pos.y - curPotY, pos.x - m.potX);
      const deltaDeg = ((curA - visual.dragPointerStart) * 180) / Math.PI;
      if (Math.abs(deltaDeg) > 22) {
        const raw = visual.dragStartAngle + deltaDeg;
        if (raw >= 135) rotatePotTo(180);
        else if (raw >= 45) rotatePotTo(90);
        else rotatePotTo(0);
      }
    }
  }, { signal: ctx.signal });

  function endPointerDrag(e) {
    if (visual.draggingLamp) {
      const m = getLayoutMetrics();
      let bestKey = 'left';
      let bestDist = Infinity;
      for (const key of ['left', 'top', 'right']) {
        const a = m.lampAnchors[key];
        const d = Math.hypot(visual.lampX - a.x, visual.lampY - a.y);
        if (d < bestDist) {
          bestDist = d;
          bestKey = key;
        }
      }
      visual.draggingLamp = false;
      snapLampTo(bestKey);
    }
    if (visual.draggingPot) {
      const pos = getCanvasPos(e);
      const m = getLayoutMetrics();
      const curPotY = visual.potDisplayY || m.potY;
      const curA = Math.atan2(pos.y - curPotY, pos.x - m.potX);
      const deltaDeg = Math.abs(((curA - visual.dragPointerStart) * 180) / Math.PI);
      visual.draggingPot = false;
      if (deltaDeg <= 22) {
        cyclePotAngle();
      }
    }
  }

  canvas.addEventListener('pointerup', endPointerDrag, { signal: ctx.signal });
  canvas.addEventListener('pointercancel', endPointerDrag, { signal: ctx.signal });

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      goToStep(Number(btn.dataset.step), true);
    }, { signal: ctx.signal });
  });

  prevBtn.addEventListener('click', () => {
    if (state.step > 1) goToStep(state.step - 1, true);
  }, { signal: ctx.signal });

  nextBtn.addEventListener('click', () => {
    if (state.step < 3) goToStep(state.step + 1, true);
  }, { signal: ctx.signal });

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      if (ctx.audio && typeof ctx.audio.setEnabled === 'function') {
        ctx.audio.setEnabled(!ctx.audio.enabled);
        muteBtn.textContent = ctx.audio.enabled ? '🔊' : '🔇';
      }
    }, { signal: ctx.signal });
  }

  labEl.addEventListener('keydown', (e) => {
    if (e.code === 'ArrowLeft') {
      e.preventDefault();
      if (state.phase === 'guess' || state.growing) return;
      const next = state.lightPos === 'right' ? 'top' : 'left';
      snapLampTo(next);
    } else if (e.code === 'ArrowRight') {
      e.preventDefault();
      if (state.phase === 'guess' || state.growing) return;
      const next = state.lightPos === 'left' ? 'top' : 'right';
      snapLampTo(next);
    } else if (e.code === 'Space') {
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
      e.preventDefault();
      if (state.phase !== 'guess' && !state.growing) startGrowth(false);
    } else if (e.code === 'KeyT') {
      e.preventDefault();
      if (state.phase !== 'guess' && !state.growing) cyclePotAngle();
    } else if (e.code === 'KeyR') {
      e.preventDefault();
      if (state.phase !== 'guess') retryCurrentStep();
    }
  }, { signal: ctx.signal });

  ctx.onTick((dt) => {
    const sec = Math.min(0.05, (dt || 16.67) / 1000);
    visual.time += sec;

    const m = getLayoutMetrics();
    if (!visual.draggingLamp && state.lightPos && m.lampAnchors[state.lightPos]) {
      const target = m.lampAnchors[state.lightPos];
      visual.lampX += (target.x - visual.lampX) * Math.min(1, sec * 12);
      visual.lampY += (target.y - visual.lampY) * Math.min(1, sec * 12);
    }

    visual.potDisplayAngle += (state.potAngle - visual.potDisplayAngle) * Math.min(1, sec * 12);
    if (!visual.potDisplayY) visual.potDisplayY = m.potY;
    visual.potDisplayY += (m.potY - visual.potDisplayY) * Math.min(1, sec * 12);

    if (state.growing) {
      const prevIntDay = Math.floor(state.day);
      state.day = Math.min(5, state.day + sec * 1.0);
      syncTipDirs();

      const curIntDay = Math.floor(state.day);
      if (curIntDay > prevIntDay && curIntDay < 5) {
        playTone(360 + curIntDay * 45, 0.08, 'sine', 0.05);
      }

      if (state.day >= 5) {
        state.day = 5;
        state.growing = false;
        state.phase = 'result';
        syncTipDirs();
        playTone(523.25, 0.14, 'triangle', 0.09, 0);
        playTone(659.25, 0.2, 'triangle', 0.09, 0.1);
        spawnSparkles(m.potX, visual.potDisplayY - 35, '#83d959', 10);
        spawnPopup('長好啦！', m.potX, visual.potDisplayY - 68);
        renderUI();
      }
    }

    for (let i = visual.particles.length - 1; i >= 0; i--) {
      const p = visual.particles[i];
      p.age += sec;
      p.x += p.vx * sec;
      p.y += p.vy * sec;
      p.vy += 60 * sec;
      if (p.age >= p.life) visual.particles.splice(i, 1);
    }

    for (let i = visual.popups.length - 1; i >= 0; i--) {
      const pop = visual.popups[i];
      pop.age += sec;
      if (pop.age >= pop.life) visual.popups.splice(i, 1);
    }

    drawScene();
  });

  function reset() {
    goToStep(1, false);
    const m = getLayoutMetrics();
    visual.lampX = m.lampAnchors.left.x;
    visual.lampY = m.lampAnchors.left.y;
    visual.potDisplayAngle = 0;
    visual.potDisplayY = m.potY;
    visual.particles = [];
    visual.popups = [];
    drawScene();
  }

  function destroy() {
    ro.disconnect();
  }

  reset();

  if (ctx.shot === 'poster') {
    state.step = 1;
    state.guess = 'toward';
    state.phase = 'result';
    state.lightPos = 'left';
    state.potAngle = 0;
    captureGhost();
    state.day = 4.5;
    syncTipDirs();
    const m = getLayoutMetrics();
    visual.lampX = m.lampAnchors.left.x;
    visual.lampY = m.lampAnchors.left.y;
    visual.potDisplayAngle = 0;
    visual.potDisplayY = m.potY;
    renderUI();
    drawScene();
  }

  (window.__labs ||= {})['L2_tropism'] = {
    setStep(n) {
      goToStep(n, true);
      const m = getLayoutMetrics();
      if (state.lightPos && m.lampAnchors[state.lightPos]) {
        visual.lampX = m.lampAnchors[state.lightPos].x;
        visual.lampY = m.lampAnchors[state.lightPos].y;
      }
      visual.potDisplayAngle = state.potAngle;
      visual.potDisplayY = m.potY;
      drawScene();
    },
    setParam(key, value) {
      if (key === 'lightPos') {
        state.lightPos = value;
        const m = getLayoutMetrics();
        if (value && m.lampAnchors[value]) {
          visual.lampX = m.lampAnchors[value].x;
          visual.lampY = m.lampAnchors[value].y;
        }
      } else if (key === 'potAngle') {
        state.potAngle = Number(value) || 0;
        visual.potDisplayAngle = state.potAngle;
        visual.potDisplayY = getLayoutMetrics().potY;
      } else if (key === 'phase') {
        state.phase = value;
      } else if (key === 'day') {
        state.day = Math.max(0, Math.min(5, Number(value) || 0));
      }
      syncTipDirs();
      renderUI();
      drawScene();
    },
    run() {
      const cfg = STEPS[state.step];
      if (!state.guess) state.guess = cfg.correct;
      state.lightPos = cfg.defaultLight;
      state.potAngle = cfg.defaultAngle;
      const m = getLayoutMetrics();
      if (state.lightPos && m.lampAnchors[state.lightPos]) {
        visual.lampX = m.lampAnchors[state.lightPos].x;
        visual.lampY = m.lampAnchors[state.lightPos].y;
      }
      visual.potDisplayAngle = state.potAngle;
      visual.potDisplayY = m.potY;
      startGrowth(false);
    },
    state() {
      return {
        step: state.step,
        phase: state.phase,
        lightPos: state.lightPos,
        potAngle: state.potAngle,
        day: state.day,
        shootTipDir: state.shootTipDir,
        rootTipDir: state.rootTipDir
      };
    }
  };

  return { reset, destroy };
}
