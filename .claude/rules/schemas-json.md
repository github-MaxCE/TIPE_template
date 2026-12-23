---
paths:
  - "workspace.json"
  - "tex/mcot.json"
  - "tex/dot.json"
---

# Schémas JSON et valeurs autorisées — Workspace TIPE

Se charge quand tu travailles sur `workspace.json`, `tex/mcot.json` ou `tex/dot.json`.

## Schémas JSON

### `workspace.json`
```json
{
  "version": "1.0.0",
  "filiere": "MP",
  "title": "Titre du TIPE (max 200 car.)",
  "student": "Nom Prénom",
  "experiencesIndex": [
    {
      "id": "exp_01",
      "title": "Titre de l'expérience",
      "date": "AAAA-10-15",
      "status": "in_progress",
      "file": "experiences/exp_01_titre_slug.tex",
      "objective": "Mesurer X en fonction de Y",
      "apparatus": "Carte Arduino, capteur...",
      "varIndep": "Grandeur contrôlée",
      "varDep": "Grandeur mesurée",
      "uncertainty": "±2 %",
      "attachments": ["courbe1.png"],
      "todos": [ { "text": "Refaire la mesure à froid", "done": false } ],
      "steps": [
        { "id": "st_01", "section": "1. Étalonnage", "text": "Action à faire", "detail": "Comment faire, valeur attendue",
          "fields": [ { "label": "Résistance Re", "unit": "Ω", "value": "" } ],
          "done": false, "doneAt": "", "remark": "", "files": ["experiences/exp_01_fichiers/st_01_montage.jpg"] }
      ]
    }
  ],
  "viewer": { "pdfFile": "presentation.pdf", "lastPage": 1 },
  "calendar": { "e2": { "start": "AAAA-MM-JJT09:00", "end": "AAAA-MM-JJT14:00" } },
  "notesFile": "notes/presentation_notes.txt",
  "updatedAt": "AAAA-MM-JJT12:00:00.000Z"
}
```
`experiencesIndex[].steps` (facultatif, vue « Étapes ») : protocole à cocher, dans l'ordre ; les étapes consécutives de même `section` sont regroupées ; texte brut, sans LaTeX. L'interface n'affiche que `text` (titre court) ; `detail` se déplie : une ligne (`\n`) = une sous-étape numérotée, et une ligne commençant par « Attendu : » ou « Attention : » devient un encadré. `fields` (facultatif) : une case par grandeur à relever, `unit` peut être vide, `value` est un texte (virgule décimale possible). `files` : photos et fichiers joints, copiés par l'interface dans `experiences/<id>_fichiers/`. `done`, `doneAt`, `remark`, `fields[].value` et `files` appartiennent à l'élève : l'agent les lit (valeurs relevées) mais ne les modifie pas, sauf pour recopier ce que l'élève lui dicte (« Séance guidée », skill `exp`).

`calendar` (onglet « Calendrier » de l'interface, informatif) : ne contient que les dates **modifiées** par l'élève, par étape `e1` (Titre et MCOT), `e2` (Présentation), `e3` (Validation), au format local `YYYY-MM-DDTHH:MM`. Absent ou `{}` = dates officielles SCEI lues dans `.claude/THEME.md`.

### `tex/mcot.json`
```json
{
  "version": "1.0.0",
  "positionnement": [
    { "discipline": "PHYSIQUE", "sousDomaine": "Physique Ondulatoire" }
  ],
  "keywords": {
    "fr": ["mot1", "mot2", "mot3", "mot4", "mot5"],
    "en": ["word1", "word2", "word3", "word4", "word5"]
  },
  "preliminarySources": [
    { "id": "pre_1", "type": "DOI", "ref": "10.1016/...", "note": "Note rapide" }
  ],
  "sources": [
    {
      "id": "src_1",
      "type": "Publication",
      "nature": "Article",
      "author": "Nom, Prénom",
      "title": "Titre de l'article",
      "details": "Périodique, Volume (Année), Pages",
      "year": "2024",
      "url": "https://... ou DOI",
      "consulted": "",
      "level": "L3-M1",
      "resume": "Résumé en 2 à 3 phrases.",
      "apport": "Apport concret au TIPE en 2 à 3 phrases.",
      "critique": "Regard critique / limites en 1 à 2 phrases."
    }
  ],
  "groupe": { "actif": false, "membres": [], "objectifsAutres": "" },
  "texts": { "bibliographie": "…", "problematique": "…", "objectifs": "…" },
  "mcotStatus": {
    "wordCounts": { "bibliographie": 0, "problematique": 0, "objectifs": 0 },
    "lastExport": null
  },
  "updatedAt": "AAAA-MM-JJT12:00:00.000Z"
}
```

### `tex/dot.json`
```json
{
  "version": "1.0.0",
  "dotScei": [
    {
      "id": "dot_1",
      "periode": "Octobre–Novembre AAAA",
      "texte": "Fait accompli, au passé, ≤ 50 mots",
      "categorie": "modelisation",
      "difficulte": false,
      "contact": false,
      "lienObjectif": 1,
      "jalonPlan": "ms_1"
    }
  ],
  "dotMilestones": [
    {
      "id": "ms_1",
      "phase": "Nom de la phase",
      "startDate": "AAAA-09-15",
      "endDate": "AAAA-10-20",
      "type": "Modélisation théorique",
      "status": "done",
      "description": "Livrable et critère de validation"
    }
  ],
  "updatedAt": "AAAA-MM-JJT12:00:00.000Z"
}
```

## Valeurs autorisées (Enums stricts)
- **`positionnement`** (1 à 3, ordonné ; remplace l'ancien `domains`, migré automatiquement par l'interface) : `discipline` ∈ `PHYSIQUE`, `MATHEMATIQUES`, `INFORMATIQUE`, `CHIMIE`, `SCIENCES INDUSTRIELLES` ; `sousDomaine` = valeur de la liste SCEI (`.claude/rules/mcot_dot_blueprint.md` §C1, constante `SCEI_THEMES` de `app/js/01_model.js`) ou saisie libre.
- **`preliminarySources[].type`** : `DOI`, `Lien`, `Livre`, `Article`, `Vidéo`, `Cours`.
- **`sources[].type`** (format d'export SCEI, 2 à 10 sources) : `Ouvrage`, `Publication`, `Conférence`, `Site internet`. Export : `[N] author, title, details (+ année, URL ; date de consultation pour un site)`.
- **`sources[].nature`** (interne) : `Livre`, `Article`, `Thèse`, `Cours`, `Vidéo`, `Norme`, `Site web`. `level`, `resume`, `apport`, `critique` sont internes, jamais exportés.
- **`dotScei[]`** (DOT exporté, 4 à 8, ≤ 50 mots par `texte`) : `categorie` ∈ `choix_sujet`, `recherche_biblio`, `modelisation`, `simulation_code`, `conception_dispositif`, `mesure_experience`, `exploitation_resultats`, `difficulte_obstacle`, `reorientation`, `contact_externe`, `preparation_oral` (ou `""`).
- **`dotMilestones[]`** : planification interne, **jamais exportée** dans `dot.tex`.
- **`sources[].level`** : `Vulgarisation`, `Prépa`, `L1-L2`, `L3-M1`, `M2-Recherche`.
- **`dotMilestones[].type`** : `Modélisation théorique`, `Protocole expérimental`, `Traitement des données`, `Validation`.
- **`dotMilestones[].status`** : `planned`, `ongoing`, `done`.
- **`experiencesIndex[].status`** : `in_progress`, `completed`, `redo`.
