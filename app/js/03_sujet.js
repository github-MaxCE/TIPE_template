/* app/js/03_sujet.js — §5-6 onglets, titre/candidat, rubriques + compteurs, positionnement, mots-clés, sources préliminaires
   Script classique (pas de module) : portée globale partagée, chargé dans l'ordre par index.html. Carte : app/README.md */
/* ============================================================
   5. Tabs
   ============================================================ */
function switchTab(name) {
  activeTab = name;
  $$('nav.tabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  $$('section.tab').forEach(s => s.hidden = s.dataset.tab !== name);
  if (name === 'mcot') { renderStepper(); renderSceiPreview(); }
  if (name === 'viewer' && pdfDoc) setTimeout(renderPdfPage, 30);
  if (name === 'calendrier') renderCalendar();
}
$('#tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) switchTab(b.dataset.tab); });
document.addEventListener('click', e => { const g = e.target.closest('[data-goto]'); if (g) switchTab(g.dataset.goto); });

/* ============================================================
   6. Tab 1 — Sujet & Cadrage
   ============================================================ */
function bindTitleStudent() {
  const sync = () => { $('#inTitle').value = ws.title; $('#inTitle2').value = ws.title; $('#inStudent').value = ws.student; $('#inStudent2').value = ws.student; $('#titleCount').textContent = ws.title.length + ' car.'; };
  for (const id of ['inTitle', 'inTitle2']) $('#' + id).addEventListener('input', e => { ws.title = e.target.value; markDirty(); sync(); e.target.focus(); });
  for (const id of ['inStudent', 'inStudent2']) $('#' + id).addEventListener('input', e => { ws.student = e.target.value; markDirty(); sync(); });
  sync();
}
function renderTitleStudent() { $('#inTitle').value = ws.title; $('#inTitle2').value = ws.title; $('#inStudent').value = ws.student; $('#inStudent2').value = ws.student; $('#titleCount').textContent = ws.title.length + ' car.'; }

/* Word counters */
function updateCounter(elId, text, limit) {
  const c = $('#' + elId); const n = countWords(text); const pct = Math.min(100, n / limit * 100);
  c.querySelector('.num').textContent = `${n} / ${limit} mots`;
  c.querySelector('.bar i').style.width = pct + '%';
  c.classList.toggle('danger', n > limit); c.classList.toggle('warn', n <= limit && n > limit * 0.9);
}
const RUBRIC_UI = {
  problematique: { tas: ['taProb1', 'taProb2'], counters: ['cntProb1', 'cntProb2'] },
  bibliographie: { tas: ['taBiblio'], counters: ['cntBiblio'] },
  objectifs: { tas: ['taObj'], counters: ['cntObj'] }
};
function setRubric(key, value, fromEl = null) {
  texts[key] = value;
  for (const id of RUBRIC_UI[key].tas) { const ta = $('#' + id); if (ta !== fromEl && ta.value !== value) ta.value = value; }
  for (const id of RUBRIC_UI[key].counters) updateCounter(id, value, LIMITS[key]);
  markDirty();  // texts are persisted in tex/mcot.json by saveWorkspaceIndex()
}
function bindRubrics() {
  for (const [key, ui] of Object.entries(RUBRIC_UI)) for (const id of ui.tas) $('#' + id).addEventListener('input', e => setRubric(key, e.target.value, e.target));
}
function renderRubrics() {
  for (const [key, ui] of Object.entries(RUBRIC_UI)) { for (const id of ui.tas) $('#' + id).value = texts[key]; for (const id of ui.counters) updateCounter(id, texts[key], LIMITS[key]); }
}

/* Positionnement thématique (SCEI: 1-3 themes DISCIPLINE (Sous-domaine), ordered) */
const posLabel = p => `${p.discipline} (${p.sousDomaine})`;
const posValid = p => !!(p && p.discipline && p.sousDomaine && p.sousDomaine.trim());
function posList() { return ws.positionnement.filter(posValid); }
function renderDomains() {
  const wrap = $('#posRows'); wrap.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const p = ws.positionnement[i] || { discipline: '', sousDomaine: '' };
    const subs = SCEI_THEMES[p.discipline] || [];
    const isOther = p.discipline && p.sousDomaine && !subs.includes(p.sousDomaine);
    const setAt = (patch) => {
      while (ws.positionnement.length <= i) ws.positionnement.push({ discipline: '', sousDomaine: '' });
      Object.assign(ws.positionnement[i], patch);
      // compact: drop empty trailing rows, keep order
      ws.positionnement = ws.positionnement.filter((x, k) => x.discipline || k < i);
      markDirty(); renderDomains();
    };
    const disc = h('select', { onchange: e => setAt({ discipline: e.target.value, sousDomaine: (SCEI_THEMES[e.target.value] || [])[0] || '' }), disabled: i > 0 && !posValid(ws.positionnement[i - 1]) },
      h('option', { value: '' }, i === 0 ? '— thème 1 (obligatoire) —' : '— (facultatif) —'),
      ...Object.keys(SCEI_THEMES).map(d => h('option', { value: d, selected: d === p.discipline }, d)));
    const cell = h('div', { class: 'row', style: 'gap:6px' });
    if (p.discipline) {
      const sub = h('select', { onchange: e => { if (e.target.value === OTHER_SUB) setAt({ sousDomaine: ' ' }); else setAt({ sousDomaine: e.target.value }); } },
        ...subs.map(s => h('option', { value: s, selected: s === p.sousDomaine }, s)),
        h('option', { value: OTHER_SUB, selected: isOther }, 'Autre sous-domaine…'));
      cell.append(sub);
      if (isOther) cell.append(h('input', { value: p.sousDomaine.trim(), placeholder: 'Sous-domaine SCEI', style: 'flex:1',
        onchange: e => setAt({ sousDomaine: e.target.value.trim() || ' ' }) }));
    }
    wrap.append(h('div', { class: 'pos-row' }, h('div', { class: 'idx' }, String(i + 1)), disc, cell));
  }
  const n = posList().length;
  $('#domCount').textContent = `${n} / 3`;
  $('#domCount').className = 'badge ' + (n ? 'ok' : 'warn');
  const recap = $('#domRecap'); recap.innerHTML = '';
  posList().forEach((p, i) => recap.append(h('span', { class: 'chip on', dataset: { rank: i + 1 } }, posLabel(p))));
  if (!n) recap.append(h('span', { class: 'faint' }, 'Aucun thème sélectionné.'));
}

/* Keywords */
function renderKeywords() {
  const g = $('#kwGrid'); g.querySelectorAll('.kw-row').forEach(e => e.remove());
  for (let i = 0; i < 5; i++) {
    const fr = h('input', { class: 'kw-row', value: ws.keywords.fr[i] || '', placeholder: 'mot-clé ' + (i + 1), oninput: e => { ws.keywords.fr[i] = e.target.value; markDirty(); renderKwRecap(); } });
    const en = h('input', { class: 'kw-row', value: ws.keywords.en[i] || '', placeholder: 'keyword ' + (i + 1), oninput: e => { ws.keywords.en[i] = e.target.value; markDirty(); renderKwRecap(); } });
    g.append(h('div', { class: 'idx kw-row' }, String(i + 1)), fr, en);
  }
  renderKwRecap();
}
function renderKwRecap() {
  const tb = $('#kwRecap tbody'); tb.innerHTML = '';
  for (let i = 0; i < 5; i++) tb.append(h('tr', {}, h('td', {}, String(i + 1)), h('td', {}, ws.keywords.fr[i] || '—'), h('td', {}, ws.keywords.en[i] || '—')));
}

/* Preliminary sources */
const PRELIM_TYPES = ['DOI', 'Lien', 'Livre', 'Article', 'Vidéo', 'Cours'];
function renderPrelim() {
  const tb = $('#prelimTable tbody'); tb.innerHTML = '';
  $('#prelimEmpty').hidden = ws.preliminarySources.length > 0;
  $('#prelimTable').hidden = !ws.preliminarySources.length;
  for (const p of ws.preliminarySources) {
    const sel = h('select', { onchange: e => { p.type = e.target.value; markDirty(); } }, ...PRELIM_TYPES.map(t => h('option', { selected: t === p.type }, t)));
    const ref = h('input', { value: p.ref, placeholder: '10.1016/… ou https://…', oninput: e => { p.ref = e.target.value; markDirty(); } });
    const note = h('input', { value: p.note, placeholder: 'Pourquoi cette source ?', oninput: e => { p.note = e.target.value; markDirty(); } });
    const acts = h('td', { class: 'acts' },
      h('button', { class: 'btn xs', title: 'Promouvoir vers la bibliographie', onclick: () => promotePrelim(p.id) }, 'Promouvoir'),
      ' ', h('button', { class: 'btn xs ghost', title: 'Supprimer', onclick: () => { ws.preliminarySources = ws.preliminarySources.filter(x => x.id !== p.id); markDirty(); renderPrelim(); } }, icon('i-x')));
    tb.append(h('tr', {}, h('td', {}, sel), h('td', {}, ref), h('td', {}, note), acts));
  }
}
function addPrelim() { ws.preliminarySources.push({ id: uid('pre'), type: 'DOI', ref: '', note: '' }); markDirty(); renderPrelim(); setTimeout(() => { const rows = $$('#prelimTable tbody tr'); rows[rows.length - 1]?.querySelector('input')?.focus(); }, 20); }
function promotePrelim(id) {
  const p = ws.preliminarySources.find(x => x.id === id); if (!p) return;
  if (ws.sources.length >= 10) { toast('Maximum 10 références annotées', 'warn'); return; }
  const typeMap = { DOI: 'Article', Lien: 'Site web', Livre: 'Livre', Article: 'Article', Vidéo: 'Vidéo', Cours: 'Cours' };
  const nature = typeMap[p.type] || 'Article';
  const src = newSource({ nature, type: NATURE_TO_FORMAT[nature] || 'Publication', url: p.ref, title: p.note || '', resume: '' });
  ws.sources.push(src);
  ws.preliminarySources = ws.preliminarySources.filter(x => x.id !== id);
  currentSourceId = src.id;
  markDirty(); renderPrelim(); renderSources();
  toast('Source promue vers les références (rubrique 6)', 'ok');
}

