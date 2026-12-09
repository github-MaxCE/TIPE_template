/* app/js/06_dot.js — §7c planning interne (dotMilestones) + DOT SCEI (dotScei)
   Script classique (pas de module) : portée globale partagée, chargé dans l'ordre par index.html. Carte : app/README.md */
/* DOT */
function renderDot() {
  renderDotScei();
  const tb = $('#dotTable tbody'); tb.innerHTML = '';
  $('#dotEmpty').hidden = ws.dotMilestones.length > 0; $('#dotTable').hidden = !ws.dotMilestones.length;
  ws.dotMilestones.forEach((m, i) => {
    const upd = (k) => e => { m[k] = e.target.value; markDirty(); scheduleDotExport(); };
    tb.append(h('tr', {},
      h('td', {}, h('input', { value: m.phase, placeholder: 'Phase', oninput: upd('phase') })),
      h('td', {}, h('input', { type: 'date', value: m.startDate, oninput: upd('startDate') })),
      h('td', {}, h('input', { type: 'date', value: m.endDate, oninput: upd('endDate') })),
      h('td', {}, h('select', { onchange: upd('type') }, ...DOT_TYPES.map(t => h('option', { selected: t === m.type }, t)))),
      h('td', {}, h('select', { onchange: upd('status') }, ...Object.entries(DOT_STATUS).map(([v, l]) => h('option', { value: v, selected: v === m.status }, l)))),
      h('td', {}, h('input', { value: m.description, placeholder: 'Livrable, méthode, critère de validation…', oninput: upd('description') })),
      h('td', { class: 'acts' },
        h('button', { class: 'btn xs', title: 'Créer un jalon SCEI (fait marquant) à partir de cette phase', onclick: () => dotSceiFromPhase(m) }, '→ SCEI'),
        h('button', { class: 'btn xs ghost', disabled: i === 0, onclick: () => { [ws.dotMilestones[i - 1], ws.dotMilestones[i]] = [ws.dotMilestones[i], ws.dotMilestones[i - 1]]; markDirty(); scheduleDotExport(); renderDot(); } }, icon('i-up')),
        h('button', { class: 'btn xs ghost', disabled: i === ws.dotMilestones.length - 1, onclick: () => { [ws.dotMilestones[i + 1], ws.dotMilestones[i]] = [ws.dotMilestones[i], ws.dotMilestones[i + 1]]; markDirty(); scheduleDotExport(); renderDot(); } }, icon('i-down')),
        h('button', { class: 'btn xs ghost', onclick: () => { ws.dotMilestones.splice(i, 1); markDirty(); scheduleDotExport(); renderDot(); } }, icon('i-x')))));
  });
}
function addMilestone() {
  const last = ws.dotMilestones[ws.dotMilestones.length - 1];
  ws.dotMilestones.push({ id: uid('ms'), phase: '', startDate: last?.endDate || todayISO(), endDate: '', type: DOT_TYPES[Math.min(ws.dotMilestones.length, 3)], status: 'planned', description: '' });
  markDirty(); renderDot();
  setTimeout(() => { const rows = $$('#dotTable tbody tr'); rows[rows.length - 1]?.querySelector('input')?.focus(); }, 20);
}

/* SCEI DOT (exported): 4-8 dated facts, <= 50 words each */
function periodFromDates(a, b) {   // 'AAAA-10-01','AAAA-11-30' -> 'Octobre–Novembre AAAA'
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const pa = a ? a.split('-').map(Number) : null, pb = b ? b.split('-').map(Number) : null;
  if (!pa) return '';
  const ma = cap(MONTHS_FR[pa[1] - 1]);
  if (!pb || (pb[0] === pa[0] && pb[1] === pa[1])) return `${ma} ${pa[0]}`;
  const mb = cap(MONTHS_FR[pb[1] - 1]);
  return pa[0] === pb[0] ? `${ma}–${mb} ${pa[0]}` : `${ma} ${pa[0]} – ${mb} ${pb[0]}`;
}
function newDotScei(over = {}) { return { id: uid('dot'), periode: '', texte: '', categorie: '', difficulte: false, contact: false, lienObjectif: null, jalonPlan: null, ...over }; }
function addDotScei() {
  if (ws.dotScei.length >= 8) { toast('Maximum 8 jalons dans le DOT SCEI', 'warn'); return; }
  ws.dotScei.push(newDotScei()); markDirty(); scheduleDotExport(); renderDot();
  setTimeout(() => { const rows = $$('#dotSceiTable tbody tr'); rows[rows.length - 1]?.querySelector('input')?.focus(); }, 20);
}
function dotSceiFromPhase(m) {
  if (ws.dotScei.length >= 8) { toast('Maximum 8 jalons dans le DOT SCEI', 'warn'); return; }
  const catByType = { 'Modélisation théorique': 'modelisation', 'Protocole expérimental': 'conception_dispositif', 'Traitement des données': 'exploitation_resultats', 'Validation': 'mesure_experience' };
  ws.dotScei.push(newDotScei({ periode: periodFromDates(m.startDate, m.endDate), categorie: catByType[m.type] || '', jalonPlan: m.id }));
  markDirty(); scheduleDotExport(); renderDot();
  toast('Jalon SCEI créé : rédigez le fait accompli (pas le plan ni les résultats)', 'info', 5000);
}
function objectiveCount() {
  const items = texts.objectifs.split(/\n+|(?<=[.;:!?]\s+)(?=\d\s*[).-]\s)/).filter(x => countWords(x) > 2);
  return Math.max(items.length, 1);
}
function renderDotScei() {
  const tb = $('#dotSceiTable tbody'); tb.innerHTML = '';
  const d = ws.dotScei, n = d.length;
  $('#dotSceiEmpty').hidden = n > 0; $('#dotSceiTable').hidden = !n;
  $('#dotSceiCount').textContent = `${n} / 4–8`; $('#dotSceiCount').className = 'badge ' + (n >= 4 && n <= 8 ? 'ok' : (n ? 'warn' : ''));
  const nObj = objectiveCount();
  const move = (i, j) => { [d[i], d[j]] = [d[j], d[i]]; markDirty(); scheduleDotExport(); renderDot(); };
  d.forEach((j, i) => {
    const upd = (k, val) => { j[k] = val; markDirty(); scheduleDotExport(); };
    const wc = h('div', { class: 'wc' });
    const setWc = () => { const w = countWords(j.texte); wc.textContent = `${w} / 50 mots`; wc.classList.toggle('over', w > 50); };
    const ta = h('textarea', { rows: 2, value: j.texte, placeholder: 'Fait accompli, au passé : ce qui a été fait, décidé, rencontré…', oninput: e => { upd('texte', e.target.value); setWc(); } });
    ta.value = j.texte; setWc();
    const flag = (k, label) => h('label', { class: 'small', style: 'display:block; white-space:nowrap' }, h('input', { type: 'checkbox', checked: !!j[k], style: 'width:auto; margin-right:4px', onchange: e => upd(k, e.target.checked) }), label);
    tb.append(h('tr', {},
      h('td', { class: 'faint' }, `[${i + 1}]`),
      h('td', {}, h('input', { value: j.periode, placeholder: `Octobre–Novembre ${TIPE_YEAR.slice(0, 4) || 'AAAA'}`, oninput: e => upd('periode', e.target.value) })),
      h('td', {}, ta, wc),
      h('td', {}, h('select', { onchange: e => upd('categorie', e.target.value) }, h('option', { value: '' }, '—'), ...Object.entries(DOT_CATS).map(([v, l]) => h('option', { value: v, selected: v === j.categorie }, l)))),
      h('td', {}, flag('difficulte', 'Difficulté'), flag('contact', 'Contact ext.')),
      h('td', {}, h('select', { onchange: e => upd('lienObjectif', e.target.value ? +e.target.value : null) }, h('option', { value: '' }, '—'), ...Array.from({ length: nObj }, (_, k) => h('option', { value: k + 1, selected: j.lienObjectif === k + 1 }, `Obj. ${k + 1}`)))),
      h('td', { class: 'acts' },
        h('button', { class: 'btn xs ghost', disabled: i === 0, onclick: () => move(i - 1, i) }, icon('i-up')),
        h('button', { class: 'btn xs ghost', disabled: i === n - 1, onclick: () => move(i + 1, i) }, icon('i-down')),
        h('button', { class: 'btn xs ghost', onclick: () => { d.splice(i, 1); markDirty(); scheduleDotExport(); renderDot(); } }, icon('i-x')))));
  });
  renderValidation();
}

