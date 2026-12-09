---
name: programme-physique
description: Programme officiel de physique-chimie CPGE — MP (2e année, dossier programme/) et MPSI (1re année, dossier programme/mpsi/). À utiliser dès qu'une question porte sur le contenu du programme de physique-chimie — savoir si une notion/loi/méthode est au programme (en 1re ou 2e année), formulation exacte, capacités exigibles, capacités expérimentales, outils mathématiques et numériques autorisés, niveau attendu pour un exercice, TP, colle ou concours (X-ENS, Mines-Ponts, Centrale, CCINP).
---

# Programme de physique-chimie CPGE (MPSI puis MP)

Source de vérité : le dossier `programme/` situé à côté de ce fichier (`.claude/skills/programme-physique/programme/` dans ce workspace), un fichier par chapitre. **2e année (MP) : `programme/NN_slug.md`. 1re année (MPSI) : `programme/mpsi/NN_slug.md`.** Ne suppose jamais qu'une notion est (ou n'est pas) au programme : vérifie dans le chapitre.

## Mode d'emploi
1. Détermine l'année visée (par défaut la 2e année de la filière indiquée dans `workspace.json` ; MPSI pour un prérequis/acquis de première année). En cas de doute (ex. « est-ce au programme ? »), cherche dans les deux dossiers : une notion peut être de 1re année et réutilisée en MP, ou limitée en MPSI (ex. 4.4 : aucune formule de pH exigible).
2. Repère le ou les chapitres concernés grâce aux index ci-dessous (les titres sont à connaître en permanence).
3. Lis **uniquement** le fichier `programme/NN_slug.md` (ou `programme/mpsi/NN_slug.md`) correspondant, ou fais un Grep par mot-clé dans `programme/` (récursif : couvre les deux années). Ne lis pas les chapitres sans lien avec la question.
3. Les chapitres sont des tableaux « Notions et contenus | Capacités exigibles » : cite fidèlement les limites et précisions (hors programme, admis, « on se limite à… »).
4. Le dossier `programme/` doit toujours rester avec ce SKILL.md.

## Index des chapitres — 2e année (MP) : `programme/`
- `00_preambule` : compétences de la démarche scientifique
- `01_formation_experimentale` : Partie 1 — 1. mesures et incertitudes ; 2. mesures et capacités expérimentales (prolongeant la MPSI) ; 3. prévention du risque au laboratoire
- `02_theme1_mecanique` : Thème 1 Mécanique — 1.1 référentiels non galiléens ; 1.2 lois du frottement solide
- `03_theme2_traitement_du_signal` : Thème 2 Éléments de traitement du signal — 2.1 signaux périodiques
- `04_theme3_optique` : Thème 3 Optique — 3.1 modèle scalaire des ondes lumineuses ; 3.2 superposition d'ondes lumineuses
- `05_theme4_electromagnetisme` : Thème 4 Électromagnétisme — 4.1 électrostatique ; 4.2 magnétostatique ; 4.3 équations de Maxwell ; 4.4 énergie du champ électromagnétique ; 4.5 propagation et rayonnement
- `06_theme5_thermodynamique` : Thème 5 Thermodynamique — 5.1 principes ; 5.2 transferts thermiques
- `07_theme6_physique_quantique` : Thème 6 Physique quantique — 6.1 fonction d'onde, équation de Schrödinger ; 6.2 particule libre ; 6.3 états stationnaires, potentiels constants par morceaux ; 6.4 états non stationnaires, puits infini
- `08_theme7_thermodynamique_statistique` : Thème 7 Éléments de thermodynamique statistique — 7.1 facteur de Boltzmann ; 7.2 systèmes à spectre discret d'énergies ; 7.3 capacités thermiques classiques des gaz et des solides
- `09_theme8_transformations_chimiques` : Thème 8 Transformations chimiques, aspects thermodynamiques — 8.1 premier principe ; 8.2 deuxième principe
- `10_theme9_electrochimie` : Thème 9 Électrochimie, thermodynamique et cinétique — 9.1 oxydo-réduction (thermodynamique) ; 9.2 courbe courant-potentiel ; 9.3 stockage et conversion d'énergie chimique ; 9.4 corrosion humide
- `11_annexes` : annexe 1 matériel ; annexe 2 outils mathématiques ; annexe 3 outils numériques (Python)

## Index des chapitres — 1re année (MPSI) : `programme/mpsi/`
Source : programme MPSI de physique-chimie (annexe 2, 2021). Mêmes conventions de colonnes (« Notions et contenus | Capacités exigibles ») ; les items expérimentaux (en gras dans l'original) sont repérés par « *(exp.)* », les capacités numériques par « **Capacité numérique** ».
- `mpsi/00_preambule` : objectifs, compétences, organisation des deux semestres (plan complet des thèmes 1.x à 4.x)
- `mpsi/01_formation_experimentale` : mesures et incertitudes ; capacités expérimentales (longueurs, temps/fréquences, électricité, optique, mécanique, thermodynamique, chimie, titrages, cinétique) ; prévention du risque
- Semestre 1 :
  - `mpsi/02_theme1_ondes_signaux_S1` : 1.1 formation des images ; 1.2 signaux électriques dans l'ARQS ; 1.3 circuit du 1er ordre ; 1.4 oscillateurs libres et forcés (RLC, résonance) ; 1.5 filtrage linéaire ; 1.6 propagation d'un signal, interférences
  - `mpsi/03_theme2_mouvements_S1` : 2.1 cinématique du point ; 2.2 lois de Newton ; 2.3 approche énergétique ; 2.4 particules chargées (Lorentz)
  - `mpsi/04_theme4_matiere_S1` : 4.1.1 système et état final (K, Q, avancement) ; 4.1.2 cinétique (ordres, Arrhenius) ; 4.2 structure des entités (Lewis, polarité), interactions, solvants
- Semestre 2 :
  - `mpsi/05_theme2_mouvements_S2` : 2.5 moment cinétique ; 2.6 force centrale conservative, Kepler, satellites ; 2.7 solide en rotation autour d'un axe fixe, pendule pesant
  - `mpsi/06_theme3_energie_thermodynamique` : 3.1 gaz parfait, phases condensées, diagrammes ; 3.2 travail et chaleur ; 3.3 premier principe, enthalpie ; 3.4 deuxième principe, entropie ; 3.5 machines thermiques
  - `mpsi/07_theme1_induction_quantique_S2` : 1.7 induction et forces de Laplace (champ magnétique, Laplace, Faraday/Lenz, auto-induction et mutuelle, circuit mobile, courants de Foucault ; cite le haut-parleur) ; 1.8 introduction à la physique quantique
  - `mpsi/08_theme4_solides_solutions_S2` : 4.3 cristal parfait, CFC, métaux/covalents/ioniques ; 4.4.1 acide-base et précipitation ; 4.4.2 oxydo-réduction, diagrammes E–pH
- `mpsi/09_annexes` : annexe 1 matériel ; annexe 2 outils mathématiques ; annexe 3 outils numériques (Python), niveau fin de 1re année

## Notes
- Les chapitres MPSI sont des reformulations fidèles du programme officiel (extraction PDF puis mise en forme) ; en cas de doute sur une formule ou un symbole précis, signale-le à l'utilisateur plutôt que d'inventer.
- Correspondance MPSI → MP (thèmes numérotés différemment) : MP Thème 1 Mécanique ↔ MPSI Thème 2 ; MP Thème 2 Traitement du signal ↔ MPSI 1.5 ; MP Thème 3 Optique ↔ MPSI 1.1 et 1.6 ; MP Thème 4 Électromagnétisme ↔ MPSI 1.7 ; MP Thèmes 5 et 8 Thermodynamique ↔ MPSI Thème 3 ; MP Thème 6 Physique quantique ↔ MPSI 1.8 ; MP Thème 9 Électrochimie ↔ MPSI 4.4.2.
- Pour les maths, voir le skill `programme-maths`.
