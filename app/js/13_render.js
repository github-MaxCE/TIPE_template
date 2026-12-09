/* app/js/13_render.js — §13 refreshDerived, renderGroup, renderAll, bindGlobal
   Script classique (pas de module) : portée globale partagée, chargé dans l'ordre par index.html. Carte : app/README.md */
function refreshDerived() { renderReadiness(); if (activeTab === 'mcot') renderStepper(); }
function renderGroup() {
  const g = ws.groupe; $('#grpActif').checked = !!g.actif; $('#grpFields').hidden = !g.actif;
  if (document.activeElement !== $('#grpMembres')) $('#grpMembres').value = (g.membres || []).join(', ');
  $('#grpObjAutres').value = g.objectifsAutres || '';
}
function renderAll() {
  renderTitleStudent(); renderRubrics(); renderDomains(); renderKeywords(); renderPrelim(); renderGroup();
  renderStepper(); renderSources(); renderDot(); renderExpList(); renderExpEditor(); renderReadiness(); renderCalendar();
  if ($('#mcotDrawer').classList.contains('open')) renderSceiPreview();
}
function bindGlobal() {
  $('#btnOpen').addEventListener('click', openWorkspace);
  $('#btnReopen').addEventListener('click', reopenWorkspace);
  $('#btnSave').addEventListener('click', saveAllNow);
  $('#btnZip').addEventListener('click', exportZip);
  $('#readinessPill').addEventListener('click', openReadinessReport);
  $('#btnAddPrelim').addEventListener('click', addPrelim);
  $('#btnExportMcot').addEventListener('click', exportMcotTex);
  $('#btnExportDot').addEventListener('click', () => exportDotTex(false));
  $('#btnPreviewA4').addEventListener('click', openA4Preview);
  $('#btnOverleaf').addEventListener('click', openInOverleaf);
  $('#btnAddMilestone').addEventListener('click', addMilestone);
  $('#btnAddDotScei').addEventListener('click', addDotScei);
  $('#btnRenumber').addEventListener('click', renumberSources);
  $('#grpActif').addEventListener('change', e => { ws.groupe.actif = e.target.checked; markDirty(); renderGroup(); });
  $('#grpMembres').addEventListener('input', e => { ws.groupe.membres = e.target.value.split(/[,;\s]+/).map(x => x.trim()).filter(Boolean); markDirty(); });
  $('#grpObjAutres').addEventListener('input', e => { ws.groupe.objectifsAutres = e.target.value; markDirty(); });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); saveAllNow(); }
    if (e.key === 'Escape') { closeModal(); closeSlideover(); }
  });
  window.addEventListener('beforeunload', e => { if (dirty || pendingTextSaves.size) { flushTextSaves(); saveWorkspaceIndex(); e.preventDefault(); e.returnValue = ''; } });
}
