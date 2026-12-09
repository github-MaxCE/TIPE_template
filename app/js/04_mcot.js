/* app/js/04_mcot.js — §7a stepper MCOT, références, validation SCEI, renumérotation, aperçu SCEI, formatRef
   Script classique (pas de module) : portée globale partagée, chargé dans l'ordre par index.html. Carte : app/README.md */
/* ============================================================
   7. Tab 2 — MCOT & DOT
   ============================================================ */
function stepState(n) {
  const wc = k => countWords(texts[k]);
  const okSources = ws.sources.length >= 2 && ws.sources.length <= 10 && ws.sources.every(sourceComplete);
  switch (n) {
    case 1: return ws.title.trim() && ws.student.trim() ? 'done' : (ws.title.trim() ? 'partial' : '');
    case 2: { const kf = ws.keywords.fr.filter(k => k.trim()).length, ke = ws.keywords.en.filter(k => k.trim()).length, np = posList().length; return np && kf === 5 && ke === 5 ? 'done' : (np || kf || ke ? 'partial' : ''); }
    case 3: return wc('bibliographie') > 0 && wc('bibliographie') <= 650 ? 'done' : (wc('bibliographie') ? 'partial' : '');
    case 4: return wc('problematique') > 0 && wc('problematique') <= 50 ? 'done' : (wc('problematique') ? 'partial' : '');
    case 5: return wc('objectifs') > 0 && wc('objectifs') <= 100 ? 'done' : (wc('objectifs') ? 'partial' : '');
    case 6: return okSources ? 'done' : (ws.sources.length ? 'partial' : '');
  }
  return '';
}
const STEP_TITLES = { 1: 'Identification', 2: 'Positionnement thématique', 3: 'Bibliographie commentée', 4: 'Problématique retenue', 5: 'Objectifs du TIPE', 6: 'Références bibliographiques annotées' };
function renderStepper() {
  $$('#stepper li').forEach(li => {
    const n = +li.dataset.step; const st = stepState(n);
    li.classList.toggle('active', n === mcotStep); li.classList.toggle('done', st === 'done'); li.classList.toggle('partial', st === 'partial');
    li.querySelector('.num').textContent = st === 'done' ? '✓' : n;
  });
  renderValidation();
  $$('.step-panel').forEach(p => p.hidden = +p.dataset.step !== mcotStep);
  $('#stepTitle').textContent = STEP_TITLES[mcotStep];
}
$('#stepper').addEventListener('click', e => { const li = e.target.closest('li'); if (li) { mcotStep = +li.dataset.step; renderStepper(); } });
$('#mcotSeg').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('#mcotSeg button').forEach(x => x.classList.toggle('active', x === b));
  $('#viewMcot').hidden = b.dataset.view !== 'mcot'; $('#viewDot').hidden = b.dataset.view !== 'dot';
});

/* Sources */
function newSource(over = {}) { return { id: uid('src'), type: 'Publication', nature: 'Article', author: '', title: '', details: '', year: '', url: '', consulted: '', level: '', resume: '', apport: '', critique: '', ...over }; }
// complete = SCEI export fields present + internal annotations filled
function sourceSceiOk(s) { return !!(s.author.trim() && s.title.trim() && (s.type !== 'Site internet' || s.url.trim())); }
function sourceComplete(s) { return !!(sourceSceiOk(s) && s.level && s.resume.trim() && s.apport.trim() && s.critique.trim()); }
function sourceLabel(s) { return s.title.trim() || s.url.trim() || '(sans titre)'; }
function renderSources() {
  const list = $('#srcList'); list.innerHTML = '';
  $('#srcEmpty').hidden = ws.sources.length > 0;
  const n = ws.sources.length;
  $('#srcCount').textContent = `${n} / 2–10`; $('#srcCount').className = 'badge ' + (n >= 2 && n <= 10 ? 'ok' : (n ? 'warn' : ''));
  ws.sources.forEach((s, i) => {
    list.append(h('div', { class: 'list-item' + (s.id === currentSourceId ? ' active' : ''), onclick: () => { currentSourceId = s.id; renderSources(); } },
      h('span', { class: 'dot ' + (sourceComplete(s) ? 'completed' : 'todo') }),
      h('div', { class: 'meta' }, h('div', { class: 't' }, `${i + 1}. ${sourceLabel(s)}`), h('div', { class: 's' }, `${s.type}${s.year ? ' · ' + s.year : ''}${s.level ? ' · ' + s.level : ''}`))));
  });
  renderSourceForm();
}
const SRC_FIELDS = { sType: 'type', sNature: 'nature', sLevel: 'level', sYear: 'year', sTitle: 'title', sAuthor: 'author', sDetails: 'details', sUrl: 'url', sConsulted: 'consulted', sResume: 'resume', sApport: 'apport', sCritique: 'critique' };
function currentSource() { return ws.sources.find(s => s.id === currentSourceId) || null; }
function updateSourceFormLabels(s) {
  const f = REF_FORMATS[s?.type] || REF_FORMATS.Publication;
  $('#lblAuthor').textContent = 'Champ 1 — ' + f.author; $('#lblTitle').textContent = 'Champ 2 — ' + f.title; $('#lblDetails').textContent = 'Champ 3 — ' + f.details;
  $('#sDetails').placeholder = f.details;
  $('#fldConsulted').hidden = s?.type !== 'Site internet';
  $('#srcExportPreview').textContent = s ? `Export : [${ws.sources.indexOf(s) + 1}] ${formatRef(s)}` : '';
}
function renderSourceForm() {
  const s = currentSource(); const form = $('#srcForm');
  form.style.opacity = s ? '1' : '.4'; form.style.pointerEvents = s ? '' : 'none';
  $('#btnDelSource').disabled = !s;
  $('#srcDetailTitle').textContent = s ? `Référence ${ws.sources.indexOf(s) + 1}` : 'Sélectionnez une référence';
  for (const [id, key] of Object.entries(SRC_FIELDS)) $('#' + id).value = s ? (s[key] ?? '') : '';
  updateSourceFormLabels(s);
}
function bindSourceForm() {
  for (const [id, key] of Object.entries(SRC_FIELDS)) $('#' + id).addEventListener('input', e => {
    const s = currentSource(); if (!s) return; s[key] = e.target.value; markDirty();
    if (key === 'nature' && NATURE_TO_FORMAT[s.nature]) { s.type = NATURE_TO_FORMAT[s.nature]; $('#sType').value = s.type; }
    updateSourceFormLabels(s);
    // refresh only the list labels (not the form) to keep focus
    const items = $$('#srcList .list-item'); const i = ws.sources.indexOf(s);
    if (items[i]) { items[i].querySelector('.t').textContent = `${i + 1}. ${sourceLabel(s)}`; items[i].querySelector('.s').textContent = `${s.type}${s.year ? ' · ' + s.year : ''}${s.level ? ' · ' + s.level : ''}`; items[i].querySelector('.dot').className = 'dot ' + (sourceComplete(s) ? 'completed' : 'todo'); }
    $('#srcCount').className = 'badge ' + (ws.sources.length >= 2 ? 'ok' : 'warn');
  });
  $('#btnAddSource').addEventListener('click', () => {
    if (ws.sources.length >= 10) { toast('Maximum 10 références', 'warn'); return; }
    const s = newSource(); ws.sources.push(s); currentSourceId = s.id; markDirty(); renderSources(); $('#sTitle').focus();
  });
  $('#btnDelSource').addEventListener('click', async () => {
    const s = currentSource(); if (!s) return;
    if (!(await confirmModal('Supprimer la référence', `Supprimer « ${sourceLabel(s)} » ?`, 'Supprimer'))) return;
    ws.sources = ws.sources.filter(x => x.id !== s.id); currentSourceId = ws.sources[0]?.id || null; markDirty(); renderSources();
  });
}

/* ---------- SCEI validation (.claude/rules/mcot_dot_blueprint.md §D2) ----------
   blocking = official SCEI rule (prevents a clean export); warning = outside corpus practice. */
const citeNums = s => { const out = []; for (const m of String(s || '').matchAll(/\[(\d+(?:\s*[,;–-]\s*\d+)*)\]/g)) for (const part of m[1].split(/\s*[,;]\s*/)) { const r = part.split(/\s*[–-]\s*/).map(Number); if (r.length === 2 && r[1] >= r[0] && r[1] - r[0] < 20) for (let k = r[0]; k <= r[1]; k++) out.push(k); else if (!isNaN(r[0])) out.push(r[0]); } return out; };
const textParas = s => String(s || '').trim().split(/\n\s*\n/).map(p => p.trim()).filter(p => countWords(p) >= 3);
const INFINITIVE = /^(?:\d+\s*[).°:-]\s*|[-–•●▪*]\s*)?(?:de |d'|d’)?([a-zà-ÿœÀ-ÝŒ]+(?:er|ir|re|oir))(?![a-zà-ÿ])/i;
const RESULT_RX = /\b\d+(?:[.,]\d+)?\s?(?:%|hz|khz|db|ms|s|mm|cm|m|kg|g|w|v|a|n|pa|k|°c|j)\b|on obtient|nous obtenons|j'ai obtenu|montre que|démontré que|résultat(?:s)? (?:montre|indique|confirme)|conclu(?:sion|t)? que|permet de conclure/i;
const FUTURE_RX = /\b\w+(?:erai|eras|era|erons|erez|eront|irai|ira|irons|iront)\b|\b(?:va|vont|allons) \w+(?:er|ir|re)\b|\bprévu\b|\bprochainement\b/i;
function periodKey(p) {   // 'Octobre–Novembre AAAA' -> year*12+month of the start (null if not parsable)
  const s = String(p || '').toLowerCase();
  const y = s.match(/\b(20\d{2}|19\d{2})\b/); if (!y) return null;
  const mi = MONTHS_FR.findIndex(mo => s.includes(mo) || s.includes(mo.normalize('NFD').replace(/[̀-ͯ]/g, '')));
  return +y[1] * 12 + (mi >= 0 ? mi : 0);
}
function sceiValidation() {
  const B = [], W = [];   // { msg, step | dot }
  const wb = countWords(texts.bibliographie), wp = countWords(texts.problematique), wo = countWords(texts.objectifs), n = ws.sources.length;
  // A1 positionnement
  const np = posList().length;
  if (np < 1 || np > 3) B.push({ msg: 'Positionnement : 1 à 3 thèmes SCEI requis', tab: 'sujet' });
  if (ws.positionnement.some(p => p.discipline && !posValid(p))) B.push({ msg: 'Positionnement : sous-domaine manquant', tab: 'sujet' });
  // A2 keywords
  const kf = ws.keywords.fr.filter(k => k.trim()).length, ke = ws.keywords.en.filter(k => k.trim()).length;
  if (kf !== 5 || ke !== 5) B.push({ msg: `Mots-clés : exactement 5 FR + 5 EN (${kf} + ${ke})`, tab: 'sujet' });
  for (let i = 0; i < 5; i++) if (!!ws.keywords.fr[i]?.trim() !== !!ws.keywords.en[i]?.trim()) { W.push({ msg: `Mot-clé ${i + 1} : FR et EN non appariés`, tab: 'sujet' }); break; }
  if ([...ws.keywords.fr, ...ws.keywords.en].some(k => countWords(k) >= 4)) W.push({ msg: 'Mot-clé de 4 mots ou plus (corpus : 1–2 mots)', tab: 'sujet' });
  // A3-A5 limits
  if (!wb || wb > LIMITS.bibliographie) B.push({ msg: `Bibliographie : 1 à 650 mots (${wb})`, step: 3 });
  if (!wp || wp > LIMITS.problematique) B.push({ msg: `Problématique : 1 à 50 mots (${wp})`, step: 4 });
  if (!wo || wo > LIMITS.objectifs) B.push({ msg: `Objectifs : 1 à 100 mots (${wo})`, step: 5 });
  // A6 references
  if (n < 2 || n > 10) B.push({ msg: `Références : 2 à 10 (${n})`, step: 6 });
  ws.sources.forEach((s, i) => { if (!sourceSceiOk(s)) B.push({ msg: `Référence [${i + 1}] : champs SCEI incomplets (champ 1, champ 2${s.type === 'Site internet' ? ', URL' : ''})`, step: 6 }); });
  const cites = citeNums(texts.bibliographie);
  const missing = [...new Set(cites.filter(k => k < 1 || k > n))];
  if (missing.length) B.push({ msg: `Renvoi(s) [${missing.join('], [')}] absent(s) de la liste des références`, step: 3 });
  // warnings (corpus Q1–Q3)
  if (wb && wb < 390) W.push({ msg: `Bibliographie courte (${wb} mots ; corpus 390–573)`, step: 3 });
  if (wb && !cites.length) W.push({ msg: 'Bibliographie sans renvoi [n]', step: 3 });
  else if (wb) {
    const ps = textParas(texts.bibliographie);
    if (ps.length && !citeNums(ps[0]).length) W.push({ msg: 'Aucun renvoi dans le 1er paragraphe de la bibliographie', step: 3 });
    const firstOrder = [...new Set(cites)];
    if (firstOrder.some((k, i) => i > 0 && k < firstOrder[i - 1])) W.push({ msg: 'Références non numérotées dans l\'ordre d\'apparition (bouton « Renuméroter »)', step: 3 });
    const never = ws.sources.map((_, i) => i + 1).filter(k => !cites.includes(k));
    if (never.length && n) W.push({ msg: `Référence(s) jamais citée(s) dans la bibliographie : [${never.join('], [')}]`, step: 3 });
  }
  if (wp && !texts.problematique.includes('?')) W.push({ msg: 'Problématique non interrogative (77 % du corpus : une question)', step: 4 });
  if (wp && texts.problematique.split(/[.?!]+/).filter(x => countWords(x) > 2).length > 1) W.push({ msg: 'Problématique en plusieurs phrases', step: 4 });
  if (wo) {
    const items = texts.objectifs.split(/\n+|(?<=[.;:!?]\s+)(?=\d\s*[).-]\s)/).map(x => x.trim()).filter(x => countWords(x) > 2);
    if (items.length < 2) W.push({ msg: 'Objectifs non énumérés (corpus : 3–4 items)', step: 5 });
    else if (items.some(x => !INFINITIVE.test(x.replace(/^(je me propose|nous nous proposons|mes objectifs sont)\s*:?\s*/i, '')))) W.push({ msg: 'Item d\'objectif sans verbe à l\'infinitif en tête', step: 5 });
  }
  ws.sources.forEach((s, i) => { if (s.type === 'Site internet' && !s.consulted) W.push({ msg: `Référence [${i + 1}] (site) sans date de consultation`, step: 6 }); });
  if (ws.groupe.actif && !ws.groupe.membres.length) B.push({ msg: 'TIPE de groupe : numéros des autres membres manquants', step: 1 });
  return { B, W, ...dotValidation() };
}
function dotValidation() {
  const DB = [], DW = []; const d = ws.dotScei;
  if (d.length < 4 || d.length > 8) DB.push({ msg: `DOT : 4 à 8 jalons (${d.length})`, dot: true });
  d.forEach((j, i) => {
    const w = countWords(j.texte);
    if (!j.periode?.trim()) DB.push({ msg: `Jalon ${i + 1} : période manquante`, dot: true });
    if (!w) DB.push({ msg: `Jalon ${i + 1} : texte vide`, dot: true });
    if (w > 50) DB.push({ msg: `Jalon ${i + 1} : ${w} mots (max 50)`, dot: true });
    if (j.periode?.trim() && periodKey(j.periode) === null) DW.push({ msg: `Jalon ${i + 1} : période sans année`, dot: true });
    if (RESULT_RX.test(j.texte || '')) DW.push({ msg: `Jalon ${i + 1} : semble énoncer un résultat (interdit dans le DOT)`, dot: true });
    if (FUTURE_RX.test(j.texte || '')) DW.push({ msg: `Jalon ${i + 1} : formulé au futur (le DOT relate des faits accomplis)`, dot: true });
  });
  const keys = d.map(j => periodKey(j.periode));
  if (keys.some((k, i) => i > 0 && k !== null && keys[i - 1] !== null && k < keys[i - 1])) DW.push({ msg: 'DOT : jalons non chronologiques', dot: true });
  if (d.length >= 4 && !d.some(j => j.difficulte || j.categorie === 'difficulte_obstacle' || j.categorie === 'reorientation')) DW.push({ msg: 'DOT : aucune difficulté ou réorientation mentionnée (60 % du corpus en ont)', dot: true });
  return { DB, DW };
}
function gotoIssue(it) {
  if (it.tab === 'sujet') { switchTab('sujet'); return; }
  switchTab('mcot');
  if (it.dot) { $$('#mcotSeg button')[1].click(); return; }
  $$('#mcotSeg button')[0].click(); mcotStep = it.step || 1; renderStepper();
}
function valList(title, items, cls) {
  if (!items.length) return [];
  return [h('h5', {}, `${title} (${items.length})`), ...items.map(it => h('div', { class: 'val-item ' + cls, onclick: () => gotoIssue(it) }, h('span', { class: 'm' }, cls === 'ko' ? '✕' : '!'), h('span', {}, it.msg)))];
}
function renderValidation() {
  const v = sceiValidation();
  const mb = $('#mcotValBox'); mb.innerHTML = '';
  if (!v.B.length && !v.W.length) mb.append(h('div', { class: 'small', style: 'color:var(--ok)' }, '✓ MCOT conforme au standard SCEI'));
  mb.append(...valList('Règles SCEI', v.B, 'ko'), ...valList('Pratique observée', v.W, 'warn'));
  const db = $('#dotValBox'); db.innerHTML = '';
  if (!v.DB.length && !v.DW.length && ws.dotScei.length) db.append(h('div', { class: 'small', style: 'color:var(--ok)' }, '✓ DOT conforme au standard SCEI'));
  db.append(...valList('Règles SCEI', v.DB, 'ko'), ...valList('Pratique observée', v.DW, 'warn'));
}

/* Renumber references by order of first citation in the bibliography, rewriting [n] in biblio + objectifs */
function renumberSources() {
  const order = [...new Set(citeNums(texts.bibliographie).filter(k => k >= 1 && k <= ws.sources.length))];
  for (let k = 1; k <= ws.sources.length; k++) if (!order.includes(k)) order.push(k);   // uncited keep relative order at the end
  if (order.every((k, i) => k === i + 1)) { toast('Numérotation déjà dans l\'ordre d\'apparition', 'info'); return; }
  const map = Object.fromEntries(order.map((old, i) => [old, i + 1]));
  const rewrite = s => s.replace(/\[(\d+(?:\s*[,;–-]\s*\d+)*)\]/g, (m, g) => '[' + g.replace(/\d+/g, x => map[+x] ?? x) + ']');
  ws.sources = order.map(k => ws.sources[k - 1]);
  setRubric('bibliographie', rewrite(texts.bibliographie)); setRubric('objectifs', rewrite(texts.objectifs));
  renderSources(); toast('Références renumérotées et renvois [n] réécrits', 'ok');
}

/* SCEI preview drawer: exactly what is entered on the SCEI site (no internal annotations) */
function sceiBlocks() {
  return [
    ['Titre', ws.title], ['Positionnement thématique', posList().map((p, i) => `${i + 1}. ${posLabel(p)}`).join('\n')],
    ['Mots-clés (FR)', ws.keywords.fr.map((k, i) => `${i + 1}. ${k}`).join('\n')], ['Mots-clés (EN)', ws.keywords.en.map((k, i) => `${i + 1}. ${k}`).join('\n')],
    ['Bibliographie commentée', texts.bibliographie], ['Problématique retenue', texts.problematique], ['Objectifs du TIPE', texts.objectifs],
    ['Liste des références bibliographiques', ws.sources.map((s, i) => `[${i + 1}] ${formatRef(s)}`).join('\n')],
    ...(ws.groupe.actif ? [['Liste des membres du groupe', ws.groupe.membres.join(', ')]] : []),
    ['DOT', ws.dotScei.map((j, i) => `[${i + 1}] : [${j.periode}] : ${j.texte}`).join('\n')]
  ];
}
/* SCEI reference format (Methodologie §2.e): "Champ 1, Champ 2, Champ 3" by format */
function formatRef(s) {
  const yr = s.year && !String(s.details || '').includes(s.year) ? s.year : '';
  let third;
  if (s.type === 'Site internet') {
    const d = s.consulted ? `consulté le ${s.consulted.split('-').reverse().join('/')}` : '';
    third = [s.url, s.details, d].filter(Boolean).join(', ');
  } else third = [s.details, yr, s.url].filter(Boolean).join(', ');
  return [s.author, s.title, third].map(x => String(x || '').trim()).filter(Boolean).join(', ');
}
function renderSceiPreview() {
  const box = $('#sceiPreview'); box.innerHTML = '';
  for (const [label, text] of sceiBlocks()) {
    box.append(h('div', { class: 'scei-block' },
      h('div', { class: 'row between' }, h('strong', {}, label), h('button', { class: 'btn xs', onclick: () => copyText(text || '', `« ${label} » copié`) }, icon('i-copy'), 'Copier')),
      h('pre', {}, text || '—')));
  }
}
$('#btnDrawerToggle').addEventListener('click', () => { const d = $('#mcotDrawer'); d.classList.toggle('open'); if (d.classList.contains('open')) renderSceiPreview(); });

