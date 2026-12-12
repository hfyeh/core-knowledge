export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;overflow-x:hidden;user-select:none;-webkit-user-select:none}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-topbar{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex-wrap:nowrap;gap:4px;flex:1 1 auto;min-width:0}.ck-ui-tab{min-height:44px;padding:4px 6px;flex:1 1 auto;min-width:0;display:inline-flex;align-items:center;justify-content:center;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ck-ui-icon{min-width:44px;min-height:44px;flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center}.lab-stage{display:grid;grid-template-columns:1fr;gap:10px;margin-bottom:10px}.lab.is-wide .lab-stage{grid-template-columns:1.05fr 0.95fr;align-items:stretch}.lab-panel{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:10px;min-width:0;display:flex;flex-direction:column;justify-content:space-between}.lab-panel-title{font-size:14px;font-weight:700;color:var(--primary);margin:0 0 6px 0;display:flex;align-items:center;justify-content:space-between;gap:6px}.lab-badge{font-size:14px;font-weight:700;background:var(--primary-soft);color:var(--primary);padding:2px 10px;border-radius:999px;white-space:nowrap}.lab-svg-wrap{width:100%;position:relative;touch-action:none;outline:none}.lab-svg-wrap svg{display:block;width:100%;height:auto}.lab-slider-box{margin-top:8px;padding:8px 10px;background:var(--bg);border:1px solid var(--border);border-radius:10px;display:flex;flex-direction:column;gap:4px}.lab-slider-box.is-locked{opacity:0.45;pointer-events:none}.lab-slider-head{display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:700;color:var(--text)}.lab-slider-box input[type=\"range\"]{width:100%;height:28px;margin:0;accent-color:var(--primary);cursor:pointer}.lab-slider-ticks{display:flex;justify-content:space-between;font-size:14px;color:var(--muted);padding:0 2px}.lab-right-col{display:flex;flex-direction:column;gap:10px;min-width:0}.lab-hemi-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;min-width:0}.lab-hemi-card{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:8px;min-width:0;display:flex;flex-direction:column;gap:6px}.lab-hemi-card.is-north{border-top:4px solid #2b8a96}.lab-hemi-card.is-south{border-top:4px solid #e07a5f}.lab-hemi-name{font-size:14px;font-weight:700;color:var(--primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lab-hemi-row{display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:14px;background:var(--bg);border-radius:8px;padding:4px 6px;min-width:0}.lab-hemi-label{color:var(--muted);font-size:14px;white-space:nowrap}.lab-hemi-val{font-weight:700;color:var(--text);display:inline-flex;align-items:center;gap:4px;white-space:nowrap}.lab-day-bar{width:44px;height:12px;border-radius:999px;overflow:hidden;display:flex;border:1px solid #b8cdd0;flex-shrink:0}.lab-day-light{background:#ffd166;height:100%;transition:width 0.2s ease}.lab-day-dark{background:#1d3557;height:100%;flex:1}.lab-season-box{display:flex;align-items:center;justify-content:space-between;background:var(--primary-soft);border-radius:10px;padding:6px 8px}.lab-season-word{font-size:22px;font-weight:800;color:var(--primary);line-height:1.1}.lab-bottom{display:grid;grid-template-columns:1fr;gap:10px}.lab.is-wide .lab-bottom{grid-template-columns:1.35fr 0.85fr;align-items:stretch}.lab-msg-card,.lab-ctrl-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px;min-width:0;display:flex;flex-direction:column;justify-content:space-between;gap:10px}.lab-msg-title{font-size:16px;font-weight:700;color:var(--primary);margin:0 0 4px 0}.lab-msg-body{font-size:15px;line-height:1.5;color:var(--text);margin:0}.lab-quote{font-size:14px;line-height:1.5;color:var(--primary);background:var(--primary-soft);border-left:4px solid var(--primary);padding:8px 10px;border-radius:8px;margin-top:6px}.lab-choices{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.ck-ui-choice{min-height:44px;padding:8px 12px;flex:1 1 110px;display:inline-flex;align-items:center;justify-content:center;gap:6px}.lab-ctrl-ops{display:flex;flex-direction:column;gap:8px}.ck-ui-op,.ck-ui-sec{width:100%;min-height:44px;padding:8px 12px;display:inline-flex;align-items:center;justify-content:center;gap:6px}.ck-ui-nav{display:flex;gap:8px;margin-top:auto}.ck-ui-prev,.ck-ui-next{flex:1 1 0;min-height:44px;padding:8px 10px;display:inline-flex;align-items:center;justify-content:center}.lab-hint{font-size:14px;color:var(--muted);margin:0}@media (prefers-reduced-motion:reduce){.lab-day-light{transition:none}}@media (max-width:520px){.ck-ui-tabs .ck-ui-tab{font-size:12px;padding:4px 4px}}";
export const html = "<div class=\"lab\"><div class=\"lab-topbar\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 地軸是斜的</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 北半球的夏天</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 地球另一邊</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\">🔊</button></div><div class=\"lab-stage\"><div class=\"lab-panel\"><div class=\"lab-panel-title\"><span>地球繞太陽的軌道</span><span class=\"lab-badge\" data-month-badge>6 月</span></div><div class=\"lab-svg-wrap\" data-orbit-wrap tabindex=\"0\" aria-label=\"地球公轉軌道互動區，可拖曳地球或按左右方向鍵調整月份\"><svg viewBox=\"0 0 360 276\" role=\"img\" aria-label=\"地球繞太陽公轉俯視圖\"><defs><linearGradient id=\"l2-sky\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#14243b\"/><stop offset=\"100%\" stop-color=\"#223b5e\"/></linearGradient><radialGradient id=\"l2-sun-glow\" cx=\"50%\" cy=\"50%\" r=\"50%\"><stop offset=\"0%\" stop-color=\"#ffe066\" stop-opacity=\"0.95\"/><stop offset=\"55%\" stop-color=\"#ff9f1c\" stop-opacity=\"0.45\"/><stop offset=\"100%\" stop-color=\"#ff9f1c\" stop-opacity=\"0\"/></radialGradient><radialGradient id=\"l2-earth-grad\" cx=\"35%\" cy=\"35%\" r=\"65%\"><stop offset=\"0%\" stop-color=\"#6ee7b7\"/><stop offset=\"55%\" stop-color=\"#3b82f6\"/><stop offset=\"100%\" stop-color=\"#1d4ed8\"/></radialGradient></defs><rect x=\"0\" y=\"0\" width=\"360\" height=\"276\" rx=\"12\" fill=\"url(#l2-sky)\"/><g fill=\"#ffffff\" opacity=\"0.55\"><circle cx=\"34\" cy=\"34\" r=\"1.5\"/><circle cx=\"88\" cy=\"24\" r=\"1.2\"/><circle cx=\"275\" cy=\"48\" r=\"1.4\"/><circle cx=\"42\" cy=\"235\" r=\"1.6\"/><circle cx=\"318\" cy=\"228\" r=\"1.5\"/><circle cx=\"145\" cy=\"252\" r=\"1.2\"/></g><g data-star transform=\"translate(324, 28)\"><polygon points=\"0,-13 3.5,-4 13,-4 5.5,2 8,11 0,5.5 -8,11 -5.5,2 -13,-4 -3.5,-4\" fill=\"#ffe66d\" stroke=\"#fff3b0\" stroke-width=\"1\"/><text x=\"-8\" y=\"24\" text-anchor=\"end\" fill=\"#fff3b0\" font-size=\"14\" font-weight=\"700\">地軸指的方向</text></g><ellipse cx=\"176\" cy=\"142\" rx=\"108\" ry=\"66\" fill=\"none\" stroke=\"#8ecae6\" stroke-width=\"2\" stroke-dasharray=\"6 5\" opacity=\"0.75\"/><g font-size=\"14\" font-weight=\"700\" fill=\"#e0fbfc\"><text x=\"176\" y=\"34\" text-anchor=\"middle\">3 月</text><text x=\"24\" y=\"147\" text-anchor=\"middle\">6 月</text><text x=\"176\" y=\"262\" text-anchor=\"middle\">9 月</text><text x=\"332\" y=\"147\" text-anchor=\"middle\">12 月</text></g><g data-ghosts></g><g data-sun transform=\"translate(176, 142)\"><circle r=\"42\" fill=\"url(#l2-sun-glow)\"/><circle r=\"23\" fill=\"#ffb703\" stroke=\"#ffd166\" stroke-width=\"2.5\"/><circle cx=\"-7\" cy=\"-4\" r=\"2.3\" fill=\"#5c3a00\"/><circle cx=\"7\" cy=\"-4\" r=\"2.3\" fill=\"#5c3a00\"/><path d=\"M -7 5 Q 0 12 7 5\" fill=\"none\" stroke=\"#5c3a00\" stroke-width=\"2.3\" stroke-linecap=\"round\"/><text x=\"0\" y=\"38\" text-anchor=\"middle\" fill=\"#ffe66d\" font-size=\"14\" font-weight=\"700\">太陽</text></g><line data-axis-guide x1=\"68\" y1=\"142\" x2=\"115\" y2=\"40\" stroke=\"#ffe66d\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\" opacity=\"0.8\"/><g data-orbit-earth transform=\"translate(68, 142)\" style=\"cursor: grab;\"><circle r=\"24\" fill=\"transparent\"/><circle r=\"15\" fill=\"url(#l2-earth-grad)\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><path d=\"M -6 -7 Q 1 -10 5 -3 Q 2 3 -5 1 Z\" fill=\"#4ade80\" opacity=\"0.85\"/><path d=\"M 3 4 Q 9 3 8 9 Q 3 11 1 7 Z\" fill=\"#4ade80\" opacity=\"0.85\"/><path data-orbit-shadow d=\"M 0 -15 A 15 15 0 0 1 0 15 Z\" fill=\"#0b132b\" opacity=\"0.55\"/><g transform=\"rotate(23.5)\"><line x1=\"0\" y1=\"-25\" x2=\"0\" y2=\"25\" stroke=\"#ff6b6b\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"-25\" r=\"3.5\" fill=\"#ffe66d\" stroke=\"#d62828\" stroke-width=\"1.2\"/><text x=\"7\" y=\"-21\" fill=\"#ffd166\" font-size=\"14\" font-weight=\"700\">北極</text></g></g><g data-pop opacity=\"0\" transform=\"translate(176, 30)\"><text x=\"0\" y=\"0\" text-anchor=\"middle\" fill=\"#ffe66d\" font-size=\"18\" font-weight=\"800\" stroke=\"#14243b\" stroke-width=\"3\" paint-order=\"stroke\">咻～轉一圈！</text></g></svg></div><div class=\"lab-slider-box\" data-slider-box><div class=\"lab-slider-head\"><span>拖曳地球或滑動選月份</span><span data-slider-label>6 月</span></div><input type=\"range\" min=\"1\" max=\"12\" step=\"1\" value=\"6\" data-month-slider aria-label=\"月份滑桿\"><div class=\"lab-slider-ticks\"><span>1月</span><span>3月</span><span>6月</span><span>9月</span><span>12月</span></div></div></div><div class=\"lab-right-col\"><div class=\"lab-panel\"><div class=\"lab-panel-title\"><span>放大看地球（陽光從左邊照來）</span><span class=\"lab-badge\" data-tilt-badge>北極朝向太陽</span></div><div class=\"lab-svg-wrap\"><svg viewBox=\"0 0 360 212\" role=\"img\" aria-label=\"地球側視圖與陽光照射角度\"><defs><linearGradient id=\"l2-side-bg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#fff8e7\"/><stop offset=\"55%\" stop-color=\"#eef7fa\"/><stop offset=\"100%\" stop-color=\"#dcebf0\"/></linearGradient><radialGradient id=\"l2-globe-grad\" cx=\"32%\" cy=\"35%\" r=\"68%\"><stop offset=\"0%\" stop-color=\"#7dd3fc\"/><stop offset=\"60%\" stop-color=\"#2563eb\"/><stop offset=\"100%\" stop-color=\"#1e3a8a\"/></radialGradient><clipPath id=\"l2-globe-clip\"><circle cx=\"152\" cy=\"108\" r=\"52\"/></clipPath></defs><rect x=\"0\" y=\"0\" width=\"360\" height=\"212\" rx=\"12\" fill=\"url(#l2-side-bg)\"/><g stroke=\"#f59e0b\" stroke-width=\"3\" stroke-linecap=\"round\"><line x1=\"10\" y1=\"62\" x2=\"84\" y2=\"62\"/><polygon points=\"90,62 80,57 80,67\" fill=\"#f59e0b\" stroke=\"none\"/><line x1=\"10\" y1=\"93\" x2=\"80\" y2=\"93\"/><polygon points=\"86,93 76,88 76,98\" fill=\"#f59e0b\" stroke=\"none\"/><line x1=\"10\" y1=\"123\" x2=\"80\" y2=\"123\"/><polygon points=\"86,123 76,118 76,128\" fill=\"#f59e0b\" stroke=\"none\"/><line x1=\"10\" y1=\"154\" x2=\"84\" y2=\"154\"/><polygon points=\"90,154 80,149 80,159\" fill=\"#f59e0b\" stroke=\"none\"/></g><text x=\"10\" y=\"28\" fill=\"#b45309\" font-size=\"14\" font-weight=\"700\">陽光從左邊照來</text><circle cx=\"152\" cy=\"108\" r=\"52\" fill=\"url(#l2-globe-grad)\"/><g clip-path=\"url(#l2-globe-clip)\"><path d=\"M 120 74 Q 138 66 148 80 Q 142 96 125 94 Z\" fill=\"#4ade80\" opacity=\"0.8\"/><path d=\"M 126 114 Q 144 110 147 130 Q 132 142 122 128 Z\" fill=\"#4ade80\" opacity=\"0.8\"/><rect x=\"152\" y=\"52\" width=\"58\" height=\"112\" fill=\"#0f172a\" opacity=\"0.56\"/></g><circle cx=\"152\" cy=\"108\" r=\"52\" fill=\"none\" stroke=\"#1f555c\" stroke-width=\"2\"/><g data-side-tilt transform=\"translate(152, 108) rotate(-23.5)\"><line x1=\"-52\" y1=\"0\" x2=\"52\" y2=\"0\" stroke=\"#fde047\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><text x=\"34\" y=\"-5\" fill=\"#fef08a\" font-size=\"14\" font-weight=\"700\" stroke=\"#1e293b\" stroke-width=\"2.5\" paint-order=\"stroke\">赤道</text><line x1=\"0\" y1=\"-68\" x2=\"0\" y2=\"68\" stroke=\"#ef4444\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"-68\" r=\"4\" fill=\"#fde047\" stroke=\"#b91c1c\" stroke-width=\"1.5\"/><text x=\"0\" y=\"-74\" text-anchor=\"middle\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"800\">北極</text><text x=\"0\" y=\"83\" text-anchor=\"middle\" fill=\"#334155\" font-size=\"14\" font-weight=\"700\">南極</text><g transform=\"translate(-12, -28)\"><circle cx=\"0\" cy=\"0\" r=\"4.5\" fill=\"#ffedd5\" stroke=\"#9a3412\" stroke-width=\"1.5\"/><line x1=\"0\" y1=\"4.5\" x2=\"0\" y2=\"12\" stroke=\"#ef4444\" stroke-width=\"2.5\"/><circle cx=\"0\" cy=\"13\" r=\"3.5\" fill=\"#fde047\" stroke=\"#1f555c\" stroke-width=\"1.2\"/></g><g transform=\"translate(-12, 24)\"><circle cx=\"0\" cy=\"0\" r=\"4.5\" fill=\"#ffedd5\" stroke=\"#9a3412\" stroke-width=\"1.5\"/><line x1=\"0\" y1=\"4.5\" x2=\"0\" y2=\"12\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><circle cx=\"0\" cy=\"13\" r=\"3.5\" fill=\"#fde047\" stroke=\"#9a3412\" stroke-width=\"1.2\"/></g></g><polyline data-n-leader points=\"234,64 214,64 152,86\" fill=\"none\" stroke=\"#1f555c\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle data-n-dot cx=\"152\" cy=\"86\" r=\"3.5\" fill=\"#1f555c\"/><polyline data-s-leader points=\"234,148 214,148 152,134\" fill=\"none\" stroke=\"#9a3412\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle data-s-dot cx=\"152\" cy=\"134\" r=\"3.5\" fill=\"#9a3412\"/><g font-size=\"14\" font-weight=\"700\"><rect x=\"234\" y=\"44\" width=\"120\" height=\"40\" rx=\"8\" fill=\"#ffffff\" stroke=\"#2b8a96\" stroke-width=\"1.5\"/><text x=\"294\" y=\"61\" text-anchor=\"middle\" fill=\"#1f555c\">我們住的地方</text><text x=\"294\" y=\"79\" text-anchor=\"middle\" fill=\"#1f555c\">（北半球）</text><rect x=\"234\" y=\"133\" width=\"120\" height=\"30\" rx=\"8\" fill=\"#ffffff\" stroke=\"#e07a5f\" stroke-width=\"1.5\"/><text x=\"294\" y=\"153\" text-anchor=\"middle\" fill=\"#9a3412\">南半球</text></g></svg></div></div><div class=\"lab-hemi-grid\"><div class=\"lab-hemi-card is-north\"><div class=\"lab-hemi-name\">北半球（我們這裡）</div><div class=\"lab-hemi-row\"><span class=\"lab-hemi-label\">陽光</span><span class=\"lab-hemi-val\" data-n-sun></span></div><div class=\"lab-hemi-row\"><span class=\"lab-hemi-label\">白天</span><span class=\"lab-hemi-val\"><span class=\"lab-day-bar\"><span class=\"lab-day-light\" data-n-bar style=\"width:72%\"></span><span class=\"lab-day-dark\"></span></span><span data-n-day>長</span></span></div><div class=\"lab-season-box\"><span class=\"lab-hemi-label\">季節</span><span class=\"lab-hemi-val\"><span class=\"lab-season-word\" data-n-season>夏</span><span data-n-icon></span></span></div></div><div class=\"lab-hemi-card is-south\"><div class=\"lab-hemi-name\">南半球</div><div class=\"lab-hemi-row\"><span class=\"lab-hemi-label\">陽光</span><span class=\"lab-hemi-val\" data-s-sun></span></div><div class=\"lab-hemi-row\"><span class=\"lab-hemi-label\">白天</span><span class=\"lab-hemi-val\"><span class=\"lab-day-bar\"><span class=\"lab-day-light\" data-s-bar style=\"width:28%\"></span><span class=\"lab-day-dark\"></span></span><span data-s-day>短</span></span></div><div class=\"lab-season-box\"><span class=\"lab-hemi-label\">季節</span><span class=\"lab-hemi-val\"><span class=\"lab-season-word\" data-s-season>冬</span><span data-s-icon></span></span></div></div></div></div></div><div class=\"lab-bottom\"><div class=\"lab-msg-card\"><div><h3 class=\"lab-msg-title\" data-msg-title>先猜一猜：你覺得會怎樣？</h3><p class=\"lab-msg-body\" data-msg-body></p><div class=\"lab-choices\" data-choices></div><div class=\"lab-quote\" data-quote hidden></div></div></div><div class=\"lab-ctrl-card\"><div class=\"lab-ctrl-ops\" data-ops><button type=\"button\" class=\"ck-ui-op\" data-op-main>🔄 走一圈</button><button type=\"button\" class=\"ck-ui-sec\" data-op-retry>再試一次！</button></div><p class=\"lab-hint\" data-ctrl-hint>選好答案，就能動手試試看！</p><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const tpl = root.querySelector('template[data-lab-html]');
  if (tpl && !root.querySelector('.lab')) {
    root.appendChild(tpl.content.cloneNode(true));
  }
  const lab = root.querySelector('.lab');
  const q = (sel) => lab.querySelector(sel);

  const tabs = Array.from(lab.querySelectorAll('.ck-ui-tab'));
  const muteBtn = q('[data-mute]');
  const orbitWrap = q('[data-orbit-wrap]');
  const orbitEarth = q('[data-orbit-earth]');
  const orbitShadow = q('[data-orbit-shadow]');
  const axisGuide = q('[data-axis-guide]');
  const ghostsLayer = q('[data-ghosts]');
  const popEl = q('[data-pop]');
  const sideTilt = q('[data-side-tilt]');
  const nLeader = q('[data-n-leader]');
  const nDot = q('[data-n-dot]');
  const sLeader = q('[data-s-leader]');
  const sDot = q('[data-s-dot]');
  const sliderBox = q('[data-slider-box]');
  const slider = q('[data-month-slider]');
  const sliderLabel = q('[data-slider-label]');
  const monthBadge = q('[data-month-badge]');
  const tiltBadge = q('[data-tilt-badge]');

  const msgTitle = q('[data-msg-title]');
  const msgBody = q('[data-msg-body]');
  const choicesEl = q('[data-choices]');
  const quoteEl = q('[data-quote]');
  const opsEl = q('[data-ops]');
  const opMainBtn = q('[data-op-main]');
  const opRetryBtn = q('[data-op-retry]');
  const ctrlHint = q('[data-ctrl-hint]');
  const prevBtn = q('[data-prev]');
  const nextBtn = q('[data-next]');

  const nSunEl = q('[data-n-sun]');
  const nBarEl = q('[data-n-bar]');
  const nDayEl = q('[data-n-day]');
  const nSeasonEl = q('[data-n-season]');
  const nIconEl = q('[data-n-icon]');

  const sSunEl = q('[data-s-sun]');
  const sBarEl = q('[data-s-bar]');
  const sDayEl = q('[data-s-day]');
  const sSeasonEl = q('[data-s-season]');
  const sIconEl = q('[data-s-icon]');

  const TAB_LABELS_WIDE = {
    1: '① 地軸是斜的',
    2: '② 北半球的夏天',
    3: '③ 地球另一邊'
  };

  const TAB_LABELS_NARROW = {
    1: '① 地軸',
    2: '② 夏天',
    3: '③ 另一邊'
  };

  const STEPS = {
    1: {
      question: '地球繞太陽走的時候，地軸的方向會怎樣？',
      choices: ['一直指向同一邊', '一直指向太陽', '亂轉'],
      answer: 0,
      opLabel: '🔄 走一圈',
      exploreHint: '按「走一圈」，或拖曳地球繞太陽走一圈看看！',
      rightLead: '猜對了！',
      wrongLead: '原來不是這樣喔！',
      result: '地軸一直斜斜地指向同一邊。',
      quote: '課本說：「地球有一條穿過南極和北極的假想直線，稱為地軸。地球在地軸上是傾斜的。」'
    },
    2: {
      question: '北極朝向太陽時，北半球是什麼季節？',
      choices: ['夏天', '冬天', '看不出來'],
      answer: 0,
      opLabel: '☀️ 示範（移到 6 月）',
      exploreHint: '把地球拖到 6 月（北極朝向太陽），或按「示範」！',
      rightLead: '答對了！',
      wrongLead: '看看右邊的資訊卡！',
      result: '北極朝向太陽，北半球陽光多、白天長，是夏天。',
      quote: '課本說：「地球朝向太陽傾斜的部分會接收到更多直射的陽光，白天時數也較長。」'
    },
    3: {
      question: '同一時間，南半球是什麼季節？',
      choices: ['也是夏天', '冬天', '春天'],
      answer: 1,
      opLabel: '🌏 示範（比較 6 月和 12 月）',
      exploreHint: '先看 6 月的南半球，再把地球拖到 12 月比比看！',
      rightLead: '猜對了！',
      wrongLead: '比比看兩邊的卡片！',
      result: '北半球是夏天時，南半球是冬天；半年後剛好反過來。',
      quote: '課本說：「當北極朝向太陽傾斜時，北半球是夏天。但在同一時間，南極背向太陽傾斜，那裡則是冬天。」'
    }
  };

  let state = {
    step: 1,
    phase: 'guess',
    month: 6,
    monthFloat: 6,
    guessIndex: null,
    dragging: false,
    anim: null,
    ghosts: [],
    sawJune: false,
    sawDec: false,
    breathTime: 0,
    popTimer: 0,
    lastTickMonth: 6
  };

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function playTone(freq, dur = 0.08, type = 'sine', vol = 0.08) {
    if (!ctx || !ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    try {
      const ac = ctx.audio.context;
      if (ac.state === 'suspended') ac.resume();
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ac.currentTime);
      gain.gain.setValueAtTime(vol, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start();
      osc.stop(ac.currentTime + dur);
    } catch (_) {}
  }

  function getHemiData(month) {
    const m = ((Math.round(month) - 1 + 12) % 12) + 1;
    if (m === 5 || m === 6 || m === 7) {
      return {
        north: { season: '夏', sun: 'direct', day: 'long' },
        south: { season: '冬', sun: 'slant', day: 'short' }
      };
    }
    if (m === 8 || m === 9 || m === 10) {
      return {
        north: { season: '秋', sun: 'medium', day: 'equal' },
        south: { season: '春', sun: 'medium', day: 'equal' }
      };
    }
    if (m === 11 || m === 12 || m === 1) {
      return {
        north: { season: '冬', sun: 'slant', day: 'short' },
        south: { season: '夏', sun: 'direct', day: 'long' }
      };
    }
    return {
      north: { season: '春', sun: 'medium', day: 'equal' },
      south: { season: '秋', sun: 'medium', day: 'equal' }
    };
  }

  function flashlightSvg(kind) {
    if (kind === 'direct') {
      return `<svg width="26" height="22" viewBox="0 0 26 22" aria-hidden="true">
        <rect x="10" y="1" width="6" height="8" rx="1.5" fill="#475569"/>
        <polygon points="10,9 16,9 18,19 8,19" fill="#fde047" opacity="0.9"/>
        <ellipse cx="13" cy="19" rx="5.5" ry="2" fill="#f59e0b"/>
      </svg>`;
    }
    if (kind === 'slant') {
      return `<svg width="26" height="22" viewBox="0 0 26 22" aria-hidden="true">
        <g transform="translate(6,4) rotate(-38)">
          <rect x="-3" y="-3" width="6" height="8" rx="1.5" fill="#475569"/>
        </g>
        <polygon points="7,8 12,5 25,18 11,20" fill="#fef08a" opacity="0.65"/>
        <ellipse cx="18" cy="19" rx="7.5" ry="2" fill="#fbbf24" opacity="0.75"/>
      </svg>`;
    }
    return `<svg width="26" height="22" viewBox="0 0 26 22" aria-hidden="true">
      <g transform="translate(8,3) rotate(-20)">
        <rect x="-3" y="-2" width="6" height="8" rx="1.5" fill="#475569"/>
      </g>
      <polygon points="8,8 14,7 22,19 10,19" fill="#fde047" opacity="0.78"/>
      <ellipse cx="16" cy="19" rx="6.5" ry="2" fill="#f59e0b" opacity="0.85"/>
    </svg>`;
  }

  function seasonIconSvg(season) {
    if (season === '夏') {
      return `<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="6" fill="#f59e0b"/>
        <g stroke="#f59e0b" stroke-width="2" stroke-linecap="round">
          <line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/>
          <line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/>
          <line x1="5" y1="5" x2="6.5" y2="6.5"/><line x1="17.5" y1="17.5" x2="19" y2="19"/>
          <line x1="19" y1="5" x2="17.5" y2="6.5"/><line x1="6.5" y1="17.5" x2="5" y2="19"/>
        </g>
      </svg>`;
    }
    if (season === '秋') {
      return `<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 4C11 4 6 9 6 17c4 0 9-2 12-7 1-2 1-4 1-6z" fill="#ea580c"/>
        <path d="M5 19L15 9" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    }
    if (season === '冬') {
      return `<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <g stroke="#0284c7" stroke-width="2" stroke-linecap="round">
          <line x1="12" y1="3" x2="12" y2="21"/><line x1="4" y1="7.5" x2="20" y2="16.5"/>
          <line x1="20" y1="7.5" x2="4" y2="16.5"/>
        </g>
        <circle cx="12" cy="12" r="2.5" fill="#bae6fd"/>
      </svg>`;
    }
    return `<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="7" r="3.5" fill="#f472b6"/><circle cx="17" cy="11" r="3.5" fill="#f472b6"/>
      <circle cx="15" cy="17" r="3.5" fill="#f472b6"/><circle cx="9" cy="17" r="3.5" fill="#f472b6"/>
      <circle cx="7" cy="11" r="3.5" fill="#f472b6"/><circle cx="12" cy="12.5" r="3" fill="#facc15"/>
    </svg>`;
  }

  function sunLabelText(sun) {
    return sun === 'direct' ? '直射' : sun === 'slant' ? '斜射' : '斜一點';
  }

  function dayLabelText(day) {
    return day === 'long' ? '長' : day === 'short' ? '短' : '一樣長';
  }

  // Orbit position from monthFloat (1..12):
  // 3月 at top (-PI/2), 6月 at left (PI), 9月 at bottom (PI/2), 12月 at right (0)
  function monthToAngle(m) {
    return -Math.PI / 2 - ((m - 3) * Math.PI) / 6;
  }

  function angleToMonth(rad) {
    let m = 3 - ((rad + Math.PI / 2) * 6) / Math.PI;
    while (m < 0.5) m += 12;
    while (m >= 12.5) m -= 12;
    return m;
  }

  function orbitCoords(m) {
    const cx = 176, cy = 142, rx = 108, ry = 66;
    const a = monthToAngle(m);
    return { x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a), a };
  }

  function renderGhosts() {
    ghostsLayer.innerHTML = state.ghosts.map((g) => {
      const p = orbitCoords(g.month);
      return `<g transform="translate(${p.x.toFixed(1)}, ${p.y.toFixed(1)})" opacity="0.58">
        <circle r="10" fill="#93c5fd" stroke="#e0fbfc" stroke-width="1"/>
        <g transform="rotate(23.5)">
          <line x1="0" y1="-19" x2="0" y2="19" stroke="#fca5a5" stroke-width="2" stroke-linecap="round"/>
          <circle cx="0" cy="-19" r="2.2" fill="#fde047"/>
        </g>
      </g>`;
    }).join('');
  }

  function addGhost(month) {
    const m = ((Math.round(month) - 1 + 12) % 12) + 1;
    if (!state.ghosts.some((g) => g.month === m)) {
      state.ghosts.push({ month: m });
      renderGhosts();
    }
  }

  function renderScene() {
    const mFloat = state.monthFloat;
    const mInt = ((Math.round(mFloat) - 1 + 12) % 12) + 1;
    state.month = mInt;

    const pos = orbitCoords(mFloat);
    orbitEarth.setAttribute('transform', `translate(${pos.x.toFixed(1)}, ${pos.y.toFixed(1)})`);

    // Shadow half on orbit Earth faces away from Sun (176, 142)
    const awayDeg = (Math.atan2(pos.y - 142, pos.x - 176) * 180) / Math.PI;
    orbitShadow.setAttribute('transform', `rotate(${awayDeg.toFixed(1)})`);

    // Dashed guide line from North pole tip pointing parallel to upper-right star direction (+23.5 deg)
    const sin23 = Math.sin((23.5 * Math.PI) / 180);
    const cos23 = Math.cos((23.5 * Math.PI) / 180);
    const nx = pos.x + 25 * sin23;
    const ny = pos.y - 25 * cos23;
    axisGuide.setAttribute('x1', nx.toFixed(1));
    axisGuide.setAttribute('y1', ny.toFixed(1));
    axisGuide.setAttribute('x2', (nx + 60 * sin23).toFixed(1));
    axisGuide.setAttribute('y2', (ny - 60 * cos23).toFixed(1));

    // Side view apparent tilt toward Sun (left)
    const cosSeason = Math.cos(((mFloat - 6) * Math.PI) / 6);
    const sideDeg = -23.5 * cosSeason;
    const sideRad = (sideDeg * Math.PI) / 180;
    sideTilt.setAttribute('transform', `translate(152, 108) rotate(${sideDeg.toFixed(1)})`);

    // Update leader lines pointing directly to the rotated North and South person dots on Earth
    const cosR = Math.cos(sideRad);
    const sinR = Math.sin(sideRad);
    // North person spot local (-12, -21) -> screen coords
    const nSpotX = 152 + (-12 * cosR - -21 * sinR);
    const nSpotY = 108 + (-12 * sinR + -21 * cosR);
    nLeader.setAttribute('points', `234,64 214,64 ${nSpotX.toFixed(1)},${nSpotY.toFixed(1)}`);
    nDot.setAttribute('cx', nSpotX.toFixed(1));
    nDot.setAttribute('cy', nSpotY.toFixed(1));

    // South person spot local (-12, 31) -> screen coords
    const sSpotX = 152 + (-12 * cosR - 31 * sinR);
    const sSpotY = 108 + (-12 * sinR + 31 * cosR);
    sLeader.setAttribute('points', `234,148 214,148 ${sSpotX.toFixed(1)},${sSpotY.toFixed(1)}`);
    sDot.setAttribute('cx', sSpotX.toFixed(1));
    sDot.setAttribute('cy', sSpotY.toFixed(1));

    // Badges
    monthBadge.textContent = `${mInt} 月`;
    sliderLabel.textContent = `${mInt} 月`;
    slider.value = String(mInt);

    if (cosSeason > 0.35) {
      tiltBadge.textContent = '北極朝向太陽';
    } else if (cosSeason < -0.35) {
      tiltBadge.textContent = '北極背向太陽';
    } else {
      tiltBadge.textContent = '兩極都沒有偏向太陽';
    }

    // Info cards
    const hemi = getHemiData(mInt);
    nSunEl.innerHTML = `${sunLabelText(hemi.north.sun)} ${flashlightSvg(hemi.north.sun)}`;
    sSunEl.innerHTML = `${sunLabelText(hemi.south.sun)} ${flashlightSvg(hemi.south.sun)}`;

    const nLightPct = Math.round(50 + 24 * cosSeason);
    const sLightPct = 100 - nLightPct;
    nBarEl.style.width = `${nLightPct}%`;
    sBarEl.style.width = `${sLightPct}%`;
    nDayEl.textContent = dayLabelText(hemi.north.day);
    sDayEl.textContent = dayLabelText(hemi.south.day);

    nSeasonEl.textContent = hemi.north.season;
    nIconEl.innerHTML = seasonIconSvg(hemi.north.season);
    sSeasonEl.textContent = hemi.south.season;
    sIconEl.innerHTML = seasonIconSvg(hemi.south.season);
  }

  function renderUI() {
    const cfg = STEPS[state.step];
    tabs.forEach((btn) => {
      const s = Number(btn.dataset.step);
      btn.classList.toggle('is-active', s === state.step);
    });

    prevBtn.disabled = state.step === 1;
    nextBtn.disabled = state.step === 3;

    const locked = state.phase === 'guess';
    sliderBox.classList.toggle('is-locked', locked);
    slider.disabled = locked;
    orbitEarth.style.cursor = locked ? 'default' : 'grab';
    opsEl.style.display = locked ? 'none' : 'flex';
    opMainBtn.textContent = cfg.opLabel;

    if (state.phase === 'guess') {
      msgTitle.textContent = '先猜一猜：你覺得會怎樣？';
      msgBody.textContent = cfg.question;
      quoteEl.hidden = true;
      ctrlHint.textContent = '選好上面的答案，就能動手試試看！';
      choicesEl.innerHTML = cfg.choices.map((label, idx) =>
        `<button type="button" class="ck-ui-choice${state.guessIndex === idx ? ' is-selected' : ''}" data-choice="${idx}">${label}</button>`
      ).join('');
    } else if (state.phase === 'explore') {
      msgTitle.textContent = '動手試試看！';
      msgBody.textContent = cfg.exploreHint;
      quoteEl.hidden = true;
      ctrlHint.textContent = '也可以用鍵盤左右鍵換月份、空白鍵走一圈。';
      choicesEl.innerHTML = cfg.choices.map((label, idx) =>
        `<button type="button" class="ck-ui-choice${state.guessIndex === idx ? ' is-selected' : ''}" disabled>${label}</button>`
      ).join('');
    } else {
      const isRight = state.guessIndex === cfg.answer;
      const lead = state.guessIndex === null ? '' : (isRight ? cfg.rightLead : cfg.wrongLead);
      msgTitle.textContent = '看結果';
      msgBody.textContent = `${lead}${cfg.result}`;
      quoteEl.textContent = cfg.quote;
      quoteEl.hidden = false;
      ctrlHint.textContent = state.step < 3 ? '準備好了就按「下一步 →」繼續！' : '三個步驟都完成了，可以自由拖曳比較各月份！';
      choicesEl.innerHTML = cfg.choices.map((label, idx) =>
        `<button type="button" class="ck-ui-choice${state.guessIndex === idx ? ' is-selected' : ''}" disabled>${label}</button>`
      ).join('');
    }
  }

  function triggerPop(text) {
    if (reducedMotion) return;
    popEl.querySelector('text').textContent = text;
    state.popTimer = 1.1;
    popEl.setAttribute('opacity', '1');
  }

  function startOrbitDemo() {
    state.anim = {
      type: 'orbit',
      startM: state.monthFloat,
      elapsed: 0,
      duration: 2.6,
      stamped: new Set()
    };
    opMainBtn.classList.add('is-on');
    triggerPop('咻～繞太陽一圈！');
    playTone(520, 0.12, 'triangle', 0.08);
  }

  function startStepDemo() {
    if (state.step === 1) {
      startOrbitDemo();
    } else if (state.step === 2) {
      state.anim = {
        type: 'toMonth',
        startM: state.monthFloat,
        targetM: 6,
        elapsed: 0,
        duration: 1.0,
        nextTarget: null
      };
      opMainBtn.classList.add('is-on');
      playTone(440, 0.1, 'sine', 0.08);
    } else if (state.step === 3) {
      const dist6 = Math.abs(((state.monthFloat - 6 + 6) % 12) - 6);
      if (dist6 > 0.5) {
        state.anim = {
          type: 'toMonth',
          startM: state.monthFloat,
          targetM: 6,
          elapsed: 0,
          duration: 0.7,
          nextTarget: 12
        };
      } else {
        addGhost(6);
        state.sawJune = true;
        state.anim = {
          type: 'toMonth',
          startM: state.monthFloat,
          targetM: 12,
          elapsed: 0,
          duration: 1.0,
          nextTarget: null
        };
      }
      opMainBtn.classList.add('is-on');
      playTone(480, 0.1, 'sine', 0.08);
    }
  }

  function checkStepCompletion() {
    const m = state.month;
    if (state.step === 1) {
      if (state.ghosts.length >= 3) {
        state.phase = 'result';
        renderUI();
      }
    } else if (state.step === 2) {
      if (m === 6) {
        addGhost(6);
        state.phase = 'result';
        playTone(660, 0.14, 'triangle', 0.09);
        renderUI();
      }
    } else if (state.step === 3) {
      if (m === 6) {
        state.sawJune = true;
        addGhost(6);
      }
      if (m === 12) {
        state.sawDec = true;
        addGhost(12);
      }
      if (state.sawJune && state.sawDec) {
        state.phase = 'result';
        playTone(660, 0.14, 'triangle', 0.09);
        renderUI();
      }
    }
  }

  function setMonthImmediate(m, fromUser = true) {
    const wrapped = ((m - 1 + 12) % 12) + 1;
    state.monthFloat = wrapped;
    state.month = wrapped;
    if (wrapped !== state.lastTickMonth) {
      state.lastTickMonth = wrapped;
      if (fromUser) playTone(320 + wrapped * 18, 0.04, 'sine', 0.05);
    }
    if (fromUser && (wrapped === 3 || wrapped === 6 || wrapped === 9 || wrapped === 12)) {
      addGhost(wrapped);
    }
    renderScene();
    if (fromUser && state.phase === 'explore') {
      checkStepCompletion();
    }
  }

  function goToStep(n) {
    const stepNum = Math.max(1, Math.min(3, Number(n) || 1));
    state.step = stepNum;
    state.phase = 'guess';
    state.guessIndex = null;
    state.anim = null;
    opMainBtn.classList.remove('is-on');
    state.sawJune = false;
    state.sawDec = false;
    if (stepNum === 2) {
      state.monthFloat = 12;
      state.month = 12;
    } else if (stepNum === 3) {
      state.monthFloat = 6;
      state.month = 6;
    }
    renderScene();
    renderUI();
  }

  const sig = ctx && ctx.signal ? { signal: ctx.signal } : undefined;

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      playTone(420, 0.06);
      goToStep(Number(btn.dataset.step));
    }, sig);
  });

  if (muteBtn) {
    const syncMute = () => {
      const on = !(ctx && ctx.audio && ctx.audio.enabled === false);
      muteBtn.textContent = on ? '🔊' : '🔇';
    };
    syncMute();
    muteBtn.addEventListener('click', () => {
      if (ctx && ctx.audio && ctx.audio.setEnabled) {
        ctx.audio.setEnabled(!ctx.audio.enabled);
        syncMute();
      }
    }, sig);
  }

  choicesEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-choice]');
    if (!btn || state.phase !== 'guess') return;
    state.guessIndex = Number(btn.dataset.choice);
    state.phase = 'explore';
    playTone(540, 0.09, 'triangle', 0.08);
    if (state.step === 3 && state.month === 6) {
      state.sawJune = true;
      addGhost(6);
    }
    renderUI();
  }, sig);

  opMainBtn.addEventListener('click', () => {
    if (state.phase === 'guess') return;
    startStepDemo();
  }, sig);

  opRetryBtn.addEventListener('click', () => {
    state.anim = null;
    opMainBtn.classList.remove('is-on');
    state.ghosts = [];
    renderGhosts();
    state.sawJune = false;
    state.sawDec = false;
    state.guessIndex = null;
    state.phase = 'guess';
    if (state.step === 2) setMonthImmediate(12, false);
    if (state.step === 3) setMonthImmediate(6, false);
    playTone(360, 0.07);
    renderUI();
  }, sig);

  prevBtn.addEventListener('click', () => {
    if (state.step > 1) {
      playTone(400, 0.06);
      goToStep(state.step - 1);
    }
  }, sig);

  nextBtn.addEventListener('click', () => {
    if (state.step < 3) {
      playTone(460, 0.06);
      goToStep(state.step + 1);
    }
  }, sig);

  slider.addEventListener('input', () => {
    if (state.phase === 'guess') return;
    state.anim = null;
    opMainBtn.classList.remove('is-on');
    setMonthImmediate(Number(slider.value), true);
  }, sig);

  const orbitSvg = orbitWrap.querySelector('svg');
  function pointerToOrbitMonth(clientX, clientY) {
    const rect = orbitSvg.getBoundingClientRect();
    const sx = ((clientX - rect.left) / rect.width) * 360;
    const sy = ((clientY - rect.top) / rect.height) * 276;
    const dx = (sx - 176) / 108;
    const dy = (sy - 142) / 66;
    return angleToMonth(Math.atan2(dy, dx));
  }

  orbitWrap.addEventListener('pointerdown', (e) => {
    if (state.phase === 'guess') return;
    state.dragging = true;
    state.anim = null;
    opMainBtn.classList.remove('is-on');
    orbitEarth.style.cursor = 'grabbing';
    if (orbitWrap.setPointerCapture) orbitWrap.setPointerCapture(e.pointerId);
    const m = pointerToOrbitMonth(e.clientX, e.clientY);
    state.monthFloat = m;
    const mInt = ((Math.round(m) - 1 + 12) % 12) + 1;
    if (mInt !== state.lastTickMonth) {
      state.lastTickMonth = mInt;
      playTone(320 + mInt * 18, 0.04, 'sine', 0.05);
    }
    renderScene();
  }, sig);

  orbitWrap.addEventListener('pointermove', (e) => {
    if (!state.dragging || state.phase === 'guess') return;
    const m = pointerToOrbitMonth(e.clientX, e.clientY);
    state.monthFloat = m;
    const mInt = ((Math.round(m) - 1 + 12) % 12) + 1;
    if (mInt !== state.lastTickMonth) {
      state.lastTickMonth = mInt;
      playTone(320 + mInt * 18, 0.04, 'sine', 0.05);
    }
    renderScene();
    if (state.phase === 'explore') checkStepCompletion();
  }, sig);

  function endDrag(e) {
    if (!state.dragging) return;
    state.dragging = false;
    orbitEarth.style.cursor = 'grab';
    if (orbitWrap.releasePointerCapture && e && e.pointerId !== undefined) {
      try { orbitWrap.releasePointerCapture(e.pointerId); } catch (_) {}
    }
    setMonthImmediate(Math.round(state.monthFloat), true);
  }

  orbitWrap.addEventListener('pointerup', endDrag, sig);
  orbitWrap.addEventListener('pointercancel', endDrag, sig);

  lab.addEventListener('keydown', (e) => {
    if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      reset();
      return;
    }
    if (state.phase === 'guess') return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      state.anim = null;
      opMainBtn.classList.remove('is-on');
      setMonthImmediate(state.month - 1, true);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      state.anim = null;
      opMainBtn.classList.remove('is-on');
      setMonthImmediate(state.month + 1, true);
    } else if (e.key === ' ' && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      startOrbitDemo();
    }
  }, sig);

  function updateLayoutWidth(w) {
    const isWide = w >= 560;
    lab.classList.toggle('is-wide', isWide);
    const map = isWide ? TAB_LABELS_WIDE : TAB_LABELS_NARROW;
    tabs.forEach((btn) => {
      const s = Number(btn.dataset.step);
      if (map[s]) btn.textContent = map[s];
    });
  }

  const ro = new ResizeObserver((entries) => {
    for (const entry of entries) {
      updateLayoutWidth(entry.contentRect.width);
    }
  });
  ro.observe(lab);
  updateLayoutWidth(lab.getBoundingClientRect().width || 375);

  const sunGroup = q('[data-sun]');
  const starGroup = q('[data-star]');

  function onTick(dtMs) {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    state.breathTime += dt;

    if (!reducedMotion) {
      const pulse = 1 + 0.035 * Math.sin(state.breathTime * 2.6);
      sunGroup.setAttribute('transform', `translate(176, 142) scale(${pulse.toFixed(3)})`);
      const starScale = 1 + 0.08 * Math.sin(state.breathTime * 3.4);
      starGroup.setAttribute('transform', `translate(324, 28) scale(${starScale.toFixed(3)})`);
    }

    if (state.popTimer > 0) {
      state.popTimer = Math.max(0, state.popTimer - dt);
      const t = 1 - state.popTimer / 1.1;
      const sc = 0.85 + 0.25 * Math.sin(Math.min(1, t * 2) * Math.PI * 0.5);
      popEl.setAttribute('transform', `translate(176, ${(34 - t * 10).toFixed(1)}) scale(${sc.toFixed(2)})`);
      popEl.setAttribute('opacity', Math.max(0, 1 - t * 1.1).toFixed(2));
    }

    if (state.anim) {
      const a = state.anim;
      a.elapsed += dt;
      const p = Math.min(1, a.elapsed / a.duration);
      const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;

      if (a.type === 'orbit') {
        const cur = a.startM + 12 * ease;
        state.monthFloat = ((cur - 1) % 12) + 1;
        const mInt = ((Math.round(state.monthFloat) - 1 + 12) % 12) + 1;
        if ((mInt === 3 || mInt === 6 || mInt === 9 || mInt === 12) && !a.stamped.has(mInt)) {
          a.stamped.add(mInt);
          addGhost(mInt);
          playTone(360 + mInt * 20, 0.05, 'sine', 0.05);
        }
        renderScene();
        if (p >= 1) {
          state.anim = null;
          opMainBtn.classList.remove('is-on');
          setMonthImmediate(Math.round(a.startM), false);
          if (state.step === 1 && state.phase === 'explore') {
            state.phase = 'result';
            playTone(660, 0.14, 'triangle', 0.09);
            renderUI();
          }
        }
      } else if (a.type === 'toMonth') {
        let diff = a.targetM - a.startM;
        if (diff > 6) diff -= 12;
        if (diff < -6) diff += 12;
        const cur = a.startM + diff * ease;
        state.monthFloat = ((cur - 1 + 12) % 12) + 1;
        renderScene();
        if (p >= 1) {
          const finishedTarget = a.targetM;
          const nextT = a.nextTarget;
          state.anim = null;
          setMonthImmediate(finishedTarget, true);
          if (nextT !== null && nextT !== undefined) {
            state.anim = {
              type: 'toMonth',
              startM: finishedTarget,
              targetM: nextT,
              elapsed: 0,
              duration: 1.0,
              nextTarget: null
            };
          } else {
            opMainBtn.classList.remove('is-on');
          }
        }
      }
    }
  }

  if (ctx && typeof ctx.onTick === 'function') {
    ctx.onTick(onTick);
  }

  function reset() {
    state.ghosts = [];
    renderGhosts();
    state.anim = null;
    opMainBtn.classList.remove('is-on');
    state.monthFloat = 6;
    state.month = 6;
    goToStep(1);
    setMonthImmediate(6, false);
  }

  function destroy() {
    ro.disconnect();
    state.anim = null;
  }

  function getExportState() {
    const hemi = getHemiData(state.month);
    return {
      step: state.step,
      phase: state.phase,
      month: state.month,
      north: { ...hemi.north },
      south: { ...hemi.south }
    };
  }

  (window.__labs ||= {})['L2_seasons'] = {
    setStep(n) {
      goToStep(n);
    },
    setParam(key, value) {
      if (key === 'month') {
        if (state.phase === 'guess') {
          state.phase = 'explore';
          renderUI();
        }
        setMonthImmediate(Number(value), true);
      } else if (key === 'phase') {
        state.phase = String(value);
        renderUI();
      }
    },
    run() {
      if (state.phase === 'guess') {
        state.guessIndex = STEPS[state.step].answer;
        state.phase = 'explore';
        renderUI();
      }
      startStepDemo();
    },
    state() {
      return getExportState();
    }
  };

  if (ctx && ctx.shot === 'poster') {
    state.step = 2;
    state.phase = 'result';
    state.guessIndex = 0;
    state.monthFloat = 6;
    state.month = 6;
    addGhost(3);
    addGhost(6);
    addGhost(9);
    addGhost(12);
    renderScene();
    renderUI();
  } else {
    reset();
  }

  return { reset, destroy };
}
