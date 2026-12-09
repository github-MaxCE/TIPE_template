/* app/js/01_model.js — §1-2 constantes SCEI (SCEI_THEMES, REF_FORMATS, DOT_CATS, LIMITS…), DEFAULT_WS, état global
   Script classique (pas de module) : portée globale partagée, chargé dans l'ordre par index.html. Carte : app/README.md */
/* ============================================================
   1. Constants & default model
   ============================================================ */
/* Thème, année et dates SCEI : lus dans .claude/THEME.md (loadThemeFile, 02_fs.js). Vides tant qu'aucun workspace n'est ouvert. */
let THEME = '', TIPE_YEAR = '', THEME_BO = '', CAL_SOURCE = '';
/* SCEI standard — see .claude/rules/mcot_dot_blueprint.md (§C1 themes, §C3 reference formats, §D spec) */
const SCEI_THEMES = {
  'PHYSIQUE': ['Mécanique', 'Physique Ondulatoire', 'Physique de la Matière', 'Physique Interdisciplinaire', 'Physique Théorique'],
  'MATHEMATIQUES': ['Mathématiques Appliquées', 'Algèbre', 'Analyse', 'Géométrie', 'Autres'],
  'INFORMATIQUE': ['Informatique pratique', 'Informatique Théorique', 'Technologies informatiques'],
  'CHIMIE': ['Chimie Analytique', 'Chimie Théorique Générale', 'Chimie Organique', 'Chimie Inorganique', 'Génie Chimique'],
  'SCIENCES INDUSTRIELLES': ['Electronique']
};
const OTHER_SUB = '__autre__';
// former free `domains` enum -> SCEI theme (null = ambiguous: the student chooses)
const DOMAIN_MIGRATION = {
  'Informatique': ['INFORMATIQUE', 'Informatique pratique'], 'Mécanique': ['PHYSIQUE', 'Mécanique'], 'Électronique': ['PHYSIQUE', 'Physique Interdisciplinaire'],
  'Énergétique': ['PHYSIQUE', 'Physique de la Matière'], 'Thermodynamique': ['PHYSIQUE', 'Physique de la Matière'], 'Optique': ['PHYSIQUE', 'Physique Ondulatoire'],
  'Acoustique': ['PHYSIQUE', 'Physique Ondulatoire'], 'Électromagnétisme': ['PHYSIQUE', 'Physique Ondulatoire'], 'Matériaux': ['PHYSIQUE', 'Physique de la Matière'],
  'Mécanique des fluides': ['PHYSIQUE', 'Mécanique'], 'Biologie': ['PHYSIQUE', 'Physique Interdisciplinaire'], 'Géosciences': ['PHYSIQUE', 'Physique Interdisciplinaire'],
  'Astrophysique': ['PHYSIQUE', 'Physique Interdisciplinaire'], 'Probabilités et statistiques': ['MATHEMATIQUES', 'Mathématiques Appliquées'],
  'Algorithmique': ['INFORMATIQUE', 'Informatique Théorique']
};
const REF_FORMATS = {   // official SCEI tables: 3 fields per format
  'Ouvrage': { author: 'Auteur(s)', title: 'Titre de l\'ouvrage', details: 'Chapitre, Éditeur, Année, DOI/ISBN' },
  'Publication': { author: 'Auteur(s)', title: 'Titre de l\'article', details: 'Périodique, Volume (Année), Pages' },
  'Conférence': { author: 'Auteur(s)', title: 'Titre de la publication', details: 'Nom de la conférence, Année, Lieu' },
  'Site internet': { author: 'Propriétaire de la page / société', title: 'Thème de la page web', details: 'Informations complémentaires (facultatif)' }
};
const NATURE_TO_FORMAT = { Livre: 'Ouvrage', Thèse: 'Ouvrage', Cours: 'Ouvrage', Article: 'Publication', Norme: 'Ouvrage', 'Site web': 'Site internet', Vidéo: 'Site internet' };
const DOT_CATS = { choix_sujet: 'Choix du sujet', recherche_biblio: 'Recherche bibliographique', modelisation: 'Modélisation', simulation_code: 'Simulation / code',
  conception_dispositif: 'Conception du dispositif', mesure_experience: 'Mesures / expérience', exploitation_resultats: 'Exploitation des résultats',
  difficulte_obstacle: 'Difficulté / obstacle', reorientation: 'Réorientation', contact_externe: 'Contact extérieur', preparation_oral: 'Préparation de l\'oral' };
const MONTHS_FR = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const LIMITS = { bibliographie: 650, problematique: 50, objectifs: 100 };
const EXP_STATUS = { completed: 'Terminé', in_progress: 'En cours', redo: 'À refaire' };
const DOT_TYPES = ['Modélisation théorique', 'Protocole expérimental', 'Traitement des données', 'Validation'];
const DOT_STATUS = { planned: 'Prévu', ongoing: 'En cours', done: 'Fait' };
const DEFAULT_NOTES = ['notes/presentation_notes.txt', 'notes/teacher_feedback.txt'];

const DEFAULT_WS = () => ({
  version: '1.0.0',
  filiere: 'MP',
  title: '',
  student: '',
  positionnement: [],   // [{ discipline, sousDomaine }] 1-3, ordered (replaces former `domains`)
  keywords: { fr: ['', '', '', '', ''], en: ['', '', '', '', ''] },
  preliminarySources: [],
  sources: [],
  groupe: { actif: false, membres: [], objectifsAutres: '' },
  mcotStatus: { wordCounts: { bibliographie: 0, problematique: 0, objectifs: 0 }, lastExport: null },
  dotScei: [],          // SCEI DOT, exported: [{ id, periode, texte, categorie, difficulte, contact, lienObjectif, jalonPlan }]
  dotMilestones: [],    // internal planning, never exported
  experiencesIndex: [],
  viewer: { pdfFile: 'presentation.pdf', lastPage: 1 },
  calendar: {},   // surcharges de dates : { e1: { start, end }, … } (seules les dates modifiées sont stockées)
  notesFile: 'notes/presentation_notes.txt',
  updatedAt: null
});

/* ============================================================
   2. State
   ============================================================ */
let dirHandle = null;
let ws = DEFAULT_WS();
let texts = { bibliographie: '', problematique: '', objectifs: '' };  // MCOT text cache (persisted in tex/mcot.json)
let dirty = false;
let activeTab = 'sujet';
let mcotStep = 1;
let currentSourceId = null;
let currentExpId = null;
let expText = '';
let notesText = '';
let pdfFound = false;
const pendingTextSaves = new Map();   // key -> {path, text}

