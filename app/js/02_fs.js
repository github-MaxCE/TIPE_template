/* app/js/02_fs.js — §3-4 File System Access, IndexedDB, ouverture du workspace, JSON (load/save), migration SCEI
   Script classique (pas de module) : portée globale partagée, chargé dans l'ordre par index.html. Carte : app/README.md */
/* ============================================================
   3. File System Access layer
   ============================================================ */
const fsSupported = 'showDirectoryPicker' in window;

async function getDirFor(path, create) {
  const parts = path.split('/');
  let cur = dirHandle;
  for (let i = 0; i < parts.length - 1; i++) cur = await cur.getDirectoryHandle(parts[i], { create });
  return { dir: cur, name: parts[parts.length - 1] };
}
async function writeWorkspaceFile(fileName, content) {
  if (!dirHandle) return false;
  const { dir, name } = await getDirFor(fileName, true);
  const fh = await dir.getFileHandle(name, { create: true });
  const w = await fh.createWritable();
  await w.write(content);
  await w.close();
  return true;
}
async function readWorkspaceFile(fileName) {
  if (!dirHandle) return null;
  const { dir, name } = await getDirFor(fileName, false);
  const fh = await dir.getFileHandle(name, { create: false });
  return await (await fh.getFile()).text();
}
async function fileExists(fileName) {
  if (!dirHandle) return false;
  try { const { dir, name } = await getDirFor(fileName, false); await dir.getFileHandle(name); return true; } catch { return false; }
}
async function deleteWorkspaceFile(fileName) {
  if (!dirHandle) return;
  try { const { dir, name } = await getDirFor(fileName, false); await dir.removeEntry(name); } catch (e) { console.warn('delete', e); }
}
async function listFiles(dirPath, ext) {
  if (!dirHandle) return [];
  let dir = dirHandle;
  try { if (dirPath) for (const p of dirPath.split('/')) dir = await dir.getDirectoryHandle(p); } catch { return []; }
  const out = [];
  for await (const [name, handle] of dir.entries()) if (handle.kind === 'file' && (!ext || name.toLowerCase().endsWith(ext))) out.push(name);
  return out.sort();
}
async function listDirs(dirPath) {
  if (!dirHandle) return [];
  let dir = dirHandle;
  try { for (const p of dirPath.split('/')) dir = await dir.getDirectoryHandle(p); } catch { return []; }
  const out = [];
  for await (const [name, handle] of dir.entries()) if (handle.kind === 'directory') out.push(name);
  return out.sort();
}
async function ensureFolders() {
  for (const d of ['tex', 'experiences', 'notes']) await dirHandle.getDirectoryHandle(d, { create: true });
  for (const f of DEFAULT_NOTES) if (!(await fileExists(f))) await writeWorkspaceFile(f, '');
}

/* IndexedDB handle persistence */
function idb() {
  return new Promise((res, rej) => {
    const r = indexedDB.open('tipe-app', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
async function idbSet(k, v) { try { const db = await idb(); await new Promise((res, rej) => { const tx = db.transaction('kv', 'readwrite'); tx.objectStore('kv').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); } catch (e) { console.warn(e); } }
async function idbGet(k) { try { const db = await idb(); return await new Promise((res, rej) => { const tx = db.transaction('kv', 'readonly'); const q = tx.objectStore('kv').get(k); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); } catch { return null; } }

/* ============================================================
   4. Workspace lifecycle
   ============================================================ */
function deepMerge(base, over) {
  if (Array.isArray(base)) return Array.isArray(over) ? over : base;
  if (base && typeof base === 'object') {
    const out = { ...base };
    if (over && typeof over === 'object') for (const k of Object.keys(over)) out[k] = k in base ? deepMerge(base[k], over[k]) : over[k];
    return out;
  }
  return over === undefined ? base : over;
}

async function openWorkspace() {
  if (!fsSupported) { toast('File System Access API indisponible : utilisez Chromium/Chrome/Edge.', 'danger'); return; }
  try {
    const handle = await window.showDirectoryPicker({ mode: 'readwrite' });
    dirHandle = handle;
    await mountWorkspace();
    await idbSet('dir', handle);
  } catch (err) {
    if (err.name !== 'AbortError') { console.error('Workspace access rejected:', err); toast('Accès au dossier refusé : ' + err.message, 'danger'); }
  }
}
async function reopenWorkspace() {
  const handle = await idbGet('dir');
  if (!handle) { toast('Aucun dossier mémorisé', 'warn'); return; }
  try {
    let perm = await handle.queryPermission({ mode: 'readwrite' });
    if (perm !== 'granted') perm = await handle.requestPermission({ mode: 'readwrite' });
    if (perm !== 'granted') { toast('Permission refusée', 'warn'); return; }
    dirHandle = handle;
    await mountWorkspace();
  } catch (e) { toast('Impossible de rouvrir : ' + e.message, 'danger'); }
}
/* .claude/THEME.md : en-tête « clé: valeur » entre deux lignes --- (seul fichier à changer d'une année à l'autre) */
const THEME_FILE = '.claude/THEME.md';
function parseThemeFile(raw) {
  const head = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---/.exec(raw || '');
  const out = {};
  if (!head) return out;
  for (const line of head[1].split(/\r?\n/)) {
    const m = /^([\w-]+)\s*:\s*(.*?)\s*$/.exec(line);
    if (m) out[m[1]] = m[2].replace(/^"(.*)"$/, '$1');
  }
  return out;
}
function applyTheme(t) {
  THEME = t.theme || ''; TIPE_YEAR = t.annee || ''; THEME_BO = t.bo || ''; CAL_SOURCE = t.calendrier_source || '';
  for (const s of CAL_STEPS) { s.start = t[`${s.id}_start`] || ''; s.end = t[`${s.id}_end`] || ''; }
  const values = { theme: THEME, annee: TIPE_YEAR, bo: THEME_BO, source: CAL_SOURCE, filiere: ws.filiere || 'MP' };
  for (const el of $$('[data-theme]')) {
    const v = values[el.dataset.theme] || '—';
    if (el.tagName === 'INPUT') el.value = v; else el.textContent = v;
  }
  document.title = ['TIPE', TIPE_YEAR].filter(Boolean).join(' ') + ' · Workspace';
}
async function loadThemeFile() {
  let t = {};
  try { t = parseThemeFile(await readWorkspaceFile(THEME_FILE)); } catch { /* fichier absent */ }
  if (!t.theme) toast(`${THEME_FILE} absent ou incomplet : thème et calendrier non renseignés`, 'warn');
  applyTheme(t);
}
let mounting = null;   // montage en cours : le watcher l'attend
function mountWorkspace(quiet = false) {   // quiet : rechargement automatique, on garde l'expérience affichée
  if (quiet && mounting) return mounting;   // un rechargement se fond dans le montage en cours ; un nouveau dossier attend son tour
  const run = (mounting || Promise.resolve()).catch(() => {}).then(() => mountWorkspaceNow(quiet))
    .finally(() => { if (mounting === run) mounting = null; });
  return mounting = run;
}
async function mountWorkspaceNow(quiet) {
  const prevExp = quiet ? currentExpId : null;
  jsonCache.clear(); blockedJson.clear(); diskSeen.clear(); staleJson.clear();
  indexSavePending = false;   // les JSON du disque remplacent le modèle en mémoire
  if (!pendingTextSaves.size) { dirty = false; updateDirtyUI(); }
  await ensureFolders();
  await loadWorkspaceIndex();
  await loadThemeFile();
  updateWorkspaceUI(true);
  currentSourceId = ws.sources[0]?.id || null;
  renderAll();
  await refreshPdfList();
  await loadNotes();
  const exp = ws.experiencesIndex.find(e => e.id === prevExp) || ws.experiencesIndex[0];
  if (exp) await selectExperience(exp.id); else renderExpEditor();
  if (!quiet) toast(`Workspace « ${dirHandle.name} » monté`, 'ok');
}
/* Rechargement automatique : un JSON modifié hors de l'interface (agent, git) est relu dans les 3 s.
   On attend que l'élève ait fini de saisir ; ses saisies en attente sont enregistrées avant
   (sauf dans le fichier modifié lui-même, protégé par writeJsonIfChanged). */
let lastInputAt = 0, reloadNotified = false;
document.addEventListener('input', () => { lastInputAt = Date.now(); }, true);
async function jsonChangedOnDisk() {
  for (const p of [WS_JSON, MCOT_JSON, DOT_JSON]) {
    if (blockedJson.has(p) || !diskSeen.has(p)) continue;
    let raw; try { raw = await readWorkspaceFile(p); } catch { continue; }
    if (raw !== diskSeen.get(p)) return p;
  }
  return null;
}
async function watchJson() {
  if (mounting) return;
  await saveChain;   // jamais pendant une sauvegarde : le fichier serait déjà écrit, diskSeen pas encore à jour
  let p = await jsonChangedOnDisk();
  if (p) { await saveChain; p = await jsonChangedOnDisk(); }   // revérifie si une sauvegarde a démarré entre-temps
  if (!p) { reloadNotified = false; return; }
  const typing = document.activeElement?.matches?.('input, textarea, select') && Date.now() - lastInputAt < 20000;
  if (typing || $('#modalRoot').childElementCount) {
    if (!reloadNotified) { reloadNotified = true; toast(`${p} a été modifié hors de l'interface : rechargement dès que vous aurez fini de saisir`, 'info', 6000); }
    return;
  }
  await flushTextSaves();
  if (indexSavePending) await saveWorkspaceIndex();
  reloadNotified = false;
  await mountWorkspace(true);
  toast('Fichiers modifiés hors de l\'interface : rechargés', 'ok');
}
let watching = false;
setInterval(async () => {
  if (!dirHandle || document.hidden || watching) return;
  watching = true;
  try { await watchJson(); } catch (e) { console.warn('watchJson', e); } finally { watching = false; }
}, 3000);
/* Storage layout:
   - workspace.json : global config (title, student, experiences index, viewer, notes file)
   - tex/mcot.json : MCOT data (positionnement, keywords, preliminary sources, annotated sources, texts, status)
   - tex/dot.json  : DOT milestones
   (tex/ also holds mcot.tex, dot.tex and presentation.tex; PDFs are compiled to the workspace root.)
   In memory, `ws` + `texts` stay one merged model; the three JSON files are projections of it. */
const WS_JSON = 'workspace.json', MCOT_JSON = 'tex/mcot.json', DOT_JSON = 'tex/dot.json';
const jsonCache = new Map();     // path -> last serialized content (updatedAt excluded), to skip no-op writes
const blockedJson = new Set();   // paths that exist but are invalid JSON: never overwritten automatically
const diskSeen = new Map();      // path -> contenu brut lu ou écrit en dernier
const staleJson = new Set();     // paths modifiés hors de l'interface depuis : jamais écrasés

/* Returns { status: 'ok' | 'missing' | 'invalid', data } */
async function readJsonFile(path) {
  let raw;
  try { raw = await readWorkspaceFile(path); } catch { return { status: 'missing', data: null }; }
  diskSeen.set(path, raw);
  try { return { status: 'ok', data: JSON.parse(raw) }; }
  catch (e) {
    blockedJson.add(path);
    toast(`${path} est un JSON invalide (${e.message}) — fichier conservé tel quel, corrigez-le puis rouvrez le workspace`, 'danger');
    return { status: 'invalid', data: null };
  }
}
/* Renvoie false si le fichier a changé sur le disque (agent, éditeur, git) : il n'est alors pas écrasé. */
async function writeJsonIfChanged(path, model) {
  if (blockedJson.has(path)) return true;
  let disk = null;
  try { disk = await readWorkspaceFile(path); } catch { /* fichier absent : à créer */ }
  if (disk !== null && disk !== diskSeen.get(path)) {
    if (!staleJson.has(path)) toast(`${path} a été modifié hors de l'interface : il n'est pas écrasé et sera rechargé dans quelques secondes ; vos dernières saisies dans ce fichier seront perdues, copiez-les si besoin.`, 'danger', 15000);
    staleJson.add(path);
    return false;
  }
  const probe = JSON.stringify({ ...model, updatedAt: null }, null, 2);
  if (disk !== null && jsonCache.get(path) === probe) return true;
  model.updatedAt = new Date().toISOString();
  const out = JSON.stringify(model, null, 2);
  await writeWorkspaceFile(path, out);
  diskSeen.set(path, out);
  jsonCache.set(path, probe);
  return true;
}

function wsModel() {
  return { version: ws.version, filiere: ws.filiere, title: ws.title, student: ws.student, experiencesIndex: ws.experiencesIndex, viewer: ws.viewer, calendar: ws.calendar, notesFile: ws.notesFile, updatedAt: ws.updatedAt };
}
function mcotModel() {
  ws.mcotStatus.wordCounts = { bibliographie: countWords(texts.bibliographie), problematique: countWords(texts.problematique), objectifs: countWords(texts.objectifs) };
  return {
    version: ws.version, positionnement: ws.positionnement, keywords: ws.keywords, preliminarySources: ws.preliminarySources, sources: ws.sources,
    groupe: ws.groupe,
    texts: { bibliographie: texts.bibliographie, problematique: texts.problematique, objectifs: texts.objectifs },
    mcotStatus: ws.mcotStatus, updatedAt: null
  };
}
function dotModel() { return { version: ws.version, dotScei: ws.dotScei, dotMilestones: ws.dotMilestones, updatedAt: null }; }

/* Migration to the SCEI schema (.claude/rules/mcot_dot_blueprint.md §D4). Returns a list of notes for the user. */
function migrateSceiSchema(m) {
  const notes = [];
  if (!Array.isArray(m.positionnement) && Array.isArray(m.domains)) {
    const pos = [], unmapped = [];
    for (const d of m.domains) {
      const t = DOMAIN_MIGRATION[d];
      if (t && !pos.some(p => p.discipline === t[0] && p.sousDomaine === t[1])) pos.push({ discipline: t[0], sousDomaine: t[1] });
      else if (!t) unmapped.push(d);
    }
    ws.positionnement = pos.slice(0, 3);
    if (unmapped.length) notes.push(`Positionnement : « ${unmapped.join(' », « ')} » sans équivalent SCEI direct — choisissez le thème dans l'onglet Sujet.`);
  }
  for (const s of ws.sources) {
    if (!REF_FORMATS[s.type]) {   // old `type` was the nature (Livre, Article, …)
      s.nature = s.type || 'Article';
      s.type = NATURE_TO_FORMAT[s.nature] || 'Publication';
    }
    for (const k of ['nature', 'details', 'consulted']) if (s[k] === undefined) s[k] = k === 'nature' ? 'Article' : '';
  }
  return notes;
}

async function loadWorkspaceIndex() {
  // Lecture dans la file des sauvegardes : aucune sauvegarde de l'ancien modèle entre la lecture et le remplacement de `ws`
  const [wsRes, mcotRes, dotRes] = await (saveChain = saveChain.then(() => Promise.all([readJsonFile(WS_JSON), readJsonFile(MCOT_JSON), readJsonFile(DOT_JSON)])));
  // Legacy workspace.json may still embed MCOT/DOT fields: deepMerge picks them up as the migration source.
  ws = deepMerge(DEFAULT_WS(), wsRes.data || {});
  delete ws.mcotFiles;
  texts = { bibliographie: '', problematique: '', objectifs: '' };
  let migrated = false;
  let sceiNotes = [];
  const legacy = { domains: ws.domains }; delete ws.domains;   // former workspace.json may embed `domains`

  if (mcotRes.status === 'ok') {
    const m = mcotRes.data || {};
    for (const k of ['positionnement', 'keywords', 'preliminarySources', 'sources', 'groupe', 'mcotStatus']) if (m[k] !== undefined) ws[k] = deepMerge(ws[k], m[k]);
    for (const k of Object.keys(texts)) texts[k] = typeof m.texts?.[k] === 'string' ? m.texts[k] : '';
    const before = JSON.stringify([m.positionnement, m.sources]);
    sceiNotes = migrateSceiSchema({ positionnement: m.positionnement, domains: m.domains ?? legacy.domains });
    if (JSON.stringify([ws.positionnement, ws.sources]) !== before && m.domains !== undefined) migrated = true;
  } else if (mcotRes.status === 'missing') migrated = true;   // fresh workspace: create tex/mcot.json
  if (dotRes.status === 'ok') {
    if (Array.isArray(dotRes.data?.dotMilestones)) ws.dotMilestones = dotRes.data.dotMilestones;
    if (Array.isArray(dotRes.data?.dotScei)) ws.dotScei = dotRes.data.dotScei;
    else migrated = true;   // add the empty dotScei layer
  } else if (dotRes.status === 'missing') migrated = true;
  for (const ms of ws.dotMilestones) if (!ms.id) { ms.id = uid('ms'); migrated = true; }
  if (mcotRes.status !== 'ok') sceiNotes = migrateSceiSchema({ domains: legacy.domains });
  if (wsRes.status === 'missing') migrated = true;

  ws.keywords.fr = [...(ws.keywords.fr || []), '', '', '', '', ''].slice(0, 5);
  ws.keywords.en = [...(ws.keywords.en || []), '', '', '', '', ''].slice(0, 5);

  if (migrated) {
    await saveWorkspaceIndex();
    toast('Workspace migré vers le schéma SCEI (tex/mcot.json + tex/dot.json)', 'info');
  }
  for (const n of sceiNotes) toast(n, 'warn', 9000);
}
let saveChain = Promise.resolve();   // une sauvegarde à la fois, sinon faux conflits
function saveWorkspaceIndex() { return saveChain = saveChain.then(writeWorkspaceIndex); }
async function writeWorkspaceIndex() {
  if (!dirHandle) return false;
  try {
    const wm = wsModel();
    const okWs = await writeJsonIfChanged(WS_JSON, wm); ws.updatedAt = wm.updatedAt;
    const okMcot = await writeJsonIfChanged(MCOT_JSON, mcotModel());
    const okDot = await writeJsonIfChanged(DOT_JSON, dotModel());
    if (!(okWs && okMcot && okDot)) return false;   // reste « modifications en attente »
    indexSavePending = false;
    if (!pendingTextSaves.size) { dirty = false; updateDirtyUI(); }
    return true;
  } catch (e) { toast('Échec de sauvegarde JSON : ' + e.message, 'danger'); return false; }
}
let indexSavePending = false;
const scheduleIndexSave = debounce(saveWorkspaceIndex, 1500);
function markDirty() { dirty = true; indexSavePending = true; updateDirtyUI(); scheduleIndexSave(); refreshDerived(); }

function scheduleTextSave(key, path, text) {
  pendingTextSaves.set(key, { path, text });
  dirty = true; updateDirtyUI();
  flushTextSavesDebounced();
}
async function flushTextSaves() {
  if (!dirHandle) return;
  const entries = [...pendingTextSaves.entries()];
  pendingTextSaves.clear();
  for (const [key, { path, text }] of entries) {
    try { await writeWorkspaceFile(path, text); if (key.startsWith('exp:')) setExpStatusLine('Enregistré ' + nowStamp().slice(11)); if (key === 'notes') $('#notesStatus').textContent = 'Enregistré ' + nowStamp().slice(11); }
    catch (e) { toast(`Échec d'écriture ${path} : ${e.message}`, 'danger'); }
  }
  if (!pendingTextSaves.size && !indexSavePending) { dirty = false; updateDirtyUI(); }
}
const flushTextSavesDebounced = debounce(flushTextSaves, 2000);
async function saveAllNow() {
  if (!dirHandle) { toast('Ouvrez d\'abord un workspace', 'warn'); return; }
  await flushTextSaves();
  if (!(await saveWorkspaceIndex())) { toast('Enregistrement incomplet : rouvrez le workspace ou corrigez le fichier signalé', 'warn'); return; }
  if (ws.dotScei.length) await exportDotTex(true);
  toast('Tout est enregistré', 'ok');
}

function updateWorkspaceUI(mounted) {
  $('#wsName').textContent = mounted ? dirHandle.name : 'Aucun workspace';
  $('#btnOpen').textContent = mounted ? 'Changer' : 'Ouvrir';
  $('#btnReopen').hidden = mounted || !fsSupported;
}
function updateDirtyUI() { $('#dirtyDot').classList.toggle('on', dirty); $('#dirtyDot').title = dirty ? 'Modifications en attente' : 'Tout est enregistré'; }

