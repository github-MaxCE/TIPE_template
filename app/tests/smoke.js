/* app/tests/smoke.js — scénario lancé par smoke.py dans une copie de index.html (Chromium headless).
   Dossier de travail simulé en mémoire : aucune permission ni fichier réel. Résultat dans <pre id="smoke-result">. */
(async () => {
  const R = [], errs = [];
  const ok = (c, m) => R.push((c ? 'PASS ' : 'FAIL ') + m);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const waitFor = async (cond, ms = 10000) => { for (let t = 0; t < ms; t += 250) { if (cond()) return true; await wait(250); } return !!cond(); };
  window.addEventListener('error', e => errs.push(e.message));
  window.addEventListener('unhandledrejection', e => errs.push(String(e.reason?.stack || e.reason)));
  const file = text => ({ __file: true, text, mtime: Date.now() });
  function fakeDir(name, tree) {
    const fileHandle = n => ({
      kind: 'file', name: n,
      async getFile() {   // pas de vrai Blob : ses lectures prennent du temps réel, l'horloge virtuelle du test file devant
        const { text, mtime } = tree[n];
        return { name: n, lastModified: mtime, size: text.length, type: '', async text() { return text; }, async arrayBuffer() { return new TextEncoder().encode(text).buffer; } };
      },
      async createWritable() {
        let buf = '';
        return { async write(c) { buf += typeof c === 'string' ? c : await c.text(); }, async close() { tree[n] = file(buf); } };
      }
    });
    return {
      kind: 'directory', name,
      async getDirectoryHandle(n, { create } = {}) {
        if (!(n in tree)) { if (!create) throw new DOMException(n, 'NotFoundError'); tree[n] = {}; }
        if (tree[n].__file) throw new DOMException(n, 'TypeMismatchError');
        return fakeDir(n, tree[n]);
      },
      async getFileHandle(n, { create } = {}) {
        if (!(n in tree)) { if (!create) throw new DOMException(n, 'NotFoundError'); tree[n] = file(''); }
        if (!tree[n].__file) throw new DOMException(n, 'TypeMismatchError');
        return fileHandle(n);
      },
      async removeEntry(n) { delete tree[n]; },
      async *entries() { for (const k of Object.keys(tree)) yield [k, tree[k].__file ? fileHandle(k) : fakeDir(k, tree[k])]; },
      async queryPermission() { return 'granted'; }, async requestPermission() { return 'granted'; }
    };
  }
  try {
    await wait(500);   // boot()
    const tree = { '.claude': { 'THEME.md': file('---\nannee: "2026-2027"\ntheme: "Test"\n---\n') } };
    dirHandle = fakeDir('ws', tree);
    await mountWorkspace();
    ok(tree['workspace.json'] && tree.tex?.['mcot.json'] && tree.tex?.['dot.json'], 'JSON créés à la première ouverture');
    ok(tree.notes && 'presentation_notes.txt' in tree.notes, 'notes créées à la première ouverture');

    tree.dossiers = { montage: { 'plan.pdf': file('x'), photos: {} } };
    ok((await listAllPdfs()).includes('dossiers/montage/plan.pdf'), 'visionneuse : PDF de dossiers/<theme>/ listés');
    tree.rendus = { 'presentation.pdf': file('x') };
    ok((await listAllPdfs()).includes('rendus/presentation.pdf'), 'visionneuse : PDF de rendus/ listés');
    delete tree.dossiers; delete tree.rendus;

    // Un agent ajoute une expérience avec des étapes : l'interface doit recharger seule
    const w = JSON.parse(tree['workspace.json'].text);
    w.experiencesIndex = [{ id: 'exp_01', title: 'Test', date: '2026-01-01', status: 'in_progress', file: 'experiences/exp_01_test.tex', objective: '', apparatus: '', varIndep: '', varDep: '', uncertainty: '', attachments: [], todos: [],
      steps: [
        { id: 'st_01', section: '1. Montage', text: 'Étape un', detail: 'sous-étape a\nsous-étape b\nAttendu : valeur c', fields: [{ label: 'R', unit: 'Ω', value: '' }], done: false, doneAt: '', remark: '', files: [] },
        { id: 'st_02', section: '1. Montage', text: 'Étape deux', detail: '', done: true, doneAt: '2026-01-01 10:00', remark: 'ok', files: [] }] }];
    tree.experiences = { 'exp_01_test.tex': file('\\section*{Objectif}\n') };
    tree['workspace.json'] = file(JSON.stringify(w, null, 2));
    const first = await waitFor(() => ws.experiencesIndex.length === 1 && currentExpId === 'exp_01');
    ok(first, 'rechargement automatique après modification externe');

    switchTab('exp'); setExpView('steps');
    ok($$('#stepList .step').length === 2, 'vue Étapes : deux étapes affichées');
    ok($('#stepCount').textContent.trim() === '1 / 2', 'vue Étapes : progression 1 / 2');
    $('#stepList .step-title').click();
    ok($$('#stepList .step.open li').length === 2 && $('#stepList .step.open .step-note'), 'vue Étapes : détail déplié (2 sous-étapes + encadré)');

    // Saisie en cours : enregistrée, et le rechargement attend la fin de la saisie
    const inp = $('#stepList .step.open .step-fields input');
    inp.focus(); inp.value = '12'; inp.dispatchEvent(new Event('input', { bubbles: true }));
    await waitFor(() => JSON.parse(tree['workspace.json'].text).experiencesIndex[0].steps[0].fields[0].value === '12');
    ok(JSON.parse(tree['workspace.json'].text).experiencesIndex[0].steps[0].fields[0].value === '12', 'valeur saisie enregistrée dans workspace.json');
    inp.value = '12,5'; inp.dispatchEvent(new Event('input', { bubbles: true }));   // l'élève tape encore
    const w2 = JSON.parse(tree['workspace.json'].text); w2.title = 'Titre externe';
    tree['workspace.json'] = file(JSON.stringify(w2, null, 2));
    await wait(4500);
    ok(ws.title !== 'Titre externe', 'pas de rechargement pendant la saisie');
    document.activeElement.blur();
    const reloaded = await waitFor(() => ws.title === 'Titre externe');
    ok(reloaded, 'rechargement une fois la saisie finie');
    ok(currentExpId === 'exp_01', 'l\'expérience affichée est conservée');

    // Exports : les symboles inconnus de pdfLaTeX sont déclarés, les autres non
    texts.objectifs = 'Mesurer α ≈ 1 à f₁₀, soit 10^2 Hz';
    const mcot = buildMcotTex();
    ok(['03B1', '2248', '2081', '2080'].every(c => mcot.includes(`\\DeclareUnicodeCharacter{${c}}`)) && !mcot.includes('{03B2}'), 'mcot.tex : symboles Unicode déclarés');
    ok(mcot.includes('10\\textasciicircum{}2'), 'mcot.tex : « ^ » hors formule échappé');
  } catch (e) { errs.push('scénario : ' + (e.stack || e)); }
  ok(!errs.length, 'aucune erreur JavaScript' + (errs.length ? ' : ' + errs.join(' | ') : ''));
  document.body.append(Object.assign(document.createElement('pre'), { id: 'smoke-result', textContent: R.join('\n') }));
})();
