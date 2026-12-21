// Local admin UI. Talks to scripts/admin_server.py; no build step, no external libraries.
'use strict';
const app = document.getElementById('app');
const flashEl = document.getElementById('flash');
let dirty = false;
let listFilters = {subject: '', grade: '', type: '', state: '', q: ''};
// Human transitions and their button labels; agent transitions (ck-trans, ck-redraw-hg, ck-revise) are not offered here.
// Listed in button order (left to right) for each state.
const ACTIONS = {
  'review>translated': {label: '重繪', warn: true, done: '已送回重繪，狀態改為「已翻譯」'},
  'review>approved': {label: '通過', primary: true, done: '已通過審核'},
  'approved>review': {label: '重審', done: '已改回待審核'},
  'approved>published': {label: '發布', primary: true, done: '已發布'},
  'published>approved': {label: '撤回', warn: true, done: '已撤回'},
  'revision>review': {label: '取消修改', warn: true, done: '已取消修改，狀態改回「待審核」；未處理的註記仍在內文中'},
};
const LOCKED = {approved: '已審核的書不可編輯；要修改請先按「重審」。', published: '已發布的書不可編輯；要修改請先「撤回」再「重審」。',
  revision: '待修改的書正由 agent 處理，暫時不可編輯。'};

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
function flash(msg, error = false) {
  flashEl.textContent = msg; flashEl.classList.toggle('is-error', error);
  clearTimeout(flash.t); flash.t = setTimeout(() => { flashEl.textContent = ''; }, error ? 8000 : 3500);
}
async function api(path, body) {
  const res = await fetch(path, body === undefined ? {} : {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)});
  const data = await res.json().catch(() => ({error: res.statusText}));
  if (!res.ok) { const err = new Error(data.error || res.statusText); err.data = data; err.status = res.status; throw err; }
  return data;
}
// One button per legal human transition. 修改 (→ 待修改) is not a button: saving text with image notes offers it.
function actionButtons(from, transitions, small = false) {
  const legal = new Set(transitions.map(t => t.state));
  return Object.entries(ACTIONS).filter(([key]) => key.startsWith(from + '>') && legal.has(key.split('>')[1])).map(([key, a]) =>
    `<button class="btn ${a.primary ? 'btn--primary' : ''} ${a.warn ? 'btn--warn' : ''} ${small ? 'btn--small' : ''}" data-to="${key.split('>')[1]}">${a.label}</button>`).join(' ');
}
const badge = (state, label) => `<span class="badge badge--${esc(state)}">${esc(label)}</span>`;

addEventListener('beforeunload', e => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });
addEventListener('hashchange', route);

function route() {
  const m = location.hash.match(/^#\/book\/(.+)$/);
  dirty = false;
  if (m) return showBook(decodeURIComponent(m[1]));
  return showList();
}

// ---------- List ----------
async function showList() {
  app.innerHTML = '<p>載入中…</p>';
  let {states, books} = await api('/api/books');
  const uniq = key => [...new Set(books.map(b => b[key]).filter(Boolean))];
  const opt = (key, values, label) => `<select data-f="${key}"><option value="">${label}</option>${values.map(v => `<option ${listFilters[key] === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select>`;
  app.innerHTML = `
    <h1>全部書籍</h1>
    <div class="toolbar">
      ${opt('subject', uniq('subject'), '全部學科')}
      ${opt('grade', uniq('grade'), '全部年級')}
      ${opt('type', uniq('type'), '讀本與教師手冊')}
      <input type="search" data-f="q" placeholder="搜尋書名或路徑" value="${esc(listFilters.q)}">
    </div>
    <div class="chips" id="chips"></div>
    <table class="books"><thead><tr><th>書名</th><th>學科／年級</th><th>類型</th><th>狀態</th><th>操作</th><th>註記</th></tr></thead><tbody></tbody></table>`;
  const tbody = app.querySelector('tbody');
  const chips = app.querySelector('#chips');
  function draw() {
    const base = books.filter(b => (!listFilters.subject || b.subject === listFilters.subject)
      && (!listFilters.grade || b.grade === listFilters.grade) && (!listFilters.type || b.type === listFilters.type)
      && (!listFilters.q || (b.title + b.book).toLowerCase().includes(listFilters.q.toLowerCase())));
    chips.innerHTML = [['', '全部', base.length], ...Object.entries(states).map(([k, v]) => [k, v, base.filter(b => b.state === k).length])]
      .map(([k, v, n]) => `<button class="chip" data-state="${k}" aria-pressed="${listFilters.state === k}">${esc(v)} ${n}</button>`).join('');
    const rows = base.filter(b => !listFilters.state || b.state === listFilters.state);
    tbody.innerHTML = rows.map(b => `<tr data-book="${esc(b.book)}">
      <td><b>${esc(b.title)}</b><span class="path">${esc(b.book)}</span></td>
      <td>${esc(b.subject === 'Science' ? '科學' : '歷史與地理')}<br><small>${esc(b.grade)}</small></td>
      <td>${b.type === 'Teacher Guide' ? '教師手冊' : '學生讀本'}</td>
      <td>${badge(b.state, b.label)}</td>
      <td class="actions">${actionButtons(b.state, b.transitions || [], true)}</td>
      <td>${b.pending_notes ? `待處理 ${b.pending_notes}` : ''}</td></tr>`).join('')
      || '<tr><td colspan="6">沒有符合條件的文件</td></tr>';
  }
  app.querySelectorAll('[data-f]').forEach(input => input.addEventListener('input', () => {
    listFilters[input.dataset.f] = input.value; draw();
  }));
  chips.addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) { listFilters.state = b.dataset.state; draw(); } });
  tbody.addEventListener('click', async e => {
    const tr = e.target.closest('tr[data-book]');
    if (!tr) return;
    if (e.target.closest('td.actions') && !e.target.closest('[data-to]')) return;
    const action = e.target.closest('[data-to]');
    if (!action) { location.hash = '#/book/' + encodeURIComponent(tr.dataset.book); return; }
    const row = books.find(b => b.book === tr.dataset.book);
    const to = action.dataset.to;
    action.disabled = true;
    try {
      await applyAction(row.book, row.state, to);
      flash(`「${row.title}」${doneMessage(row.state, to)}`);
      ({states, books} = await api('/api/books'));
      draw();
    } catch (err) { flash(err.message, true); action.disabled = false; }
  });
  draw();
}

// ---------- Book ----------
let current = null;
let activeTab = 'read';

async function showBook(book, keepTab = false) {
  if (!keepTab) activeTab = 'read';
  app.innerHTML = '<p>載入中…</p>';
  try {
    current = await api('/api/book?path=' + encodeURIComponent(book));
  } catch (err) {
    app.innerHTML = `<p><a href="#/">← 全部書籍</a></p><p class="is-error">載入書籍失敗：${esc(err.message)}</p>`;
    flash(err.message, true);
    return;
  }
  const c = current;
  const e = c.entry;
  const buttons = actionButtons(e.state, c.transitions);
  app.innerHTML = `
    <p><a href="#/">← 全部書籍</a></p>
    <div class="book-head">
      <div><h1>${esc(c.title)}</h1><div class="meta">${esc(c.book)}<br>${esc(e.subject)}・${esc(e.grade)}・${e.type === 'Teacher Guide' ? '教師手冊' : '學生讀本'}</div></div>
      <div class="panel state-box">
        <div class="row">狀態：${badge(e.state, c.label)}</div>
        <div class="row">${buttons || '<span class="meta">此狀態由 agent 推進，沒有可手動進行的操作</span>'}</div>
      </div>
    </div>
    <div class="tabs" role="tablist">
      <button role="tab" data-tab="read">預覽</button>
      <button role="tab" data-tab="edit">編輯內文</button>
    </div>
    <section id="tab"></section>`;
  app.querySelectorAll('[data-to]').forEach(b => b.addEventListener('click', () => changeState(b.dataset.to)));
  app.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => {
    if (dirty && b.dataset.tab !== activeTab) { flash('內文尚未儲存', true); return; }
    activeTab = b.dataset.tab; drawTab();
  }));
  drawTab();
}

async function changeState(state) {
  if (dirty) { flash('有未儲存的修改，請先儲存', true); return; }
  const from = current.entry.state;
  try {
    await applyAction(current.book, from, state);
    flash(doneMessage(from, state));
    showBook(current.book, true);
  } catch (err) { flash(err.message, true); }
}
async function applyAction(book, from, to) {
  if (from === 'revision' && to === 'review' && !confirm('取消修改會把這本書收回「待審核」；agent 尚未處理的註記會回到草稿。確定嗎？')) throw new Error('已取消');
  if (to === 'translated' && !confirm('重繪會把這本書送回「已翻譯」，由 ck-redraw-hg 整本重新規劃並重畫所有插圖。確定嗎？')) throw new Error('已取消');
  return api('/api/state', {path: book, state: to});
}
const doneMessage = (from, to) => ACTIONS[from + '>' + to]?.done || '狀態已更新';

function drawTab() {
  app.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === activeTab));
  const tab = app.querySelector('#tab');
  if (activeTab === 'edit') return drawEditor(tab);
  tab.innerHTML = current.html ? `<article class="reading prose">${current.html}</article>` : '<p>這份文件尚無 Markdown。</p>';
}

// ---------- Text editor ----------
function drawEditor(tab) {
  const locked = !current.editable;
  tab.innerHTML = `
    <div class="toolbar">
      ${locked ? `<span class="notice">${esc(LOCKED[current.entry.state] || '此狀態不可編輯。')}</span>` : `
      <button class="btn btn--primary" id="save">儲存</button>
      ${noteMenu()}
      <span class="meta" id="state-msg">直接修改內文；圖片引用會自動核對，存檔不會 commit。</span>`}
    </div>
    <div id="confirm"></div>
    <div class="editor"><textarea id="md" spellcheck="false" ${locked ? 'readonly' : ''}></textarea><div class="preview prose" id="pv"></div></div>`;
  const md = tab.querySelector('#md');
  const pv = tab.querySelector('#pv');
  md.value = current.text;
  pv.innerHTML = current.html;
  const sync = syncScroll(md, pv);
  if (locked) return;
  let timer;
  md.addEventListener('input', () => {
    dirty = true; tab.querySelector('#state-msg').textContent = '有未儲存的修改';
    clearTimeout(timer);
    timer = setTimeout(async () => {
      try {
        const r = await api('/api/render', {path: current.book, text: md.value});
        pv.innerHTML = r.html; sync.refresh();
        tab.querySelector('#state-msg').textContent = r.broken_anchors.length ? '失效的錨點：' + r.broken_anchors.join('、') : '有未儲存的修改';
      } catch (err) { flash(err.message, true); }
    }, 400);
  });
  const notes = tab.querySelector('#asset-notes');
  if (notes) {
    notes.querySelector('[data-toggle]').addEventListener('click', () => notes.classList.toggle('open'));
    notes.querySelectorAll('[data-note]').forEach(b => b.addEventListener('click', () => {
      notes.classList.remove('open');
      insertAssetNote(md, b.dataset.note);
    }));
  }
  tab.querySelector('#save').addEventListener('click', () => askSubmit(md.value));
}

// 插入註記: Science adds Gemini pictures, diagrams, animations, photos and labs; History readers add Gemini pictures. Both can
// change the picture or lab nearest above the cursor (a local edit; to replace a picture, add a new one).
function noteMenu() {
  const sci = current.science;
  if (!sci && !current.can_note) return '';
  const item = (kind, label) => `<button type="button" data-note="${kind}">${label}</button>`;
  return `<span class="note-menu" id="asset-notes"><button class="btn" type="button" data-toggle>插入註記 ▾</button><span class="menu">
    ${sci ? item('image', '🖼️ 新增插圖') + item('svg', '✏️ 新增圖解（SVG）') + item('svg-anim', '🎞️ 新增動圖（SVG）') + item('photo', '📷 新增照片') + item('lab', '🧪 新增互動 lab')
      : item('image', '🖼️ 新增插圖')}
    ${item('fix', sci ? '🔧 修改游標所在的圖片／照片／圖解／動圖／lab' : '🔧 修改游標所在的圖片')}</span></span>`;
}

// Notes are HTML comments: <!-- image|svg|svg-anim|photo|lab: … --> adds a picture at the cursor;
// <!-- *-fix: … --> goes right after the picture or lab nearest above the cursor.
const NOTE_HINT = {
  image: '這裡要畫什麼', svg: '這裡要畫什麼圖解、標出哪些東西', 'svg-anim': '要動起來說明什麼過程、哪些東西在動',
  photo: '要什麼照片（實物、地點或人物）', lab: '學生要動手做什麼、要看到什麼', fix: '要改什麼（其餘保持不變）',
};
const NOTE_RE = /<!--\s*(?:image(?:-fix)?|svg(?:-anim|-fix)?|photo(?:-fix)?|lab(?:-fix)?):/;
// Which fix marker the picture or lab on this line takes; null if the line has none.
function fixKind(line) {
  if (/<ck-lab\b/.test(line)) return 'lab-fix';
  const ref = (line.match(/!\[[^\]]*\]\(<?([^)>\s]+)>?\)/) || [])[1];
  if (!ref) return null;
  if (/\.svg(\?|$)/i.test(ref)) return /(^|\/)comics\//.test(ref) ? 'image-fix' : 'svg-fix';
  if (/\.webp(\?|$)/i.test(ref)) return 'image-fix';  // Gemini illustration (Science photos are .jpg/.png)
  return current.science ? 'photo-fix' : 'image-fix';
}
function insertAssetNote(md, kind) {
  const text = md.value;
  let at = md.selectionStart, type = kind;
  const fix = kind === 'fix';
  if (fix) {
    const lines = text.slice(0, text.indexOf('\n', at) < 0 ? text.length : text.indexOf('\n', at)).split('\n');
    let found = null, end = 0;
    for (let i = lines.length - 1; i >= 0; i--) {
      found = fixKind(lines[i]);
      if (found) { end = lines.slice(0, i + 1).join('\n').length; break; }
    }
    if (!found) { flash('游標上方找不到圖片或 lab；請把游標放在要修改的那一行（或其下方）', true); return; }
    type = found;
    const next = text.slice(end).match(/^\n\n?\*[^\n]*\*/);  // keep the caption line with its picture
    at = end + (next ? next[0].length : 0);
  }
  const hint = NOTE_HINT[kind];
  // Keep exactly one blank line on each side of the marker.
  const before = text.slice(0, at), after = text.slice(fix ? at : md.selectionEnd);
  const pre = before === '' || before.endsWith('\n\n') ? '' : before.endsWith('\n') ? '\n' : '\n\n';
  const post = after.startsWith('\n\n') ? '' : after.startsWith('\n') ? '\n' : '\n\n';
  const marker = `${pre}<!-- ${type}: ${hint} -->${post}`;
  md.setRangeText(marker, at, fix ? at : md.selectionEnd, 'end');
  const start = at + marker.indexOf(hint);
  md.focus(); md.setSelectionRange(start, start + hint.length);
  md.dispatchEvent(new Event('input'));
  flash('已插入註記，直接輸入取代提示文字');
}

// With image notes in the text of a book under review, saving asks whether to also send it to the agent (待修改).
function askSubmit(text) {
  const box = app.querySelector('#confirm');
  if (!current.can_note || !NOTE_RE.test(text)) return save(text, false, false);
  box.innerHTML = `<div class="confirm">內文有圖片註記。要把這本書送給 agent 處理（狀態改為「待修改」，期間不可編輯）嗎？
    <button class="btn btn--warn" id="submit">儲存並送出修改</button> <button class="btn btn--primary" id="only">僅儲存</button> <button class="btn" id="no">取消</button></div>`;
  box.querySelector('#submit').onclick = () => { box.innerHTML = ''; save(text, false, true); };
  box.querySelector('#only').onclick = () => { box.innerHTML = ''; save(text, false, false); };
  box.querySelector('#no').onclick = () => { box.innerHTML = ''; };
}

async function save(text, confirmDrop, submit) {
  const box = app.querySelector('#confirm');
  try {
    const saved = await api('/api/save', {path: current.book, text, confirm_drop: confirmDrop, submit});
    const comics = saved?.comics || {updated: [], skipped: []};
    const skipped = comics.skipped.map(s => `${s.page}（${s.reason}）`);
    dirty = false;
    flash((submit ? '已儲存並送出修改，狀態改為「待修改」' : '已儲存') + (comics.updated.length ? `，已更新漫畫對話：${comics.updated.join('、')}` : '')
      + (skipped.length ? `；未更新：${skipped.join('、')}，請交給 agent 調整版面` : ''), skipped.length > 0);
    showBook(current.book, true);
  } catch (err) {
    if (err.data?.needs_confirmation) {
      box.innerHTML = `<div class="confirm">這次修改會刪除插圖位置：${err.data.needs_confirmation.map(esc).join('、')}。圖檔會留在 Git 歷史。
        <button class="btn btn--warn" id="yes">確定刪除並儲存</button> <button class="btn" id="no">取消</button></div>`;
      box.querySelector('#yes').onclick = () => { box.innerHTML = ''; save(text, true, submit); };
      box.querySelector('#no').onclick = () => { box.innerHTML = ''; };
    } else if (err.data?.broken_anchors) {
      flash(err.message + '：' + err.data.broken_anchors.join('、'), true);
    } else flash(err.message, true);
  }
}

// ---------- Editor → preview scroll sync ----------
// Headings and images are anchors: the n-th anchor line in the Markdown is paired with the n-th
// h1–h6/img in the preview, and positions in between are interpolated. One direction only.
function syncScroll(md, pv) {
  // One hidden mirror for the whole page; re-rendering the editor reuses it.
  const mirror = document.getElementById('md-mirror') || document.body.appendChild(Object.assign(document.createElement('div'), {id: 'md-mirror'}));
  let src = [];
  function measure() {
    const cs = getComputedStyle(md);
    mirror.style.cssText = `position:absolute;visibility:hidden;left:-99999px;top:0;white-space:pre-wrap;overflow-wrap:break-word;`
      + `box-sizing:border-box;width:${md.clientWidth}px;padding:${cs.padding};font:${cs.font};letter-spacing:${cs.letterSpacing};tab-size:${cs.tabSize}`;
    mirror.textContent = '';
    const spans = [];
    let fence = false;
    for (const line of md.value.split('\n')) {
      if (/^\s*(```|~~~)/.test(line)) fence = !fence;
      const count = fence ? 0 : (/^#{1,6}\s/.test(line) ? 1 : 0) + (line.match(/!\[/g) || []).length;
      if (count) {
        const span = document.createElement('span');
        span.textContent = line;
        mirror.append(span, '\n');
        for (let i = 0; i < count; i++) spans.push(span);
      } else mirror.append(line + '\n');
    }
    src = spans.map(span => span.offsetTop);
  }
  function target() {
    const maxSrc = md.scrollHeight - md.clientHeight, maxDst = pv.scrollHeight - pv.clientHeight;
    if (maxSrc <= 0 || maxDst <= 0) return 0;
    const y = md.scrollTop;
    const els = [...pv.querySelectorAll('h1,h2,h3,h4,h5,h6,img')];
    if (els.length !== src.length) return y / maxSrc * maxDst;  // fallback: proportional
    const top = pv.getBoundingClientRect().top - pv.scrollTop;
    const a = [0], b = [0];
    els.forEach((el, i) => {
      const s = src[i], d = el.getBoundingClientRect().top - top - 12;
      if (s > a.at(-1) && s < maxSrc) { a.push(s); b.push(Math.max(b.at(-1), Math.min(d, maxDst))); }
    });
    a.push(maxSrc); b.push(maxDst);
    let k = 0;
    while (k < a.length - 2 && y >= a[k + 1]) k++;
    return b[k] + (y - a[k]) / (a[k + 1] - a[k] || 1) * (b[k + 1] - b[k]);
  }
  let frame = 0;
  const follow = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => { pv.scrollTop = target(); }); };
  let timer;
  const refresh = () => { clearTimeout(timer); timer = setTimeout(() => { measure(); follow(); }, 150); };
  md.addEventListener('scroll', follow, {passive: true});
  md.addEventListener('input', refresh);
  new ResizeObserver(refresh).observe(md);
  pv.querySelectorAll('img').forEach(img => img.addEventListener('load', follow, {once: true}));
  measure();
  return {refresh: () => { pv.querySelectorAll('img').forEach(img => img.addEventListener('load', follow, {once: true})); refresh(); }};
}

route();
