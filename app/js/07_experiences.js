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
  setExpView(expView);
  setExpStatusLine(e ? `${countWords(expText)} mots` : '—');
}
/* Vue « Étapes » (protocole à suivre, une remarque par étape) ou « Journal » (texte LaTeX) */
let expView = 'steps';   // vue par défaut, avec ou sans workspace ; ensuite, dernier choix de l'élève
const openSteps = new Set();   // étapes dépliées (clé : expérience + étape), non enregistré
/* Une ligne de `detail` = une sous-étape numérotée ; « Attendu : » et « Attention : » donnent un encadré */
function stepDetail(detail) {
  const box = h('div', { class: 'step-detail' }); let list = null;
  for (const line of (detail || '').split('\n').map(x => x.trim()).filter(Boolean)) {
    const m = line.match(/^(Attendu|Attention)\s*:\s*(.*)$/);
    if (m) { box.append(h('div', { class: 'step-note' + (m[1] === 'Attention' ? ' warn' : '') }, h('b', {}, m[1] + ' : '), m[2])); continue; }
    if (!list) box.append(list = h('ol'));
    list.append(h('li', {}, line));
  }
  return box;
}
function setExpView(v) {
  expView = v; const steps = v === 'steps';
  $$('#expViewSeg button').forEach(b => b.classList.toggle('active', b.dataset.view === v));
  $('#eSteps').hidden = !steps;
  for (const id of ['eJournal', 'eMeta', 'expSide', 'btnExpPreview', 'eFile']) $('#' + id).hidden = steps;
  $('#expCols').classList.toggle('steps-mode', steps);
  if (steps) renderSteps();
}
/* Champs de valeurs d'une étape : [{ label, unit, value }] ; value = texte saisi par l'élève */
function stepFields(s) {
  return h('div', { class: 'step-fields' }, (s.fields || []).map(f => {
    const input = h('input', { inputmode: 'decimal', autocomplete: 'off', oninput: ev => { f.value = ev.target.value; markDirty(); } });
    input.value = f.value || '';
    return h('label', {}, h('span', {}, f.label), h('span', { class: 'val' }, input, f.unit ? h('span', { class: 'unit' }, f.unit) : null));
  }));
}
function stepPeek(s) {
  const n = (s.files || []).length;
  return [...(s.fields || []).filter(f => f.value).map(f => `${f.label} = ${f.value}${f.unit ? ' ' + f.unit : ''}`), s.remark, n ? `${n} fichier${n > 1 ? 's' : ''}` : ''].filter(Boolean).join(' · ');
}
/* Fichiers d'une étape : copiés dans experiences/<exp>_fichiers/, chemins dans s.files */
const IMG_RE = /\.(png|jpe?g|webp|gif|bmp|avif)$/i;
async function addStepFiles(e, s, files) {
  if (!files.length) return;
  if (!dirHandle) { toast('Ouvrez d\'abord un workspace', 'warn'); return; }
  let n = 0;
  for (const file of files) {
    const m = /^(.*?)(\.[A-Za-z0-9]+)?$/.exec(file.name || 'image.png');
    const base = `experiences/${e.id}_fichiers/${s.id}_${slugify(m[1])}`; const ext = (m[2] || '').toLowerCase();
    let path = base + ext; let k = 2;
    while (await fileExists(path)) path = `${base}_${k++}${ext}`;
    try { await writeWorkspaceFile(path, file); (s.files ||= []).push(path); n++; }
    catch (err) { toast(`${file.name} non enregistré : ${err.message}`, 'danger', 8000); }
  }
  if (!n) return;
  markDirty(); renderSteps(); toast(`${n} fichier${n > 1 ? 's enregistrés' : ' enregistré'} dans experiences/${e.id}_fichiers/`, 'ok');
}
/* Coller : étape où se trouve le curseur, sinon la dernière cliquée encore ouverte, sinon la seule ouverte */
let lastStepId = null;
function onStepPaste(ev) {
  const files = [...(ev.clipboardData?.files || [])]; const e = currentExp();
  if (!files.length || !e || activeTab !== 'exp' || expView !== 'steps' || $('#modalRoot').childElementCount) return;
  if (ev.target.matches?.('input, textarea') && ev.clipboardData.types.includes('text/plain')) return;   // texte copié avec un rendu image : on colle le texte
  const open = $$('#stepList .step.open');
  const card = ev.target.closest?.('.step.open') || open.find(c => c.dataset.step === lastStepId) || (open.length === 1 ? open[0] : null);
  ev.preventDefault();
  if (!card) { toast(open.length ? 'Cliquez d\'abord dans l\'étape voulue, puis collez' : 'Ouvrez d\'abord une étape, puis collez', 'warn'); return; }
  addStepFiles(e, e.steps.find(s => s.id === card.dataset.step), files);
}
async function pasteIntoStep(e, s) {
  try {
    const files = [];
    for (const item of await navigator.clipboard.read()) {
      const type = item.types.find(t => t.startsWith('image/'));
      if (type) files.push(new File([await item.getType(type)], 'image.' + type.slice(6).replace('jpeg', 'jpg').replace(/\+.*/, ''), { type }));
    }
    if (files.length) await addStepFiles(e, s, files); else toast('Aucune image dans le presse-papiers', 'warn');
  } catch { toast('Accès au presse-papiers refusé : utilisez Ctrl+V', 'warn'); }
}
async function openStepFile(path) {
  try {
    const { dir, name } = await getDirFor(path, false);
    const url = URL.createObjectURL(await (await dir.getFileHandle(name)).getFile());
    window.open(url, '_blank'); setTimeout(() => URL.revokeObjectURL(url), 60000);
  } catch { toast(`${path} introuvable`, 'warn'); }
}
function stepFiles(e, s) {
  const pick = h('input', { type: 'file', multiple: true, hidden: true, onchange: ev => addStepFiles(e, s, [...ev.target.files]) });
  const wrap = h('div', { class: 'step-files' });
  for (const path of s.files || []) {
    const name = path.split('/').pop(); const open = h('button', { class: 'thumb', title: `Ouvrir ${name}`, onclick: () => openStepFile(path) }, name);
    if (IMG_RE.test(name) && dirHandle) (async () => {
      try {
        const { dir } = await getDirFor(path, false);
        const url = URL.createObjectURL(await (await dir.getFileHandle(name)).getFile());
        const img = h('img', { alt: name, src: url, onload: () => URL.revokeObjectURL(url), onerror: () => URL.revokeObjectURL(url) });
        open.replaceChildren(img);
      } catch { open.textContent = `${name} (introuvable)`; }
    })();
    wrap.append(h('div', { class: 'step-file' }, open, h('button', { class: 'btn xs ghost', title: `Supprimer ${name}`, onclick: async () => {
      if (!(await confirmModal('Supprimer le fichier', `Supprimer définitivement ${path} ?`, 'Supprimer'))) return;
      await deleteWorkspaceFile(path); s.files = s.files.filter(x => x !== path); markDirty(); renderSteps();
    } }, icon('i-x'))));
  }
  wrap.append(pick, h('button', { class: 'btn sm', onclick: () => pick.click() }, icon('i-plus'), 'Photo ou fichier'), h('button', { class: 'btn sm', title: 'Coller l\'image du presse-papiers (Ctrl+V)', onclick: () => pasteIntoStep(e, s) }, icon('i-copy'), 'Coller'), h('span', { class: 'small faint' }, 'ou glisser ici'));
  return wrap;
}
function renderSteps() {
  const e = currentExp(); const wrap = $('#stepList'); const box = $('#eSteps'); const top = box.scrollTop;
  wrap.innerHTML = '';
  const steps = e?.steps || []; const done = steps.filter(s => s.done).length;
  $('#stepBar').style.width = steps.length ? `${100 * done / steps.length}%` : '0';
  $('#stepCount').textContent = `${done} / ${steps.length}`;
  if (!steps.length) { wrap.append(h('div', { class: 'empty' }, e ? 'Aucune étape. Ajoutez-en une ci-dessous, ou demandez le protocole à l\'agent.' : dirHandle ? 'Sélectionnez ou créez une expérience.' : 'Ouvrez un workspace pour voir les étapes de vos expériences.')); return; }
  const current = steps.find(s => !s.done); let section = null;
  steps.forEach((s, i) => {
    if ((s.section || '') !== section) { section = s.section || ''; if (section) wrap.append(h('h3', { class: 'step-section' }, section)); }
    const remark = h('textarea', { class: 'step-remark', rows: 1, placeholder: 'Remarques, valeurs relevées…', 'aria-label': `Remarques de l'étape ${i + 1}`, oninput: ev => { s.remark = ev.target.value; markDirty(); } });
    remark.value = s.remark || '';
    const key = `${e.id}/${s.id}`; const isOpen = openSteps.has(key);
    const card = h('div', { class: 'step' + (isOpen ? ' open' : '') + (s.done ? ' done' : '') + (s === current ? ' current' : '') },
      h('input', { type: 'checkbox', checked: !!s.done, 'aria-label': `Étape ${i + 1} faite`, onchange: ev => { s.done = ev.target.checked; s.doneAt = s.done ? nowStamp() : ''; markDirty(); renderSteps(); } }),
      h('div', { class: 'step-main' },
        h('button', { class: 'step-title', 'aria-expanded': String(isOpen), onclick: () => { if (isOpen) openSteps.delete(key); else openSteps.add(key); renderSteps(); } },
          h('span', {}, `${i + 1}. ${s.text}`), icon('i-right')),
        !isOpen && stepPeek(s) ? h('div', { class: 'step-peek' }, stepPeek(s)) : null,
        isOpen ? h('div', {}, stepDetail(s.detail), s.fields?.length ? stepFields(s) : null, remark, stepFiles(e, s), s.done && s.doneAt ? h('div', { class: 'small faint' }, `Fait le ${s.doneAt}`) : null) : null),
      h('button', { class: 'btn xs ghost', title: 'Supprimer l\'étape', onclick: async () => {
        if (!(await confirmModal('Supprimer l\'étape', `Supprimer « ${s.text} », ses valeurs et sa remarque ? Les fichiers joints restent dans le dossier.`, 'Supprimer'))) return;
        e.steps = e.steps.filter(x => x !== s); markDirty(); renderSteps();
      } }, icon('i-x')));
    if (isOpen) {
      card.addEventListener('dragover', ev => { if (ev.dataTransfer.types.includes('Files')) { ev.preventDefault(); card.classList.add('drop'); } });
      card.addEventListener('dragleave', ev => { if (!card.contains(ev.relatedTarget)) card.classList.remove('drop'); });
      card.addEventListener('drop', ev => { card.classList.remove('drop'); if (ev.dataTransfer.files.length) { ev.preventDefault(); addStepFiles(e, s, [...ev.dataTransfer.files]); } });
      card.dataset.step = s.id; card.addEventListener('pointerdown', () => { lastStepId = s.id; });
    }
    wrap.append(card);
  });
  box.scrollTop = top;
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
  const e = { id, title, date: todayISO(), status: 'in_progress', file: `experiences/${id}_${slugify(title)}.tex`, objective: prefill.objective || '', apparatus: '', varIndep: '', varDep: '', uncertainty: '', attachments: [], todos: [], steps: [] };
  ws.experiencesIndex.push(e);
  const body = expSkeleton(e, prefill.body || '');
  await writeWorkspaceFile(e.file, body);
  markDirty();
  currentExpId = e.id; expText = body; renderExpList(); renderExpEditor();
  toast(`${e.file} créé`, 'ok');
  return e;
}
function bindExpEditor() {
  document.addEventListener('paste', onStepPaste);
  setExpView(expView);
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
  $('#expViewSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setExpView(b.dataset.view); });
  $('#stepInput').addEventListener('keydown', e => {
    const t = e.target.value.trim(); const x = currentExp(); if (e.key !== 'Enter' || !t || !x) return;
    x.steps = x.steps || [];
    x.steps.push({ id: uid('st'), section: x.steps.at(-1)?.section || '', text: t, detail: '', done: false, doneAt: '', remark: '' });
    e.target.value = ''; markDirty(); renderSteps();
  });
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

