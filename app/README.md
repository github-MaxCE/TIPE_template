# Carte de l'interface (`index.html` + `app/`)

Point d'entrée de toute modification de l'interface : lis cette carte, puis **uniquement** le fichier concerné.
`index.html` (~540 lignes) ne contient que le `<head>`, le balisage des onglets et la liste ordonnée des `<script src>`.

| Fichier | Rôle | Fonctions / constantes clés | DOM principal |
|---|---|---|---|
| `css/app.css` | Tous les styles (tokens clair/sombre, composants) | `:root` variables, `.chip`, `.badge`, `.check`, `.val-*`, `.pos-row`, `.dot-scei` | — |
| `js/00_utils.js` | Utilitaires | `$`, `$$`, `h`, `icon`, `esc`, `countWords`, `debounce`, `uid`, `todayISO`, `nowStamp`, `slugify`, `toast`, `openModal`, `confirmModal`, `promptModal`, `openSlideover`, `copyText`, `busy` | `#modalRoot`, `#slideRoot`, `#toasts` |
| `js/01_model.js` | Constantes et modèle | `THEME`, `SCEI_THEMES`, `DOMAIN_MIGRATION`, `REF_FORMATS`, `NATURE_TO_FORMAT`, `DOT_CATS`, `MONTHS_FR`, `LIMITS`, `DOT_TYPES`, `DOT_STATUS`, `DEFAULT_WS`, état (`ws`, `texts`, `dirHandle`, `mcotStep`…) | — |
| `js/02_fs.js` | Fichiers et persistance | `writeWorkspaceFile`, `readWorkspaceFile`, `openWorkspace`, `mountWorkspace`, `watchJson`, `readJsonFile`, `writeJsonIfChanged`, `wsModel`, `mcotModel`, `dotModel`, `migrateSceiSchema`, `loadWorkspaceIndex`, `saveWorkspaceIndex`, `markDirty`, `saveAllNow` | `#wsName`, `#btnOpen`, `#dirtyDot` |
| `js/03_sujet.js` | Onglets + onglet Sujet | `switchTab`, `setRubric`, `updateCounter`, `RUBRIC_UI`, `posLabel`, `posList`, `renderDomains` (positionnement), `renderKeywords`, `renderPrelim`, `promotePrelim` | `#tabs`, `#posRows`, `#kwGrid`, `#prelimTable`, `#taProb1` |
| `js/04_mcot.js` | MCOT : stepper, références, validation | `stepState`, `renderStepper`, `newSource`, `sourceSceiOk`, `renderSources`, `SRC_FIELDS`, `citeNums`, `sceiValidation`, `dotValidation`, `renderValidation`, `renumberSources`, `sceiBlocks`, `formatRef` | `#stepper`, `#mcotValBox`, `#srcList`, `#srcForm`, `#sceiPreview` |
| `js/05_tex.js` | Exports LaTeX | `texEscape`, `UNICODE_TEX` et `withUnicode` (symboles inconnus de pdfLaTeX), `buildMcotTex`, `buildDotTex`, `confirmNonConforming`, `exportMcotTex`, `exportDotTex`, `scheduleDotExport`, `openA4Preview`, `openInOverleaf` | `#btnExportMcot`, `#btnExportDot` |
| `js/06_dot.js` | DOT : planning interne + DOT SCEI | `renderDot`, `addMilestone`, `periodFromDates`, `addDotScei`, `dotSceiFromPhase`, `renderDotScei` | `#dotSceiTable`, `#dotValBox`, `#dotTable` |
| `js/07_experiences.js` | Onglet Expériences (vues Étapes / Journal) | `renderExpList`, `renderExpEditor`, `setExpView`, `renderSteps`, `stepDetail`, `stepFields`, `stepFiles`, `addStepFiles`, `onStepPaste`, `newExperience`, `bindExpEditor`, `attachFiles`, `renderTodos`, `renderLite` | `#expList`, `#stepList`, `#eBody`, `#ePreview`, `#eTitle`… |
| `js/08_viewer.js` | Visionneuse PDF + notes | `listAllPdfs` (PDF de la racine, `rendus/`, `notes/`, `experiences/`, `tex/`, `figures/` et de chaque `dossiers/<theme>/`), `pdfFileHandle`, `loadPdf`, `layoutPdf`, `renderPdfRec`, `gotoPage`, `zoomPdf`, `bindViewer`, `loadNotes`, `bindNotes` | `#pdfStage`, `#notesPanel`, `#notesBody` |
| `js/11_readiness_zip.js` | Conformité + ZIP | `readinessChecks`, `renderReadiness`, `openReadinessReport`, `exportZip` | `#readinessPill`, `#btnZip` |
| `js/12_calendar.js` | Calendrier SCEI | `CAL_STEPS`, `CAL_INFO`, `renderCalendar`, `calSet`, `bindCalendar` | onglet `calendrier` |
| `js/13_render.js` | Orchestration du rendu | `refreshDerived`, `renderGroup`, `renderAll`, `bindGlobal` | boutons globaux |
| `js/14_tutorial_boot.js` | Tutoriel + démarrage | `TUTORIAL_STEPS`, `openQuickTutorial`, `boot()` (appelé en dernière ligne) | — |
| `capture_experiences.png` | Capture de l'onglet Expériences affichée dans le `README.md` de la racine (exemple fictif) ; à refaire si l'onglet change nettement | — | — |
| `capture_github_importer.png`, `capture_github_acces.png`, `capture_github_photos.png` | Captures de la section « Depuis une tablette » du `README.md` de la racine, tirées de la documentation de GitHub (CC BY 4.0), recadrées et annotées ; à refaire si GitHub change ses écrans | — | — |
| `export_tex.py` | Exports `mcot.tex` / `dot.tex` sans ouvrir l'interface (agent, session cloud) : charge `index.html` en headless et appelle `buildMcotTex`, `buildDotTex`, `sceiValidation`, `dotValidation` ; à relancer si l'une d'elles ou `mountWorkspace` change | `run_interface`, option `--init` | — |
| `tests/smoke.py`, `tests/smoke.js` | Test headless (voir « Tester ») ; jamais chargés par `index.html` | `fakeDir` (dossier simulé), `waitFor` | — |

## Thème de l'année
Thème, année et dates SCEI viennent de `.claude/THEME.md`, lu par `loadThemeFile()` (`02_fs.js`) à l'ouverture du workspace. Dans le balisage, un élément `data-theme="theme|annee|bo|source|filiere"` est rempli automatiquement. Ne jamais les écrire en dur.

## JSON modifiés hors de l'interface
`writeJsonIfChanged` relit le fichier avant d'écrire : s'il diffère de la dernière version lue ou écrite, il n'est pas écrasé et les exports `.tex` sont annulés. `watchJson` (`02_fs.js`) compare les trois JSON au disque toutes les 3 s (hors sauvegarde) ; dès que l'élève ne saisit plus, il enregistre les saisies en attente puis remonte le workspace (`mountWorkspace(true)`, qui garde l'expérience affichée). Cela ne concerne que les trois JSON (pas les `.tex` d'expérience ni les notes).

Les trois JSON et les notes ne sont pas versionnés dans le modèle : `loadWorkspaceIndex` et `ensureFolders` les créent à la première ouverture.

## Invariants
- **Scripts classiques**, pas de `type="module"` : la portée globale est partagée entre fichiers et l'app reste utilisable en `file://`. Pas d'`import`/`export`.
- **L'ordre de chargement compte** (celui de `index.html`). Le code de premier niveau ne doit appeler que des fonctions déjà chargées. `boot()` reste en dernière ligne de `14_tutorial_boot.js`.
- Nouveau fichier : l'ajouter dans `index.html` à sa place logique, puis dans cette carte.
- Ajouter une fonction appelée depuis un autre fichier ne pose pas de problème (résolution à l'exécution).

## Tester
`python app/tests/smoke.py` : ouvre l'interface dans Chrome, Chromium ou Edge headless, joue `app/tests/smoke.js` sur un dossier simulé en mémoire (création des fichiers, rechargement automatique, vue Étapes, saisie) et affiche PASS/FAIL. À lancer avant toute publication ; ajoute un cas à `smoke.js` pour chaque nouvelle fonction de l'interface.

Test à la main :
Avec un navigateur Chromium (Chrome, Chromium ou Edge) en mode headless :
`chrome --headless=new --disable-gpu --enable-logging=stderr --virtual-time-budget=3000 --dump-dom file:///<chemin>/index.html` ; aucune ligne `Uncaught` dans stderr.
Pour tester des fonctions : copier `index.html` dans le scratchpad, ajouter `<base href="file:///<chemin>/">` dans `<head>` et un `<script>` de test avant `</body>` qui écrit ses résultats dans un `<pre>`.

