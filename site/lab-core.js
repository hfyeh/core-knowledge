/**
 * <ck-lab> Custom Element host for Core Knowledge Science interactive labs.
 *
 * Features:
 * - Lazy-hydration facade (0 lab JS / Matter.js / Canvas loaded on initial page load)
 * - Synchronous iOS Safari AudioContext unlock on user click before dynamic import()
 * - Shared Matter.js singleton loader (parallel with lab module import)
 * - Single host-managed requestAnimationFrame loop with fixed 1000/60 ms timestep
 * - IntersectionObserver + visibilitychange auto-pause when off-screen or backgrounded
 * - DPR capped at 2 and explicit canvas.width = canvas.height = 0 GPU cleanup on destroy
 * - LRU Active Queue (max 2 active labs per page) to protect mobile memory
 */

const MAX_ACTIVE_LABS = 2;
const FIXED_DT = 1000 / 60;
const activeQueue = [];
const activeLoops = new Set();

let rafId = 0;
let matterPromise = null;
let sharedAudioCtx = null;
let audioMuted = false;

function getCoreCssUrl() {
  try {
    return new URL('./lab-core.css', import.meta.url).href;
  } catch {
    return '/lab-core.css';
  }
}

function getMatterUrl(el) {
  const custom = el.getAttribute('matter-src');
  if (custom) return custom;
  try {
    return new URL('./vendor/matter.min.js', import.meta.url).href;
  } catch {
    return '/vendor/matter.min.js';
  }
}

function loadMatter(url) {
  if (window.Matter) return Promise.resolve(window.Matter);
  if (matterPromise) return matterPromise;
  matterPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = url;
    s.async = true;
    s.onload = () => (window.Matter ? resolve(window.Matter) : reject(new Error('Matter failed to initialize')));
    s.onerror = () => {
      matterPromise = null;
      reject(new Error('Failed to load Matter.js from ' + url));
    };
    document.head.appendChild(s);
  });
  return matterPromise;
}

/**
 * Must be called synchronously inside a user gesture (click/pointerdown)
 * BEFORE any async await import(), so iOS Safari does not expire User Activation.
 */
function unlockSharedAudioSync() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!sharedAudioCtx) {
      sharedAudioCtx = new AC();
    }
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {});
    }
    const buf = sharedAudioCtx.createBuffer(1, 1, 22050);
    const src = sharedAudioCtx.createBufferSource();
    src.buffer = buf;
    src.connect(sharedAudioCtx.destination);
    src.start(0);
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

const audioHelper = {
  get enabled() {
    return !audioMuted;
  },
  setEnabled(val) {
    audioMuted = !val;
    if (!audioMuted) unlockSharedAudioSync();
  },
  unlock: unlockSharedAudioSync,
  get context() {
    return sharedAudioCtx;
  },
  playTone(freq = 440, dur = 0.08, type = 'sine', gainVal = 0.14, endFreq = null) {
    if (audioMuted || !sharedAudioCtx) return;
    try {
      if (sharedAudioCtx.state === 'suspended') sharedAudioCtx.resume().catch(() => {});
      const now = sharedAudioCtx.currentTime;
      const osc = sharedAudioCtx.createOscillator();
      const gain = sharedAudioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq && endFreq > 0) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
      }
      gain.gain.setValueAtTime(Math.max(0.001, gainVal), now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
      osc.connect(gain);
      gain.connect(sharedAudioCtx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.01);
    } catch {}
  },
  playClick(on = true) {
    this.playTone(on ? 620 : 420, 0.045, 'triangle', 0.1, on ? 780 : 300);
  },
  playImpact(intensity = 0.5) {
    const k = Math.max(0.08, Math.min(1, intensity));
    this.playTone(180 + k * 240, 0.09 + k * 0.06, 'triangle', 0.06 + k * 0.16, 75);
  },
  playClack(intensity = 0.5) {
    const k = Math.max(0.08, Math.min(1, intensity));
    this.playTone(1350 + k * 550, 0.075, 'sine', 0.05 + k * 0.15, 780);
  }
};

function ensureLoopRunning() {
  if (rafId || activeLoops.size === 0 || document.hidden) return;
  const step = () => {
    rafId = 0;
    if (document.hidden || activeLoops.size === 0) return;
    let anyVisible = false;
    for (const entry of activeLoops) {
      if (entry.visible) {
        anyVisible = true;
        try {
          entry.fn(FIXED_DT);
        } catch (err) {
          console.error('[ck-lab] tick error:', err);
        }
      }
    }
    if (anyVisible && activeLoops.size > 0 && !document.hidden) {
      rafId = requestAnimationFrame(step);
    }
  };
  rafId = requestAnimationFrame(step);
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden && rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  } else if (!document.hidden && activeLoops.size > 0) {
    ensureLoopRunning();
  }
});

class CkLabElement extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._active = false;
    this._visible = true;
    this._abort = null;
    this._instance = null;
    this._canvases = [];
    this._tickEntries = [];
    this._io = null;
    this._ros = [];
    this._statusNote = '';
  }

  connectedCallback() {
    if (!this._rendered) {
      this._rendered = true;
      this._renderFacade();
    }
    this._setupObserver();
    if (this.hasAttribute('autoplay')) {
      this.activate();
    }
  }

  disconnectedCallback() {
    this.collapse();
    if (this._io) {
      this._io.disconnect();
      this._io = null;
    }
  }

  _setupObserver() {
    if (this._io || typeof IntersectionObserver !== 'function') return;
    this._io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          this._visible = e.isIntersecting;
          for (const t of this._tickEntries) {
            t.visible = this._visible;
          }
          if (this._visible && this._tickEntries.length > 0) {
            ensureLoopRunning();
          }
        }
      },
      { threshold: 0.05 }
    );
    this._io.observe(this);
  }

  _renderFacade(note = '') {
    this._statusNote = note;
    const title = this.getAttribute('title') || '互動科學實驗室';
    const poster = this.getAttribute('poster') || '';
    const cssUrl = getCoreCssUrl();

    this.shadowRoot.innerHTML = `
      <link rel="stylesheet" href="${cssUrl}">
      <div class="ck-shell">
        <div class="ck-bar">
          <div class="ck-bar-left">
            <span class="ck-badge">互動實驗室</span>
            <h3 class="ck-title"></h3>
          </div>
        </div>
        <div class="ck-facade ${poster ? '' : 'ck-facade--plain'}">
          ${poster ? '<img class="ck-poster" loading="lazy" alt="">' : ''}
          <div class="ck-overlay">
            <button type="button" class="ck-btn ck-btn--primary" data-launch>▶ 開始互動實驗</button>
            ${note ? '<p class="ck-note"></p>' : ''}
          </div>
        </div>
      </div>
    `;
    this.shadowRoot.querySelector('.ck-title').textContent = title;
    if (poster) {
      const img = this.shadowRoot.querySelector('.ck-poster');
      img.src = poster;
      img.alt = title + ' 預覽圖';
    }
    if (note) {
      this.shadowRoot.querySelector('.ck-note').textContent = note;
    }
    this.shadowRoot.querySelector('[data-launch]').addEventListener('click', () => {
      unlockSharedAudioSync();
      this.activate();
    });
  }

  async activate() {
    if (this._active || this._loading) return;
    const src = this.getAttribute('src');
    if (!src) return;

    this._loading = true;
    const launchBtn = this.shadowRoot.querySelector('[data-launch]');
    if (launchBtn) {
      launchBtn.disabled = true;
      launchBtn.textContent = '載入實驗室中…';
    }

    // Enforce LRU Active Queue (max 2 active labs simultaneously on mobile)
    while (activeQueue.length >= MAX_ACTIVE_LABS) {
      const victimIdx = activeQueue.findIndex((item) => !item._visible);
      const victim = activeQueue.splice(victimIdx >= 0 ? victimIdx : 0, 1)[0];
      if (victim && victim !== this) {
        victim.collapse('已自動收合以節省手機電量與記憶體');
      }
    }

    try {
      const deps = (this.getAttribute('deps') || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const resolvedSrc = new URL(src, window.location.href).href;
      const [mod, matterLib] = await Promise.all([
        import(resolvedSrc),
        deps.includes('matter') ? loadMatter(getMatterUrl(this)) : Promise.resolve(null),
      ]);

      const title = this.getAttribute('title') || '互動科學實驗室';
      const cssUrl = getCoreCssUrl();
      this.shadowRoot.innerHTML = `
        <link rel="stylesheet" href="${cssUrl}">
        <style>${mod.css || ''}</style>
        <div class="ck-shell">
          <div class="ck-bar">
            <div class="ck-bar-left">
              <span class="ck-badge">互動中</span>
              <h3 class="ck-title"></h3>
            </div>
            <div class="ck-bar-actions">
              <button type="button" class="ck-btn" data-reset>↺ 重置</button>
              <button type="button" class="ck-btn" data-collapse>✕ 收合</button>
            </div>
          </div>
          <div class="ck-stage">${mod.html || ''}</div>
        </div>
      `;
      this.shadowRoot.querySelector('.ck-title').textContent = title;

      const stage = this.shadowRoot.querySelector('.ck-stage');
      this._abort = new AbortController();
      this._canvases = [];
      this._tickEntries = [];
      this._ros = [];

      const ctx = {
        signal: this._abort.signal,
        audio: audioHelper,
        Matter: matterLib,
        shot: this.getAttribute('shot') || '',
        isActive: () => this._active && this._visible && !document.hidden,
        onTick: (fn) => {
          const entry = { fn, visible: this._visible };
          this._tickEntries.push(entry);
          activeLoops.add(entry);
          ensureLoopRunning();
          return () => activeLoops.delete(entry);
        },
        createCanvas: (selector, opts = {}) => {
          const canvas = typeof selector === 'string' ? stage.querySelector(selector) : selector;
          if (!canvas) throw new Error('Canvas not found: ' + selector);
          const maxDpr = opts.maxDpr || 2;
          const logicalW = opts.width || Number(canvas.getAttribute('width')) || 640;
          const logicalH = opts.height || Number(canvas.getAttribute('height')) || 400;
          const ctx2d = canvas.getContext('2d');
          let currentDpr = Math.min(window.devicePixelRatio || 1, maxDpr);

          const resize = () => {
            currentDpr = Math.min(window.devicePixelRatio || 1, maxDpr);
            const targetW = Math.round(logicalW * currentDpr);
            const targetH = Math.round(logicalH * currentDpr);
            if (canvas.width !== targetW || canvas.height !== targetH) {
              canvas.width = targetW;
              canvas.height = targetH;
            }
            ctx2d.setTransform(currentDpr, 0, 0, currentDpr, 0, 0);
            return currentDpr;
          };
          resize();

          if (typeof ResizeObserver === 'function') {
            const ro = new ResizeObserver(() => resize());
            ro.observe(canvas);
            this._ros.push(ro);
          }
          this._canvases.push(canvas);
          return {
            canvas,
            ctx2d,
            resize,
            logicalWidth: logicalW,
            logicalHeight: logicalH,
            get dpr() {
              return currentDpr;
            },
          };
        },
      };

      this._active = true;
      activeQueue.push(this);
      this._instance = mod.mount(stage, ctx) || {};

      this.shadowRoot.querySelector('[data-reset]').addEventListener(
        'click',
        () => {
          audioHelper.playClick(true);
          if (this._instance && typeof this._instance.reset === 'function') {
            this._instance.reset();
          }
        },
        { signal: this._abort.signal }
      );
      this.shadowRoot.querySelector('[data-collapse]').addEventListener(
        'click',
        () => {
          audioHelper.playClick(false);
          this.collapse();
        },
        { signal: this._abort.signal }
      );
    } catch (err) {
      console.error('[ck-lab] activation failed:', err);
      this.collapse('載入失敗，請點擊重試');
    } finally {
      this._loading = false;
    }
  }

  collapse(note = '') {
    if (!this._active) return;
    this._active = false;

    const idx = activeQueue.indexOf(this);
    if (idx >= 0) activeQueue.splice(idx, 1);

    for (const entry of this._tickEntries) {
      activeLoops.delete(entry);
    }
    this._tickEntries = [];

    for (const ro of this._ros) {
      try {
        ro.disconnect();
      } catch {}
    }
    this._ros = [];

    if (this._abort) {
      this._abort.abort();
      this._abort = null;
    }

    if (this._instance && typeof this._instance.destroy === 'function') {
      try {
        this._instance.destroy();
      } catch (err) {
        console.warn('[ck-lab] destroy warning:', err);
      }
    }
    this._instance = null;

    // Force iOS Safari to release Canvas GPU Backing Store immediately
    for (const c of this._canvases) {
      try {
        c.width = 0;
        c.height = 0;
      } catch {}
    }
    this._canvases = [];

    this._renderFacade(note);
  }
}

if (!customElements.get('ck-lab')) {
  customElements.define('ck-lab', CkLabElement);
}

export { audioHelper, loadMatter, unlockSharedAudioSync };
