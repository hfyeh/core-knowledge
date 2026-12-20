export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--bd:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--pri:#1f555c;--pri-lt:#e6f5f7;--acc:#f2a28a;--ok:#2e8b57;--ok-lt:#e8f7ee;--warn:#d97706;--r:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--bd);border-radius:var(--r);padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:10px;overflow-x:hidden;user-select:none;-webkit-user-select:none}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px}.ck-ui-tabs{display:flex;flex:1 1 auto;gap:6px;min-width:0}.ck-ui-tab{flex:1 1 0;min-width:0;white-space:nowrap;padding:8px 6px;min-height:44px}.ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;min-height:290px;border-radius:var(--r);border:2px solid var(--bd);overflow:hidden;background:linear-gradient(180deg,#b8e7f5 0%,#e4f7fc 52%,#a8dc82 52%,#7ec258 100%);touch-action:manipulation}.lab-cloud{position:absolute;top:14px;pointer-events:none;opacity:0.92;animation:lab-drift 22s linear infinite}.lab-cloud.c2{top:34px;animation-duration:30s;animation-delay:-11s;opacity:0.78}@keyframes lab-drift{0%{transform:translateX(-80px)}100%{transform:translateX(820px)}}.lab-sun{position:absolute;top:10px;right:16px;width:48px;height:48px;pointer-events:none;animation:lab-pulse 4s ease-in-out infinite}@keyframes lab-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}.lab-hills{position:absolute;left:0;right:0;bottom:40%;height:56px;pointer-events:none}.lab-scene{position:relative;z-index:2;width:100%;min-height:290px;display:none;flex-direction:column;padding:12px;gap:10px}.lab-scene.is-active{display:flex}.s1-wrap{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:6px;padding-bottom:10px;position:relative}.s1-actor{display:flex;align-items:flex-end;justify-content:center;gap:16px;position:relative}.s1-rabbit{width:150px;height:150px;transform-origin:bottom center;animation:lab-breathe 2.8s ease-in-out infinite}.s1-rabbit.is-eating{animation:lab-chomp 0.36s ease-in-out 5}@keyframes lab-breathe{0%,100%{transform:translateY(0) scaleY(1)}50%{transform:translateY(-3px) scaleY(1.02)}}@keyframes lab-chomp{0%,100%{transform:translateY(0) rotate(0deg) scale(1)}50%{transform:translateY(-8px) rotate(-4deg) scale(1.06)}}.s1-food{width:96px;height:96px;transition:transform 0.6s ease,opacity 0.6s ease;transform-origin:left center}.s1-food.is-eaten{transform:translateX(-68px) scale(0.15) rotate(-25deg);opacity:0}.s1-grass-patch{display:flex;gap:24px;opacity:0.9}.s2-cards{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;align-items:stretch;min-height:104px}.s2-card{background:var(--card);border:2.5px solid var(--bd);border-radius:12px;padding:6px 4px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:grab;touch-action:none;box-shadow:0 3px 8px rgba(31,52,54,0.12);position:relative;transition:transform 0.18s ease,border-color 0.18s ease,opacity 0.25s ease;min-height:88px}.s2-card:active{cursor:grabbing}.s2-card.is-selected{border-color:var(--pri);background:var(--pri-lt);transform:translateY(-4px) scale(1.04);box-shadow:0 6px 14px rgba(31,85,92,0.22)}.s2-card.is-placed{opacity:0.16;pointer-events:none;transform:scale(0.86)}.s2-card.is-wrong{border-color:var(--acc);animation:lab-shake 0.45s ease}@keyframes lab-shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px) rotate(-4deg)}40%{transform:translateX(7px) rotate(4deg)}60%{transform:translateX(-5px) rotate(-2deg)}80%{transform:translateX(5px) rotate(2deg)}}.s2-card-animal{width:50px;height:50px;display:flex;align-items:center;justify-content:center}.s2-card-food{position:absolute;top:3px;right:3px;width:28px;height:28px;border-radius:50%;background:#fff8e7;border:1.5px solid #f0d399;display:flex;align-items:center;justify-content:center;transition:transform 0.25s ease}.s2-card-food.is-hint{animation:lab-hint 0.9s ease 2;z-index:5}@keyframes lab-hint{0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(242,162,138,0.8)}50%{transform:scale(1.55);box-shadow:0 0 0 8px rgba(242,162,138,0)}}.s2-card-name{font-size:16px;font-weight:700;line-height:1.1}.s2-baskets{margin-top:auto;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;align-items:end}.s2-basket{border-radius:14px 14px 18px 18px;border:3px solid #8a5e3b;background:linear-gradient(180deg,#f3d6b0 0%,#dfb078 100%);padding:8px 6px 8px;display:flex;flex-direction:column;align-items:center;gap:4px;min-height:120px;cursor:pointer;box-shadow:inset 0 6px 10px rgba(255,255,255,0.35),0 4px 10px rgba(31,52,54,0.18);transition:transform 0.18s ease,box-shadow 0.18s ease,border-color 0.18s ease;position:relative}.s2-basket[data-type=\"plant\"]{border-color:#2e7d32;background:linear-gradient(180deg,#dff5d8 0%,#b3e2a7 100%)}.s2-basket[data-type=\"animal\"]{border-color:#c25b42;background:linear-gradient(180deg,#ffe5dc 0%,#f7bda9 100%)}.s2-basket[data-type=\"both\"]{border-color:#1f555c;background:linear-gradient(180deg,#dff3f6 0%,#b0dce3 100%)}.s2-basket.is-over{transform:scale(1.05) translateY(-4px);box-shadow:0 8px 18px rgba(31,85,92,0.28)}.s2-basket.is-yay{animation:lab-pop 0.4s ease}@keyframes lab-pop{0%{transform:scale(1)}50%{transform:scale(1.08)}100%{transform:scale(1)}}.s2-basket-icons{display:flex;align-items:center;justify-content:center;gap:4px;height:30px}.s2-basket-label{font-size:16px;font-weight:800;color:var(--ink);white-space:nowrap}.s2-basket-slot{display:flex;flex-wrap:wrap;justify-content:center;gap:4px;min-height:34px;width:100%}.s2-chip{display:inline-flex;align-items:center;gap:2px;background:rgba(255,255,255,0.92);border-radius:999px;padding:2px 6px;font-size:13px;font-weight:700;border:1.5px solid rgba(31,52,54,0.15);animation:lab-pop 0.35s ease}.s2-drag-ghost{position:fixed;z-index:9999;pointer-events:none;width:82px;height:88px;background:var(--card);border:3px solid var(--pri);border-radius:12px;box-shadow:0 10px 24px rgba(0,0,0,0.22);display:flex;flex-direction:column;align-items:center;justify-content:center;transform:translate(-50%,-50%) scale(1.08)}.s3-top{display:flex;align-items:center;justify-content:center;gap:18px;flex-wrap:wrap}.s3-kid{width:112px;height:112px;flex:0 0 auto;animation:lab-breathe 3s ease-in-out infinite}.s3-plate-wrap{position:relative;width:210px;min-height:122px;background:radial-gradient(circle at 50% 45%,#ffffff 60%,#e7eef0 100%);border:6px solid #d5e3e6;border-radius:999px;box-shadow:inset 0 4px 10px rgba(0,0,0,0.08),0 6px 14px rgba(31,52,54,0.16);display:flex;flex-wrap:wrap;align-items:center;justify-content:center;align-content:center;gap:6px;padding:12px 16px}.s3-plate-empty{font-size:16px;color:var(--muted);font-weight:700}.s3-plate-item{position:relative;display:flex;flex-direction:column;align-items:center;background:#f8fbfb;border:1.5px solid var(--bd);border-radius:12px;padding:4px 6px;cursor:pointer;animation:lab-pop 0.3s ease}.s3-plate-item .s3-src-badge{position:absolute;top:-7px;right:-7px;width:24px;height:24px;border-radius:50%;background:#ffffff;border:2px solid var(--bd);display:flex;align-items:center;justify-content:center;box-shadow:0 2px 4px rgba(0,0,0,0.12)}.s3-plate-item.src-plant .s3-src-badge{border-color:#2e7d32;background:#e8f7ee}.s3-plate-item.src-animal .s3-src-badge{border-color:#c25b42;background:#ffeae3}.s3-tray{margin-top:auto;background:rgba(255,255,255,0.92);border:2px solid var(--bd);border-radius:14px;padding:8px;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}.s3-food-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 2px;min-height:68px;border-radius:12px;border:2px solid var(--bd);background:#ffffff;cursor:pointer;transition:transform 0.15s ease,border-color 0.15s ease,opacity 0.15s ease}.s3-food-btn:hover{transform:translateY(-2px);border-color:var(--pri)}.s3-food-btn.is-on{border-color:var(--ok);background:var(--ok-lt);opacity:0.72}.s3-food-name{font-size:14px;font-weight:700;color:var(--ink)}.lab-fx{position:absolute;inset:0;pointer-events:none;z-index:20;overflow:hidden}.lab-ono{position:absolute;font-size:28px;font-weight:900;color:#e85d04;text-shadow:0 2px 0 #fff,0 -2px 0 #fff,2px 0 0 #fff,-2px 0 0 #fff;animation:lab-ono-pop 0.95s ease forwards;white-space:nowrap}@keyframes lab-ono-pop{0%{transform:translate(-50%,-50%) scale(0.4) rotate(-8deg);opacity:0}25%{transform:translate(-50%,-85%) scale(1.18) rotate(4deg);opacity:1}100%{transform:translate(-50%,-140%) scale(0.95) rotate(0deg);opacity:0}}.lab-spark{position:absolute;width:10px;height:10px;border-radius:50%;animation:lab-spark-fly 0.7s ease-out forwards}@keyframes lab-spark-fly{0%{transform:translate(0,0) scale(1);opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(0.2);opacity:0}}.lab-bottom{display:grid;grid-template-columns:1.35fr 1fr;gap:10px;align-items:stretch}.lab-card{background:var(--card);border:1px solid var(--bd);border-radius:var(--r);padding:14px;display:flex;flex-direction:column;gap:10px;min-width:0}.lab-q{font-size:24px;font-weight:800;line-height:1.3;margin:0;color:var(--ink)}.lab-choices{display:flex;gap:10px;flex-wrap:wrap}.ck-ui-choice{flex:1 1 110px;min-height:54px;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:8px 12px}.lab-res{font-size:22px;font-weight:800;color:var(--ok);margin:0;line-height:1.35}.lab-res.is-warn{color:var(--warn)}.lab-quote{font-size:18px;font-weight:700;color:var(--pri);background:var(--pri-lt);border-left:4px solid var(--pri);border-radius:6px;padding:8px 10px;margin:0;line-height:1.35}.lab-ops{display:flex;flex-direction:column;gap:8px}.ck-ui-op,.ck-ui-sec{width:100%;min-height:52px;padding:8px 12px}.ck-ui-nav{margin-top:auto;display:flex;gap:8px}.ck-ui-prev,.ck-ui-next{flex:1 1 0;min-height:52px;padding:8px 10px;white-space:nowrap}.lab-hidden{display:none !important}@media (max-width:559px){.lab-bottom{grid-template-columns:1fr}.s2-cards{grid-template-columns:repeat(3,minmax(0,1fr))}.s2-basket-label{font-size:14px}.s2-card-name{font-size:14px}.s3-tray{grid-template-columns:repeat(3,minmax(0,1fr))}.lab-q{font-size:22px}}@media (max-width:520px){.ck-ui-tab{font-size:12px;padding:6px 4px}.s2-baskets{gap:4px}.s2-basket{padding:6px 3px;min-height:112px}.s2-basket-label{font-size:13px}}@media (prefers-reduced-motion:reduce){.lab-cloud,.lab-sun,.s1-rabbit,.s3-kid{animation:none !important}.lab-spark,.lab-ono{animation-duration:0.01s !important}}";
export const html = "<div class=\"lab\" role=\"region\" aria-label=\"動物吃什麼互動實驗\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" data-step=\"1\">① 看看牠</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"2\">② 分一分</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"3\">③ 你呢？</button></div><button type=\"button\" class=\"ck-ui-icon\" data-act=\"mute\" aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"lab-stage\" tabindex=\"0\" aria-label=\"實驗場景\"><svg class=\"lab-sun\" viewBox=\"0 0 64 64\" aria-hidden=\"true\"><circle cx=\"32\" cy=\"32\" r=\"16\" fill=\"#ffd94a\"/><g stroke=\"#ffc400\" stroke-width=\"4\" stroke-linecap=\"round\"><line x1=\"32\" y1=\"5\" x2=\"32\" y2=\"11\"/><line x1=\"32\" y1=\"53\" x2=\"32\" y2=\"59\"/><line x1=\"5\" y1=\"32\" x2=\"11\" y2=\"32\"/><line x1=\"53\" y1=\"32\" x2=\"59\" y2=\"32\"/><line x1=\"13\" y1=\"13\" x2=\"17\" y2=\"17\"/><line x1=\"47\" y1=\"47\" x2=\"51\" y2=\"51\"/><line x1=\"51\" y1=\"13\" x2=\"47\" y2=\"17\"/><line x1=\"17\" y1=\"47\" x2=\"13\" y2=\"51\"/></g></svg><svg class=\"lab-cloud\" width=\"90\" height=\"44\" viewBox=\"0 0 90 44\" aria-hidden=\"true\"><path d=\"M18 36h54a12 12 0 0 0 2-24 17 17 0 0 0-32-4 13 13 0 0 0-24 8 10 10 0 0 0 0 20z\" fill=\"#fff\"/></svg><svg class=\"lab-cloud c2\" width=\"76\" height=\"38\" viewBox=\"0 0 90 44\" aria-hidden=\"true\"><path d=\"M18 36h54a12 12 0 0 0 2-24 17 17 0 0 0-32-4 13 13 0 0 0-24 8 10 10 0 0 0 0 20z\" fill=\"#fff\"/></svg><svg class=\"lab-hills\" viewBox=\"0 0 800 80\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path d=\"M0 80 Q180 10 380 55 T800 40 L800 80 Z\" fill=\"#98d66b\"/></svg><div class=\"lab-scene is-active\" data-scene=\"1\"><div class=\"s1-wrap\"><div class=\"s1-actor\"><div class=\"s1-rabbit\" data-el=\"rabbit\" aria-label=\"兔子\"></div><div class=\"s1-food\" data-el=\"carrot\" aria-label=\"胡蘿蔔\"></div></div><div class=\"s1-grass-patch\" data-el=\"grass\" aria-hidden=\"true\"></div></div></div><div class=\"lab-scene\" data-scene=\"2\"><div class=\"s2-cards\" data-el=\"cards\"></div><div class=\"s2-baskets\" data-el=\"baskets\"></div></div><div class=\"lab-scene\" data-scene=\"3\"><div class=\"s3-top\"><div class=\"s3-kid\" data-el=\"kid\" aria-label=\"小朋友\"></div><div class=\"s3-plate-wrap\" data-el=\"plate\" aria-label=\"盤子\"></div></div><div class=\"s3-tray\" data-el=\"tray\" aria-label=\"食物托盤\"></div></div><div class=\"lab-fx\" data-el=\"fx\" aria-hidden=\"true\"></div></div><div class=\"lab-bottom\"><div class=\"lab-card\" data-el=\"msgCard\"><p class=\"lab-q\" data-el=\"question\"></p><div class=\"lab-choices\" data-el=\"choices\"></div><p class=\"lab-res lab-hidden\" data-el=\"result\"></p><p class=\"lab-quote lab-hidden\" data-el=\"quote\"></p></div><div class=\"lab-card\"><div class=\"lab-ops\" data-el=\"ops\"></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-act=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-act=\"next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const $ = (sel) => root.querySelector(sel);
  const stage = $('.lab-stage');
  const fxLayer = $('[data-el="fx"]');
  const msgQ = $('[data-el="question"]');
  const msgChoices = $('[data-el="choices"]');
  const msgRes = $('[data-el="result"]');
  const msgQuote = $('[data-el="quote"]');
  const opsBox = $('[data-el="ops"]');
  const btnPrev = $('[data-act="prev"]');
  const btnNext = $('[data-act="next"]');
  const btnMute = $('[data-act="mute"]');
  const tabs = [...root.querySelectorAll('.ck-ui-tab')];
  const scenes = [...root.querySelectorAll('.lab-scene')];
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const SVG = {
    leaf: '<svg viewBox="0 0 36 36" width="24" height="24"><path d="M6 30C6 14 16 6 30 6c0 14-8 24-24 24z" fill="#4caf50" stroke="#2e7d32" stroke-width="2"/><path d="M8 28L24 12" stroke="#1b5e20" stroke-width="2" stroke-linecap="round"/></svg>',
    fish: '<svg viewBox="0 0 36 36" width="24" height="24"><path d="M27 18c0 5-6 9-12 9s-10-4-10-9 4-9 10-9 12 4 12 9z" fill="#5da9e9" stroke="#2b6cb0" stroke-width="2"/><path d="M26 18l7-6v12z" fill="#4299e1" stroke="#2b6cb0" stroke-width="2"/><circle cx="11" cy="16" r="2" fill="#1f3436"/></svg>',
    meat: '<svg viewBox="0 0 36 36" width="22" height="22"><ellipse cx="18" cy="18" rx="13" ry="10" fill="#e06d53" stroke="#9e3b24" stroke-width="2"/><ellipse cx="15" cy="18" rx="5" ry="4" fill="#fde2d8"/><circle cx="15" cy="18" r="2.2" fill="#fff"/></svg>',
    grass: '<svg viewBox="0 0 36 36" width="22" height="22"><path d="M10 30c-1-10-3-16-6-20 4 3 7 8 9 14 1-10 3-17 5-21 1 8 1 14 1 21 3-8 7-13 12-16-3 7-5 14-6 22z" fill="#4caf50" stroke="#2e7d32" stroke-width="1.5"/></svg>',
    berries: '<svg viewBox="0 0 36 36" width="22" height="22"><circle cx="11" cy="21" r="6" fill="#d946ef" stroke="#86198f" stroke-width="1.5"/><circle cx="21" cy="23" r="6" fill="#e11d48" stroke="#9f1239" stroke-width="1.5"/><circle cx="16" cy="13" r="5.5" fill="#9333ea" stroke="#581c87" stroke-width="1.5"/></svg>',
    fly: '<svg viewBox="0 0 36 36" width="22" height="22"><ellipse cx="13" cy="14" rx="7" ry="4" fill="#e0f2fe" stroke="#64748b" stroke-width="1.5" transform="rotate(-20 13 14)"/><ellipse cx="23" cy="14" rx="7" ry="4" fill="#e0f2fe" stroke="#64748b" stroke-width="1.5" transform="rotate(20 23 14)"/><ellipse cx="18" cy="21" rx="5" ry="7" fill="#334155"/><circle cx="16" cy="15" r="1.5" fill="#ef4444"/><circle cx="20" cy="15" r="1.5" fill="#ef4444"/></svg>',
    carrot: '<svg viewBox="0 0 80 80" width="80" height="80"><path d="M26 24c-4-10 2-18 8-12 2-10 12-8 10 2 8-4 14 4 4 12z" fill="#4caf50" stroke="#2e7d32" stroke-width="3"/><path d="M24 28c14-12 36-4 32 10L34 72c-4 6-14 2-14-6z" fill="#ff8c2b" stroke="#c85a00" stroke-width="3"/><path d="M26 42h12M30 54h10" stroke="#ffd2a6" stroke-width="3" stroke-linecap="round"/></svg>',
    rabbit: '<svg viewBox="0 0 120 120" width="136" height="136"><ellipse cx="44" cy="26" rx="10" ry="24" fill="#fff" stroke="#7c8b8e" stroke-width="3" transform="rotate(-10 44 26)"/><ellipse cx="44" cy="27" rx="5" ry="15" fill="#f9c2cb" transform="rotate(-10 44 27)"/><ellipse cx="76" cy="26" rx="10" ry="24" fill="#fff" stroke="#7c8b8e" stroke-width="3" transform="rotate(10 76 26)"/><ellipse cx="76" cy="27" rx="5" ry="15" fill="#f9c2cb" transform="rotate(10 76 27)"/><ellipse cx="60" cy="86" rx="34" ry="26" fill="#fff" stroke="#7c8b8e" stroke-width="3"/><circle cx="60" cy="58" r="26" fill="#fff" stroke="#7c8b8e" stroke-width="3"/><circle cx="50" cy="54" r="4" fill="#1f3436"/><circle cx="70" cy="54" r="4" fill="#1f3436"/><circle cx="51" cy="53" r="1.4" fill="#fff"/><circle cx="71" cy="53" r="1.4" fill="#fff"/><circle cx="42" cy="64" r="5" fill="#fbcfe8"/><circle cx="78" cy="64" r="5" fill="#fbcfe8"/><path d="M56 62l4 4 4-4" fill="#f28482" stroke="#b95c5c" stroke-width="2" stroke-linejoin="round"/><path d="M53 70q7 6 14 0" fill="none" stroke="#1f3436" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="40" cy="108" rx="12" ry="6" fill="#fff" stroke="#7c8b8e" stroke-width="3"/><ellipse cx="80" cy="108" rx="12" ry="6" fill="#fff" stroke="#7c8b8e" stroke-width="3"/></svg>',
    cow: '<svg viewBox="0 0 60 60" width="46" height="46"><ellipse cx="30" cy="34" rx="21" ry="18" fill="#fff" stroke="#5d4037" stroke-width="2.5"/><path d="M12 20c-6-2-8-8-3-10 4 0 8 4 9 8M48 20c6-2 8-8 3-10-4 0-8 4-9 8" fill="#f5e6ca" stroke="#5d4037" stroke-width="2"/><ellipse cx="30" cy="40" rx="13" ry="9" fill="#f7c8c8" stroke="#c57f7f" stroke-width="1.5"/><circle cx="25" cy="40" r="2" fill="#5d4037"/><circle cx="35" cy="40" r="2" fill="#5d4037"/><circle cx="22" cy="28" r="3" fill="#1f3436"/><circle cx="38" cy="28" r="3" fill="#1f3436"/><path d="M18 19a7 6 0 0 1 10 4" fill="#5d4037"/></svg>',
    lion: '<svg viewBox="0 0 60 60" width="46" height="46"><circle cx="30" cy="30" r="25" fill="#d97706" stroke="#92400e" stroke-width="2.5"/><circle cx="30" cy="32" r="17" fill="#fcd34d" stroke="#b45309" stroke-width="2"/><circle cx="23" cy="28" r="3" fill="#1f3436"/><circle cx="37" cy="28" r="3" fill="#1f3436"/><path d="M27 35l3 3 3-3" fill="#7c2d12"/><path d="M24 41q6 5 12 0" fill="none" stroke="#7c2d12" stroke-width="2" stroke-linecap="round"/></svg>',
    bear: '<svg viewBox="0 0 60 60" width="46" height="46"><circle cx="15" cy="17" r="8" fill="#8d5524" stroke="#5c3317" stroke-width="2.5"/><circle cx="45" cy="17" r="8" fill="#8d5524" stroke="#5c3317" stroke-width="2.5"/><circle cx="30" cy="33" r="21" fill="#8d5524" stroke="#5c3317" stroke-width="2.5"/><ellipse cx="30" cy="39" rx="10" ry="8" fill="#e6ccb2"/><circle cx="22" cy="29" r="3" fill="#1f3436"/><circle cx="38" cy="29" r="3" fill="#1f3436"/><ellipse cx="30" cy="36" rx="3.5" ry="2.5" fill="#2f1b0c"/><path d="M25 42q5 4 10 0" fill="none" stroke="#2f1b0c" stroke-width="2" stroke-linecap="round"/></svg>',
    frog: '<svg viewBox="0 0 60 60" width="46" height="46"><circle cx="20" cy="19" r="8" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/><circle cx="40" cy="19" r="8" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/><ellipse cx="30" cy="36" rx="22" ry="16" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/><circle cx="20" cy="19" r="3.5" fill="#1f3436"/><circle cx="40" cy="19" r="3.5" fill="#1f3436"/><path d="M18 39q12 9 24 0" fill="none" stroke="#14532d" stroke-width="2.5" stroke-linecap="round"/><circle cx="16" cy="36" r="4" fill="#fca5a5" opacity="0.6"/><circle cx="44" cy="36" r="4" fill="#fca5a5" opacity="0.6"/></svg>',
    deer: '<svg viewBox="0 0 60 60" width="46" height="46"><path d="M22 18L14 6M17 11l-5 2M38 18L46 6M43 11l5 2" stroke="#7c4a21" stroke-width="3" stroke-linecap="round"/><ellipse cx="30" cy="35" rx="18" ry="19" fill="#d4a373" stroke="#8c5a2b" stroke-width="2.5"/><ellipse cx="30" cy="45" rx="8" ry="6" fill="#faedcd"/><circle cx="23" cy="32" r="3" fill="#1f3436"/><circle cx="37" cy="32" r="3" fill="#1f3436"/><ellipse cx="30" cy="43" rx="3.5" ry="2.5" fill="#3a2614"/></svg>',
    kid: '<svg viewBox="0 0 110 110" width="104" height="104"><circle cx="55" cy="44" r="30" fill="#ffd9b3" stroke="#c68b59" stroke-width="3"/><path d="M25 42c0-24 60-24 60 0-8-10-16-14-30-14s-22 4-30 14z" fill="#3b2f2f"/><circle cx="44" cy="46" r="4" fill="#1f3436"/><circle cx="66" cy="46" r="4" fill="#1f3436"/><circle cx="37" cy="54" r="5" fill="#f7b2b7"/><circle cx="73" cy="54" r="5" fill="#f7b2b7"/><path d="M46 58q9 9 18 0" fill="none" stroke="#b5655c" stroke-width="3" stroke-linecap="round"/><path d="M32 102c0-18 10-26 23-26s23 8 23 26z" fill="#5da9e9" stroke="#2b6cb0" stroke-width="3"/></svg>',
    apple: '<svg viewBox="0 0 40 40" width="32" height="32"><path d="M20 11c0-4 3-7 7-7" stroke="#5d4037" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M22 10c4-4 9-3 10 1-4 3-8 2-10-1z" fill="#4caf50"/><path d="M20 13c-7-4-14 2-14 11s7 13 14 10c7 3 14-1 14-10S27 9 20 13z" fill="#e53935" stroke="#9b1c1c" stroke-width="2"/></svg>',
    rice: '<svg viewBox="0 0 40 40" width="32" height="32"><path d="M7 21c0-9 26-9 26 0z" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><path d="M5 20h30l-3 12a4 4 0 0 1-4 3H12a4 4 0 0 1-4-3z" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/></svg>',
    egg: '<svg viewBox="0 0 40 40" width="32" height="32"><path d="M20 6c-8 0-13 11-13 18a13 13 0 0 0 26 0C33 17 28 6 20 6z" fill="#fff7ed" stroke="#d97706" stroke-width="2"/><circle cx="20" cy="24" r="6" fill="#fbbf24" opacity="0.28"/></svg>',
    carrotSm: '<svg viewBox="0 0 40 40" width="32" height="32"><path d="M16 11c-2-5 2-8 5-4 2-4 7-2 5 4z" fill="#4caf50"/><path d="M13 14c7-5 17-1 15 6L18 35c-2 3-7 1-7-3z" fill="#ff8c2b" stroke="#c85a00" stroke-width="1.8"/></svg>',
    cheese: '<svg viewBox="0 0 40 40" width="32" height="32"><path d="M5 27L29 11l6 16v6H5z" fill="#facc15" stroke="#ca8a04" stroke-width="2" stroke-linejoin="round"/><circle cx="15" cy="27" r="2.6" fill="#eab308"/><circle cx="25" cy="23" r="3" fill="#eab308"/></svg>'
  };

  const ANIMALS = [
    { id: 'cow', name: '牛', ans: 'plant', food: 'grass' },
    { id: 'lion', name: '獅子', ans: 'animal', food: 'meat' },
    { id: 'bear', name: '熊', ans: 'both', food: 'berriesFish' },
    { id: 'frog', name: '青蛙', ans: 'animal', food: 'fly' },
    { id: 'deer', name: '鹿', ans: 'plant', food: 'leaf' }
  ];

  const BASKETS = [
    { type: 'plant', label: '吃植物', icons: SVG.leaf },
    { type: 'animal', label: '吃動物', icons: SVG.fish },
    { type: 'both', label: '兩種都吃', icons: SVG.leaf + SVG.fish }
  ];

  const FOODS = [
    { id: 'apple', name: '蘋果', src: 'plant', icon: SVG.apple },
    { id: 'rice', name: '米飯', src: 'plant', icon: SVG.rice },
    { id: 'egg', name: '蛋', src: 'animal', icon: SVG.egg },
    { id: 'fish', name: '魚', src: 'animal', icon: SVG.fish.replace('width="24" height="24"', 'width="32" height="32"') },
    { id: 'carrot', name: '紅蘿蔔', src: 'plant', icon: SVG.carrotSm },
    { id: 'cheese', name: '起司', src: 'animal', icon: SVG.cheese }
  ];

  const initPlaced = () => ({ cow: null, lion: null, bear: null, frog: null, deer: null });

  let S = {
    step: 1,
    phase: 'guess',
    guess: null,
    placed: initPlaced(),
    plate: [],
    done: false,
    selectedCard: null,
    s1Fed: false,
    s3Checked: false
  };

  function beep(freq = 520, dur = 0.14, type = 'sine', gain = 0.12) {
    const a = ctx && ctx.audio;
    if (!a || !a.enabled || !a.context) return;
    try {
      const ac = a.context;
      if (ac.state === 'suspended') ac.resume();
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = type;
      o.frequency.value = freq;
      g.gain.setValueAtTime(gain, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
      o.connect(g);
      g.connect(ac.destination);
      o.start();
      o.stop(ac.currentTime + dur);
    } catch (_) {}
  }
  const sfxOk = () => { beep(523, 0.12); setTimeout(() => beep(659, 0.18), 90); };
  const sfxErr = () => beep(210, 0.2, 'triangle', 0.14);
  const sfxChomp = () => { beep(340, 0.08, 'square', 0.06); setTimeout(() => beep(460, 0.08, 'square', 0.06), 120); };

  function spawnFx(text, xPct = 50, yPct = 42, color = '#ffd166') {
    if (text) {
      const el = document.createElement('div');
      el.className = 'lab-ono';
      el.textContent = text;
      el.style.left = xPct + '%';
      el.style.top = yPct + '%';
      fxLayer.appendChild(el);
      setTimeout(() => el.remove(), 950);
    }
    if (reducedMotion) return;
    const colors = [color, '#ff7b54', '#4caf50', '#38bdf8', '#facc15'];
    for (let i = 0; i < 10; i++) {
      const p = document.createElement('div');
      p.className = 'lab-spark';
      const ang = (Math.PI * 2 * i) / 10;
      const dist = 34 + Math.random() * 28;
      p.style.left = xPct + '%';
      p.style.top = yPct + '%';
      p.style.background = colors[i % colors.length];
      p.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
      p.style.setProperty('--dy', Math.sin(ang) * dist + 'px');
      fxLayer.appendChild(p);
      setTimeout(() => p.remove(), 750);
    }
  }

  function foodIconHtml(food) {
    if (food === 'berriesFish') {
      return '<span style="display:flex;transform:scale(0.62)">' + SVG.berries + SVG.fish + '</span>';
    }
    return SVG[food] || '';
  }

  function renderStaticArt() {
    $('[data-el="rabbit"]').innerHTML = SVG.rabbit;
    $('[data-el="carrot"]').innerHTML = SVG.carrot;
    $('[data-el="grass"]').innerHTML = SVG.grass.repeat(4);
    $('[data-el="kid"]').innerHTML = SVG.kid;

    const cardsEl = $('[data-el="cards"]');
    cardsEl.innerHTML = ANIMALS.map((a) => `
      <div class="s2-card" data-animal="${a.id}" role="button" tabindex="0" aria-label="${a.name}">
        <div class="s2-card-food" data-food="${a.id}">${foodIconHtml(a.food)}</div>
        <div class="s2-card-animal">${SVG[a.id]}</div>
        <div class="s2-card-name">${a.name}</div>
      </div>
    `).join('');

    const basketsEl = $('[data-el="baskets"]');
    basketsEl.innerHTML = BASKETS.map((b) => `
      <div class="s2-basket" data-type="${b.type}" role="button" tabindex="0" aria-label="${b.label}籃子">
        <div class="s2-basket-icons">${b.icons}</div>
        <div class="s2-basket-label">${b.label}</div>
        <div class="s2-basket-slot" data-slot="${b.type}"></div>
      </div>
    `).join('');

    const trayEl = $('[data-el="tray"]');
    trayEl.innerHTML = FOODS.map((f) => `
      <button type="button" class="s3-food-btn" data-food-id="${f.id}" aria-label="${f.name}">
        ${f.icon}
        <span class="s3-food-name">${f.name}</span>
      </button>
    `).join('');
  }

  function syncMute() {
    const on = ctx && ctx.audio ? ctx.audio.enabled : true;
    btnMute.textContent = on ? '🔊' : '🔇';
  }

  function renderStep1() {
    const rabbit = $('[data-el="rabbit"]');
    const carrot = $('[data-el="carrot"]');
    rabbit.classList.toggle('is-eating', S.s1Fed);
    carrot.classList.toggle('is-eaten', S.s1Fed);

    msgQ.textContent = '兔子吃什麼？';
    msgChoices.innerHTML = `
      <button type="button" class="ck-ui-choice ${S.guess === 'plant' ? 'is-selected' : ''}" data-guess="plant">${SVG.leaf}<span>植物</span></button>
      <button type="button" class="ck-ui-choice ${S.guess === 'animal' ? 'is-selected' : ''}" data-guess="animal">${SVG.fish}<span>動物</span></button>
    `;
    msgChoices.classList.remove('lab-hidden');

    if (S.s1Fed) {
      const ok = S.guess === 'plant';
      msgRes.textContent = (ok ? '猜對了！' : '看看牠：') + '兔子吃植物。';
      msgRes.classList.toggle('is-warn', !ok);
      msgRes.classList.remove('lab-hidden');
      msgQuote.textContent = '課本說：「有些動物以植物為食。」';
      msgQuote.classList.remove('lab-hidden');
      opsBox.innerHTML = `<button type="button" class="ck-ui-sec" data-act="retry1">再試一次</button>`;
    } else {
      msgRes.classList.add('lab-hidden');
      msgQuote.classList.add('lab-hidden');
      opsBox.innerHTML = S.guess ? `<button type="button" class="ck-ui-op" data-act="feed">🥕 餵牠</button>` : '';
    }
  }

  function renderStep2() {
    const placedCount = Object.values(S.placed).filter(Boolean).length;
    root.querySelectorAll('.s2-card').forEach((el) => {
      const id = el.dataset.animal;
      el.classList.toggle('is-placed', !!S.placed[id]);
      el.classList.toggle('is-selected', S.selectedCard === id && !S.placed[id]);
    });
    BASKETS.forEach((b) => {
      const slot = $(`[data-slot="${b.type}"]`);
      const items = ANIMALS.filter((a) => S.placed[a.id] === b.type);
      slot.innerHTML = items.map((a) => `<span class="s2-chip">${a.name} 😊</span>`).join('');
    });

    msgChoices.classList.add('lab-hidden');
    if (placedCount === ANIMALS.length) {
      S.phase = 'result';
      S.done = true;
      msgQ.textContent = '動物吃的東西不一樣！';
      msgRes.textContent = '全部都放對了！';
      msgRes.classList.remove('is-warn');
      msgRes.classList.remove('lab-hidden');
      msgQuote.textContent = '課本說：「有些動物植物和動物都吃。」';
      msgQuote.classList.remove('lab-hidden');
      opsBox.innerHTML = `<button type="button" class="ck-ui-sec" data-act="retry2">再試一次</button>`;
    } else {
      S.phase = 'act';
      msgQ.textContent = '動物吃什麼？放進籃子！';
      msgRes.textContent = `已放好 ${placedCount} / 5`;
      msgRes.classList.remove('is-warn');
      msgRes.classList.remove('lab-hidden');
      msgQuote.classList.add('lab-hidden');
      opsBox.innerHTML = `<button type="button" class="ck-ui-op" data-act="demo2">示範放一張</button>`;
    }
  }

  function renderStep3() {
    const plateEl = $('[data-el="plate"]');
    if (S.plate.length === 0) {
      plateEl.innerHTML = '<span class="s3-plate-empty">點下面食物放盤子</span>';
    } else {
      plateEl.innerHTML = S.plate.map((id) => {
        const f = FOODS.find((x) => x.id === id);
        const badge = S.s3Checked ? `<span class="s3-src-badge">${f.src === 'plant' ? SVG.leaf : SVG.fish}</span>` : '';
        return `<div class="s3-plate-item ${S.s3Checked ? 'src-' + f.src : ''}" data-remove="${id}" title="移除">${f.icon}${badge}</div>`;
      }).join('');
    }
    root.querySelectorAll('.s3-food-btn').forEach((btn) => {
      btn.classList.toggle('is-on', S.plate.includes(btn.dataset.foodId));
    });

    msgChoices.classList.add('lab-hidden');
    msgQ.textContent = '你吃的東西，來自植物還是動物？';
    if (S.s3Checked && S.plate.length > 0) {
      S.phase = 'result';
      S.done = true;
      msgRes.textContent = '人類植物和動物都吃！';
      msgRes.classList.remove('is-warn');
      msgRes.classList.remove('lab-hidden');
      msgQuote.textContent = '課本說：「動物需要吃食物。」';
      msgQuote.classList.remove('lab-hidden');
      opsBox.innerHTML = `<button type="button" class="ck-ui-sec" data-act="retry3">再試一次</button>`;
    } else {
      S.phase = 'act';
      msgRes.classList.add('lab-hidden');
      msgQuote.classList.add('lab-hidden');
      opsBox.innerHTML = S.plate.length > 0
        ? `<button type="button" class="ck-ui-op" data-act="check3">看看食物從哪來</button>`
        : `<button type="button" class="ck-ui-op" data-act="demo3">幫我夾菜</button>`;
    }
  }

  function render() {
    tabs.forEach((t) => {
      const active = Number(t.dataset.step) === S.step;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    scenes.forEach((s) => s.classList.toggle('is-active', Number(s.dataset.scene) === S.step));
    btnPrev.disabled = S.step === 1;
    btnNext.disabled = S.step === 3;
    syncMute();
    if (S.step === 1) renderStep1();
    else if (S.step === 2) renderStep2();
    else renderStep3();
  }

  function doFeed() {
    if (!S.guess || S.s1Fed) return;
    S.s1Fed = true;
    S.phase = 'result';
    sfxChomp();
    spawnFx('咔滋！', 50, 44, '#ff9f1c');
    render();
  }

  function tryPlace(animalId, basketType) {
    const a = ANIMALS.find((x) => x.id === animalId);
    if (!a || S.placed[animalId]) return false;
    S.selectedCard = null;
    if (a.ans === basketType) {
      S.placed[animalId] = basketType;
      sfxOk();
      const bEl = $(`.s2-basket[data-type="${basketType}"]`);
      if (bEl) {
        bEl.classList.remove('is-yay');
        void bEl.offsetWidth;
        bEl.classList.add('is-yay');
      }
      const xMap = { plant: 20, animal: 50, both: 80 };
      spawnFx('叮！', xMap[basketType] || 50, 62, '#4caf50');
      render();
      return true;
    } else {
      sfxErr();
      const card = $(`.s2-card[data-animal="${animalId}"]`);
      const food = $(`[data-food="${animalId}"]`);
      if (card) {
        card.classList.remove('is-wrong');
        void card.offsetWidth;
        card.classList.add('is-wrong');
        setTimeout(() => card.classList.remove('is-wrong'), 480);
      }
      if (food) {
        food.classList.remove('is-hint');
        void food.offsetWidth;
        food.classList.add('is-hint');
        setTimeout(() => food.classList.remove('is-hint'), 1850);
      }
      msgRes.textContent = `再看看${a.name}吃的東西！`;
      msgRes.classList.add('is-warn');
      msgRes.classList.remove('lab-hidden');
      renderStep2CardsOnly();
      return false;
    }
  }

  function renderStep2CardsOnly() {
    root.querySelectorAll('.s2-card').forEach((el) => {
      el.classList.toggle('is-selected', S.selectedCard === el.dataset.animal);
    });
  }

  // Events
  const evOpts = { signal: ctx.signal };

  root.addEventListener('click', (e) => {
    const tab = e.target.closest('.ck-ui-tab');
    if (tab) { setStep(Number(tab.dataset.step)); return; }

    const actBtn = e.target.closest('[data-act]');
    if (actBtn) {
      const act = actBtn.dataset.act;
      if (act === 'mute' && ctx && ctx.audio) { ctx.audio.setEnabled(!ctx.audio.enabled); syncMute(); }
      else if (act === 'prev' && S.step > 1) setStep(S.step - 1);
      else if (act === 'next' && S.step < 3) setStep(S.step + 1);
      else if (act === 'feed') doFeed();
      else if (act === 'retry1') { S.guess = null; S.s1Fed = false; S.phase = 'guess'; render(); }
      else if (act === 'retry2') { S.placed = initPlaced(); S.selectedCard = null; S.done = false; render(); }
      else if (act === 'demo2') {
        const next = ANIMALS.find((a) => !S.placed[a.id]);
        if (next) tryPlace(next.id, next.ans);
      }
      else if (act === 'demo3') {
        S.plate = ['apple', 'rice', 'fish', 'egg'];
        S.s3Checked = true;
        sfxOk();
        spawnFx('好香！', 56, 36, '#4caf50');
        render();
      }
      else if (act === 'check3') {
        S.s3Checked = true;
        sfxOk();
        spawnFx('叮！', 58, 36, '#4caf50');
        render();
      }
      else if (act === 'retry3') { S.plate = []; S.s3Checked = false; S.done = false; render(); }
      return;
    }

    const choice = e.target.closest('[data-guess]');
    if (choice && S.step === 1 && !S.s1Fed) {
      S.guess = choice.dataset.guess;
      S.phase = 'act';
      beep(440, 0.08);
      render();
      return;
    }

    const foodBtn = e.target.closest('[data-food-id]');
    if (foodBtn && S.step === 3) {
      const id = foodBtn.dataset.foodId;
      if (!S.plate.includes(id)) { S.plate.push(id); beep(560, 0.07); }
      else { S.plate = S.plate.filter((x) => x !== id); }
      S.s3Checked = S.plate.length > 0 && S.s3Checked;
      render();
      return;
    }

    const rem = e.target.closest('[data-remove]');
    if (rem && S.step === 3) {
      S.plate = S.plate.filter((x) => x !== rem.dataset.remove);
      if (S.plate.length === 0) S.s3Checked = false;
      render();
      return;
    }

    const basket = e.target.closest('.s2-basket');
    if (basket && S.step === 2 && S.selectedCard) {
      tryPlace(S.selectedCard, basket.dataset.type);
    }
  }, evOpts);

  // Drag & Drop + Tap for Step 2
  let drag = null;
  function clearGhost() {
    if (drag && drag.ghost) drag.ghost.remove();
    root.querySelectorAll('.s2-basket.is-over').forEach((b) => b.classList.remove('is-over'));
    drag = null;
  }

  root.addEventListener('pointerdown', (e) => {
    const card = e.target.closest('.s2-card');
    if (!card || S.step !== 2 || S.placed[card.dataset.animal]) return;
    const id = card.dataset.animal;
    drag = { id, x0: e.clientX, y0: e.clientY, moved: false, ghost: null, card, pid: e.pointerId };
    try { card.setPointerCapture(e.pointerId); } catch (_) {}
  }, evOpts);

  root.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.pid) return;
    const dx = e.clientX - drag.x0;
    const dy = e.clientY - drag.y0;
    if (!drag.moved && Math.hypot(dx, dy) > 8) {
      drag.moved = true;
      const a = ANIMALS.find((x) => x.id === drag.id);
      const g = document.createElement('div');
      g.className = 's2-drag-ghost';
      g.innerHTML = SVG[a.id] + `<span style="font-size:14px;font-weight:700">${a.name}</span>`;
      stage.appendChild(g);
      drag.ghost = g;
    }
    if (drag.ghost) {
      drag.ghost.style.left = e.clientX + 'px';
      drag.ghost.style.top = e.clientY + 'px';
      root.querySelectorAll('.s2-basket').forEach((b) => {
        const r = b.getBoundingClientRect();
        const over = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        b.classList.toggle('is-over', over);
      });
    }
  }, evOpts);

  root.addEventListener('pointerup', (e) => {
    if (!drag || e.pointerId !== drag.pid) return;
    const d = drag;
    if (!d.moved) {
      clearGhost();
      S.selectedCard = S.selectedCard === d.id ? null : d.id;
      beep(480, 0.06);
      renderStep2CardsOnly();
      return;
    }
    let hit = null;
    root.querySelectorAll('.s2-basket').forEach((b) => {
      const r = b.getBoundingClientRect();
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) hit = b.dataset.type;
    });
    clearGhost();
    if (hit) tryPlace(d.id, hit);
  }, evOpts);

  root.addEventListener('pointercancel', clearGhost, evOpts);

  // Tick hook (lightweight keep-alive per contract)
  if (ctx && typeof ctx.onTick === 'function') {
    ctx.onTick(() => {});
  }

  function setStep(n) {
    S.step = Math.max(1, Math.min(3, n));
    S.selectedCard = null;
    if (S.step === 1) S.phase = S.s1Fed ? 'result' : (S.guess ? 'act' : 'guess');
    else if (S.step === 2) S.phase = Object.values(S.placed).every(Boolean) ? 'result' : 'act';
    else S.phase = S.s3Checked ? 'result' : 'act';
    render();
  }

  function setParam(key, value) {
    if (key === 'guess') { S.guess = value; render(); }
    else if (key === 'plate' && Array.isArray(value)) { S.plate = [...value]; render(); }
    else if (key === 'placed' && value && typeof value === 'object') { S.placed = { ...initPlaced(), ...value }; render(); }
  }

  function run() {
    if (S.step === 1) { if (!S.guess) S.guess = 'plant'; doFeed(); }
    else if (S.step === 2) {
      const next = ANIMALS.find((a) => !S.placed[a.id]);
      if (next) tryPlace(next.id, next.ans);
    } else {
      if (S.plate.length === 0) S.plate = ['apple', 'rice', 'fish', 'egg'];
      S.s3Checked = true;
      render();
    }
  }

  function state() {
    return {
      step: S.step,
      phase: S.phase,
      guess: S.guess,
      placed: { ...S.placed },
      plate: [...S.plate],
      done: S.done
    };
  }

  function reset() {
    clearGhost();
    S = { step: 1, phase: 'guess', guess: null, placed: initPlaced(), plate: [], done: false, selectedCard: null, s1Fed: false, s3Checked: false };
    render();
  }

  function destroy() {
    clearGhost();
  }

  renderStaticArt();
  if (ctx && ctx.shot === 'poster') {
    S.step = 2;
    S.placed = { cow: 'plant', lion: 'animal', bear: null, frog: null, deer: null };
    S.phase = 'act';
  }
  render();

  (window.__labs ||= {})['L2_food'] = { setStep, setParam, run, state };
  return { reset, destroy };
}
