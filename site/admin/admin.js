// Local admin UI. Talks to scripts/admin_server.py; no build step, no external libraries.
'use strict';
const app = document.getElementById('app');
const flashEl = document.getElementById('flash');
let dirty = false;
let listFilters = {subject: '', grade: '', type: '', state: '', published: false, q: ''};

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
  const {states, books} = await api('/api/books');
  const uniq = key => [...new Set(books.map(b => b[key]).filter(Boolean))];
  const opt = (key, values, label) => `<select data-f="${key}"><option value="">${label}</option>${values.map(v => `<option ${listFilters[key] === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select>`;
  app.innerHTML = `
    <h1>全部書籍</h1>
    <div class="toolbar">
      ${opt('subject', uniq('subject'), '全部學科')}
      ${opt('grade', uniq('grade'), '全部年級')}
      ${opt('type', uniq('type'), '讀本與教師指南')}
      <label><input type="checkbox" data-f="published" ${listFilters.published ? 'checked' : ''}> 只看已公開</label>
      <input type="search" data-f="q" placeholder="搜尋書名或路徑" value="${esc(listFilters.q)}">
    </div>
    <div class="chips" id="chips"></div>
    <table class="books"><thead><tr><th>書名</th><th>學科／年級</th><th>類型</th><th>狀態</th><th>公開</th><th>註記</th></tr></thead><tbody></tbody></table>`;
  const tbody = app.querySelector('tbody');
  const chips = app.querySelector('#chips');
  function draw() {
    const base = books.filter(b => (!listFilters.subject || b.subject === listFilters.subject)
      && (!listFilters.grade || b.grade === listFilters.grade) && (!listFilters.type || b.type === listFilters.type)
      && (!listFilters.published || b.published)
      && (!listFilters.q || (b.title + b.book).toLowerCase().includes(listFilters.q.toLowerCase())));
    chips.innerHTML = [['', '全部', base.length], ...Object.entries(states).map(([k, v]) => [k, v, base.filter(b => b.state === k).length])]
      .map(([k, v, n]) => `<button class="chip" data-state="${k}" aria-pressed="${listFilters.state === k}">${esc(v)} ${n}</button>`).join('');
    const rows = base.filter(b => !listFilters.state || b.state === listFilters.state);
    tbody.innerHTML = rows.map(b => `<tr data-book="${esc(b.book)}">
      <td><b>${esc(b.title)}</b><span class="path">${esc(b.book)}</span></td>
      <td>${esc(b.subject === 'Science' ? '科學' : '歷史與地理')}<br><small>${esc(b.grade)}</small></td>
      <td>${b.type === 'Teacher Guide' ? '教師指南' : '學生讀本'}</td>
      <td>${badge(b.state, b.label)}</td>
      <td>${b.published ? '<span class="pub">●</span>' : ''}</td>
      <td>${b.draft_notes ? `草稿 ${b.draft_notes}` : ''}${b.pending_notes ? ` 待處理 ${b.pending_notes}` : ''}</td></tr>`).join('')
      || '<tr><td colspan="6">沒有符合條件的文件</td></tr>';
  }
  app.querySelectorAll('[data-f]').forEach(input => input.addEventListener('input', () => {
    listFilters[input.dataset.f] = input.type === 'checkbox' ? input.checked : input.value; draw();
  }));
  chips.addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) { listFilters.state = b.dataset.state; draw(); } });
  tbody.addEventListener('click', e => { const tr = e.target.closest('tr[data-book]'); if (tr) location.hash = '#/book/' + encodeURIComponent(tr.dataset.book); });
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
  const forceOptions = Object.entries(c.all_states).map(([k, v]) => `<option value="${k}" ${k === e.state ? 'selected' : ''}>${esc(v)}</option>`).join('');
  app.innerHTML = `
    <p><a href="#/">← 全部書籍</a></p>
    <div class="book-head">
      <div><h1>${esc(c.title)}</h1><div class="meta">${esc(c.book)}<br>${esc(e.subject)}・${esc(e.grade)}・${e.type === 'Teacher Guide' ? '教師指南' : '學生讀本'}</div></div>
      <div class="panel state-box">
        <div class="row">狀態：${badge(e.state, c.label)} ${e.published ? '<span class="pub">● 已公開</span>' : '<span class="meta">未公開</span>'}</div>
        <div class="row">${c.transitions.map(t => `<button class="btn ${t.state === 'publishable' ? 'btn--primary' : ''}" data-to="${t.state}" title="通常由 ${esc(t.by)} 執行">→ ${esc(t.label)}</button>`).join('') || '<span class="meta">目前沒有可手動進行的轉換</span>'}</div>
        <div class="row"><label><input type="checkbox" id="pub" ${e.published ? 'checked' : ''} ${!e.published && e.state !== 'publishable' ? 'disabled' : ''}> 出現在公開網站</label></div>
        <details><summary>進階：強制改狀態</summary><div class="row"><select id="force">${forceOptions}</select><button class="btn btn--warn" id="force-go">強制套用</button></div></details>
      </div>
    </div>
    <div class="tabs" role="tablist">
      <button role="tab" data-tab="read">預覽</button>
      <button role="tab" data-tab="edit">編輯內文</button>
      ${c.redrawn ? '<button role="tab" data-tab="images">圖片註記</button>' : ''}
    </div>
    <section id="tab"></section>`;
  app.querySelectorAll('[data-to]').forEach(b => b.addEventListener('click', () => changeState(b.dataset.to, false)));
  app.querySelector('#force-go').addEventListener('click', () => changeState(app.querySelector('#force').value, true));
  app.querySelector('#pub').addEventListener('change', async ev => {
    try { await api('/api/published', {path: c.book, published: ev.target.checked}); flash(ev.target.checked ? '已設為公開' : '已取消公開'); showBook(c.book, true); }
    catch (err) { flash(err.message, true); ev.target.checked = !ev.target.checked; }
  });
  app.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => {
    if (dirty && activeTab === 'edit' && b.dataset.tab !== 'edit') { flash('內文尚未儲存', true); return; }
    activeTab = b.dataset.tab; drawTab();
  }));
  drawTab();
}

async function changeState(state, force) {
  try { await api('/api/state', {path: current.book, state, force}); flash('狀態已更新'); showBook(current.book, true); }
  catch (err) { flash(err.message, true); }
}

function drawTab() {
  app.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === activeTab));
  const tab = app.querySelector('#tab');
  if (activeTab === 'edit') return drawEditor(tab);
  if (activeTab === 'images') return drawImages(tab);
  tab.innerHTML = current.html ? `<article class="reading prose">${current.html}</article>` : '<p>這份文件尚無 Markdown。</p>';
}

// ---------- Text editor ----------
function drawEditor(tab) {
  tab.innerHTML = `
    <div class="toolbar">
      <button class="btn btn--primary" id="save">儲存</button>
      ${current.redrawn ? '<button class="btn" id="figure" title="在游標位置插入，之後到「圖片註記」寫下要畫什麼">插入新插圖位置</button>' : ''}
      <span class="meta" id="state-msg">直接修改內文；圖片引用會自動核對，存檔不會 commit。</span>
    </div>
    <div id="confirm"></div>
    <div class="editor"><textarea id="md" spellcheck="false"></textarea><div class="preview prose" id="pv"></div></div>`;
  const md = tab.querySelector('#md');
  const pv = tab.querySelector('#pv');
  md.value = current.text;
  pv.innerHTML = current.html;
  let timer;
  md.addEventListener('input', () => {
    dirty = true; tab.querySelector('#state-msg').textContent = '有未儲存的修改';
    clearTimeout(timer);
    timer = setTimeout(async () => {
      try {
        const r = await api('/api/render', {path: current.book, text: md.value});
        const top = pv.scrollTop; pv.innerHTML = r.html; pv.scrollTop = top;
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
    flash(`已插入 ${id}；儲存後到「圖片註記」寫下要畫的內容`);
  });
  tab.querySelector('#save').addEventListener('click', () => save(md.value, false));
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
    await api('/api/save', {path: current.book, text, confirm_drop: confirmDrop});
    if (pendingNewFigures.length) {
      const notes = [...(draftRound()?.notes || []), ...pendingNewFigures.map(n => ({...n, text: n.text || '（請填寫要畫的內容）'}))];
      await api('/api/notes', {path: current.book, notes});
      pendingNewFigures.length = 0;
    }
    dirty = false; flash('已儲存');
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
function drawImages(tab) {
  const draft = draftRound();
  const draftBySlot = Object.fromEntries((draft?.notes || []).filter(n => n.slot_id).map(n => [n.slot_id, n]));
  const history = allNotes().filter(n => current.reviews.rounds.find(r => r.notes.includes(n))?.submitted_at);
  const newNotes = (draft?.notes || []).filter(n => n.new_figure);
  const canSubmit = ['review', 'publishable'].includes(current.entry.state);
  const statusLabel = {open: '待處理', done: '已完成', failed: '失敗，需你決定'};
  tab.innerHTML = `
    <div class="toolbar">
      <button class="btn" id="save-notes">儲存註記</button>
      <button class="btn btn--primary" id="submit" ${canSubmit ? '' : 'disabled'} title="${canSubmit ? '' : '只有待審核或可發布的書可以送出'}">送出給 agent</button>
      <span class="meta">在要修改的圖下寫註記；未勾「整張重畫」時 agent 只做局部修改，失敗會停下來回報。</span>
    </div>
    ${newNotes.length ? `<h3>新增插圖位置</h3><div class="slots">${newNotes.map(n => `
      <div class="slot new-note has-note" data-new="${esc(n.id)}"><div class="new-figure">${esc(n.id)}</div><div class="body">
      <textarea placeholder="這裡要畫什麼">${esc(n.text)}</textarea></div></div>`).join('')}</div><h3>現有插圖</h3>` : ''}
    <div class="slots">${current.slots.map(s => {
      const d = draftBySlot[s.slot_id];
      const past = history.filter(n => n.slot_id === s.slot_id);
      return `<div class="slot ${d ? 'has-note' : ''}" data-slot="${esc(s.slot_id)}">
        <img loading="lazy" src="${esc(s.url)}" alt="${esc(s.alt)}">
        <div class="body">
          <div class="cap">${esc(s.slot_id)}${s.kind === 'image_link' ? '（連結）' : ''}・${esc(s.alt).slice(0, 80)}</div>
          <textarea placeholder="例如：右下方的物件要移除">${esc(d?.text || '')}</textarea>
          <label><input type="checkbox" ${d?.redraw ? 'checked' : ''}> 整張重畫</label>
          ${past.length ? `<ul class="history">${past.map(n => `<li><span class="status-${n.status}">${statusLabel[n.status]}</span> ${esc(n.text)}${n.result?.message ? '：' + esc(n.result.message) : ''}</li>`).join('')}</ul>` : ''}
        </div></div>`;
    }).join('')}</div>`;
  tab.querySelectorAll('.slot img').forEach(img => img.addEventListener('click', () => {
    const box = el(`<div class="lightbox"><img src="${img.src}" alt=""></div>`);
    box.onclick = () => box.remove(); document.body.append(box);
  }));
  tab.addEventListener('input', () => { dirty = true; });
  const collect = () => [
    ...[...tab.querySelectorAll('[data-new]')].map(c => ({id: c.dataset.new, new_figure: true, redraw: true, text: c.querySelector('textarea').value})),
    ...[...tab.querySelectorAll('[data-slot]')].map(c => ({
      id: draftBySlot[c.dataset.slot]?.id, slot_id: c.dataset.slot,
      text: c.querySelector('textarea').value, redraw: c.querySelector('input[type=checkbox]').checked})),
  ];
  const saveNotes = async () => { const r = await api('/api/notes', {path: current.book, notes: collect()}); current.reviews = r.reviews; dirty = false; };
  tab.querySelector('#save-notes').addEventListener('click', async () => {
    try { await saveNotes(); flash('註記已儲存'); drawImages(tab); } catch (err) { flash(err.message, true); }
  });
  tab.querySelector('#submit').addEventListener('click', async () => {
    try { await saveNotes(); await api('/api/submit', {path: current.book}); flash('已送出，狀態改為「待 agent 修改」'); showBook(current.book, true); }
    catch (err) { flash(err.message, true); }
  });
}

route();
