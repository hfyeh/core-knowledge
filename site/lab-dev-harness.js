/**
 * Standalone development bootstrapper for Dual-Mode <ck-lab> HTML files.
 * Reads <style data-lab-css>, <template data-lab-html>, and <script type="module" data-lab-js>
 * and mounts directly into a local page container without needing a build step.
 */
import { audioHelper, loadMatter, unlockSharedAudioSync } from './lab-core.js';

export async function bootstrapDevLab(opts = {}) {
  const cssEl = document.querySelector('style[data-lab-css]');
  const htmlEl = document.querySelector('template[data-lab-html]');
  const jsEl = document.querySelector('script[data-lab-js]');
  if (!htmlEl || !jsEl) return;

  const shotMatch = (window.location.hash || '').match(/shot=([a-zA-Z0-9_-]+)/);
  const shot = shotMatch ? shotMatch[1] : (opts.defaultShot || '');

  // Load the module from a Blob URL so export function mount(root, ctx) runs identically
  const modSource = jsEl.textContent || '';
  const blob = new Blob([modSource], { type: 'text/javascript' });
  const blobUrl = URL.createObjectURL(blob);

  const host = document.createElement('div');
  host.className = 'ck-dev-host';
  // Shared ck-ui-* button styles live in lab-core.css, as in the real <ck-lab> shadow root.
  if (!document.querySelector('link[data-ck-core-css]')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = new URL('./lab-core.css', import.meta.url).href;
    link.dataset.ckCoreCss = '';
    document.head.appendChild(link);
  }
  host.style.cssText = 'max-width:940px;margin:20px auto;padding:14px;background:#fff;border:1px solid #d7e6e8;border-radius:16px;';
  if (cssEl) {
    const st = document.createElement('style');
    st.textContent = cssEl.textContent;
    host.appendChild(st);
  }
  host.appendChild(htmlEl.content.cloneNode(true));
  document.body.innerHTML = '';
  document.body.style.cssText = 'margin:0;padding:12px;background:#f4f8f8;font-family:system-ui,-apple-system,"Noto Sans TC",sans-serif;color:#1f3436;';
  document.body.appendChild(host);

  let matterLib = null;
  if (opts.matter) {
    matterLib = await loadMatter(opts.matterUrl || '../vendor/matter.min.js');
  }

  document.addEventListener('pointerdown', () => unlockSharedAudioSync(), { once: true });

  const mod = await import(blobUrl);
  URL.revokeObjectURL(blobUrl);

  const FIXED_DT = 1000 / 60;
  const ticks = [];
  const ac = new AbortController();
  const ctx = {
    signal: ac.signal,
    audio: audioHelper,
    Matter: matterLib,
    shot,
    isActive: () => !document.hidden,
    onTick: (fn) => {
      ticks.push(fn);
      return () => {
        const i = ticks.indexOf(fn);
        if (i >= 0) ticks.splice(i, 1);
      };
    },
    createCanvas: (selector, cOpts = {}) => {
      const canvas = typeof selector === 'string' ? host.querySelector(selector) : selector;
      const maxDpr = cOpts.maxDpr || 2;
      const logicalW = cOpts.width || Number(canvas.getAttribute('width')) || 640;
      const logicalH = cOpts.height || Number(canvas.getAttribute('height')) || 400;
      const ctx2d = canvas.getContext('2d');
      let dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      const resize = () => {
        dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
        canvas.width = Math.round(logicalW * dpr);
        canvas.height = Math.round(logicalH * dpr);
        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
        return dpr;
      };
      resize();
      return { canvas, ctx2d, resize, logicalWidth: logicalW, logicalHeight: logicalH, get dpr() { return dpr; } };
    },
  };

  mod.mount(host, ctx);
  const loop = () => {
    if (!document.hidden) {
      for (const fn of ticks) fn(FIXED_DT);
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
