---
paths:
  - "app/js/02_fs.js"
  - "app/js/04_mcot.js"
  - "app/js/05_tex.js"
  - "app/js/06_dot.js"
---

# Blueprint MCOT + DOT (standard SCEI × corpus cpge-paradise)
Sources : consignes officielles (`.claude/methodologie_tipe.md` « MCOT » et « DOT ») et 70 MCOT publiées, dont 50 avec DOT. Médiane [Q1–Q3]. **Officiel** = règle bloquante ; **corpus** = pratique observée (avertissement doux). Aucun contenu original reproduit.

## A. MCOT : structure champ par champ
Ordre SCEI de saisie et d'export : Positionnement → Mots-clés → Bibliographie commentée → Problématique → Objectifs → Références → (Membres du groupe) → DOT.

### A1. Positionnement thématique
- **Officiel** : 1 à 3 thèmes choisis dans la liste SCEI (§C1), ordre décroissant d'importance ; thème 1 dans une discipline de rattachement de la filière (PC : Physique/Chimie ; PSI : Physique/SI ; MP : voir `methodologie_tipe.md`, « Thème principal »).
- **Corpus** : 2 [2–3] thèmes (46 % en utilisent 3) ; discipline du thème 1 : PHYSIQUE 43 %, MATHEMATIQUES 41 %, INFORMATIQUE 15 %, CHIMIE 1 % ; deux thèmes ou plus dans la même discipline : 15 %.
- Format exact : `DISCIPLINE (Sous-domaine)`, discipline en majuscules sans accents.

### A2. Mots-clés
- **Officiel** : 5 en français + 5 en anglais, appariés (le n-ième anglais traduit le n-ième français), ordre décroissant d'importance, cohérents avec bibliographie, problématique et objectifs.
- **Corpus** : 10 [10–10] mots-clés au total (exactement 10 : 81 %) ; 2 [1–2] mot(s) par mot-clé, 35 % d'un seul mot, 7 % de 4 mots ou plus.

### A3. Bibliographie commentée
- **Officiel** : ≤ 650 mots ; synthèse du contexte scientifique ; renvois numérotés `[n]` « en bonne place » vers la liste ; doit faire émerger la problématique ; commune en cas de groupe.
- **Corpus** : 443 [390–573] mots ; 5.50 [2–9.75] paragraphes de 51 [27–85] mots ; 6 [5–9] appels (1.50 [1.20–1.73] / 100 mots).
- Placement des appels : dès le 1er paragraphe 49 % ; part des paragraphes intermédiaires avec appel 63 [44–81] % ; dernier paragraphe avec appel 81 % ; numérotation dans l'ordre d'apparition 84 % ; toutes les références citées 69 %.
- Dernier paragraphe qui amène la problématique / l'objet du TIPE : 21 %.
- Progression (étiquetage LLM) : historique 39 %, theorie puis experience 22 %, general vers specifique 21 %, par axe thematique 16 %, par source 1 %.

### A4. Problématique retenue
- **Officiel** : ≤ 50 mots ; questionnement scientifique clair (phénomène, propriété à mesurer, établir, démontrer) justifié par la bibliographie.
- **Corpus** : 28 [21–37] mots ; forme interrogative 77 % ; une seule phrase 63 %. Amorce : « Comment… » 47 %, autre 34 %, « Il s'agit de… » (affirmative) 9 %, « Quel(le)… » 7 %, « Dans quelle mesure… » 1 %, « Peut-on / Est-il possible… » 1 %.

### A5. Objectifs du TIPE
- **Officiel** : ≤ 100 mots ; réponse concise à la problématique ; propres à chaque membre en cas de groupe.
- **Corpus** : 62 [43–78] mots ; liste énumérée 77 % ; 4 [3–4] items de 13 [9–19] mots ; items commençant par un verbe à l'infinitif 37 % ; objectifs renvoyant à une référence `[n]` 3 %.
- Types d'objectifs présents (LLM) : modeliser 81 %, comparer 66 %, simuler 61 %, optimiser 52 %, mesurer 28 %, implementer 16 %, demontrer 15 %, dimensionner 4 %.

### A6. Liste des références
- **Officiel** : 2 à 10 références fiables, numérotées `[N]` comme dans la bibliographie commentée ; format selon le type (§C3) ; pas de contacts (ils vont dans le DOT).
- **Corpus** : 6 [5–7] références ; types : web 40 %, article 30 %, autre 18 %, livre 8 %, these 3 %, cours 1 %, video 1 % ; avec année 54 %, DOI 11 % ; sites web avec URL 100 %, avec date de consultation 4 %.
- TIPE de groupe : 19 % (bloc « Liste des membres » + objectifs des autres membres).

## B. DOT : structure
- **Officiel** : 4 à 8 « faits marquants » chronologiques, ≤ 50 mots chacun ; factuel et daté ; peut mentionner difficultés, rebonds, contacts ; **ni plan, ni résultats, ni interprétations** ; relier certains jalons aux objectifs de la MCOT.
- **Corpus** (50 DOT, 308 jalons) : 6 [5–7] jalons (distribution : 4 → 8, 5 → 10, 6 → 10, 7 → 10, 8 → 12) ; 19 [12–30] mots par jalon ; > 50 mots : 5 %.
- Datation : mois + année 55 %, intervalle + année 23 %, non daté 11 %, mois seul 8 %, intervalle sans année 2 %, date exacte 2 %. Format dominant : `[n] : [Mois Année] : texte` ou `[n] : [Mois–Mois Année] : texte`.
- Rédaction : 1re personne dans 13 % des jalons ; renvoi à une référence `[n]` dans 6 % des DOT.
- Difficulté/échec mentionné : 15 % des jalons, 60 % des DOT ; contact extérieur : 30 % des DOT ; jalon énonçant un résultat (non conforme) : 4 % des jalons, 10 % des DOT.
- Catégories (principale) : modélisation 23 %, simulation / code 21 %, recherche bibliographique 17 %, choix du sujet 9 %, mesures / expérience 8 %, exploitation des résultats 7 %, contact extérieur 5 %, conception du dispositif 4 %, préparation de l'oral 3 %, difficulté / obstacle 2 %, réorientation 2 %.
- Position typique (0 = début, 1 = fin) : choix du sujet 0.00, recherche bibliographique 0.17, modélisation 0.43, réorientation 0.50, contact extérieur 0.53, conception du dispositif 0.60, simulation / code 0.67, difficulté / obstacle 0.71, mesures / expérience 0.77, exploitation des résultats 1.00, préparation de l'oral 1.00.
- Dominante par quart du DOT : 1er quart : recherche bibliographique / choix du sujet → 2e quart : modélisation / simulation / code → 3e quart : simulation / code / modélisation → 4e quart : simulation / code / exploitation des résultats.

## C. Listes de référence
### C1. Thèmes SCEI (`DISCIPLINE (Sous-domaine)`)
- **CHIMIE** : Chimie Analytique (officiel, ×1) ; Chimie Inorganique (officiel, ×1) ; Chimie Organique (officiel) ; Chimie Théorique Générale (officiel, ×1) ; Génie Chimique (officiel)
- **INFORMATIQUE** : Informatique Théorique (observé ×6) ; Informatique pratique (observé ×53) ; Technologies informatiques (observé ×1)
- **MATHEMATIQUES** : Algèbre (observé ×11) ; Analyse (observé ×10) ; Autres (observé ×7) ; Géométrie (observé ×4) ; Mathématiques Appliquées (observé ×21)
- **PHYSIQUE** : Mécanique (officiel, ×17) ; Physique Interdisciplinaire (officiel, ×6) ; Physique Ondulatoire (officiel, ×14) ; Physique Théorique (officiel, ×2) ; Physique de la Matière (officiel, ×9)
- **SCIENCES INDUSTRIELLES** : Electronique (observé ×1)
Liste SCEI complète non publiée pour MATHEMATIQUES / INFORMATIQUE / SCIENCES INDUSTRIELLES : garder une saisie libre « Autre sous-domaine » en plus des valeurs listées.

### C2. Catégories de jalons DOT
`choix_sujet` (choix du sujet), `recherche_biblio` (recherche bibliographique), `modelisation` (modélisation), `simulation_code` (simulation / code), `conception_dispositif` (conception du dispositif), `mesure_experience` (mesures / expérience), `exploitation_resultats` (exploitation des résultats), `difficulte_obstacle` (difficulté / obstacle), `reorientation` (réorientation), `contact_externe` (contact extérieur), `preparation_oral` (préparation de l'oral).

### C3. Formats de références (officiel, 3 champs)
| Type | Champ 1 | Champ 2 | Champ 3 |
|---|---|---|---|
| Ouvrage | Auteurs | Titre de l'ouvrage | Chapitre, Éditeur, Année, DOI/ISBN |
| Publication | Auteurs | Titre de l'article | Périodique, Volume (Année), Pages |
| Conférence | Auteurs | Titre de la publication | Conférence, Année, Lieu |
| Site internet | Propriétaire / société | Thème de la page | URL, date de consultation |

## D. Spécification d'implémentation (`index.html`, `tex/mcot.json`, `tex/dot.json`)
### D1. Schéma cible (diff par rapport à `.claude/rules/schemas-json.md`)
```jsonc
// tex/mcot.json
"positionnement": [ {"discipline": "PHYSIQUE", "sousDomaine": "Physique Ondulatoire"} ],  // 1-3, ordonné ; remplace "domains"
"keywords": { "fr": [5], "en": [5] },          // inchangé ; exactement 5+5, apparié par index
"sources": [ { "id", "num": 1,                  // num = ordre du 1er appel [n] dans la bibliographie (calculé)
   "type": "Ouvrage|Publication|Conférence|Site internet",  // format d'export SCEI
   "nature": "Livre|Article|Thèse|Cours|Vidéo|Norme|Site web", // ancien `type`, interne
   "author", "title", "details", "url", "year", "consulted": "YYYY-MM-DD",
   "level", "resume", "apport", "critique" } ],     // champs internes conservés, non exportés
"groupe": { "actif": false, "membres": ["n° candidat"], "objectifsAutres": "" },  // optionnel
// tex/dot.json
"dotScei": [ { "id", "periode": "Octobre–Novembre AAAA", "texte": "≤ 50 mots",
   "categorie": "<C2>", "difficulte": false, "contact": false, "lienObjectif": 1, "jalonPlan": "id" } ],  // 4-8, exporté
"dotMilestones": [ ... ]   // inchangé : planification INTERNE (phase, dates, type, status), jamais exportée
```
Le DOT actuel est un plan prévisionnel (livrables, critères) : la consigne interdit d'exporter un plan. Garder `dotMilestones` comme outil de pilotage et rédiger `dotScei` au fil de l'eau (fait accompli, daté), avec un bouton « créer un jalon SCEI depuis cette phase ».

### D2. Validation
**Bloquant (officiel)** — empêche l'export, compteur rouge :
- positionnement 1-3 entrées valides ; mots-clés exactement 5 FR + 5 EN non vides ;
- bibliographie ≤ 650 mots, problématique ≤ 50, objectifs ≤ 100 ; références 2-10 ;
- chaque `[n]` de la bibliographie existe dans la liste ; DOT 4-8 jalons, chacun ≤ 50 mots et avec `periode` non vide.
**Avertissement (corpus, Q1–Q3 de §A/§B)** — badge orange, n'empêche rien :
- bibliographie < 388 mots ; aucun appel dans le 1er paragraphe ; numérotation hors ordre d'apparition ; référence jamais citée ;
- problématique non interrogative ou en plusieurs phrases ; objectifs non énumérés ou < 2 items ; item d'objectif sans verbe à l'infinitif ;
- mot-clé ≥ 4 mots ; site web sans URL ou sans date de consultation ;
- DOT : aucun jalon `difficulte` ; texte contenant un nombre + unité ou « on obtient / montre que / résultat » (résultat probable) ; jalon au futur ; `periode` sans année ; jalons non chronologiques.
### D3. Export (`mcot.tex`, `dot.tex`)
- `mcot.tex` : sections dans l'ordre SCEI (§A) avec titres officiels : « Positionnement thématique », « Mots-clés » (tableau 2 colonnes FR | EN), « Bibliographie commentée », « Problématique retenue », « Objectifs du TIPE », « Liste des références bibliographiques » ; compteur de mots en marge pour contrôle ; références `[N] Champ 1, Champ 2, Champ 3` selon §C3.
- `dot.tex` : `dotScei` uniquement, liste `[n] : [periode] : texte` ; `dotMilestones` jamais exporté.
### D4. Migration des données existantes
- `domains` → `positionnement` via la table ci-dessous ; valeur ambiguë (—) : laisser vide et demander le choix à l'élève dans l'interface.
- `sources[].type` → `nature` ; `type` SCEI déduit : Livre/Thèse/Cours → Ouvrage, Article → Publication, Site web/Vidéo → Site internet.
- `dotMilestones` conservé tel quel ; `dotScei` créé vide.
| `domains` actuel | Thème SCEI |
|---|---|
| Mathématiques | — |
| Physique | — |
| Chimie | — |
| Informatique | INFORMATIQUE (Informatique pratique) |
| Sciences industrielles | — |
| Mécanique | PHYSIQUE (Mécanique) |
| Électronique | PHYSIQUE (Physique Interdisciplinaire) |
| Automatique | — |
| Énergétique | PHYSIQUE (Physique de la Matière) |
| Thermodynamique | PHYSIQUE (Physique de la Matière) |
| Optique | PHYSIQUE (Physique Ondulatoire) |
| Acoustique | PHYSIQUE (Physique Ondulatoire) |
| Électromagnétisme | PHYSIQUE (Physique Ondulatoire) |
| Matériaux | PHYSIQUE (Physique de la Matière) |
| Mécanique des fluides | PHYSIQUE (Mécanique) |
| Traitement du signal | — |
| Biologie | PHYSIQUE (Physique Interdisciplinaire) |
| Géosciences | PHYSIQUE (Physique Interdisciplinaire) |
| Astrophysique | PHYSIQUE (Physique Interdisciplinaire) |
| Probabilités et statistiques | MATHEMATIQUES (Mathématiques Appliquées) |
| Algorithmique | INFORMATIQUE (Informatique Théorique) |
| Robotique | — |
| Génie civil | — |
| Environnement | — |