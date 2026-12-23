/* app/js/08_viewer.js — §9 visionneuse PDF (pdf.js) + notes latérales
   Script classique (pas de module) : portée globale partagée, chargé dans l'ordre par index.html. Carte : app/README.md */
/* ============================================================
   9. Tab 4 — PDF viewer & sidecar notes
   ============================================================ */
/* Continuous-scroll viewer (pdf.js canvas + text layer + link layer): zoom (buttons, Ctrl+wheel / pinch, Ctrl +/-/0),
   drag-to-pan, text selection, clickable external/internal links. pdfScale = CSS px per PDF unit (1.3333 = "100 %" of a browser). */
let pdfDoc = null, pdfPage = 1, pdfScale = 1.2, pdfFit = 'page' /* 'page' | 'width' | false */, pdfLastMod = 0, pdfLastSize = 0;
let pdfLoading = false, pdfFresh = false /* true = new file chosen: restart at ws.viewer.lastPage */, pdfRecs = [], pdfIO = null, pdfRenderTimer = 0, pdfHoldUntil = 0, pdfLoadToken = 0, pdfPending = null;
const PDF_MIN = 0.2, PDF_MAX = 6, PDF_GAP = 12;
if (window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

function clearPdfPages() {
  clearTimeout(pdfRenderTimer);
  pdfIO?.disconnect();
  for (const r of pdfRecs) { r.ver++; try { r.task?.cancel(); } catch { } }
  pdfRecs = [];
  $('#pdfPages').replaceChildren();
}
/* Tous les PDF du workspace : racine puis sous-dossiers (notes/, experiences/, tex/, figures/, dossiers/<theme>/). Chemins relatifs, ex. « notes/plan.pdf ». */
const PDF_DIRS = ['', 'rendus', 'notes', 'experiences', 'tex', 'figures'];
async function listAllPdfs() {
  const out = [];
  const dirs = [...PDF_DIRS, ...(await listDirs('dossiers')).map(d => 'dossiers/' + d)];
  for (const d of dirs) for (const f of await listFiles(d, '.pdf')) out.push(d ? d + '/' + f : f);
  return out;
}
async function pdfFileHandle(path) { const { dir, name } = await getDirFor(path, false); return dir.getFileHandle(name); }
async function refreshPdfList() {
  const sel = $('#pdfSelect'); const files = await listAllPdfs();
  sel.innerHTML = '';
  const choices = files.includes(ws.viewer.pdfFile) ? files : [ws.viewer.pdfFile, ...files];
  for (const f of choices) sel.append(h('option', { value: f, selected: f === ws.viewer.pdfFile }, f + (files.includes(f) ? '' : ' (absent)')));
  pdfFound = files.includes(ws.viewer.pdfFile);
  refreshDerived();
  if (pdfFound) await loadPdf(); else { pdfLoadToken++; pdfDoc = null; clearPdfPages(); $('#pdfPlaceholder').hidden = false; $('#pdfStatus').textContent = `${ws.viewer.pdfFile} introuvable`; $('#pdfTotal').textContent = '–'; }
}
async function loadPdf() {
  if (!dirHandle || !window.pdfjsLib) return;
  const token = ++pdfLoadToken; pdfLoading = true;
  try {
    const fh = await pdfFileHandle(ws.viewer.pdfFile);
    const file = await fh.getFile();
    const buf = await file.arrayBuffer();
    const doc = await pdfjsLib.getDocument({ data: buf }).promise;
    const proxies = await Promise.all(Array.from({ length: doc.numPages }, (_, i) => doc.getPage(i + 1)));
    if (token !== pdfLoadToken) { doc.destroy(); return; }
    // ---- from here on everything is synchronous (no flicker, scroll position kept on reload) ----
    const stage = $('#pdfStage'); const first = !pdfDoc || pdfFresh; pdfFresh = false;
    const keep = { l: stage.scrollLeft, t: stage.scrollTop };
    const visible = stage.clientWidth > 40 && stage.clientHeight > 40;
    const old = pdfDoc; clearPdfPages(); pdfDoc = doc; pdfFound = true;
    pdfLastMod = file.lastModified; pdfLastSize = file.size;
    pdfPage = first ? Math.min(Math.max(1, ws.viewer.lastPage || 1), doc.numPages) : Math.min(pdfPage, doc.numPages);
    pdfPending = (first || !visible) ? { page: pdfPage } : keep;
    const box = $('#pdfPages');
    pdfIO = new IntersectionObserver(entries => {
      for (const en of entries) { const r = en.target._rec; if (!r) continue; r.visible = en.isIntersecting; if (!r.visible) freePdfRec(r); }
      queuePdfRender();
    }, { root: stage, rootMargin: '120% 0px 120% 0px' });
    proxies.forEach((proxy, i) => {
      const v = proxy.getViewport({ scale: 1 });
      const el = document.createElement('div'); el.className = 'pdf-page'; el.dataset.page = i + 1;
      const wrap = document.createElement('div'); wrap.className = 'pdf-canvas';
      const text = document.createElement('div'); text.className = 'textLayer';
      const links = document.createElement('div'); links.className = 'pdf-links';
      el.append(wrap, text, links);
      const rec = { proxy, el, wrap, text, links, w: v.width, h: v.height, visible: false, renderedScale: 0, layoutScale: 0, rendering: 0, ver: 0, task: null };
      el._rec = rec; pdfRecs.push(rec); box.append(el); pdfIO.observe(el);
    });
    $('#pdfPlaceholder').hidden = true;
    $('#pdfTotal').textContent = doc.numPages; $('#pdfPageInput').max = doc.numPages; $('#pdfPageInput').value = pdfPage;
    $('#pdfStatus').textContent = `${ws.viewer.pdfFile} · ${new Date(file.lastModified).toLocaleTimeString()}`;
    layoutPdf(null);
    if (old) old.destroy();
  } catch (e) { console.warn('PDF load', e); $('#pdfStatus').textContent = 'Lecture impossible (compilation en cours ?)'; }
  finally { if (token === pdfLoadToken) pdfLoading = false; }
}

/* ---- layout: size every page placeholder for the current scale, then (re)render what is visible ---- */
function pdfCenterAnchor() { const st = $('#pdfStage'); return { ax: st.clientWidth / 2, ay: st.clientHeight / 2 }; }
function captureAnchor(ax, ay) {
  const st = $('#pdfStage'), sr = st.getBoundingClientRect(), y = sr.top + ay;
  const rec = pdfRecs.find(r => r.el.getBoundingClientRect().bottom > y) || pdfRecs[pdfRecs.length - 1];
  const r = rec.el.getBoundingClientRect();
  return { rec, fx: (sr.left + ax - r.left) / (r.width || 1), fy: (y - r.top) / (r.height || 1), ax, ay };
}
function restoreAnchor(a) {
  const st = $('#pdfStage'), sr = st.getBoundingClientRect(), r = a.rec.el.getBoundingClientRect();
  st.scrollLeft += (r.left + a.fx * r.width) - (sr.left + a.ax);
  st.scrollTop += (r.top + a.fy * r.height) - (sr.top + a.ay);
}
function layoutPdf(anchor) {
  if (!pdfRecs.length) return;
  const st = $('#pdfStage');
  const vis = st.clientWidth > 40 && st.clientHeight > 40;
  const c = anchor === true ? pdfCenterAnchor() : anchor;
  const a = vis && c ? captureAnchor(c.ax, c.ay) : null;
  if (pdfFit && vis) {
    const cur = pdfRecs[Math.min(Math.max(pdfPage, 1), pdfRecs.length) - 1];
    const kw = (st.clientWidth - 2 * PDF_GAP) / cur.w, kh = (st.clientHeight - 2 * PDF_GAP) / cur.h;
    pdfScale = Math.min(PDF_MAX, Math.max(PDF_MIN, pdfFit === 'width' ? kw : Math.min(kw, kh)));
  }
  for (const r of pdfRecs) {
    if (r.layoutScale === pdfScale) continue;
    r.layoutScale = pdfScale;
    r.el.style.width = Math.round(r.w * pdfScale) + 'px'; r.el.style.height = Math.round(r.h * pdfScale) + 'px';
    r.el.style.setProperty('--scale-factor', pdfScale);
    r.text.replaceChildren(); r.links.replaceChildren();   // rebuilt at the new scale once the page is re-rendered
  }
  if (a) restoreAnchor(a);
  if (pdfPending && vis) {
    const p = pdfPending; pdfPending = null;
    if (p.page) scrollToPdfPage(p.page); else { st.scrollLeft = p.l; st.scrollTop = p.t; }
  }
  $('#zoomLabel').textContent = pdfFit === 'page' ? 'Ajusté' : pdfFit === 'width' ? 'Largeur' : Math.round(pdfScale * 75) + ' %';
  pdfHoldUntil = performance.now() + 140;   // wait for the zoom gesture to settle before re-rasterising
  queuePdfRender();
  updatePdfCurrent();
}
function renderPdfPage() { layoutPdf(true); }   // re-fit / re-layout (tab switch, notes panel, fullscreen…)
function queuePdfRender() {
  clearTimeout(pdfRenderTimer);
  pdfRenderTimer = setTimeout(() => pdfRecs.forEach(ensurePdfRendered), Math.max(0, pdfHoldUntil - performance.now()));
}
function ensurePdfRendered(rec) { if (rec.visible && rec.renderedScale !== pdfScale && rec.rendering !== pdfScale) renderPdfRec(rec); }
function freePdfRec(rec) {
  rec.ver++; try { rec.task?.cancel(); } catch { }
  rec.task = null; rec.rendering = 0; rec.renderedScale = 0;
  rec.wrap.replaceChildren(); rec.text.replaceChildren(); rec.links.replaceChildren();
}
async function renderPdfRec(rec) {
  const ver = ++rec.ver, scale = pdfScale;
  try { rec.task?.cancel(); } catch { }
  rec.rendering = scale;
  try {
    const vp = rec.proxy.getViewport({ scale });
    let out = window.devicePixelRatio || 1;
    const px = vp.width * vp.height * out * out; if (px > 16e6) out *= Math.sqrt(16e6 / px);   // keep canvas memory bounded
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.floor(vp.width * out)); canvas.height = Math.max(1, Math.floor(vp.height * out));
    const task = rec.proxy.render({ canvasContext: canvas.getContext('2d'), viewport: vp, transform: out !== 1 ? [out, 0, 0, out, 0, 0] : null });
    rec.task = task;
    await task.promise;
    if (ver !== rec.ver) return;
    rec.wrap.replaceChildren(canvas);   // swapped only once drawn: the stretched previous bitmap stays until then
    rec.renderedScale = scale; rec.rendering = 0;
    buildPdfLayers(rec, vp, ver);
  } catch (e) { if (ver === rec.ver) { rec.rendering = 0; if (e?.name !== 'RenderingCancelledException') console.warn('PDF render', e); } }
}
async function buildPdfLayers(rec, vp, ver) {
  try {   // selectable text
    const tc = await rec.proxy.getTextContent();
    if (ver !== rec.ver) return;
    rec.text.replaceChildren();
    pdfjsLib.renderTextLayer({ textContentSource: tc, container: rec.text, viewport: vp, textDivs: [] });
  } catch (e) { console.warn('PDF text layer', e); }
  try {   // clickable links
    const anns = await rec.proxy.getAnnotations({ intent: 'display' });
    if (ver !== rec.ver) return;
    const frag = document.createDocumentFragment();
    for (const an of anns) {
      if (an.subtype !== 'Link' || !an.rect) continue;
      const [x1, y1, x2, y2] = vp.convertToViewportRectangle(an.rect);
      const a = document.createElement('a');
      Object.assign(a.style, { left: Math.min(x1, x2) + 'px', top: Math.min(y1, y2) + 'px', width: Math.abs(x2 - x1) + 'px', height: Math.abs(y2 - y1) + 'px' });
      if (an.url && /^(https?:|mailto:|tel:|ftp:)/i.test(an.url)) { a.href = an.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.title = an.url; }
      else if (an.dest) { a.href = '#'; a.addEventListener('click', ev => { ev.preventDefault(); pdfGoToDest(an.dest); }); }
      else if (an.action) { a.href = '#'; a.addEventListener('click', ev => { ev.preventDefault(); const act = { NextPage: pdfPage + 1, PrevPage: pdfPage - 1, FirstPage: 1, LastPage: pdfRecs.length }[an.action]; if (act) gotoPage(act); }); }
      else continue;
      frag.append(a);
    }
    rec.links.replaceChildren(frag);
  } catch (e) { console.warn('PDF links', e); }
}

/* ---- navigation ---- */
function scrollToPdfPage(n, dy = 0) {
  const rec = pdfRecs[n - 1]; if (!rec) return;
  $('#pdfStage').scrollTop = Math.max(0, rec.el.offsetTop - PDF_GAP + dy);
}
function setPdfPage(n) {
  if (n === pdfPage) return;
  pdfPage = n;
  const inp = $('#pdfPageInput'); if (document.activeElement !== inp) inp.value = n;
  if (ws.viewer.lastPage !== n) { ws.viewer.lastPage = n; scheduleIndexSave(); }
}
function updatePdfCurrent() {   // page shown = the one under the vertical middle of the viewport
  if (!pdfRecs.length) return;
  const st = $('#pdfStage'); if (st.clientHeight < 40) return;
  let n = 1;
  if (st.scrollTop > 0 && st.scrollTop + st.clientHeight >= st.scrollHeight - 2) n = pdfRecs.length;
  else { const mid = st.scrollTop + st.clientHeight / 2; for (let i = 0; i < pdfRecs.length; i++) { if (pdfRecs[i].el.offsetTop <= mid) n = i + 1; else break; } }
  setPdfPage(n);
}
function gotoPage(n) {
  if (!pdfDoc) return;
  n = Math.min(Math.max(1, Math.round(n)), pdfDoc.numPages);
  pdfPage = n; $('#pdfPageInput').value = n;
  if (ws.viewer.lastPage !== n) { ws.viewer.lastPage = n; scheduleIndexSave(); }
  scrollToPdfPage(n);
}
async function pdfGoToDest(dest) {   // internal links: named destination or explicit [ref, /XYZ, left, top, zoom]
  try {
    let d = dest;
    if (typeof d === 'string') d = await pdfDoc.getDestination(d);
    if (!Array.isArray(d)) return;
    const idx = (d[0] !== null && typeof d[0] === 'object') ? await pdfDoc.getPageIndex(d[0]) : d[0];
    const rec = pdfRecs[idx]; if (!rec) return;
    const kind = d[1]?.name; let top = null, left = null;
    if (kind === 'XYZ') { left = d[2]; top = d[3]; } else if (kind === 'FitH' || kind === 'FitBH') top = d[2]; else if (kind === 'FitR') top = d[5];
    let dy = 0;
    if (top !== null && top !== undefined) dy = rec.proxy.getViewport({ scale: pdfScale }).convertToViewportPoint(left ?? 0, top)[1];
    scrollToPdfPage(idx + 1, dy);
  } catch (e) { console.warn('PDF dest', e); }
}
function zoomPdf(factor, ax, ay) {
  if (!pdfDoc) return;
  const c = pdfCenterAnchor();
  pdfFit = false;
  pdfScale = Math.min(PDF_MAX, Math.max(PDF_MIN, pdfScale * factor));
  layoutPdf({ ax: ax ?? c.ax, ay: ay ?? c.ay });
}
function bindViewer() {
  const stage = $('#pdfStage');
  $('#btnPrev').addEventListener('click', () => gotoPage(pdfPage - 1));
  $('#btnNext').addEventListener('click', () => gotoPage(pdfPage + 1));
  $('#pdfPageInput').addEventListener('change', e => gotoPage(+e.target.value || 1));
  $('#btnZoomIn').addEventListener('click', () => zoomPdf(1.2));
  $('#btnZoomOut').addEventListener('click', () => zoomPdf(1 / 1.2));
  const fitTo = mode => { const n = pdfPage; pdfFit = mode; layoutPdf(false); gotoPage(n); };   // keep the page you were on
  $('#btnZoomFit').addEventListener('click', () => fitTo('page'));
  $('#btnZoomWidth').addEventListener('click', () => fitTo('width'));
  $('#btnFull').addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen(); else stage.requestFullscreen?.(); });
  document.addEventListener('fullscreenchange', () => { const n = pdfPage; pdfFit = 'page'; setTimeout(() => { renderPdfPage(); gotoPage(n); }, 80); stage.focus({ preventScroll: true }); });
  stage.addEventListener('scroll', () => { if (stage._raf) return; stage._raf = requestAnimationFrame(() => { stage._raf = 0; updatePdfCurrent(); }); }, { passive: true });
  // Ctrl/⌘ + wheel (also trackpad pinch) zooms around the cursor, like the browser's own viewer
  stage.addEventListener('wheel', e => {
    if (!(e.ctrlKey || e.metaKey) || !pdfDoc) return;
    e.preventDefault();
    const r = stage.getBoundingClientRect(), d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    zoomPdf(Math.exp(-d * 0.0022), e.clientX - r.left, e.clientY - r.top);
  }, { passive: false });
  // drag the page background to pan (over text = selection, over a link = click)
  let pan = null;
  stage.addEventListener('mousedown', e => {
    if (e.button !== 0 || !pdfDoc) return;
    const r = stage.getBoundingClientRect();
    if (e.clientX - r.left > stage.clientWidth || e.clientY - r.top > stage.clientHeight) return;   // scrollbar
    if (e.target.closest('a, .textLayer span')) return;
    e.preventDefault(); stage.focus({ preventScroll: true });
    pan = { x: e.clientX, y: e.clientY, l: stage.scrollLeft, t: stage.scrollTop };
    stage.classList.add('panning');
  });
  window.addEventListener('mousemove', e => { if (!pan) return; stage.scrollLeft = pan.l - (e.clientX - pan.x); stage.scrollTop = pan.t - (e.clientY - pan.y); });
  window.addEventListener('mouseup', () => { if (pan) { pan = null; stage.classList.remove('panning'); } });
  stage.addEventListener('keydown', e => {
    const k = e.key;
    if (e.ctrlKey || e.metaKey) {
      if (k === '+' || k === '=') { e.preventDefault(); zoomPdf(1.2); } else if (k === '-' || k === '_') { e.preventDefault(); zoomPdf(1 / 1.2); }
      else if (k === '0') { e.preventDefault(); fitTo('page'); }
      return;
    }
    const slideMode = pdfFit === 'page';   // fit-page: arrows/space/PageUp-Down flip pages; otherwise they scroll natively
    if (k === 'Home') { e.preventDefault(); gotoPage(1); } else if (k === 'End') { e.preventDefault(); gotoPage(pdfRecs.length); }
    else if (slideMode && (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !e.shiftKey))) { e.preventDefault(); gotoPage(pdfPage + 1); }
    else if (slideMode && (k === 'ArrowLeft' || k === 'PageUp' || (k === ' ' && e.shiftKey))) { e.preventDefault(); gotoPage(pdfPage - 1); }
  });
  $('#pdfSelect').addEventListener('change', e => { ws.viewer.pdfFile = e.target.value; ws.viewer.lastPage = 1; markDirty(); pdfFresh = true; refreshPdfList(); });
  $('#btnPdfRefresh').addEventListener('click', refreshPdfList);
  $('#btnNotesToggle').addEventListener('click', () => { const p = $('#notesPanel'); p.hidden = !p.hidden; $('#viewerCols').style.gridTemplateColumns = p.hidden ? '1fr' : '1fr 360px'; });
  new ResizeObserver(debounce(() => { if (pdfDoc && activeTab === 'viewer' && pdfFit) renderPdfPage(); }, 100)).observe(stage);
  // Non-flickering auto-reload: poll lastModified/size of the file handle
  setInterval(async () => {
    if (!dirHandle || pdfLoading || !$('#chkAutoReload').checked || activeTab !== 'viewer' || document.hidden) return;
    try {
      const fh = await pdfFileHandle(ws.viewer.pdfFile);
      const f = await fh.getFile();
      if (!pdfDoc || f.lastModified !== pdfLastMod || f.size !== pdfLastSize) {
        const wasFound = pdfFound;
        await loadPdf();
        if (wasFound && pdfDoc) toast('PDF recompilé → rechargé', 'ok', 1600);
        if (!wasFound) { pdfFound = true; refreshDerived(); }
      }
    } catch { /* file missing or being written: retry next tick */ }
  }, 2000);
}
/* Notes */
async function refreshNotesList() {
  const files = (await listFiles('notes', '.txt')).map(f => 'notes/' + f);
  const all = [...new Set([...DEFAULT_NOTES, ...files])];
  const sel = $('#notesSelect'); sel.innerHTML = '';
  for (const f of all) sel.append(h('option', { value: f, selected: f === ws.notesFile }, f.replace('notes/', '')));
  if (!all.includes(ws.notesFile)) ws.notesFile = all[0];
}
async function loadNotes() {
  await refreshNotesList();
  try { notesText = (await readWorkspaceFile(ws.notesFile)) ?? ''; } catch { notesText = ''; }
  $('#notesBody').value = notesText; $('#notesFileLabel').textContent = ws.notesFile; $('#notesStatus').textContent = 'Chargé';
}
function bindNotes() {
  $('#notesBody').addEventListener('input', e => { notesText = e.target.value; scheduleTextSave('notes', ws.notesFile, notesText); $('#notesStatus').textContent = 'en attente…'; });
  $('#notesSelect').addEventListener('change', async e => { await flushTextSaves(); ws.notesFile = e.target.value; markDirty(); await loadNotes(); });
  $('#btnTimestamp').addEventListener('click', () => { const ta = $('#notesBody'); const stamp = `[${nowStamp()}${pdfDoc ? ` · diapo ${pdfPage}` : ''}] `; const s = ta.selectionStart ?? ta.value.length; ta.setRangeText((s > 0 && ta.value[s - 1] !== '\n' ? '\n' : '') + stamp, s, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); ta.focus(); });
  $('#btnNoteNew').addEventListener('click', async () => {
    if (!dirHandle) { toast('Ouvrez d\'abord un workspace', 'warn'); return; }
    const name = await promptModal('Nouveau fichier de notes', 'Nom du fichier (sans extension)', '', 'ex. repetition_jury');
    if (!name) return; const path = 'notes/' + slugify(name) + '.txt';
    if (!(await fileExists(path))) await writeWorkspaceFile(path, '');
    await flushTextSaves(); ws.notesFile = path; markDirty(); await loadNotes();
  });
}

