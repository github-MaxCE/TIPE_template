/* app/js/07_experiences.js — §8 expériences : index, éditeur LaTeX, pièces jointes, todos, aperçu
   Script classique (pas de module) : portée globale partagée, chargé dans l'ordre par index.html. Carte : app/README.md */
/* ============================================================
   8. Tab 3 — Expériences
   ============================================================ */
function currentExp() { return ws.experiencesIndex.find(e => e.id === currentExpId) || null; }
function expSkeleton(e, extra = '') {
  return `% ${e.id} — ${e.title}
% Date : ${e.date} · Statut : ${EXP_STATUS[e.status]}
% Projet : ${ws.title}

\\section*{Objectif}
${e.objective || ''}

\\section*{Matériel et montage}
${e.apparatus || ''}

\\section*{Protocole}
\\begin{enumerate}
  \\item
\\end{enumerate}

\\section*{Mesures brutes}
% Variable indépendante : ${e.varIndep || ''}
% Variable dépendante : ${e.varDep || ''}
% Incertitude visée : ${e.uncertainty || ''}

\\section*{Observations}

${extra}`;
}
function renderExpList() {
  const q = $('#expSearch').value.trim().toLowerCase(); const f = $('#expFilter').value;
  const list = $('#expList'); list.innerHTML = '';
  const items = ws.experiencesIndex.filter(e => (!f || e.status === f) && (!q || `${e.id} ${e.title} ${e.objective}`.toLowerCase().includes(q)));
  $('#expEmpty').hidden = items.length > 0;
  $('#expEmpty').textContent = ws.experiencesIndex.length ? 'Aucun résultat.' : 'Aucune expérience.';
  for (const e of items) {
    list.append(h('div', { class: 'list-item' + (e.id === currentExpId ? ' active' : ''), onclick: () => selectExperience(e.id) },
      h('span', { class: 'dot ' + e.status }),
      h('div', { class: 'meta' }, h('div', { class: 't' }, e.title || '(sans titre)'), h('div', { class: 's' }, `${e.id} · ${e.date} · ${EXP_STATUS[e.status]}`))));
  }
}
const EXP_META = { eTitle: 'title', eDate: 'date', eStatus: 'status', eObjective: 'objective', eApparatus: 'apparatus', eVarIndep: 'varIndep', eVarDep: 'varDep', eUncert: 'uncertainty' };
function renderExpEditor() {
  const e = currentExp(); const panel = $('#expEditorPanel');
  panel.style.opacity = e ? '1' : '.45'; panel.style.pointerEvents = e ? '' : 'none';
  for (const [id, key] of Object.entries(EXP_META)) $('#' + id).value = e ? (e[key] ?? '') : '';
  $('#eFile').textContent = e ? e.file : '';
  $('#eBody').value = e ? expText : '';
  renderAttachments(); renderTodos();
  if (!$('#ePreview').hidden) renderExpPreview();
  setExpStatusLine(e ? `${countWords(expText)} mots` : '—');
}
function setExpStatusLine(t) { $('#eStatusLine').textContent = t; }
async function selectExperience(id) {
  await flushTextSaves();
  currentExpId = id; const e = currentExp();
  expText = '';
  if (e && dirHandle) { try { expText = (await readWorkspaceFile(e.file)) ?? ''; } catch { expText = expSkeleton(e); toast(`Fichier ${e.file} introuvable — squelette régénéré`, 'warn'); scheduleTextSave('exp:' + e.id, e.file, expText); } }
  renderExpList(); renderExpEditor();
}
async function newExperience(prefill = {}) {
  if (!dirHandle) { toast('Ouvrez d\'abord un workspace', 'warn'); return null; }
  const title = prefill.title ?? await promptModal('Nouvelle expérience', 'Titre de l\'expérience', '', 'Ex. Étalonnage du capteur de flux');
  if (!title) return null;
  const n = ws.experiencesIndex.length + 1;
  let id = `exp_${String(n).padStart(2, '0')}`; let k = n;
  while (ws.experiencesIndex.some(e => e.id === id)) id = `exp_${String(++k).padStart(2, '0')}`;
  const e = { id, title, date: todayISO(), status: 'in_progress', file: `experiences/${id}_${slugify(title)}.tex`, objective: prefill.objective || '', apparatus: '', varIndep: '', varDep: '', uncertainty: '', attachments: [], todos: [] };
  ws.experiencesIndex.push(e);
  const body = expSkeleton(e, prefill.body || '');
  await writeWorkspaceFile(e.file, body);
  markDirty();
  currentExpId = e.id; expText = body; renderExpList(); renderExpEditor();
  toast(`${e.file} créé`, 'ok');
  return e;
}
function bindExpEditor() {
  for (const [id, key] of Object.entries(EXP_META)) $('#' + id).addEventListener('input', e => {
    const x = currentExp(); if (!x) return; x[key] = e.target.value; markDirty();
    const i = ws.experiencesIndex.indexOf(x); const items = $$('#expList .list-item');
    // light-touch refresh of the list without rebuilding (to keep focus)
    const li = items.find(el => el.classList.contains('active'));
    if (li) { li.querySelector('.t').textContent = x.title || '(sans titre)'; li.querySelector('.s').textContent = `${x.id} · ${x.date} · ${EXP_STATUS[x.status]}`; li.querySelector('.dot').className = 'dot ' + x.status; }
  });
  $('#eBody').addEventListener('input', e => { const x = currentExp(); if (!x) return; expText = e.target.value; scheduleTextSave('exp:' + x.id, x.file, expText); setExpStatusLine(`${countWords(expText)} mots · en attente…`); });
  $('#eBody').addEventListener('keydown', e => { if (e.key === 'Tab') { e.preventDefault(); const t = e.target; const s = t.selectionStart; t.setRangeText('  ', s, t.selectionEnd, 'end'); t.dispatchEvent(new Event('input')); } });
  $('#expSearch').addEventListener('input', renderExpList); $('#expFilter').addEventListener('change', renderExpList);
  $('#btnNewExp').addEventListener('click', () => newExperience());
  $('#btnDelExp').addEventListener('click', async () => {
    const x = currentExp(); if (!x) return;
    if (!(await confirmModal('Supprimer l\'expérience', `Supprimer « ${x.title} » et le fichier ${x.file} ?`, 'Supprimer'))) return;
    pendingTextSaves.delete('exp:' + x.id);
    await deleteWorkspaceFile(x.file);
    ws.experiencesIndex = ws.experiencesIndex.filter(e => e.id !== x.id); markDirty();
    currentExpId = ws.experiencesIndex[0]?.id || null; expText = '';
    if (currentExpId) await selectExperience(currentExpId); else { renderExpList(); renderExpEditor(); }
  });
  $('#btnExpPreview').addEventListener('click', () => { const p = $('#ePreview'), b = $('#eBody'); p.hidden = !p.hidden; b.hidden = !p.hidden; if (!p.hidden) renderExpPreview(); });
  $('#btnAttach').addEventListener('click', attachFiles);
  $('#todoInput').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.value.trim()) { const x = currentExp(); if (!x) return; x.todos.push({ text: e.target.value.trim(), done: false }); e.target.value = ''; markDirty(); renderTodos(); } });
  $('#btnInsertInterp').addEventListener('click', () => {
    const x = currentExp(); const t = $('#interpBox').value.trim(); if (!x || !t) { toast('Rien à insérer', 'warn'); return; }
    const block = `\n\\section*{Interprétation (${todayISO()})}\n${t}\n`;
    const ta = $('#eBody'); const pos = ta.selectionStart ?? expText.length;
    expText = pos > 0 && pos < expText.length ? expText.slice(0, pos) + block + expText.slice(pos) : expText + block;
    ta.value = expText; scheduleTextSave('exp:' + x.id, x.file, expText); $('#interpBox').value = ''; toast('Interprétation insérée dans le log', 'ok');
  });
  $('#btnInterpTodo').addEventListener('click', () => { const x = currentExp(); const t = $('#interpBox').value.trim(); if (!x || !t) return; x.todos.push({ text: t.split('\n')[0].slice(0, 140), done: false }); markDirty(); renderTodos(); toast('Checkpoint ajouté', 'ok'); });
}
function renderAttachments() {
  const e = currentExp(); const wrap = $('#eAttach'); wrap.innerHTML = '';
  if (!e) return;
  for (const a of e.attachments) wrap.append(h('span', { class: 'attach' }, a,
    h('button', { title: 'Insérer la référence dans le log', onclick: () => insertAttachmentRef(a) }, '↵'),
    h('button', { title: 'Retirer', onclick: () => { e.attachments = e.attachments.filter(x => x !== a); markDirty(); renderAttachments(); } }, '×')));
  if (!e.attachments.length) wrap.append(h('span', { class: 'faint small' }, 'aucun'));
}
async function attachFiles() {
  const e = currentExp(); if (!e) return;
  if (!('showOpenFilePicker' in window)) { toast('Sélecteur de fichiers indisponible', 'warn'); return; }
  try {
    const handles = await window.showOpenFilePicker({ multiple: true, types: [{ description: 'Figures et données', accept: { 'image/png': ['.png'], 'image/jpeg': ['.jpg', '.jpeg'], 'text/csv': ['.csv'], 'application/pdf': ['.pdf'] } }] });
    for (const fh of handles) {
      let rel = fh.name;
      try { const p = await dirHandle.resolve(fh); if (p) rel = p.join('/'); } catch { }
      if (!e.attachments.includes(rel)) e.attachments.push(rel);
    }
    markDirty(); renderAttachments();
  } catch (err) { if (err.name !== 'AbortError') toast(err.message, 'danger'); }
}
function insertAttachmentRef(name) {
  const e = currentExp(); if (!e) return;
  const isImg = /\.(png|jpe?g|pdf)$/i.test(name);
  const snippet = isImg ? `\n\\begin{figure}[h]\\centering\n  \\includegraphics[width=0.8\\linewidth]{${name}}\n  \\caption{}\n\\end{figure}\n` : `\n% Données : ${name}\n`;
  expText += snippet; $('#eBody').value = expText; scheduleTextSave('exp:' + e.id, e.file, expText);
}
function renderTodos() {
  const e = currentExp(); const wrap = $('#todoList'); wrap.innerHTML = '';
  if (!e) return;
  e.todos.forEach((t, i) => wrap.append(h('div', { class: 'todo' + (t.done ? ' done' : '') },
    h('input', { type: 'checkbox', checked: t.done, onchange: ev => { t.done = ev.target.checked; markDirty(); renderTodos(); } }),
    h('span', {}, t.text),
    h('button', { class: 'btn xs ghost', onclick: () => { e.todos.splice(i, 1); markDirty(); renderTodos(); } }, icon('i-x')))));
  if (!e.todos.length) wrap.append(h('div', { class: 'empty' }, 'Aucun checkpoint. Mesures à refaire, matériel à demander…'));
}
/* Markdown/LaTeX-lite preview */
function renderLite(src) {
  let s = esc(src);
  s = s.replace(/\\(section|subsection|subsubsection)\*?\{([^}]*)\}/g, (m, k, t) => k === 'section' ? `<h3>${t}</h3>` : `<h4>${t}</h4>`);
  s = s.replace(/\\textbf\{([^}]*)\}/g, '<b>$1</b>').replace(/\\textit\{([^}]*)\}/g, '<i>$1</i>').replace(/\\emph\{([^}]*)\}/g, '<i>$1</i>');
  s = s.replace(/\\(begin|end)\{(itemize|enumerate|figure|center|table)\}(\[[^\]]*\])?/g, '').replace(/\\centering/g, '');
  s = s.replace(/\\includegraphics(\[[^\]]*\])?\{([^}]*)\}/g, '<code>[figure : $2]</code>').replace(/\\caption\{([^}]*)\}/g, '<i>$1</i>');
  s = s.replace(/^\s*\\item\s*(.*)$/gm, '<li>$1</li>');
  s = s.replace(/^###\s+(.*)$/gm, '<h4>$1</h4>').replace(/^##\s+(.*)$/gm, '<h3>$1</h3>').replace(/^#\s+(.*)$/gm, '<h2>$1</h2>');
  s = s.replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>').replace(/`([^`\n]+)`/g, '<code>$1</code>');
  s = s.replace(/^\s*[-*]\s+(.*)$/gm, '<li>$1</li>');
  s = s.replace(/^%.*$/gm, m => `<span class="tex-comment">${m}</span>`);
  s = s.replace(/(?:<li>.*<\/li>\n?)+/g, m => `<ul>${m}</ul>`);
  return s.split(/\n{2,}/).map(p => { const t = p.trim(); if (!t) return ''; return /^<(h\d|ul)/.test(t) ? t : `<p>${t.replace(/\n/g, '<br>')}</p>`; }).join('');
}
function renderExpPreview() {
  const box = $('#ePreview'); box.innerHTML = renderLite(expText);
  if (window.renderMathInElement) { try { renderMathInElement(box, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '\\[', right: '\\]', display: true }, { left: '$', right: '$', display: false }, { left: '\\(', right: '\\)', display: false }], throwOnError: false }); } catch (e) { console.warn(e); } }
}

