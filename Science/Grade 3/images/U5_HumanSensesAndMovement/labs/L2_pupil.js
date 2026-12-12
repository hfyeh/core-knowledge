export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--ray:#e3a600;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex-wrap:wrap;gap:6px;flex:1;min-width:0}.ck-ui-tab{min-height:44px;padding:6px 10px;flex:1 1 auto}.ck-ui-icon{min-width:44px;min-height:44px;flex:0 0 auto}.scene-wrap{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:10px;margin-bottom:10px}.scene-svg{display:block;width:100%;height:auto;touch-action:none;user-select:none}.scene-svg:focus{outline:2px solid var(--primary);outline-offset:2px;border-radius:10px}.light-bar{margin-top:10px;padding:10px 12px;background:var(--primary-soft);border-radius:12px;display:flex;flex-direction:column;gap:8px}.light-bar.is-locked{opacity:0.55;pointer-events:none}.light-head{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:15px;font-weight:700}.light-badge{padding:3px 10px;border-radius:999px;background:var(--card);border:1px solid var(--border);color:var(--primary);font-size:14px}.slider-row{display:flex;align-items:center;gap:10px}.slider-icon{font-size:18px;line-height:1}.light-slider{flex:1;min-height:36px;accent-color:var(--primary);cursor:pointer}.ticks-row{display:flex;justify-content:space-between;font-size:14px;color:var(--muted);padding:0 2px}.ticks-row span.is-cur{color:var(--primary);font-weight:700}.quick-row{display:flex;flex-wrap:wrap;gap:6px}.quick-row .ck-ui-op{flex:1 1 0;min-height:44px}.bottom-grid{display:grid;grid-template-columns:1fr;gap:10px}@media (min-width:560px){.bottom-grid{grid-template-columns:1.35fr 1fr;align-items:stretch}}.card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px;display:flex;flex-direction:column;justify-content:space-between;gap:10px}.step-badge{display:inline-block;font-size:14px;font-weight:700;color:var(--primary);background:var(--primary-soft);padding:3px 10px;border-radius:999px;align-self:flex-start}.msg-main{font-size:16px;line-height:1.55;margin:0}.msg-sub{font-size:15px;line-height:1.5;color:var(--primary);font-weight:700;margin:0}.msg-quote{font-size:14px;line-height:1.55;color:var(--muted);background:var(--bg);border-left:3px solid var(--primary);padding:8px 10px;border-radius:0 8px 8px 0;margin:0}.choices{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{flex:1 1 calc(33.33% - 8px);min-width:96px;min-height:46px}.ctrl-top{display:flex;flex-direction:column;gap:8px}.ctrl-ops{display:flex;flex-wrap:wrap;gap:8px}.ctrl-ops .ck-ui-op,.ctrl-ops .ck-ui-sec{flex:1 1 100%;min-height:46px}.ck-ui-nav{display:flex;gap:8px;margin-top:auto}.ck-ui-prev,.ck-ui-next{flex:1 1 0;min-height:46px}.history-marks{display:flex;flex-wrap:wrap;gap:6px}.mark-pill{font-size:14px;padding:3px 9px;border-radius:999px;background:var(--primary-soft);color:var(--primary);border:1px solid var(--border)}.is-hidden{display:none !important}@media (max-width:520px){.lab{padding:8px}.lab-top{gap:4px}.ck-ui-tabs{flex-wrap:nowrap;gap:4px}.ck-ui-tab{flex:1 1 0;min-width:0;padding:4px 4px;font-size:12px;white-space:nowrap}.scene-wrap{padding:8px}.quick-row{flex-wrap:nowrap;gap:6px}.quick-row .ck-ui-op{flex:1 1 0;min-width:0;padding:6px 8px;white-space:nowrap}}.lab.is-narrow{padding:8px}.lab.is-narrow .lab-top{gap:4px}.lab.is-narrow .ck-ui-tabs{flex-wrap:nowrap;gap:4px}.lab.is-narrow .ck-ui-tab{flex:1 1 0;min-width:0;padding:4px 4px;font-size:12px;white-space:nowrap}.lab.is-narrow .scene-wrap{padding:8px}.lab.is-narrow .quick-row{flex-wrap:nowrap;gap:6px}.lab.is-narrow .quick-row .ck-ui-op{flex:1 1 0;min-width:0;padding:6px 8px;white-space:nowrap}@media (prefers-reduced-motion:reduce){.pop-anim{transition:none !important}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 走到陽光下</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 把燈關掉</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 誰在控制？</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換音效\">🔊</button></div><div class=\"scene-wrap\"><svg class=\"scene-svg\" viewBox=\"0 0 640 365\" tabindex=\"0\" role=\"img\" aria-label=\"瞳孔和光線互動實驗場景：房間窗景、眼睛正面特寫、光線進入眼睛剖面圖與進入眼睛的光計量條\"><defs><clipPath id=\"winClip\"><rect x=\"44\" y=\"42\" width=\"174\" height=\"114\" rx=\"10\" /></clipPath><clipPath id=\"scleraClip\"><path d=\"M 326 112 Q 458 26 590 112 Q 458 198 326 112 Z\" /></clipPath><radialGradient id=\"irisGrad\" cx=\"42%\" cy=\"38%\" r=\"60%\"><stop offset=\"0%\" stop-color=\"#9c6234\" /><stop offset=\"62%\" stop-color=\"#6b3e1b\" /><stop offset=\"100%\" stop-color=\"#3d200a\" /></radialGradient><radialGradient id=\"pupilGrad\" cx=\"35%\" cy=\"35%\" r=\"65%\"><stop offset=\"0%\" stop-color=\"#262b30\" /><stop offset=\"100%\" stop-color=\"#080a0c\" /></radialGradient><linearGradient id=\"beamGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\"><stop offset=\"0%\" stop-color=\"#e3a600\" stop-opacity=\"0.92\" /><stop offset=\"65%\" stop-color=\"#e3a600\" stop-opacity=\"0.72\" /><stop offset=\"100%\" stop-color=\"#f7c844\" stop-opacity=\"0.35\" /></linearGradient></defs><g id=\"roomGroup\"><rect id=\"roomWall\" x=\"14\" y=\"14\" width=\"234\" height=\"202\" rx=\"14\" fill=\"#dbe6ec\" stroke=\"#b9cbd4\" stroke-width=\"2\" /><g id=\"roomInner\"><g clip-path=\"url(#winClip)\"><rect id=\"winSky\" x=\"44\" y=\"42\" width=\"174\" height=\"114\" fill=\"#8fd3ff\" /><g id=\"sunGroup\"><circle cx=\"176\" cy=\"74\" r=\"20\" fill=\"#ffd43b\" /><circle cx=\"176\" cy=\"74\" r=\"28\" fill=\"#ffd43b\" opacity=\"0.28\" /></g><g id=\"moonGroup\" opacity=\"0\"><circle cx=\"176\" cy=\"72\" r=\"14\" fill=\"#fff3bf\" /><circle cx=\"183\" cy=\"68\" r=\"12\" fill=\"#182848\" /><circle cx=\"76\" cy=\"64\" r=\"2\" fill=\"#ffffff\" /><circle cx=\"114\" cy=\"56\" r=\"2.2\" fill=\"#ffffff\" /><circle cx=\"142\" cy=\"82\" r=\"1.8\" fill=\"#ffffff\" /><circle cx=\"92\" cy=\"92\" r=\"1.6\" fill=\"#ffffff\" /></g><g id=\"cloudsGroup\"><ellipse cx=\"88\" cy=\"76\" rx=\"22\" ry=\"9\" fill=\"#ffffff\" opacity=\"0.85\" /><ellipse cx=\"102\" cy=\"74\" rx=\"16\" ry=\"8\" fill=\"#ffffff\" opacity=\"0.85\" /></g><path id=\"winHill\" d=\"M 44 134 Q 95 108 145 130 Q 185 112 218 128 L 218 156 L 44 156 Z\" fill=\"#7bc47f\" /></g><rect x=\"44\" y=\"42\" width=\"174\" height=\"114\" rx=\"10\" fill=\"none\" stroke=\"#8aa3b0\" stroke-width=\"4\" /><line x1=\"131\" y1=\"42\" x2=\"131\" y2=\"156\" stroke=\"#8aa3b0\" stroke-width=\"3\" /><line x1=\"44\" y1=\"99\" x2=\"218\" y2=\"99\" stroke=\"#8aa3b0\" stroke-width=\"3\" /><line id=\"lampCord\" x1=\"131\" y1=\"14\" x2=\"131\" y2=\"28\" stroke=\"#5e7376\" stroke-width=\"3\" /><path d=\"M 115 36 Q 131 22 147 36 Z\" fill=\"#f2a28a\" /><circle id=\"lampBulb\" cx=\"131\" cy=\"38\" r=\"6\" fill=\"#ffe066\" /><polygon id=\"roomSunbeam\" points=\"50,154 212,154 236,214 26,214\" fill=\"#fff9db\" opacity=\"0.45\" /><g id=\"childDeskGroup\"><rect x=\"64\" y=\"156\" width=\"10\" height=\"44\" rx=\"4\" fill=\"#b07d56\" /><path d=\"M 74 166 Q 92 162 104 176 L 106 202 L 72 202 Z\" fill=\"#4ea8de\" /><circle cx=\"92\" cy=\"144\" r=\"18\" fill=\"#ffd8be\" /><path d=\"M 74 142 Q 74 122 94 123 Q 110 124 109 140 Q 98 132 84 136 Z\" fill=\"#3b281c\" /><ellipse id=\"kidEye\" cx=\"101\" cy=\"144\" rx=\"2.4\" ry=\"2.8\" fill=\"#1f3436\" /><path d=\"M 98 151 Q 102 154 106 151\" fill=\"none\" stroke=\"#b56555\" stroke-width=\"1.8\" stroke-linecap=\"round\" /><path d=\"M 88 174 L 118 182\" stroke=\"#ffd8be\" stroke-width=\"6\" stroke-linecap=\"round\" /><polygon points=\"116,184 148,184 144,178 112,178\" fill=\"#ffffff\" stroke=\"#5e7376\" stroke-width=\"1.5\" /><rect x=\"54\" y=\"185\" width=\"126\" height=\"9\" rx=\"4\" fill=\"#c98a5b\" /><rect x=\"66\" y=\"194\" width=\"10\" height=\"22\" fill=\"#a66c41\" /><rect x=\"158\" y=\"194\" width=\"10\" height=\"22\" fill=\"#a66c41\" /></g></g><rect id=\"roomDarkOverlay\" x=\"14\" y=\"14\" width=\"234\" height=\"202\" rx=\"14\" fill=\"#0d1b36\" opacity=\"0.2\" pointer-events=\"none\" /><text id=\"roomLabel\" x=\"131\" y=\"34\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1f3436\">房間：普通</text></g><g id=\"eyeFrontGroup\"><rect id=\"eyeCardRect\" x=\"262\" y=\"14\" width=\"364\" height=\"202\" rx=\"14\" fill=\"#fdfefe\" stroke=\"#d7e6e8\" stroke-width=\"2\" /><g id=\"eyeInner\"><ellipse cx=\"458\" cy=\"112\" rx=\"154\" ry=\"74\" fill=\"#fbe7dc\" opacity=\"0.65\" /><path d=\"M 326 112 Q 458 26 590 112 Q 458 198 326 112 Z\" fill=\"#ffffff\" stroke=\"#c8d6d9\" stroke-width=\"3\" /><g clip-path=\"url(#scleraClip)\"><circle cx=\"458\" cy=\"112\" r=\"56\" fill=\"url(#irisGrad)\" /><g stroke=\"#b87a48\" stroke-width=\"1.3\" opacity=\"0.45\"><line x1=\"458\" y1=\"60\" x2=\"458\" y2=\"164\" /><line x1=\"406\" y1=\"112\" x2=\"510\" y2=\"112\" /><line x1=\"421\" y1=\"75\" x2=\"495\" y2=\"149\" /><line x1=\"495\" y1=\"75\" x2=\"421\" y2=\"149\" /><line x1=\"436\" y1=\"64\" x2=\"480\" y2=\"160\" /><line x1=\"480\" y1=\"64\" x2=\"436\" y2=\"160\" /><line x1=\"410\" y1=\"90\" x2=\"506\" y2=\"134\" /><line x1=\"410\" y1=\"134\" x2=\"506\" y2=\"90\" /></g><circle cx=\"458\" cy=\"112\" r=\"56\" fill=\"none\" stroke=\"#3b1e08\" stroke-width=\"3\" /><circle id=\"frontPupil\" cx=\"458\" cy=\"112\" r=\"28\" fill=\"url(#pupilGrad)\" /><circle cx=\"443\" cy=\"95\" r=\"7\" fill=\"#ffffff\" opacity=\"0.88\" /><circle cx=\"473\" cy=\"126\" r=\"3.5\" fill=\"#ffffff\" opacity=\"0.65\" /></g><path d=\"M 324 112 Q 458 24 592 112\" fill=\"none\" stroke=\"#5c4033\" stroke-width=\"4\" stroke-linecap=\"round\" /><path d=\"M 328 112 Q 458 196 588 112\" fill=\"none\" stroke=\"#8c6858\" stroke-width=\"2.5\" stroke-linecap=\"round\" /></g><g id=\"irisLabelGroup\"><line id=\"irisLine\" x1=\"412\" y1=\"84\" x2=\"346\" y2=\"48\" stroke=\"#1f555c\" stroke-width=\"2\" /><circle id=\"irisDot\" cx=\"412\" cy=\"84\" r=\"3.5\" fill=\"#1f555c\" /><rect id=\"irisBox\" x=\"272\" y=\"26\" width=\"112\" height=\"28\" rx=\"8\" fill=\"#e6f5f7\" stroke=\"#1f555c\" stroke-width=\"1.5\" /><text id=\"irisText\" x=\"328\" y=\"45\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1f3436\">虹膜（iris）</text></g><g id=\"pupilLabelGroup\"><line id=\"pupilLine\" x1=\"466\" y1=\"112\" x2=\"538\" y2=\"176\" stroke=\"#1f555c\" stroke-width=\"2\" /><circle id=\"pupilDot\" cx=\"466\" cy=\"112\" r=\"3.5\" fill=\"#1f555c\" /><rect id=\"pupilBox\" x=\"492\" y=\"168\" width=\"124\" height=\"28\" rx=\"8\" fill=\"#e6f5f7\" stroke=\"#1f555c\" stroke-width=\"1.5\" /><text id=\"pupilText\" x=\"554\" y=\"187\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1f3436\">瞳孔（pupil）</text></g><g id=\"onoPopup\" opacity=\"0\"><rect x=\"526\" y=\"24\" width=\"84\" height=\"34\" rx=\"17\" fill=\"#f2a28a\" /><text id=\"onoText\" x=\"568\" y=\"46\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#1f3436\">縮！</text></g></g><g id=\"crossSectionGroup\"><rect id=\"crossCardRect\" x=\"14\" y=\"226\" width=\"612\" height=\"126\" rx=\"14\" fill=\"#ffffff\" stroke=\"#d7e6e8\" stroke-width=\"2\" /><g id=\"crossInner\"><text x=\"30\" y=\"250\" font-size=\"15\" font-weight=\"700\" fill=\"#1f3436\">眼睛小剖面：光線穿過瞳孔</text><g id=\"incomingArrows\"><line x1=\"36\" y1=\"274\" x2=\"132\" y2=\"274\" stroke=\"#e3a600\" stroke-width=\"3\" stroke-linecap=\"round\" /><polygon points=\"134,274 124,269 124,279\" fill=\"#e3a600\" /><line x1=\"36\" y1=\"296\" x2=\"132\" y2=\"296\" stroke=\"#e3a600\" stroke-width=\"3\" stroke-linecap=\"round\" /><polygon points=\"134,296 124,291 124,301\" fill=\"#e3a600\" /><line x1=\"36\" y1=\"318\" x2=\"132\" y2=\"318\" stroke=\"#e3a600\" stroke-width=\"3\" stroke-linecap=\"round\" /><polygon points=\"134,318 124,313 124,323\" fill=\"#e3a600\" /></g><path d=\"M 164 256 A 54 44 0 1 1 164 336\" fill=\"#fffdf7\" stroke=\"#8aa3b0\" stroke-width=\"3.5\" /><path d=\"M 164 256 Q 140 296 164 336\" fill=\"#e6f5f7\" fill-opacity=\"0.55\" stroke=\"#8aa3b0\" stroke-width=\"2.5\" /><polygon id=\"crossBeam\" points=\"146,282 166,282 266,268 266,324 166,310 146,310\" fill=\"url(#beamGrad)\" /><g id=\"beamDots\" fill=\"#fff3bf\"><circle id=\"dot1\" cx=\"180\" cy=\"296\" r=\"3\" /><circle id=\"dot2\" cx=\"215\" cy=\"290\" r=\"3\" /><circle id=\"dot3\" cx=\"215\" cy=\"302\" r=\"3\" /><circle id=\"dot4\" cx=\"248\" cy=\"296\" r=\"3.5\" /></g><rect id=\"irisTop\" x=\"160\" y=\"256\" width=\"12\" height=\"26\" rx=\"5\" fill=\"#6b3e1b\" /><rect id=\"irisBot\" x=\"160\" y=\"310\" width=\"12\" height=\"26\" rx=\"5\" fill=\"#6b3e1b\" /><text id=\"crossIrisNote\" x=\"166\" y=\"348\" text-anchor=\"middle\" font-size=\"14\" fill=\"#5e7376\">虹膜與瞳孔開口</text><text x=\"282\" y=\"301\" font-size=\"14\" fill=\"#5e7376\">眼睛內部</text></g></g><g id=\"meterGroup\"><rect id=\"meterCardRect\" x=\"374\" y=\"242\" width=\"236\" height=\"96\" rx=\"12\" fill=\"#f4f8f8\" stroke=\"#d7e6e8\" stroke-width=\"1.5\" /><text id=\"meterTitleText\" x=\"390\" y=\"266\" font-size=\"15\" font-weight=\"700\" fill=\"#1f3436\">進入眼睛的光</text><text id=\"meterStatusText\" x=\"594\" y=\"266\" text-anchor=\"end\" font-size=\"15\" font-weight=\"800\" fill=\"#1f555c\">剛好</text><rect id=\"meterSegLow\" x=\"390\" y=\"280\" width=\"66\" height=\"18\" rx=\"6\" fill=\"#cbd5e1\" /><rect id=\"meterSegOk\" x=\"459\" y=\"280\" width=\"66\" height=\"18\" rx=\"6\" fill=\"#8ce99a\" /><rect id=\"meterSegHigh\" x=\"528\" y=\"280\" width=\"66\" height=\"18\" rx=\"6\" fill=\"#ffa8a8\" /><g id=\"meterNeedle\" transform=\"translate(492, 289)\"><polygon points=\"0,-13 -7,-22 7,-22\" fill=\"#1f3436\" /><circle cx=\"0\" cy=\"0\" r=\"6\" fill=\"#1f555c\" stroke=\"#ffffff\" stroke-width=\"2\" /></g><text id=\"meterLblLow\" x=\"423\" y=\"320\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#5e7376\">太少</text><text id=\"meterLblOk\" x=\"492\" y=\"320\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1f555c\">剛好</text><text id=\"meterLblHigh\" x=\"561\" y=\"320\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#b03a2e\">太多</text></g></svg><div class=\"light-bar is-locked\" data-light-bar><div class=\"light-head\"><span>光線亮度</span><span class=\"light-badge\" data-light-name>普通</span></div><div class=\"slider-row\"><span class=\"slider-icon\" aria-hidden=\"true\">🌙</span><input class=\"light-slider\" type=\"range\" min=\"0\" max=\"4\" step=\"1\" value=\"2\" aria-label=\"光線亮度\"><span class=\"slider-icon\" aria-hidden=\"true\">☀️</span></div><div class=\"ticks-row\" aria-hidden=\"true\"><span data-tick=\"0\">很暗</span><span data-tick=\"1\">暗</span><span data-tick=\"2\" class=\"is-cur\">普通</span><span data-tick=\"3\">亮</span><span data-tick=\"4\">很亮</span></div><div class=\"quick-row\"><button type=\"button\" class=\"ck-ui-op\" data-preset=\"0\">關燈</button><button type=\"button\" class=\"ck-ui-op is-on\" data-preset=\"2\">開燈</button><button type=\"button\" class=\"ck-ui-op\" data-preset=\"4\">走到陽光下</button></div></div></div><div class=\"bottom-grid\"><div class=\"card\"><div style=\"display:flex;flex-direction:column;gap:8px;\"><span class=\"step-badge\" data-phase-badge>先猜一猜</span><p class=\"msg-main\" data-msg-main></p><p class=\"msg-sub is-hidden\" data-msg-sub></p><div class=\"choices\" data-choices></div><p class=\"msg-quote is-hidden\" data-msg-quote></p></div><div class=\"history-marks is-hidden\" data-history></div></div><div class=\"card\"><div class=\"ctrl-top\" data-ctrl-top><div class=\"ctrl-ops\"><button type=\"button\" class=\"ck-ui-op\" data-demo>示範</button><button type=\"button\" class=\"ck-ui-sec is-hidden\" data-retry>再試一次</button></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const LIGHT_NAMES = ['很暗', '暗', '普通', '亮', '很亮'];
  const TARGET_PUPILS = [0.92, 0.72, 0.50, 0.30, 0.14];
  const R_MIN = 2.0;
  const R_MAX = 8.0;
  const TAU_MS = 600;

  function pupilRadiusMm(p) {
    return R_MIN + p * (R_MAX - R_MIN);
  }
  function pupilArea(p) {
    const r = pupilRadiusMm(p);
    return r * r;
  }
  const LIGHT_INTENSITY = TARGET_PUPILS.map((tp) => 100 / pupilArea(tp));

  const STEPS = {
    1: {
      title: '① 走到陽光下',
      shortTitle: '① 陽光下',
      question: '從暗暗的房間走到大太陽下，瞳孔會怎樣？',
      choices: ['變大', '變小', '不會變'],
      answer: 1,
      initLight: 1,
      demoFrom: 1,
      demoTo: 4,
      actPrompt: '按「示範」，或拖動「光線亮度」滑桿看看！',
      resultLine: '光很亮，瞳孔自己縮小，讓進入眼睛的光不會太多。',
      quote: '課本說：「在強光下，瞳孔會閉合縮小；當瞳孔縮得較小時，進入眼睛的光線就會比較少。」'
    },
    2: {
      title: '② 把燈關掉',
      shortTitle: '② 關燈',
      question: '關燈以後，瞳孔會怎樣？',
      choices: ['變大', '變小', '不會變'],
      answer: 0,
      initLight: 2,
      demoFrom: 2,
      demoTo: 0,
      actPrompt: '按「示範」，或按「關燈」看看瞳孔怎麼變！',
      resultLine: '光很暗，瞳孔自己放大，讓更多光進入眼睛。',
      quote: '課本說：「在微弱的光線下，瞳孔會放大。當瞳孔放得較大時，會有更多光線進入眼睛。」'
    },
    3: {
      title: '③ 誰在控制？',
      shortTitle: '③ 誰控制',
      question: '瞳孔變大變小，是誰在控制？',
      choices: ['我自己想要它變', '虹膜裡的肌肉自動控制', '眼淚'],
      answer: 1,
      initLight: 2,
      demoFrom: 0,
      demoTo: 4,
      actPrompt: '你沒有想，它就自己動了！自由拖動滑桿或按亮度鈕試試看。',
      resultLine: '這種不用想就會動的肌肉叫不隨意肌。',
      quote: '課本說：「虹膜中的肌肉控制瞳孔的開大與縮小。在昏暗的光線下，瞳孔會自動放得更大；在明亮的光線下，瞳孔會自動縮得更小。」'
    }
  };

  let step = 1;
  let phase = 'guess'; // 'guess' | 'act' | 'done'
  let selectedChoice = null;
  let light = 1;
  let pupil = TARGET_PUPILS[1];
  let demoTimer = 0;
  let demoActive = false;
  let clockMs = 0;
  let onoTimer = 0;
  let onoLabel = '';
  let marks = [];
  let isNarrow = false;

  const $ = (sel) => root.querySelector(sel);
  const $$ = (sel) => Array.from(root.querySelectorAll(sel));

  const labEl = $('.lab');
  const tabs = $$('.ck-ui-tab');
  const muteBtn = $('[data-mute]');
  const svgEl = $('.scene-svg');
  const lightBar = $('[data-light-bar]');
  const lightNameEl = $('[data-light-name]');
  const sliderEl = $('.light-slider');
  const tickEls = $$('[data-tick]');
  const presetBtns = $$('[data-preset]');

  const phaseBadge = $('[data-phase-badge]');
  const msgMain = $('[data-msg-main]');
  const msgSub = $('[data-msg-sub]');
  const choicesEl = $('[data-choices]');
  const msgQuote = $('[data-msg-quote]');
  const historyEl = $('[data-history]');

  const ctrlTop = $('[data-ctrl-top]');
  const demoBtn = $('[data-demo]');
  const retryBtn = $('[data-retry]');
  const prevBtn = $('.ck-ui-prev');
  const nextBtn = $('.ck-ui-next');

  // SVG nodes
  const roomWall = $('#roomWall');
  const roomInner = $('#roomInner');
  const winSky = $('#winSky');
  const sunGroup = $('#sunGroup');
  const moonGroup = $('#moonGroup');
  const cloudsGroup = $('#cloudsGroup');
  const winHill = $('#winHill');
  const lampCord = $('#lampCord');
  const lampBulb = $('#lampBulb');
  const roomSunbeam = $('#roomSunbeam');
  const childDeskGroup = $('#childDeskGroup');
  const kidEye = $('#kidEye');
  const roomDarkOverlay = $('#roomDarkOverlay');
  const roomLabel = $('#roomLabel');

  const eyeCardRect = $('#eyeCardRect');
  const eyeInner = $('#eyeInner');
  const frontPupil = $('#frontPupil');
  const irisLine = $('#irisLine');
  const irisDot = $('#irisDot');
  const irisBox = $('#irisBox');
  const irisText = $('#irisText');
  const pupilLine = $('#pupilLine');
  const pupilDot = $('#pupilDot');
  const pupilBox = $('#pupilBox');
  const pupilText = $('#pupilText');
  const onoPopup = $('#onoPopup');
  const onoText = $('#onoText');

  const crossCardRect = $('#crossCardRect');
  const crossInner = $('#crossInner');
  const incomingArrows = $('#incomingArrows');
  const crossBeam = $('#crossBeam');
  const dot1 = $('#dot1');
  const dot2 = $('#dot2');
  const dot3 = $('#dot3');
  const dot4 = $('#dot4');
  const irisTop = $('#irisTop');
  const irisBot = $('#irisBot');
  const crossIrisNote = $('#crossIrisNote');

  const meterCardRect = $('#meterCardRect');
  const meterTitleText = $('#meterTitleText');
  const meterStatusText = $('#meterStatusText');
  const meterSegLow = $('#meterSegLow');
  const meterSegOk = $('#meterSegOk');
  const meterSegHigh = $('#meterSegHigh');
  const meterNeedle = $('#meterNeedle');
  const meterLblLow = $('#meterLblLow');
  const meterLblOk = $('#meterLblOk');
  const meterLblHigh = $('#meterLblHigh');

  function applyResponsiveLayout() {
    const w = labEl ? labEl.getBoundingClientRect().width : window.innerWidth;
    const narrow = w > 0 ? w <= 520 : window.innerWidth <= 520;
    if (narrow !== isNarrow) {
      isNarrow = narrow;
    }
    labEl.classList.toggle('is-narrow', isNarrow);

    // Update tab labels & quick button labels for narrow <= 520px
    tabs.forEach((t) => {
      const s = Number(t.dataset.step);
      t.textContent = isNarrow ? STEPS[s].shortTitle : STEPS[s].title;
    });
    const sunBtn = presetBtns.find((b) => b.dataset.preset === '4');
    if (sunBtn) {
      sunBtn.textContent = isNarrow ? '陽光下' : '走到陽光下';
    }

    if (isNarrow) {
      // Stacked 4-row layout in 340px wide viewBox so every text >= 13px on 375px screen
      svgEl.setAttribute('viewBox', '0 0 340 594');

      // Row 1: Room Window Scene (y: 8..188)
      roomWall.setAttribute('x', '8');
      roomWall.setAttribute('y', '8');
      roomWall.setAttribute('width', '324');
      roomWall.setAttribute('height', '180');
      roomDarkOverlay.setAttribute('x', '8');
      roomDarkOverlay.setAttribute('y', '8');
      roomDarkOverlay.setAttribute('width', '324');
      roomDarkOverlay.setAttribute('height', '180');
      roomInner.setAttribute('transform', 'translate(39, 0)');
      lampCord.setAttribute('y1', '8');
      roomSunbeam.setAttribute('points', '50,154 212,154 234,188 28,188');
      childDeskGroup.setAttribute('transform', 'translate(0, -28)');
      roomLabel.setAttribute('x', '170');
      roomLabel.setAttribute('y', '28');

      // Row 2: Close-up Eye (y: 198..378)
      eyeCardRect.setAttribute('x', '8');
      eyeCardRect.setAttribute('y', '198');
      eyeCardRect.setAttribute('width', '324');
      eyeCardRect.setAttribute('height', '180');
      eyeInner.setAttribute('transform', 'translate(-288, 176)');

      irisLine.setAttribute('x1', '124');
      irisLine.setAttribute('y1', '260');
      irisLine.setAttribute('x2', '96');
      irisLine.setAttribute('y2', '234');
      irisDot.setAttribute('cx', '124');
      irisDot.setAttribute('cy', '260');
      irisBox.setAttribute('x', '18');
      irisBox.setAttribute('y', '208');
      irisBox.setAttribute('width', '108');
      irisBox.setAttribute('height', '26');
      irisText.setAttribute('x', '72');
      irisText.setAttribute('y', '226');

      pupilLine.setAttribute('x1', '178');
      pupilLine.setAttribute('y1', '288');
      pupilLine.setAttribute('x2', '232');
      pupilLine.setAttribute('y2', '342');
      pupilDot.setAttribute('cx', '178');
      pupilDot.setAttribute('cy', '288');
      pupilBox.setAttribute('x', '196');
      pupilBox.setAttribute('y', '342');
      pupilBox.setAttribute('width', '124');
      pupilBox.setAttribute('height', '26');
      pupilText.setAttribute('x', '258');
      pupilText.setAttribute('y', '360');

      // Row 3: Cross-Section (y: 388..494)
      crossCardRect.setAttribute('x', '8');
      crossCardRect.setAttribute('y', '388');
      crossCardRect.setAttribute('width', '324');
      crossCardRect.setAttribute('height', '106');
      crossInner.setAttribute('transform', 'translate(-6, 152)');
      crossIrisNote.setAttribute('x', '166');
      crossIrisNote.setAttribute('y', '336');

      // Row 4: Light-In Meter Bar (y: 504..588)
      meterCardRect.setAttribute('x', '8');
      meterCardRect.setAttribute('y', '504');
      meterCardRect.setAttribute('width', '324');
      meterCardRect.setAttribute('height', '84');
      meterTitleText.setAttribute('x', '24');
      meterTitleText.setAttribute('y', '526');
      meterStatusText.setAttribute('x', '316');
      meterStatusText.setAttribute('y', '526');

      meterSegLow.setAttribute('x', '24');
      meterSegLow.setAttribute('y', '538');
      meterSegLow.setAttribute('width', '94');
      meterSegOk.setAttribute('x', '123');
      meterSegOk.setAttribute('y', '538');
      meterSegOk.setAttribute('width', '94');
      meterSegHigh.setAttribute('x', '222');
      meterSegHigh.setAttribute('y', '538');
      meterSegHigh.setAttribute('width', '94');

      meterLblLow.setAttribute('x', '71');
      meterLblLow.setAttribute('y', '576');
      meterLblOk.setAttribute('x', '170');
      meterLblOk.setAttribute('y', '576');
      meterLblHigh.setAttribute('x', '269');
      meterLblHigh.setAttribute('y', '576');
    } else {
      // Wide layout >= 521px
      svgEl.setAttribute('viewBox', '0 0 640 365');

      roomWall.setAttribute('x', '14');
      roomWall.setAttribute('y', '14');
      roomWall.setAttribute('width', '234');
      roomWall.setAttribute('height', '202');
      roomDarkOverlay.setAttribute('x', '14');
      roomDarkOverlay.setAttribute('y', '14');
      roomDarkOverlay.setAttribute('width', '234');
      roomDarkOverlay.setAttribute('height', '202');
      roomInner.setAttribute('transform', '');
      lampCord.setAttribute('y1', '14');
      roomSunbeam.setAttribute('points', '50,154 212,154 236,214 26,214');
      childDeskGroup.setAttribute('transform', '');
      roomLabel.setAttribute('x', '131');
      roomLabel.setAttribute('y', '34');

      eyeCardRect.setAttribute('x', '262');
      eyeCardRect.setAttribute('y', '14');
      eyeCardRect.setAttribute('width', '364');
      eyeCardRect.setAttribute('height', '202');
      eyeInner.setAttribute('transform', '');

      irisLine.setAttribute('x1', '412');
      irisLine.setAttribute('y1', '84');
      irisLine.setAttribute('x2', '346');
      irisLine.setAttribute('y2', '48');
      irisDot.setAttribute('cx', '412');
      irisDot.setAttribute('cy', '84');
      irisBox.setAttribute('x', '272');
      irisBox.setAttribute('y', '26');
      irisBox.setAttribute('width', '112');
      irisBox.setAttribute('height', '28');
      irisText.setAttribute('x', '328');
      irisText.setAttribute('y', '45');

      pupilLine.setAttribute('x1', '466');
      pupilLine.setAttribute('y1', '112');
      pupilLine.setAttribute('x2', '538');
      pupilLine.setAttribute('y2', '176');
      pupilDot.setAttribute('cx', '466');
      pupilDot.setAttribute('cy', '112');
      pupilBox.setAttribute('x', '492');
      pupilBox.setAttribute('y', '168');
      pupilBox.setAttribute('width', '124');
      pupilBox.setAttribute('height', '28');
      pupilText.setAttribute('x', '554');
      pupilText.setAttribute('y', '187');

      crossCardRect.setAttribute('x', '14');
      crossCardRect.setAttribute('y', '226');
      crossCardRect.setAttribute('width', '612');
      crossCardRect.setAttribute('height', '126');
      crossInner.setAttribute('transform', '');
      crossIrisNote.setAttribute('x', '166');
      crossIrisNote.setAttribute('y', '348');

      meterCardRect.setAttribute('x', '374');
      meterCardRect.setAttribute('y', '242');
      meterCardRect.setAttribute('width', '236');
      meterCardRect.setAttribute('height', '96');
      meterTitleText.setAttribute('x', '390');
      meterTitleText.setAttribute('y', '266');
      meterStatusText.setAttribute('x', '594');
      meterStatusText.setAttribute('y', '266');

      meterSegLow.setAttribute('x', '390');
      meterSegLow.setAttribute('y', '280');
      meterSegLow.setAttribute('width', '66');
      meterSegOk.setAttribute('x', '459');
      meterSegOk.setAttribute('y', '280');
      meterSegOk.setAttribute('width', '66');
      meterSegHigh.setAttribute('x', '528');
      meterSegHigh.setAttribute('y', '280');
      meterSegHigh.setAttribute('width', '66');

      meterLblLow.setAttribute('x', '423');
      meterLblLow.setAttribute('y', '320');
      meterLblOk.setAttribute('x', '492');
      meterLblOk.setAttribute('y', '320');
      meterLblHigh.setAttribute('x', '561');
      meterLblHigh.setAttribute('y', '320');
    }
  }

  function playTone(type) {
    if (!ctx || !ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    try {
      const ac = ctx.audio.context;
      if (ac.state === 'suspended') ac.resume();
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      const now = ac.currentTime;
      if (type === 'click') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(680, now + 0.06);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(now);
        osc.stop(now + 0.075);
      } else if (type === 'done') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.09);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch (_) {}
  }

  function updateMuteIcon() {
    if (!muteBtn) return;
    const on = ctx && ctx.audio ? ctx.audio.enabled : true;
    muteBtn.textContent = on ? '🔊' : '🔇';
  }

  function getLightInCode() {
    const flux = LIGHT_INTENSITY[light] * pupilArea(pupil);
    if (flux < 78) return 'low';
    if (flux > 125) return 'high';
    return 'ok';
  }

  function addMark(label) {
    if (marks[marks.length - 1] === label) return;
    marks.push(label);
    if (marks.length > 6) marks.shift();
    renderMarks();
  }

  function renderMarks() {
    if (!marks.length) {
      historyEl.classList.add('is-hidden');
      historyEl.innerHTML = '';
      return;
    }
    historyEl.classList.remove('is-hidden');
    historyEl.innerHTML = marks.map((m) => `<span class="mark-pill">${m}</span>`).join('');
  }

  function setLightValue(val, fromUser = false) {
    const clamped = Math.max(0, Math.min(4, Math.round(Number(val))));
    if (clamped !== light) {
      const prev = light;
      light = clamped;
      onoLabel = light > prev ? '縮！' : '放！';
      onoTimer = 750;
      playTone('click');
      if (fromUser && (phase === 'act' || phase === 'done')) {
        addMark(`${LIGHT_NAMES[light]}：瞳孔${light > prev ? '變小' : '變大'}`);
        demoActive = true;
        demoTimer = 700;
      }
    } else if (fromUser && step === 3 && phase === 'act') {
      // Even if clicking the current brightness button in Step 3, reveal the result card
      onoLabel = '自動！';
      onoTimer = 650;
      playTone('click');
      addMark(`${LIGHT_NAMES[light]}：虹膜自動控制`);
      demoActive = true;
      demoTimer = 500;
    }
    syncLightControls();
  }

  function syncLightControls() {
    sliderEl.value = String(light);
    lightNameEl.textContent = LIGHT_NAMES[light];
    tickEls.forEach((el) => {
      el.classList.toggle('is-cur', Number(el.dataset.tick) === light);
    });
    presetBtns.forEach((btn) => {
      btn.classList.toggle('is-on', Number(btn.dataset.preset) === light);
    });
    roomLabel.textContent = `房間：${LIGHT_NAMES[light]}`;
  }

  function renderUI() {
    const cfg = STEPS[step];
    tabs.forEach((t) => {
      t.classList.toggle('is-active', Number(t.dataset.step) === step);
    });

    prevBtn.disabled = step === 1;
    nextBtn.disabled = step === 3;

    const locked = phase === 'guess';
    lightBar.classList.toggle('is-locked', locked);
    sliderEl.disabled = locked;
    presetBtns.forEach((b) => { b.disabled = locked; });

    // Before guessing: control card hides operation buttons (including 示範); nav stays visible
    ctrlTop.classList.toggle('is-hidden', locked);

    if (phase === 'guess') {
      phaseBadge.textContent = '① 先猜一猜';
      msgMain.textContent = cfg.question;
      msgSub.classList.add('is-hidden');
      msgQuote.classList.add('is-hidden');
      choicesEl.classList.remove('is-hidden');
      choicesEl.innerHTML = cfg.choices
        .map((c, idx) => `<button type="button" class="ck-ui-choice${selectedChoice === idx ? ' is-selected' : ''}" data-choice="${idx}">${c}</button>`)
        .join('');
    } else if (phase === 'act') {
      phaseBadge.textContent = '② 動手看變化';
      msgMain.textContent = cfg.actPrompt;
      msgSub.classList.add('is-hidden');
      msgQuote.classList.add('is-hidden');
      choicesEl.classList.add('is-hidden');
      demoBtn.classList.remove('is-hidden');
      retryBtn.classList.add('is-hidden');
    } else {
      phaseBadge.textContent = '③ 看結果';
      const right = selectedChoice === cfg.answer;
      const prefix = selectedChoice === null
        ? '觀察完成！'
        : (right ? `猜對了，就是「${cfg.choices[cfg.answer]}」！` : `其實是「${cfg.choices[cfg.answer]}」喔！`);
      msgMain.textContent = `${prefix}${cfg.resultLine}`;
      if (step === 3) {
        msgSub.textContent = '你沒有想，它就自己動了！';
        msgSub.classList.remove('is-hidden');
      } else {
        msgSub.classList.add('is-hidden');
      }
      msgQuote.textContent = cfg.quote;
      msgQuote.classList.remove('is-hidden');
      choicesEl.classList.add('is-hidden');
      demoBtn.classList.remove('is-hidden');
      retryBtn.classList.remove('is-hidden');
    }
    syncLightControls();
  }

  function renderVisuals() {
    // 1. Room scene lighting based on light (0..4)
    const skyColors = ['#0f1c38', '#223a63', '#8fd3ff', '#bae6fd', '#f0f9ff'];
    const hillColors = ['#182b49', '#31526e', '#7bc47f', '#8ce99a', '#a9e34b'];
    const darkOpacities = [0.62, 0.34, 0.04, 0.0, 0.0];
    const beamOpacities = [0.0, 0.08, 0.36, 0.62, 0.88];

    winSky.setAttribute('fill', skyColors[light]);
    winHill.setAttribute('fill', hillColors[light]);
    roomDarkOverlay.setAttribute('opacity', String(darkOpacities[light]));
    roomSunbeam.setAttribute('opacity', String(beamOpacities[light]));
    sunGroup.setAttribute('opacity', light >= 2 ? (light === 2 ? '0.65' : '1') : '0');
    moonGroup.setAttribute('opacity', light <= 1 ? '1' : '0');
    lampBulb.setAttribute('fill', light === 0 ? '#5e7376' : '#ffe066');
    roomLabel.setAttribute('fill', light <= 1 ? '#ffffff' : '#1f3436');

    // Subtle breathing: drifting clouds & periodic blinking
    const cloudShift = Math.sin(clockMs * 0.0007) * 14;
    cloudsGroup.setAttribute('transform', `translate(${cloudShift.toFixed(1)}, 0)`);
    cloudsGroup.setAttribute('opacity', light >= 2 ? '0.9' : '0.15');

    const blinkCycle = clockMs % 4200;
    const isBlinking = blinkCycle > 4020;
    kidEye.setAttribute('ry', isBlinking ? '0.4' : '2.8');

    // 2. Close-up Eye Pupil radius (range 11px to 44px)
    const frontR = 11 + pupil * 33;
    frontPupil.setAttribute('r', frontR.toFixed(2));

    // Onomatopoeia popup
    const onoCx = isNarrow ? 284 : 568;
    const onoCy = isNarrow ? 222 : 41;
    onoPopup.querySelector('rect').setAttribute('x', String(onoCx - 42));
    onoPopup.querySelector('rect').setAttribute('y', String(onoCy - 17));
    onoText.setAttribute('x', String(onoCx));
    onoText.setAttribute('y', String(onoCy + 5));

    if (onoTimer > 0) {
      const scale = 0.9 + 0.18 * Math.sin(Math.min(1, onoTimer / 750) * Math.PI);
      const op = Math.min(1, onoTimer / 220);
      onoText.textContent = onoLabel;
      onoPopup.setAttribute('opacity', op.toFixed(2));
      onoPopup.setAttribute('transform', `translate(${onoCx},${onoCy}) scale(${scale.toFixed(2)}) translate(${-onoCx},${-onoCy})`);
    } else {
      onoPopup.setAttribute('opacity', '0');
    }

    // 3. Cross-section aperture & light beam
    const halfGap = 5 + pupil * 19; // 5px to 24px
    const topY = 296 - halfGap;
    const botY = 296 + halfGap;
    irisTop.setAttribute('y', '256');
    irisTop.setAttribute('height', Math.max(4, topY - 256).toFixed(1));
    irisBot.setAttribute('y', botY.toFixed(1));
    irisBot.setAttribute('height', Math.max(4, 336 - botY).toFixed(1));

    const beamSpread = halfGap * 1.45;
    const backTop = (296 - beamSpread).toFixed(1);
    const backBot = (296 + beamSpread).toFixed(1);
    const arrowOpacity = 0.35 + light * 0.16;
    incomingArrows.setAttribute('opacity', arrowOpacity.toFixed(2));
    crossBeam.setAttribute('opacity', arrowOpacity.toFixed(2));
    crossBeam.setAttribute(
      'points',
      `142,${topY.toFixed(1)} 166,${topY.toFixed(1)} 270,${backTop} 270,${backBot} 166,${botY.toFixed(1)} 142,${botY.toFixed(1)}`
    );

    // Flowing photons inside beam
    const tFlow = (clockMs * 0.06) % 100;
    const xA = 166 + (tFlow / 100) * 96;
    const xB = 166 + (((tFlow + 50) % 100) / 100) * 96;
    const spreadA = halfGap * 0.55;
    dot1.setAttribute('cx', xA.toFixed(1));
    dot1.setAttribute('cy', '296');
    dot2.setAttribute('cx', xB.toFixed(1));
    dot2.setAttribute('cy', (296 - spreadA).toFixed(1));
    dot3.setAttribute('cx', xB.toFixed(1));
    dot3.setAttribute('cy', (296 + spreadA).toFixed(1));
    dot4.setAttribute('cx', (166 + (((tFlow + 25) % 100) / 100) * 96).toFixed(1));
    dot4.setAttribute('cy', '296');

    // 4. Light-in meter bar
    const flux = LIGHT_INTENSITY[light] * pupilArea(pupil);
    const status = getLightInCode();
    const minX = isNarrow ? 38 : 402;
    const midX = isNarrow ? 170 : 492;
    const maxX = isNarrow ? 302 : 584;
    const needleY = isNarrow ? 547 : 289;

    let needleX = midX;
    if (flux < 100) {
      const ratio = Math.max(0, Math.min(1, (flux - 20) / 80));
      needleX = minX + ratio * (midX - minX);
    } else {
      const ratio = Math.max(0, Math.min(1, (flux - 100) / 160));
      needleX = midX + ratio * (maxX - midX);
    }
    meterNeedle.setAttribute('transform', `translate(${needleX.toFixed(1)}, ${needleY})`);

    if (status === 'low') {
      meterStatusText.textContent = '太少';
      meterStatusText.setAttribute('fill', '#5e7376');
    } else if (status === 'high') {
      meterStatusText.textContent = '太多';
      meterStatusText.setAttribute('fill', '#b03a2e');
    } else {
      meterStatusText.textContent = '剛好';
      meterStatusText.setAttribute('fill', '#1f555c');
    }
  }

  function triggerDemo() {
    const cfg = STEPS[step];
    if (phase === 'guess') {
      selectedChoice = cfg.answer;
      phase = 'act';
    }
    light = cfg.demoFrom;
    pupil = TARGET_PUPILS[cfg.demoFrom];
    syncLightControls();
    renderVisuals();

    demoActive = true;
    demoTimer = 1150;
    setTimeout(() => {
      setLightValue(cfg.demoTo, false);
      addMark(`${cfg.title.slice(2)}：${LIGHT_NAMES[cfg.demoFrom]} → ${LIGHT_NAMES[cfg.demoTo]}`);
    }, 180);
    renderUI();
  }

  function goToStep(n) {
    const nextStep = Math.max(1, Math.min(3, Math.round(Number(n))));
    step = nextStep;
    phase = 'guess';
    selectedChoice = null;
    demoActive = false;
    demoTimer = 0;
    const cfg = STEPS[step];
    light = cfg.initLight;
    pupil = TARGET_PUPILS[light];
    renderUI();
    renderVisuals();
  }

  function retryStep() {
    phase = 'guess';
    selectedChoice = null;
    demoActive = false;
    demoTimer = 0;
    const cfg = STEPS[step];
    light = cfg.initLight;
    pupil = TARGET_PUPILS[light];
    playTone('click');
    renderUI();
    renderVisuals();
  }

  function reset() {
    marks = [];
    renderMarks();
    goToStep(1);
  }

  let ro = null;
  function destroy() {
    demoActive = false;
    if (ro) {
      ro.disconnect();
      ro = null;
    }
  }

  const opts = ctx && ctx.signal ? { signal: ctx.signal } : undefined;

  if (typeof ResizeObserver !== 'undefined' && labEl) {
    ro = new ResizeObserver(() => {
      applyResponsiveLayout();
      renderVisuals();
    });
    ro.observe(labEl);
  }
  window.addEventListener('resize', () => {
    applyResponsiveLayout();
    renderVisuals();
  }, opts);

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      playTone('click');
      goToStep(Number(tab.dataset.step));
    }, opts);
  });

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      if (ctx && ctx.audio && typeof ctx.audio.setEnabled === 'function') {
        ctx.audio.setEnabled(!ctx.audio.enabled);
        updateMuteIcon();
        playTone('click');
      }
    }, opts);
  }

  choicesEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-choice]');
    if (!btn || phase !== 'guess') return;
    selectedChoice = Number(btn.dataset.choice);
    phase = 'act';
    playTone('click');
    renderUI();
  }, opts);

  sliderEl.addEventListener('input', (e) => {
    if (phase === 'guess') return;
    setLightValue(e.target.value, true);
  }, opts);

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (phase === 'guess') return;
      setLightValue(btn.dataset.preset, true);
    }, opts);
  });

  demoBtn.addEventListener('click', () => {
    triggerDemo();
  }, opts);

  retryBtn.addEventListener('click', () => {
    retryStep();
  }, opts);

  prevBtn.addEventListener('click', () => {
    if (step > 1) {
      playTone('click');
      goToStep(step - 1);
    }
  }, opts);

  nextBtn.addEventListener('click', () => {
    if (step < 3) {
      playTone('click');
      goToStep(step + 1);
    }
  }, opts);

  // Pointer drag on SVG horizontally adjusts light brightness in act/done phase
  let dragging = false;
  let dragStartX = 0;
  let dragStartLight = 2;
  svgEl.addEventListener('pointerdown', (e) => {
    if (phase === 'guess') return;
    dragging = true;
    dragStartX = e.clientX;
    dragStartLight = light;
    svgEl.setPointerCapture(e.pointerId);
  }, opts);

  svgEl.addEventListener('pointermove', (e) => {
    if (!dragging || phase === 'guess') return;
    const dx = e.clientX - dragStartX;
    const deltaSteps = Math.round(dx / 45);
    setLightValue(dragStartLight + deltaSteps, true);
  }, opts);

  svgEl.addEventListener('pointerup', (e) => {
    if (!dragging) return;
    dragging = false;
    if (svgEl.hasPointerCapture(e.pointerId)) {
      svgEl.releasePointerCapture(e.pointerId);
    }
  }, opts);

  // Keyboard controls: Left/Right adjust light, Space = demo, R = reset
  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      if (phase !== 'guess') {
        e.preventDefault();
        setLightValue(light - 1, true);
      }
    } else if (e.key === 'ArrowRight') {
      if (phase !== 'guess') {
        e.preventDefault();
        setLightValue(light + 1, true);
      }
    } else if (e.key === ' ' || e.code === 'Space') {
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
      e.preventDefault();
      triggerDemo();
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      reset();
    }
  }, opts);

  // Animation loop via ctx.onTick
  if (ctx && typeof ctx.onTick === 'function') {
    ctx.onTick((dt) => {
      const stepDt = dt || 16.67;
      clockMs += stepDt;

      // Smooth exponential approach with ~0.6s response time constant
      const target = TARGET_PUPILS[light];
      const alpha = 1 - Math.exp(-stepDt / TAU_MS);
      pupil += (target - pupil) * alpha;
      if (Math.abs(target - pupil) < 0.0005) {
        pupil = target;
      }

      if (onoTimer > 0) {
        onoTimer = Math.max(0, onoTimer - stepDt);
      }

      if (demoActive) {
        demoTimer -= stepDt;
        if (demoTimer <= 0 && Math.abs(target - pupil) < 0.02) {
          demoActive = false;
          if (phase === 'act') {
            phase = 'done';
            playTone('done');
            renderUI();
          }
        }
      }

      renderVisuals();
    });
  }

  // Poster mode support
  if (ctx && ctx.shot === 'poster') {
    step = 1;
    phase = 'done';
    selectedChoice = 1;
    light = 4;
    pupil = TARGET_PUPILS[4];
    marks = ['走到陽光下：暗 → 很亮'];
    renderMarks();
  }

  applyResponsiveLayout();
  updateMuteIcon();
  renderUI();
  renderVisuals();

  // Testing hook
  (window.__labs ||= {})['L2_pupil'] = {
    setStep(n) {
      goToStep(n);
    },
    setParam(key, value) {
      if (key === 'light') {
        setLightValue(value, false);
      } else if (key === 'phase') {
        phase = value;
        renderUI();
      } else if (key === 'guess') {
        selectedChoice = Number(value);
        phase = 'act';
        renderUI();
      }
    },
    run() {
      triggerDemo();
    },
    state() {
      return {
        step,
        phase,
        light,
        pupil: Number(pupil.toFixed(4)),
        lightIn: getLightInCode()
      };
    }
  };

  return { reset, destroy };
}
