/* app/js/11_readiness_zip.js — §11-12 rapport de conformité, export ZIP
   Script classique (pas de module) : portée globale partagée, chargé dans l'ordre par index.html. Carte : app/README.md */
/* ============================================================
   11. SCEI readiness (13 checks)
   ============================================================ */
function readinessChecks() {
  const wp = countWords(texts.problematique), wo = countWords(texts.objectifs), wb = countWords(texts.bibliographie);
  const n = ws.sources.length;
  return [
    { label: 'Titre renseigné', ok: ws.title.trim().length > 0, tab: 'sujet' },
    { label: '1 à 3 thèmes SCEI (positionnement)', ok: posList().length >= 1 && posList().length <= 3, tab: 'sujet' },
    { label: '5 mots-clés français', ok: ws.keywords.fr.filter(k => k.trim()).length === 5, tab: 'sujet' },
    { label: '5 mots-clés anglais', ok: ws.keywords.en.filter(k => k.trim()).length === 5, tab: 'sujet' },
    { label: 'Problématique rédigée', ok: wp > 0, tab: 'mcot', step: 4 },
    { label: `Problématique ≤ 50 mots (${wp})`, ok: wp > 0 && wp <= 50, tab: 'mcot', step: 4 },
    { label: `Objectifs rédigés, ≤ 100 mots (${wo})`, ok: wo > 0 && wo <= 100, tab: 'mcot', step: 5 },
    { label: `Bibliographie commentée, ≤ 650 mots (${wb})`, ok: wb > 0 && wb <= 650, tab: 'mcot', step: 3 },
    { label: `2 à 10 références (${n})`, ok: n >= 2 && n <= 10, tab: 'mcot', step: 6 },
    { label: 'Références au format SCEI (champs 1-2 renseignés)', ok: n > 0 && ws.sources.every(sourceSceiOk), tab: 'mcot', step: 6 },
    { label: 'Chaque référence annotée en interne (niveau, résumé, apport, critique)', ok: n > 0 && ws.sources.every(sourceComplete), tab: 'mcot', step: 6 },
    { label: 'Renvois [n] de la bibliographie tous présents dans la liste', ok: citeNums(texts.bibliographie).every(k => k >= 1 && k <= n), tab: 'mcot', step: 3 },
    { label: `DOT SCEI : 4 à 8 jalons datés, ≤ 50 mots (${ws.dotScei.length})`, ok: !dotValidation().DB.length, tab: 'mcot', dot: true },
    { label: 'Au moins une expérience indexée', ok: ws.experiencesIndex.length > 0, tab: 'exp' },
    { label: `PDF de présentation présent (${ws.viewer.pdfFile})`, ok: pdfFound, tab: 'viewer' }
  ];
}
function renderReadiness() {
  const checks = readinessChecks(); const ok = checks.filter(c => c.ok).length;
  const pill = $('#readinessPill');
  pill.textContent = `${ok}/${checks.length} ${ok === checks.length ? 'Valide' : 'Incomplet'}`;
  pill.className = 'readiness ' + (ok === checks.length ? 'ok' : 'warn');
}
function openReadinessReport() {
  const checks = readinessChecks();
  const body = h('div', {}, h('p', { class: 'small muted' }, 'Vérifications de conformité au cahier des charges SCEI (MCOT/DOT). Cliquez sur un item pour y aller.'),
    ...checks.map(c => h('div', { class: 'check ' + (c.ok ? 'ok' : 'ko'), style: 'cursor:pointer', onclick: () => { switchTab(c.tab); if (c.step) { mcotStep = c.step; renderStepper(); $$('#mcotSeg button')[0].click(); } if (c.dot) $$('#mcotSeg button')[1].click(); closeSlideover(); } },
      h('span', { class: 'mark' }, c.ok ? '✓' : '✕'), h('span', {}, c.label), icon('i-right'))));
  openSlideover('Rapport de conformité SCEI', body);
}

/* ============================================================
   12. Export ZIP
   ============================================================ */
async function addDirToZip(folder, path) {
  let dir = dirHandle;
  try { for (const p of path.split('/')) dir = await dir.getDirectoryHandle(p); } catch { return; }
  for await (const [name, handle] of dir.entries()) {
    if (handle.kind === 'file') folder.file(name, await (await handle.getFile()).arrayBuffer());
    else await addDirToZip(folder.folder(name), path + '/' + name);
  }
}
async function exportZip() {
  if (!dirHandle) { toast('Ouvrez d\'abord un workspace', 'warn'); return; }
  if (!window.JSZip) { toast('JSZip non chargé (CDN inaccessible)', 'danger'); return; }
  busy($('#btnZip'), true);
  try {
    await flushTextSaves(); await saveWorkspaceIndex();
    await writeWorkspaceFile('tex/mcot.tex', buildMcotTex()); await writeWorkspaceFile('tex/dot.tex', buildDotTex());
    const zip = new JSZip();
    for (const f of ['workspace.json', ws.viewer.pdfFile]) { try { const fh = await dirHandle.getFileHandle(f); zip.file(f, await (await fh.getFile()).arrayBuffer()); } catch { } }
    for (const d of ['tex', 'experiences', 'notes', 'dossiers', 'rendus']) await addDirToZip(zip.folder(d), d);
    const blob = await zip.generateAsync({ type: 'blob' });
    const a = h('a', { href: URL.createObjectURL(blob), download: `TIPE_${slugify(ws.title) || 'workspace'}_${todayISO()}.zip` });
    document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    toast('Archive ZIP générée', 'ok');
  } catch (e) { toast('Export ZIP échoué : ' + e.message, 'danger'); }
  finally { busy($('#btnZip'), false); }
}

