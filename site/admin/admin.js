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
  'review>revision': {label: '修改', warn: true, done: '已送出修改，狀態改為「待修改」'},
  'review>approved': {label: '通過', primary: true, done: '已通過審核'},
  'approved>review': {label: '重審', done: '已改回待審核'},
  'approved>published': {label: '發布', primary: true, done: '已發布'},
  'published>approved': {label: '撤回', warn: true, done: '已撤回'},
  'revision>review': {label: '取消修改', warn: true, done: '已取消修改，狀態改回「待審核」；未處理的註記回到草稿'},
};
const LOCKED = {approved: '已審核的書不可編輯；要修改請先按「重審」。', published: '已發布的書不可編輯；要修改請先「撤回」再「重審」。',
  revision: '待修改的書正由 agent 處理，暫時不可編輯。'};

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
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
const NEEDS_NOTES = '先到「編輯圖片」寫註記並儲存';
// One button per legal human transition; 修改 stays disabled until image notes are drafted.
function actionButtons(from, transitions, hasDraft, small = false) {
  const legal = new Set(transitions.map(t => t.state));
  return Object.entries(ACTIONS).filter(([key]) => key.startsWith(from + '>') && legal.has(key.split('>')[1])).map(([key, a]) => {
    const to = key.split('>')[1];
    const off = to === 'revision' && !hasDraft;
    return `<button class="btn ${a.primary ? 'btn--primary' : ''} ${a.warn ? 'btn--warn' : ''} ${small ? 'btn--small' : ''}" data-to="${to}" ${off ? `disabled title="${NEEDS_NOTES}"` : ''}>${a.label}</button>`;
  }).join(' ');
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
      <td class="actions">${actionButtons(b.state, b.transitions || [], b.draft_notes > 0, true)}</td>
      <td>${b.draft_notes ? `草稿 ${b.draft_notes}` : ''}${b.pending_notes ? ` 待處理 ${b.pending_notes}` : ''}</td></tr>`).join('')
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
  const hasDraft = (draftRound()?.notes || []).length > 0;
  const buttons = actionButtons(e.state, c.transitions, hasDraft);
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
      ${c.redrawn ? '<button role="tab" data-tab="images">編輯圖片</button>' : ''}
    </div>
    <section id="tab"></section>`;
  app.querySelectorAll('[data-to]').forEach(b => b.addEventListener('click', () => changeState(b.dataset.to)));
  app.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => {
    if (dirty && b.dataset.tab !== activeTab) { flash(activeTab === 'images' ? '圖片註記尚未儲存' : '內文尚未儲存', true); return; }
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
// 修改 sends the draft image notes to the agent (review → revision); every other action is a plain transition.
async function applyAction(book, from, to) {
  if (to === 'revision') return api('/api/submit', {path: book});
  if (from === 'revision' && to === 'review' && !confirm('取消修改會把這本書收回「待審核」；agent 尚未處理的註記會回到草稿。確定嗎？')) throw new Error('已取消');
  if (to === 'translated' && !confirm('重繪會把這本書送回「已翻譯」，由 ck-redraw-hg 整本重新規劃並重畫所有插圖。確定嗎？')) throw new Error('已取消');
  return api('/api/state', {path: book, state: to});
}
const doneMessage = (from, to) => ACTIONS[from + '>' + to]?.done || '狀態已更新';

function drawTab() {
  app.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === activeTab));
  const tab = app.querySelector('#tab');
  if (activeTab === 'edit') return drawEditor(tab);
  if (activeTab === 'images') return drawImages(tab);
  tab.innerHTML = current.html ? `<article class="reading prose">${current.html}</article>` : '<p>這份文件尚無 Markdown。</p>';
}

// ---------- Text editor ----------
function drawEditor(tab) {
  const locked = !current.editable;
  tab.innerHTML = `
    <div class="toolbar">
      ${locked ? `<span class="notice">${esc(LOCKED[current.entry.state] || '此狀態不可編輯。')}</span>` : `
      <button class="btn btn--primary" id="save">儲存</button>
      ${current.can_note ? '<button class="btn" id="figure" title="在游標位置插入，之後到「編輯圖片」寫下要畫什麼">插入新插圖位置</button>' : ''}
      ${current.book.startsWith('Science/') ? `<span class="note-menu" id="asset-notes"><button class="btn" type="button" data-toggle>插入註記 ▾</button><span class="menu">
        <button type="button" data-note="svg">✏️ 新增圖解（SVG）</button>
        <button type="button" data-note="svg-anim">🎞️ 新增動圖（SVG）</button>
        <button type="button" data-note="photo">📷 新增照片</button>
        <button type="button" data-note="lab">🧪 新增互動 lab</button>
        <button type="button" data-note="fix">🔧 修改游標所在的圖／lab</button></span></span>` : ''}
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
  const figure = tab.querySelector('#figure');
  if (figure) figure.addEventListener('click', () => {
    const id = nextNoteId();
    const marker = `\n\n<!-- new-figure: ${id} -->\n\n`;
    md.setRangeText(marker, md.selectionStart, md.selectionEnd, 'end');
    md.dispatchEvent(new Event('input'));
    pendingNewFigures.push({id, new_figure: true, redraw: true, text: ''});
    flash(`已插入 ${id}；儲存後到「編輯圖片」寫下要畫的內容`);
  });
  const notes = tab.querySelector('#asset-notes');
  if (notes) {
    notes.querySelector('[data-toggle]').addEventListener('click', () => notes.classList.toggle('open'));
    notes.querySelectorAll('[data-note]').forEach(b => b.addEventListener('click', () => {
      notes.classList.remove('open');
      insertAssetNote(md, b.dataset.note);
    }));
  }
  tab.querySelector('#save').addEventListener('click', () => save(md.value, false));
}

// Science asset annotations: <!-- svg|svg-anim|photo|lab: … --> adds an asset at the cursor;
// <!-- svg-fix|photo-fix|lab-fix: … --> goes right after the image or lab nearest above the cursor.
const NOTE_HINT = {
  svg: '這裡要畫什麼圖解、標出哪些東西', 'svg-anim': '要動起來說明什麼過程、哪些東西在動', photo: '要什麼照片（實物、地點或人物）',
  lab: '學生要動手做什麼、要看到什麼', fix: '要改什麼',
};
function insertAssetNote(md, kind) {
  const text = md.value;
  let at = md.selectionStart, type = kind;
  if (kind === 'fix') {
    const lines = text.slice(0, text.indexOf('\n', at) < 0 ? text.length : text.indexOf('\n', at)).split('\n');
    let found = null, end = 0;
    for (let i = lines.length - 1; i >= 0; i--) {
      const l = lines[i];
      const m = l.match(/<ck-lab\b/) ? 'lab' : (l.match(/!\[[^\]]*\]\(([^)]+)\)/) || [])[1];
      if (m) { found = m === 'lab' ? 'lab' : /\.svg(\?|$)/i.test(m) ? 'svg' : 'photo'; end = lines.slice(0, i + 1).join('\n').length; break; }
    }
    if (!found) { flash('游標上方找不到圖片或 lab；請把游標放在要修改的圖片或 lab 那一行（或其下方）', true); return; }
    type = found + '-fix';
    const next = text.slice(end).match(/^\n\*[^\n]*\*/);  // keep the caption line with its image
    at = end + (next ? next[0].length : 0);
  }
  const hint = NOTE_HINT[kind];
  // Keep exactly one blank line on each side of the marker.
  const before = text.slice(0, at), after = text.slice(kind === 'fix' ? at : md.selectionEnd);
  const pre = before === '' || before.endsWith('\n\n') ? '' : before.endsWith('\n') ? '\n' : '\n\n';
  const post = after.startsWith('\n\n') ? '' : after.startsWith('\n') ? '\n' : '\n\n';
  const marker = `${pre}<!-- ${type}: ${hint} -->${post}`;
  md.setRangeText(marker, at, kind === 'fix' ? at : md.selectionEnd, 'end');
  const start = at + marker.indexOf(hint);
  md.focus(); md.setSelectionRange(start, start + hint.length);
  md.dispatchEvent(new Event('input'));
  flash('已插入註記，直接輸入取代提示文字；儲存後請 agent 處理註記');
}

const pendingNewFigures = [];
function nextNoteId() {
  const used = new Set([...allNotes().map(n => n.id), ...pendingNewFigures.map(n => n.id)]);
  let n = parseInt(current.next_note_id.slice(1), 10);
  while (used.has('n' + n)) n++;
  return 'n' + n;
}
function allNotes() { return current.reviews.rounds.flatMap(r => r.notes); }
function draftRound() { const r = current.reviews.rounds.at(-1); return r && !r.submitted_at ? r : null; }

async function save(text, confirmDrop) {
  const box = app.querySelector('#confirm');
  try {
    const saved = await api('/api/save', {path: current.book, text, confirm_drop: confirmDrop});
    if (pendingNewFigures.length) {
      const notes = [...(draftRound()?.notes || []), ...pendingNewFigures.map(n => ({...n, text: n.text || '（請填寫要畫的內容）'}))];
      await api('/api/notes', {path: current.book, notes});
      pendingNewFigures.length = 0;
    }
    const comics = saved?.comics || {updated: [], skipped: []};
    const skipped = comics.skipped.map(s => `${s.page}（${s.reason}）`);
    dirty = false;
    flash('已儲存' + (comics.updated.length ? `，已更新漫畫對話：${comics.updated.join('、')}` : '')
      + (skipped.length ? `；未更新：${skipped.join('、')}，請交給 agent 調整版面` : ''), skipped.length > 0);
    showBook(current.book, true);
  } catch (err) {
    if (err.data?.needs_confirmation) {
      box.innerHTML = `<div class="confirm">這次修改會刪除插圖位置：${err.data.needs_confirmation.map(esc).join('、')}。圖檔會留在 Git 歷史。
        <button class="btn btn--warn" id="yes">確定刪除並儲存</button> <button class="btn" id="no">取消</button></div>`;
      box.querySelector('#yes').onclick = () => { box.innerHTML = ''; save(text, true); };
      box.querySelector('#no').onclick = () => { box.innerHTML = ''; };
    } else if (err.data?.broken_anchors) {
      flash(err.message + '：' + err.data.broken_anchors.join('、'), true);
    } else flash(err.message, true);
  }
}

// ---------- Image notes ----------
const SLOT_KIND = {image_link: '（連結）', svg: '（圖解）', photo: '（照片）', comic: '（漫畫）', lab: '（互動實驗）'};
function drawImages(tab) {
  const draft = draftRound();
  const draftBySlot = Object.fromEntries((draft?.notes || []).filter(n => n.slot_id).map(n => [n.slot_id, n]));
  const history = allNotes().filter(n => current.reviews.rounds.find(r => r.notes.includes(n))?.submitted_at);
  const newNotes = (draft?.notes || []).filter(n => n.new_figure);
  const locked = !current.can_note;
  const off = locked ? 'disabled' : '';
  const statusLabel = {open: '待處理', done: '已完成', failed: '失敗，需你決定'};
  tab.innerHTML = `
    <div class="toolbar">
      ${locked ? `<span class="notice">只有「待審核」的書可以編輯圖片。${esc(LOCKED[current.entry.state] || '')}</span>` : `
      <button class="btn" id="save-notes">儲存註記</button>
      <button class="btn btn--warn" id="submit">修改</button>
      <span class="meta">在要修改的圖下寫註記；未勾「整張重畫」時 agent 只做局部修改，失敗會停下來回報。「修改」會儲存註記並把書交給 ck-revise。</span>`}
    </div>
    ${newNotes.length ? `<h3>新增插圖位置</h3><div class="slots">${newNotes.map(n => `
      <div class="slot new-note has-note" data-new="${esc(n.id)}"><div class="new-figure">${esc(n.id)}</div><div class="body">
      <textarea placeholder="這裡要畫什麼" ${off}>${esc(n.text)}</textarea></div></div>`).join('')}</div><h3>現有插圖</h3>` : ''}
    <div class="slots">${current.slots.map(s => {
      const d = draftBySlot[s.slot_id];
      const past = history.filter(n => n.slot_id === s.slot_id);
      return `<div class="slot ${d ? 'has-note' : ''}" data-slot="${esc(s.slot_id)}">
        <img loading="lazy" src="${esc(s.url)}" alt="${esc(s.alt)}">
        <div class="body">
          <div class="cap">${esc(s.slot_id)}${SLOT_KIND[s.kind] || ''}・${esc(s.alt).slice(0, 80)}</div>
          <textarea placeholder="例如：右下方的物件要移除" ${off}>${esc(d?.text || '')}</textarea>
          <label><input type="checkbox" ${d?.redraw ? 'checked' : ''} ${off}> 整張重畫</label>
          ${past.length ? `<ul class="history">${past.map(n => `<li><span class="status-${n.status}">${statusLabel[n.status]}</span> ${esc(n.text)}${n.result?.message ? '：' + esc(n.result.message) : ''}</li>`).join('')}</ul>` : ''}
        </div></div>`;
    }).join('')}</div>`;
  tab.querySelectorAll('.slot img').forEach(img => img.addEventListener('click', () => {
    const box = el(`<div class="lightbox"><img src="${img.src}" alt=""></div>`);
    box.onclick = () => box.remove(); document.body.append(box);
  }));
  if (locked) return;
  tab.addEventListener('input', () => { dirty = true; });
  const collect = () => [
    ...[...tab.querySelectorAll('[data-new]')].map(c => ({id: c.dataset.new, new_figure: true, redraw: true, text: c.querySelector('textarea').value})),
    ...[...tab.querySelectorAll('[data-slot]')].map(c => ({
      id: draftBySlot[c.dataset.slot]?.id, slot_id: c.dataset.slot,
      text: c.querySelector('textarea').value, redraw: c.querySelector('input[type=checkbox]').checked})),
  ];
  const saveNotes = async () => { const r = await api('/api/notes', {path: current.book, notes: collect()}); current.reviews = r.reviews; dirty = false; };
  tab.querySelector('#save-notes').addEventListener('click', async () => {
    try { await saveNotes(); flash('註記已儲存'); showBook(current.book, true); } catch (err) { flash(err.message, true); }
  });
  tab.querySelector('#submit').addEventListener('click', async () => {
    try { await saveNotes(); await sendBack(); showBook(current.book, true); }
    catch (err) { flash(err.message, true); }
  });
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
