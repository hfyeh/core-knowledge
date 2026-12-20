export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--recycle:#2b7bbb;--recycle-bg:#e8f4fc;--reuse:#2e8b57;--reuse-bg:#e9f7ef;--trash:#6c7a82;--trash-bg:#eef1f3;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden;user-select:none;-webkit-user-select:none}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-header{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex:1;min-width:0;gap:6px}.ck-ui-tab{flex:1 1 0;min-width:0;white-space:nowrap;padding:8px 6px}.ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-scene{position:relative;width:100%;border-radius:var(--radius);border:1px solid var(--border);overflow:hidden;background:#8ec773;display:flex;flex-direction:column;gap:0;touch-action:none}.lab-sky{position:relative;width:100%;height:184px;flex:0 0 auto;overflow:hidden;background:linear-gradient(180deg,#9ed8f5 0%,#d8f1fc 66%,#bfe4a4 66%,#94cc76 100%)}.lab-sun{position:absolute;top:16px;left:20px;width:48px;height:48px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff7b2,#ffd447 68%,#f5b301);box-shadow:0 0 20px rgba(255,212,71,0.78);z-index:1}.lab-cloud{position:absolute;top:18px;width:82px;height:40px;opacity:0.96;pointer-events:none;z-index:2;filter:drop-shadow(0 2px 3px rgba(31,52,54,0.08))}.lab-hill{position:absolute;bottom:-26px;left:-8%;width:66%;height:82px;border-radius:50%;background:#a9d98c;z-index:1}.lab-hill-2{left:26%;width:84%;height:92px;background:#8fcb70}.lab-ground-line{position:absolute;left:0;right:0;bottom:0;height:22px;background:linear-gradient(180deg,#7fb863 0%,#6ea653 100%);z-index:2}.lab-pile-area{position:absolute;right:16px;bottom:10px;width:170px;height:158px;display:flex;align-items:flex-end;justify-content:center;pointer-events:none;z-index:4}.lab-pile-mark{position:absolute;left:-6px;right:-6px;bottom:120px;border-top:3px dashed #c94a38;display:none;align-items:center;justify-content:flex-start;z-index:6}.lab-pile-mark.is-visible{display:flex}.lab-pile-mark span{position:absolute;left:0;bottom:5px;font-size:13px;font-weight:800;color:#a63222;background:rgba(255,255,255,0.94);border:1.5px solid #e09a90;padding:2px 7px;border-radius:10px;white-space:nowrap;box-shadow:0 2px 4px rgba(0,0,0,0.08)}.lab-pile-svg{width:148px;height:120px;transform-origin:bottom center;transform:scaleY(0.18);transition:transform 0.55s cubic-bezier(0.22,1,0.36,1);filter:drop-shadow(0 3px 4px rgba(0,0,0,0.18));z-index:4}.lab-pile-label{position:absolute;bottom:-6px;left:50%;transform:translateX(-50%);font-size:13px;font-weight:800;color:#4a3f35;background:rgba(255,255,255,0.92);padding:1px 8px;border-radius:10px;white-space:nowrap;z-index:7;box-shadow:0 1px 3px rgba(0,0,0,0.12)}.lab-workarea{position:relative;display:flex;flex-direction:column;gap:10px;padding:12px 10px 12px;background:linear-gradient(180deg,#8ec773 0%,#7cb860 100%);z-index:3}.lab-table{position:relative;background:linear-gradient(180deg,#deb887 0%,#c8965d 100%);border:3px solid #966838;border-radius:14px;padding:10px;min-height:92px;box-shadow:0 7px 0 #8a5e32,0 11px 16px rgba(31,52,54,0.18);display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;z-index:2}.lab-table-empty{font-size:18px;font-weight:700;color:#fffaf0;text-shadow:0 1px 2px rgba(90,55,20,0.45);padding:12px 6px}.lab-item{width:66px;height:66px;border-radius:14px;background:radial-gradient(circle at 30% 25%,#ffffff,#f2f6f7);border:2px solid rgba(31,52,54,0.15);box-shadow:0 4px 8px rgba(31,52,54,0.16);display:flex;align-items:center;justify-content:center;cursor:grab;touch-action:none;position:relative;z-index:4;transition:transform 0.16s ease,opacity 0.2s ease,box-shadow 0.16s ease}.lab-item svg{width:48px;height:48px;pointer-events:none}.lab-item.is-locked{cursor:default;opacity:0.9}.lab-item.is-dragging{cursor:grabbing;position:fixed;z-index:99;transform:scale(1.12);box-shadow:0 10px 22px rgba(31,52,54,0.28);transition:none;pointer-events:none}.lab-item.is-shake{animation:labShake 0.36s ease}@keyframes labShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px) rotate(-5deg)}40%{transform:translateX(8px) rotate(5deg)}60%{transform:translateX(-6px) rotate(-3deg)}80%{transform:translateX(6px) rotate(3deg)}}.lab-bins{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;z-index:2;margin-top:2px}.lab-bin{position:relative;border-radius:14px;padding:10px 6px 8px;min-height:112px;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:4px;border:3px solid transparent;box-shadow:0 5px 10px rgba(31,52,54,0.15);transition:transform 0.16s ease,opacity 0.2s ease,border-color 0.16s ease}.lab-bin[data-bin=\"recycle\"]{background:linear-gradient(180deg,#54a0e0 0%,#2b7bbb 100%);color:#ffffff;border-color:#1f5f94}.lab-bin[data-bin=\"reuse\"]{background:linear-gradient(180deg,#4db377 0%,#2e8b57 100%);color:#ffffff;border-color:#206840}.lab-bin[data-bin=\"trash\"]{background:linear-gradient(180deg,#8e9ca3 0%,#606d75 100%);color:#ffffff;border-color:#465057}.lab-bin.is-dim{opacity:0.42;filter:saturate(0.45)}.lab-bin.is-hover{transform:scale(1.04);border-color:#ffd447;box-shadow:0 0 0 3px rgba(255,212,71,0.55)}.lab-bin-icon{width:42px;height:42px}.lab-bin-label{font-size:18px;font-weight:800;line-height:1.1;text-align:center;white-space:nowrap}.lab-bin-items{display:flex;flex-wrap:wrap;justify-content:center;gap:2px;min-height:22px;margin-top:2px}.lab-bin-dot{width:20px;height:20px;border-radius:6px;background:rgba(255,255,255,0.92);display:flex;align-items:center;justify-content:center}.lab-bin-dot svg{width:16px;height:16px}.lab-fx-layer{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:20}.lab-pop{position:absolute;font-size:24px;font-weight:900;color:#e65100;text-shadow:0 2px 0 #ffffff,0 -2px 0 #ffffff,2px 0 0 #ffffff,-2px 0 0 #ffffff;transform:translate(-50%,-50%);white-space:nowrap}.lab-particle{position:absolute;width:10px;height:10px;border-radius:50%;transform:translate(-50%,-50%)}.lab-morph{position:absolute;left:20%;bottom:122px;transform:translateX(-50%);background:#ffffff;border:3px solid #2b7bbb;border-radius:16px;padding:6px 10px;display:flex;align-items:center;gap:6px;box-shadow:0 6px 16px rgba(31,52,54,0.22);font-size:16px;font-weight:800;color:#1f555c;white-space:nowrap;z-index:25}.lab-morph svg{width:28px;height:28px}.lab-flyer{position:absolute;width:56px;height:56px;border-radius:12px;background:#ffffff;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 14px rgba(0,0,0,0.22);transform:translate(-50%,-50%);z-index:22}.lab-flyer svg{width:42px;height:42px}.lab-bottom{display:grid;grid-template-columns:1.45fr 1fr;gap:10px;margin-top:10px;align-items:stretch}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px;display:flex;flex-direction:column;gap:8px}.lab-prompt-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.lab-question{font-size:24px;font-weight:800;line-height:1.3;color:var(--text);margin:0}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{flex:1 1 120px;min-height:52px;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap}.lab-result{font-size:20px;font-weight:700;line-height:1.35;color:var(--primary);margin:0}.lab-quote{font-size:16px;line-height:1.4;color:var(--muted);background:var(--primary-soft);border-left:4px solid var(--primary);padding:6px 10px;border-radius:8px;margin:0}.lab-hint{font-size:18px;font-weight:700;color:var(--muted);margin:0}.lab-ctrl{display:flex;flex-direction:column;gap:8px}.ck-ui-op,.ck-ui-sec{width:100%;min-height:52px;white-space:nowrap}.ck-ui-nav{display:flex;gap:8px;margin-top:auto}.ck-ui-prev,.ck-ui-next{flex:1 1 0;min-height:52px;white-space:nowrap}.lab-hidden{display:none !important}@media (max-width:559px){.lab-bottom{grid-template-columns:1fr}.lab-question{font-size:21px}.lab-sky{height:176px}.lab-pile-area{width:148px;height:152px;right:10px}.lab-pile-svg{width:132px;height:112px}.lab-pile-mark{bottom:112px}}@media (max-width:520px){.lab{padding:8px}.ck-ui-tab{font-size:12px;padding:6px 3px}.lab-sky{height:172px}.lab-sun{top:14px;left:14px;width:42px;height:42px}.lab-workarea{padding:10px 8px 10px;gap:8px}.lab-table{padding:8px;gap:6px}.lab-item{width:64px;height:64px}.lab-item svg{width:44px;height:44px}.lab-bin{padding:8px 4px;min-height:104px}.lab-bin-label{font-size:15px}.lab-bin-icon{width:34px;height:34px}.lab-question{font-size:20px}.lab-result{font-size:18px}.lab-quote{font-size:15px}.lab-morph{left:26%;bottom:114px;font-size:14px}}@media (prefers-reduced-motion:reduce){.lab-item.is-shake{animation:none}.lab-pile-svg{transition:none}}";
export const html = "<div class=\"lab\" role=\"region\" aria-label=\"午餐後的分類互動實驗\"><div class=\"lab-header\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 丟掉</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 回收</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 分類</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"lab-scene\" tabindex=\"0\" aria-label=\"學校草地上的午餐桌與三個分類桶\"><div class=\"lab-sky\"><div class=\"lab-sun\"></div><svg class=\"lab-cloud\" data-cloud=\"0\" viewBox=\"0 0 96 48\" aria-hidden=\"true\"><circle cx=\"28\" cy=\"30\" r=\"14\" fill=\"#ffffff\"/><circle cx=\"48\" cy=\"22\" r=\"17\" fill=\"#ffffff\"/><circle cx=\"68\" cy=\"30\" r=\"13\" fill=\"#ffffff\"/><ellipse cx=\"48\" cy=\"34\" rx=\"28\" ry=\"10\" fill=\"#ffffff\"/></svg><svg class=\"lab-cloud\" data-cloud=\"1\" viewBox=\"0 0 96 48\" style=\"top:54px;transform:scale(0.82)\" aria-hidden=\"true\"><circle cx=\"28\" cy=\"30\" r=\"14\" fill=\"#ffffff\"/><circle cx=\"48\" cy=\"22\" r=\"17\" fill=\"#ffffff\"/><circle cx=\"68\" cy=\"30\" r=\"13\" fill=\"#ffffff\"/><ellipse cx=\"48\" cy=\"34\" rx=\"28\" ry=\"10\" fill=\"#ffffff\"/></svg><div class=\"lab-hill\"></div><div class=\"lab-hill lab-hill-2\"></div><div class=\"lab-ground-line\"></div><div class=\"lab-pile-area\"><div class=\"lab-pile-mark\" data-pile-mark><span>第①步</span></div><svg class=\"lab-pile-svg\" data-pile-svg viewBox=\"0 0 150 120\" aria-hidden=\"true\"><path d=\"M6 118 L42 36 Q75 -2 108 36 L144 118 Z\" fill=\"#8b7d6b\"/><path d=\"M22 118 L52 46 Q75 16 98 46 L128 118 Z\" fill=\"#a0917e\"/><ellipse cx=\"50\" cy=\"74\" rx=\"12\" ry=\"8\" fill=\"#5e99b5\"/><ellipse cx=\"92\" cy=\"68\" rx=\"13\" ry=\"8\" fill=\"#c9895b\"/><ellipse cx=\"72\" cy=\"44\" rx=\"11\" ry=\"7\" fill=\"#d9d1c3\"/><ellipse cx=\"70\" cy=\"92\" rx=\"14\" ry=\"9\" fill=\"#77848c\"/><circle cx=\"104\" cy=\"92\" r=\"8\" fill=\"#e0c25c\"/><rect x=\"34\" y=\"90\" width=\"18\" height=\"11\" rx=\"3\" fill=\"#cf6a57\"/><rect x=\"80\" y=\"24\" width=\"11\" height=\"11\" rx=\"2\" fill=\"#e6e6e6\"/><circle cx=\"56\" cy=\"54\" r=\"6\" fill=\"#f2a28a\"/></svg><span class=\"lab-pile-label\">垃圾山</span></div></div><div class=\"lab-workarea\"><div class=\"lab-table\" data-table aria-label=\"午餐桌上的東西\"></div><div class=\"lab-bins\" data-bins><div class=\"lab-bin\" data-bin=\"recycle\" aria-label=\"回收桶\"><svg class=\"lab-bin-icon\" viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path d=\"M24 7l7 12h-5l-2-4-4 7-4-2 6-13h2zm13 18l5 9-4 7h-8v-5h5l-2-4-3 2-2-4 9-5zm-25 1l9 5-2 4-3-2-2 4h5v5H10l-4-7 6-9z\" fill=\"#fff\"/></svg><span class=\"lab-bin-label\">回收</span><div class=\"lab-bin-items\" data-bin-items=\"recycle\"></div></div><div class=\"lab-bin\" data-bin=\"reuse\" aria-label=\"再用一次桶\"><svg class=\"lab-bin-icon\" viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path d=\"M24 27s-9-6-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 12-9 12z\" fill=\"#ffe1e6\"/><path d=\"M11 31h20l4-4 4 3-8 9H13a4 4 0 0 1-4-4v-1a3 3 0 0 1 2-3z\" fill=\"#fff\"/></svg><span class=\"lab-bin-label\">再用一次</span><div class=\"lab-bin-items\" data-bin-items=\"reuse\"></div></div><div class=\"lab-bin\" data-bin=\"trash\" aria-label=\"垃圾桶\"><svg class=\"lab-bin-icon\" viewBox=\"0 0 48 48\" aria-hidden=\"true\"><rect x=\"13\" y=\"13\" width=\"22\" height=\"5\" rx=\"2\" fill=\"#fff\"/><rect x=\"20\" y=\"9\" width=\"8\" height=\"4\" rx=\"2\" fill=\"#fff\"/><path d=\"M15 20h18l-2 20H17L15 20z\" fill=\"#fff\"/><path d=\"M21 24v12M27 24v12\" stroke=\"#606d75\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg><span class=\"lab-bin-label\">垃圾</span><div class=\"lab-bin-items\" data-bin-items=\"trash\"></div></div></div></div><div class=\"lab-fx-layer\" data-fx></div></div><div class=\"lab-bottom\"><div class=\"lab-card\" data-msg-card><div class=\"lab-prompt-row\"><p class=\"lab-question\" data-question></p></div><div class=\"lab-choices\" data-choices></div><p class=\"lab-hint lab-hidden\" data-hint></p><p class=\"lab-result lab-hidden\" data-result></p><p class=\"lab-quote lab-hidden\" data-quote></p></div><div class=\"lab-card lab-ctrl\"><button type=\"button\" class=\"ck-ui-op lab-hidden\" data-op>全部丟掉</button><button type=\"button\" class=\"ck-ui-sec lab-hidden\" data-sec>再試一次</button><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
const ITEMS = [
  { id: 'bottle', bin: 'recycle', name: '塑膠瓶', morph: '玩具' },
  { id: 'can', bin: 'recycle', name: '鋁罐', morph: '新罐子' },
  { id: 'carton', bin: 'recycle', name: '紙盒', morph: '新紙張' },
  { id: 'glass', bin: 'recycle', name: '玻璃瓶', morph: '新瓶子' },
  { id: 'cardboard', bin: 'recycle', name: '厚紙板', morph: '新紙箱' },
  { id: 'bag', bin: 'reuse', name: '布袋' },
  { id: 'lunchbox', bin: 'reuse', name: '便當盒' },
  { id: 'tissue', bin: 'trash', name: '面紙' },
  { id: 'peel', bin: 'trash', name: '果皮' }
];

const RECYCLE_IDS = ITEMS.filter(i => i.bin === 'recycle').map(i => i.id);
const REMAIN_IDS = ITEMS.filter(i => i.bin !== 'recycle').map(i => i.id);
const BASE_PILE = 0.16;
const FULL_PILE = 1;
const SORTED_PILE = 0.24;

function itemSvg(id) {
  switch (id) {
    case 'bottle': return '<svg viewBox="0 0 48 48"><rect x="19" y="5" width="10" height="5" rx="2" fill="#2b7bbb"/><path d="M17 13c0-2 2-3 4-3h6c2 0 4 1 4 3l3 7v19a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V20l3-7z" fill="#8fd3f4" stroke="#2b7bbb" stroke-width="2.2"/><rect x="16" y="23" width="16" height="9" rx="2" fill="#fff" opacity="0.85"/><path d="M18 16v21" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/></svg>';
    case 'can': return '<svg viewBox="0 0 48 48"><ellipse cx="24" cy="11" rx="11" ry="4" fill="#d9e2e8" stroke="#5b6d78" stroke-width="2"/><path d="M13 11v26c0 2.5 5 4 11 4s11-1.5 11-4V11" fill="#e65c5c" stroke="#8f2c2c" stroke-width="2"/><rect x="13" y="20" width="22" height="9" fill="#f7c948"/><path d="M17 14v22" stroke="#fff" stroke-width="2.5" opacity="0.55" stroke-linecap="round"/></svg>';
    case 'carton': return '<svg viewBox="0 0 48 48"><path d="M14 17l10-9 10 9v24H14V17z" fill="#fff" stroke="#4a7c9b" stroke-width="2.2"/><path d="M14 17h20" stroke="#4a7c9b" stroke-width="2"/><rect x="14" y="25" width="20" height="10" fill="#7ec4cf"/><path d="M24 8v9" stroke="#4a7c9b" stroke-width="2"/><circle cx="24" cy="30" r="3" fill="#fff"/></svg>';
    case 'glass': return '<svg viewBox="0 0 48 48"><rect x="20" y="5" width="8" height="4" rx="1.5" fill="#d98c2b"/><path d="M20 9h8l1 8 5 7v15a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V24l5-7 1-8z" fill="#ffe29a" stroke="#c98924" stroke-width="2.2"/><path d="M16 26h16v12a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2V26z" fill="#f7b733"/><path d="M19 21v14" stroke="#fff" stroke-width="2.5" opacity="0.7" stroke-linecap="round"/></svg>';
    case 'cardboard': return '<svg viewBox="0 0 48 48"><path d="M8 17l16-8 16 8v18l-16 8-16-8V17z" fill="#c9955e" stroke="#7a5128" stroke-width="2.2"/><path d="M8 17l16 8 16-8M24 25v18" stroke="#7a5128" stroke-width="2.2"/><path d="M16 13l16 8" stroke="#e8c89e" stroke-width="4" opacity="0.8"/></svg>';
    case 'bag': return '<svg viewBox="0 0 48 48"><path d="M16 16v-4a8 8 0 0 1 16 0v4" fill="none" stroke="#2e8b57" stroke-width="3.2" stroke-linecap="round"/><path d="M11 16h26l2 25H9l2-25z" fill="#a8e0b8" stroke="#2e8b57" stroke-width="2.2"/><path d="M24 31s-5-3.5-5-7a2.8 2.8 0 0 1 5-1.5 2.8 2.8 0 0 1 5 1.5c0 3.5-5 7-5 7z" fill="#f27d72"/></svg>';
    case 'lunchbox': return '<svg viewBox="0 0 48 48"><rect x="7" y="19" width="34" height="19" rx="5" fill="#7bd3ea" stroke="#1f555c" stroke-width="2.2"/><rect x="5" y="14" width="38" height="7" rx="3.5" fill="#f2a28a" stroke="#a64b34" stroke-width="2.2"/><rect x="19" y="19" width="10" height="5" rx="2" fill="#ffd447" stroke="#a64b34" stroke-width="1.5"/></svg>';
    case 'tissue': return '<svg viewBox="0 0 48 48"><path d="M12 18c2-8 10-9 14-4 6-6 14 0 12 9 4 4 1 13-6 13-4 5-15 5-19-1-6 0-8-11-1-17z" fill="#f7f9fa" stroke="#9aa8b0" stroke-width="2.2"/><path d="M18 22c3 2 6-1 9 2M20 29c3-1 5 2 8 0" fill="none" stroke="#b5c2c9" stroke-width="2" stroke-linecap="round"/></svg>';
    case 'peel': return '<svg viewBox="0 0 48 48"><path d="M24 9v7" stroke="#6e4b26" stroke-width="3.5" stroke-linecap="round"/><path d="M24 15c-6 4-13 13-16 22 6-2 11-8 13-14" fill="#ffd94a" stroke="#b38800" stroke-width="2.2" stroke-linejoin="round"/><path d="M24 15c6 4 13 13 16 22-6-2-11-8-13-14" fill="#ffe47a" stroke="#b38800" stroke-width="2.2" stroke-linejoin="round"/><path d="M24 15c-3 8-3 16 0 24 3-8 3-16 0-24z" fill="#f5c400" stroke="#b38800" stroke-width="2"/></svg>';
    default: return '';
  }
}

function morphSvg(id) {
  switch (id) {
    case 'bottle': return '<svg viewBox="0 0 36 36"><rect x="6" y="18" width="24" height="10" rx="4" fill="#f27d72"/><path d="M10 18l4-7h9l4 7z" fill="#7bd3ea"/><circle cx="12" cy="29" r="4" fill="#333"/><circle cx="24" cy="29" r="4" fill="#333"/></svg>';
    case 'can': return '<svg viewBox="0 0 36 36"><ellipse cx="18" cy="8" rx="9" ry="3" fill="#e6eef2" stroke="#2b7bbb" stroke-width="1.8"/><path d="M9 8v20c0 2 4 3 9 3s9-1 9-3V8" fill="#54a0e0" stroke="#2b7bbb" stroke-width="1.8"/><path d="M13 14v12" stroke="#fff" stroke-width="2" opacity="0.7"/></svg>';
    case 'carton': return '<svg viewBox="0 0 36 36"><rect x="7" y="5" width="22" height="26" rx="3" fill="#fff" stroke="#2b7bbb" stroke-width="2"/><path d="M12 13h12M12 19h12M12 25h8" stroke="#7ec4cf" stroke-width="2.4" stroke-linecap="round"/></svg>';
    case 'glass': return '<svg viewBox="0 0 36 36"><rect x="14" y="4" width="8" height="4" rx="1" fill="#2e8b57"/><path d="M14 8h8l4 8v13a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3V16l4-8z" fill="#9fe2bf" stroke="#2e8b57" stroke-width="2"/></svg>';
    case 'cardboard': return '<svg viewBox="0 0 36 36"><path d="M6 12l12-6 12 6v14l-12 6-12-6V12z" fill="#e0b07a" stroke="#7a5128" stroke-width="2"/><path d="M6 12l12 6 12-6M18 18v14" stroke="#7a5128" stroke-width="1.8"/></svg>';
    default: return '';
  }
}

export function mount(root, ctx) {
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tabs = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const tableEl = root.querySelector('[data-table]');
  const binEls = {
    recycle: root.querySelector('[data-bin="recycle"]'),
    reuse: root.querySelector('[data-bin="reuse"]'),
    trash: root.querySelector('[data-bin="trash"]')
  };
  const binItemsEls = {
    recycle: root.querySelector('[data-bin-items="recycle"]'),
    reuse: root.querySelector('[data-bin-items="reuse"]'),
    trash: root.querySelector('[data-bin-items="trash"]')
  };
  const pileSvg = root.querySelector('[data-pile-svg]');
  const pileMarkEl = root.querySelector('[data-pile-mark]');
  const fxLayer = root.querySelector('[data-fx]');
  const skyEl = root.querySelector('.lab-sky');
  const clouds = Array.from(root.querySelectorAll('[data-cloud]'));

  const qEl = root.querySelector('[data-question]');
  const choicesEl = root.querySelector('[data-choices]');
  const hintEl = root.querySelector('[data-hint]');
  const resultEl = root.querySelector('[data-result]');
  const quoteEl = root.querySelector('[data-quote]');
  const opBtn = root.querySelector('[data-op]');
  const secBtn = root.querySelector('[data-sec]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const state = {
    step: 1,
    phase: 'guess',
    guess: null,
    bins: { recycle: [], reuse: [], trash: [] },
    pileHeight: BASE_PILE,
    pileMark: 0,
    done: false
  };

  let particles = [];
  let pops = [];
  let flyers = [];
  let morphTimer = 0;
  let morphEl = null;
  let cloudX = [78, 175];
  let drag = null;
  let demoTimers = [];

  function clearDemoTimers() {
    demoTimers.forEach(t => clearTimeout(t));
    demoTimers = [];
  }

  function playTone(freq, dur, type = 'sine', vol = 0.08, delay = 0) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    const now = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function playDing() {
    playTone(880, 0.16, 'triangle', 0.09, 0);
    playTone(1318, 0.24, 'sine', 0.07, 0.07);
  }

  function playBoing() {
    playTone(260, 0.12, 'sine', 0.07, 0);
    playTone(190, 0.16, 'sine', 0.06, 0.07);
  }

  function playWhoosh() {
    playTone(320, 0.18, 'triangle', 0.06, 0);
    playTone(160, 0.22, 'sawtooth', 0.03, 0.06);
  }

  function playCheer() {
    [523, 659, 784, 1046].forEach((f, i) => playTone(f, 0.2, 'triangle', 0.07, i * 0.07));
  }

  function spawnPop(text, x, y) {
    const el = document.createElement('div');
    el.className = 'lab-pop';
    el.textContent = text;
    fxLayer.appendChild(el);
    pops.push({ el, x, y, life: 0.78, max: 0.78 });
  }

  function spawnSparkles(x, y, count = 10) {
    if (reduced) return;
    const colors = ['#ffd447', '#f2a28a', '#7bd3ea', '#7be495', '#fff'];
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'lab-particle';
      el.style.background = colors[i % colors.length];
      fxLayer.appendChild(el);
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 65 + Math.random() * 85;
      particles.push({ el, x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 30, life: 0.58, max: 0.58 });
    }
  }

  function showMorph(id) {
    const item = ITEMS.find(i => i.id === id);
    if (!item || !item.morph) return;
    if (morphEl) morphEl.remove();
    const el = document.createElement('div');
    el.className = 'lab-morph';
    el.innerHTML = `${itemSvg(id)}<span>→</span>${morphSvg(id)}<span>${item.morph}</span>`;
    fxLayer.appendChild(el);
    morphEl = el;
    morphTimer = 1.65;
  }

  function spawnFlyer(id, fromX, fromY, toX, toY) {
    const el = document.createElement('div');
    el.className = 'lab-flyer';
    el.innerHTML = itemSvg(id);
    fxLayer.appendChild(el);
    flyers.push({ el, x0: fromX, y0: fromY, x1: toX, y1: toY, t: 0, dur: 0.42 });
  }

  function updateMuteUI() {
    const on = ctx.audio ? ctx.audio.enabled : false;
    muteBtn.textContent = on ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-pressed', String(!on));
  }

  function centerInFx(el) {
    const fr = fxLayer.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return { x: r.left - fr.left + r.width / 2, y: r.top - fr.top + r.height / 2 };
  }

  function isBinOpen(binKey) {
    if (state.phase !== 'act') return false;
    if (state.step === 2) return binKey === 'recycle';
    if (state.step === 3) return true;
    return false;
  }

  function itemsOnTable() {
    const placed = new Set([...state.bins.recycle, ...state.bins.reuse, ...state.bins.trash]);
    return ITEMS.filter(i => !placed.has(i.id));
  }

  function renderScene() {
    pileSvg.style.transform = `scaleY(${Math.max(BASE_PILE, Math.min(1, state.pileHeight))})`;
    pileMarkEl.classList.toggle('is-visible', state.pileMark >= 1);

    Object.keys(binEls).forEach(key => {
      const el = binEls[key];
      const dim = (state.step === 2 && key !== 'recycle') || (state.step === 1 && key !== 'trash' && state.phase !== 'guess');
      el.classList.toggle('is-dim', dim);
      binItemsEls[key].innerHTML = state.bins[key]
        .map(id => `<span class="lab-bin-dot">${itemSvg(id)}</span>`)
        .join('');
    });

    const list = itemsOnTable();
    if (list.length === 0) {
      tableEl.innerHTML = `<div class="lab-table-empty">${state.step === 1 ? '桌上空空的！' : '太棒了！'}</div>`;
      return;
    }

    const canDrag = (state.step === 2 || state.step === 3) && state.phase === 'act';
    tableEl.innerHTML = '';
    list.forEach(item => {
      const el = document.createElement('div');
      el.className = 'lab-item' + (canDrag ? '' : ' is-locked');
      el.dataset.id = item.id;
      el.setAttribute('role', 'button');
      el.setAttribute('aria-label', item.name);
      el.setAttribute('tabindex', canDrag ? '0' : '-1');
      el.innerHTML = itemSvg(item.id);
      if (canDrag) {
        el.addEventListener('pointerdown', e => startDrag(e, item, el), { signal: ctx.signal });
      }
      tableEl.appendChild(el);
    });
  }

  function renderUI() {
    tabs.forEach(t => {
      const active = Number(t.dataset.step) === state.step;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });

    prevBtn.disabled = state.step === 1;
    nextBtn.disabled = state.step === 3;

    choicesEl.innerHTML = '';
    hintEl.classList.add('lab-hidden');
    resultEl.classList.add('lab-hidden');
    quoteEl.classList.add('lab-hidden');
    opBtn.classList.add('lab-hidden');
    secBtn.classList.add('lab-hidden');

    if (state.step === 1) {
      qEl.textContent = '全部丟進垃圾桶，垃圾山會怎樣？';
      const opts = [
        { val: 'grow', label: '⛰️ 變高' },
        { val: 'same', label: '➖ 不變' }
      ];
      opts.forEach(o => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (state.guess === o.val ? ' is-selected' : '');
        b.textContent = o.label;
        b.disabled = state.phase === 'result';
        b.addEventListener('click', () => {
          state.guess = o.val;
          state.phase = 'act';
          renderUI();
        }, { signal: ctx.signal });
        choicesEl.appendChild(b);
      });
      if (state.phase === 'act') {
        opBtn.textContent = '全部丟掉';
        opBtn.classList.remove('lab-hidden');
      }
      if (state.phase === 'result') {
        const right = state.guess === 'grow';
        resultEl.textContent = `${right ? '答對了！' : '看清楚囉！'}垃圾山變好高！`;
        resultEl.classList.remove('lab-hidden');
        quoteEl.textContent = '課本說：「垃圾堆積，改變了環境。」';
        quoteEl.classList.remove('lab-hidden');
        secBtn.textContent = '再試一次';
        secBtn.classList.remove('lab-hidden');
      }
    } else if (state.step === 2) {
      qEl.textContent = '塑膠瓶可以變成新東西嗎？';
      const opts = [
        { val: 'yes', label: '⭕ 可以' },
        { val: 'no', label: '❌ 不可以' }
      ];
      opts.forEach(o => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (state.guess === o.val ? ' is-selected' : '');
        b.textContent = o.label;
        b.disabled = state.phase === 'result';
        b.addEventListener('click', () => {
          state.guess = o.val;
          state.phase = 'act';
          renderUI();
          renderScene();
        }, { signal: ctx.signal });
        choicesEl.appendChild(b);
      });
      if (state.phase === 'act') {
        hintEl.textContent = '把能回收的拖進藍桶！';
        hintEl.classList.remove('lab-hidden');
        opBtn.textContent = '示範';
        opBtn.classList.remove('lab-hidden');
      }
      if (state.phase === 'result') {
        const right = state.guess === 'yes';
        resultEl.textContent = `${right ? '答對了！' : '看清楚囉！'}回收能變成新東西！`;
        resultEl.classList.remove('lab-hidden');
        quoteEl.textContent = '課本說：「回收能把材料變成新東西。」';
        quoteEl.classList.remove('lab-hidden');
        secBtn.textContent = '再試一次';
        secBtn.classList.remove('lab-hidden');
      }
    } else if (state.step === 3) {
      qEl.textContent = '分一分之後，垃圾山會怎樣？';
      const opts = [
        { val: 'less', label: '⬇️ 長得比較少' },
        { val: 'same', label: '⛰️ 一樣長很高' }
      ];
      opts.forEach(o => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (state.guess === o.val ? ' is-selected' : '');
        b.textContent = o.label;
        b.disabled = state.phase === 'result';
        b.addEventListener('click', () => {
          state.guess = o.val;
          state.phase = 'act';
          renderUI();
          renderScene();
        }, { signal: ctx.signal });
        choicesEl.appendChild(b);
      });
      if (state.phase === 'act') {
        hintEl.textContent = '把剩下的拖進對的桶子！';
        hintEl.classList.remove('lab-hidden');
        opBtn.textContent = '示範';
        opBtn.classList.remove('lab-hidden');
      }
      if (state.phase === 'result') {
        const right = state.guess === 'less';
        resultEl.textContent = `${right ? '答對了！' : '看清楚囉！'}分一分，垃圾變少了！`;
        resultEl.classList.remove('lab-hidden');
        quoteEl.textContent = '課本說：「重複使用和回收，垃圾就變少。」';
        quoteEl.classList.remove('lab-hidden');
        secBtn.textContent = '重新開始';
        secBtn.classList.remove('lab-hidden');
      }
    }
  }

  function startDrag(e, item, el) {
    if (!((state.step === 2 || state.step === 3) && state.phase === 'act')) return;
    e.preventDefault();
    const r = el.getBoundingClientRect();
    el.setPointerCapture(e.pointerId);
    const ghost = el.cloneNode(true);
    ghost.classList.add('is-dragging');
    ghost.style.left = `${r.left}px`;
    ghost.style.top = `${r.top}px`;
    ghost.style.width = `${r.width}px`;
    ghost.style.height = `${r.height}px`;
    root.appendChild(ghost);
    el.style.opacity = '0.25';
    drag = {
      item,
      el,
      ghost,
      pointerId: e.pointerId,
      offsetX: e.clientX - r.left,
      offsetY: e.clientY - r.top,
      hoverBin: null
    };
  }

  function onPointerMove(e) {
    if (!drag || e.pointerId !== drag.pointerId) return;
    drag.ghost.style.left = `${e.clientX - drag.offsetX}px`;
    drag.ghost.style.top = `${e.clientY - drag.offsetY}px`;
    let found = null;
    Object.keys(binEls).forEach(key => {
      const r = binEls[key].getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      binEls[key].classList.toggle('is-hover', inside && isBinOpen(key));
      if (inside) found = key;
    });
    drag.hoverBin = found;
  }

  function onPointerUp(e) {
    if (!drag || e.pointerId !== drag.pointerId) return;
    const { item, el, ghost, hoverBin } = drag;
    ghost.remove();
    el.style.opacity = '';
    Object.keys(binEls).forEach(k => binEls[k].classList.remove('is-hover'));
    drag = null;

    if (!hoverBin) return;
    if (!isBinOpen(hoverBin) || hoverBin !== item.bin) {
      el.classList.remove('is-shake');
      void el.offsetWidth;
      el.classList.add('is-shake');
      playBoing();
      const pt = centerInFx(binEls[hoverBin]);
      spawnPop('再試試！', pt.x, pt.y - 26);
      return;
    }

    placeItem(item.id, hoverBin);
  }

  function placeItem(id, binKey) {
    const item = ITEMS.find(i => i.id === id);
    if (!item || state.bins[binKey].includes(id)) return;
    state.bins[binKey].push(id);
    const pt = centerInFx(binEls[binKey]);
    spawnSparkles(pt.x, pt.y - 12, 10);
    spawnPop('叮！', pt.x, pt.y - 32);
    playDing();

    if (binKey === 'recycle') showMorph(id);

    if (state.step === 2) {
      const done = RECYCLE_IDS.every(rid => state.bins.recycle.includes(rid));
      if (done) {
        state.phase = 'result';
        state.done = true;
        playCheer();
      }
    } else if (state.step === 3) {
      const done = state.bins.reuse.length === 2 && state.bins.trash.length === 2;
      state.pileHeight = done ? SORTED_PILE : BASE_PILE + state.bins.trash.length * 0.04;
      if (done) {
        state.phase = 'result';
        state.done = true;
        playCheer();
      }
    }

    renderScene();
    renderUI();
  }

  function runDumpAll() {
    if (state.phase === 'result') return;
    state.guess = state.guess || 'grow';
    state.phase = 'result';
    state.done = true;
    const to = centerInFx(binEls.trash);
    ITEMS.forEach((it, idx) => {
      const el = tableEl.querySelector(`[data-id="${it.id}"]`);
      const from = el ? centerInFx(el) : { x: 140 + (idx % 4) * 50, y: 240 };
      spawnFlyer(it.id, from.x, from.y, to.x, to.y);
    });
    state.bins = { recycle: [], reuse: [], trash: ITEMS.map(i => i.id) };
    state.pileHeight = FULL_PILE;
    state.pileMark = FULL_PILE;
    spawnPop('咻～', to.x, to.y - 36);
    playWhoosh();
    renderScene();
    renderUI();
  }

  function runDemoStep2() {
    clearDemoTimers();
    if (state.phase !== 'act') {
      state.guess = state.guess || 'yes';
      state.phase = 'act';
      renderUI();
      renderScene();
    }
    const pending = RECYCLE_IDS.filter(id => !state.bins.recycle.includes(id));
    pending.forEach((id, idx) => {
      const t = setTimeout(() => {
        if (state.step === 2) placeItem(id, 'recycle');
      }, idx * 240);
      demoTimers.push(t);
    });
  }

  function runDemoStep3() {
    clearDemoTimers();
    if (state.phase !== 'act') {
      state.guess = state.guess || 'less';
      state.phase = 'act';
      renderUI();
      renderScene();
    }
    const pending = REMAIN_IDS.filter(id => !state.bins.reuse.includes(id) && !state.bins.trash.includes(id));
    pending.forEach((id, idx) => {
      const item = ITEMS.find(i => i.id === id);
      const t = setTimeout(() => {
        if (state.step === 3 && item) placeItem(id, item.bin);
      }, idx * 260);
      demoTimers.push(t);
    });
  }

  function setStep(n) {
    clearDemoTimers();
    const target = Math.max(1, Math.min(3, Number(n) || 1));
    state.step = target;
    state.phase = 'guess';
    state.guess = null;
    state.done = false;
    if (morphEl) { morphEl.remove(); morphEl = null; morphTimer = 0; }
    if (target === 1) {
      state.bins = { recycle: [], reuse: [], trash: [] };
      state.pileHeight = BASE_PILE;
    } else if (target === 2) {
      state.bins = { recycle: [], reuse: [], trash: [] };
      state.pileHeight = BASE_PILE;
    } else if (target === 3) {
      state.bins = { recycle: [...RECYCLE_IDS], reuse: [], trash: [] };
      state.pileHeight = BASE_PILE;
    }
    renderScene();
    renderUI();
  }

  function reset() {
    clearDemoTimers();
    state.pileMark = 0;
    setStep(1);
  }

  function run() {
    if (state.step === 1) runDumpAll();
    else if (state.step === 2) runDemoStep2();
    else if (state.step === 3) runDemoStep3();
  }

  function onTick(dt) {
    const s = Math.min(dt, 50) / 1000;
    const skyW = skyEl.clientWidth || 400;
    const maxSpan = Math.max(200, skyW - 180);
    clouds.forEach((c, i) => {
      if (!reduced) {
        cloudX[i] += (i === 0 ? 9 : 6) * s;
        if (cloudX[i] > maxSpan) cloudX[i] = 56;
      }
      c.style.left = `${cloudX[i]}px`;
    });

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= s;
      p.x += p.vx * s;
      p.y += p.vy * s;
      p.vy += 180 * s;
      if (p.life <= 0) {
        p.el.remove();
        particles.splice(i, 1);
      } else {
        p.el.style.left = `${p.x}px`;
        p.el.style.top = `${p.y}px`;
        p.el.style.opacity = String(p.life / p.max);
      }
    }

    for (let i = pops.length - 1; i >= 0; i--) {
      const p = pops[i];
      p.life -= s;
      p.y -= 36 * s;
      if (p.life <= 0) {
        p.el.remove();
        pops.splice(i, 1);
      } else {
        const k = 1 + (1 - p.life / p.max) * 0.25;
        p.el.style.left = `${p.x}px`;
        p.el.style.top = `${p.y}px`;
        p.el.style.transform = `translate(-50%,-50%) scale(${k})`;
        p.el.style.opacity = String(Math.min(1, (p.life / p.max) * 1.4));
      }
    }

    for (let i = flyers.length - 1; i >= 0; i--) {
      const f = flyers[i];
      f.t += s;
      const u = Math.min(1, f.t / f.dur);
      const x = f.x0 + (f.x1 - f.x0) * u;
      const y = f.y0 + (f.y1 - f.y0) * u - Math.sin(u * Math.PI) * 70;
      if (u >= 1) {
        f.el.remove();
        flyers.splice(i, 1);
      } else {
        f.el.style.left = `${x}px`;
        f.el.style.top = `${y}px`;
        f.el.style.transform = `translate(-50%,-50%) scale(${1 - u * 0.35}) rotate(${u * 180}deg)`;
      }
    }

    if (morphTimer > 0 && morphEl) {
      morphTimer -= s;
      if (morphTimer <= 0) {
        morphEl.remove();
        morphEl = null;
      }
    }
  }

  tabs.forEach(t => {
    t.addEventListener('click', () => setStep(Number(t.dataset.step)), { signal: ctx.signal });
  });
  muteBtn.addEventListener('click', () => {
    if (ctx.audio) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      updateMuteUI();
    }
  }, { signal: ctx.signal });
  opBtn.addEventListener('click', () => run(), { signal: ctx.signal });
  secBtn.addEventListener('click', () => {
    if (state.step === 3) reset();
    else setStep(state.step);
  }, { signal: ctx.signal });
  prevBtn.addEventListener('click', () => setStep(state.step - 1), { signal: ctx.signal });
  nextBtn.addEventListener('click', () => setStep(state.step + 1), { signal: ctx.signal });

  window.addEventListener('pointermove', onPointerMove, { signal: ctx.signal });
  window.addEventListener('pointerup', onPointerUp, { signal: ctx.signal });
  window.addEventListener('pointercancel', onPointerUp, { signal: ctx.signal });

  updateMuteUI();
  ctx.onTick(onTick);

  if (ctx.shot === 'poster') {
    state.step = 3;
    state.phase = 'act';
    state.guess = 'less';
    state.pileMark = 1;
    state.pileHeight = 0.2;
    state.bins = { recycle: [...RECYCLE_IDS], reuse: ['bag'], trash: [] };
    renderScene();
    renderUI();
    showMorph('bottle');
  } else {
    renderScene();
    renderUI();
  }

  (window.__labs ||= {})['L3_recycle'] = {
    setStep,
    setParam(key, value) {
      if (key === 'guess') {
        state.guess = value;
        state.phase = 'act';
        renderScene();
        renderUI();
      }
    },
    run,
    state() {
      return {
        step: state.step,
        phase: state.phase,
        guess: state.guess,
        bins: {
          recycle: [...state.bins.recycle],
          reuse: [...state.bins.reuse],
          trash: [...state.bins.trash]
        },
        pileHeight: Number(state.pileHeight.toFixed(2)),
        pileMark: state.pileMark,
        done: state.done
      };
    }
  };

  return {
    reset,
    destroy() {
      clearDemoTimers();
      if (drag && drag.ghost) drag.ghost.remove();
      drag = null;
      if (morphEl) { morphEl.remove(); morphEl = null; }
      particles = [];
      pops = [];
      flyers = [];
      fxLayer.innerHTML = '';
    }
  };
}
