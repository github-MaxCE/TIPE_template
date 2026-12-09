---
name: programme-maths
description: Programme officiel de mathématiques CPGE — MP/MPI (2e année, dossier programme/) et MPSI/MP2I (1re année, dossier programme/mpsi/). À utiliser dès qu'une question porte sur le contenu du programme de maths — savoir si une notion/théorème/méthode est au programme (en 1re ou 2e année), formulation exacte, capacités exigibles, commentaires et hors-programme, niveau attendu pour un exercice, DM, colle ou concours (X-ENS, Mines-Ponts, Centrale, CCINP).
---

# Programme de mathématiques CPGE (MPSI/MP2I puis MP/MPI)

Source de vérité : le dossier `programme/` situé à côté de ce fichier (`.claude/skills/programme-maths/programme/` dans ce workspace), un fichier par chapitre. **2e année (MP/MPI) : `programme/NN_slug.md`. 1re année (MPSI/MP2I) : `programme/mpsi/NN_slug.md`.** Ne suppose jamais qu'une notion est (ou n'est pas) au programme : vérifie dans le chapitre.

## Mode d'emploi
1. Détermine l'année visée (par défaut la 2e année de la filière indiquée dans `workspace.json` ; MPSI si la question porte sur le « programme de première année », un prérequis ou un acquis). En cas de doute (ex. « est-ce au programme ? »), cherche dans les deux dossiers : une notion peut être vue en MPSI et réutilisée en MP.
2. Repère le ou les chapitres concernés grâce aux index ci-dessous (les titres sont à connaître en permanence).
3. Lis **uniquement** le fichier `programme/NN_slug.md` (ou `programme/mpsi/NN_slug.md`) correspondant, ou fais un Grep par mot-clé dans `programme/` (récursif : couvre les deux années). Ne lis pas les chapitres sans lien avec la question.
3. Chaque chapitre est un tableau « Contenus | Capacités & Commentaires » : les commentaires précisent les limites (ex. « hors programme », « admis », « on se limite à… »). Cite-les fidèlement.
4. Les chemins sont relatifs à ce dossier ; le dossier `programme/` doit toujours rester avec ce SKILL.md.

## Index des chapitres — 2e année (MP/MPI) : `programme/`
- `00_preambule` : objectifs de formation ; description et prise en compte des six grandes compétences ; unité de la formation scientifique et architecture
- `01_structures_algebriques` : 1. Structures algébriques usuelles — a) groupes ; b) anneaux ; c) idéaux de Z ; d) anneaux Z/nZ ; e) anneaux K[X] ; f) algèbres
- `02_reduction_endomorphismes` : 2. Réduction des endomorphismes et des matrices carrées — a) compléments d'algèbre linéaire ; b) éléments propres ; c) polynôme caractéristique ; d) diagonalisables ; e) trigonalisables ; f) nilpotents ; g) polynômes d'un endomorphisme ; h) lemme de décomposition des noyaux ; i) polynômes annulateurs et réduction ; j) Cayley-Hamilton et sous-espaces caractéristiques
- `03_endomorphismes_euclidiens` : 3. Endomorphismes d'un espace euclidien — a) adjoint ; b) matrices orthogonales ; c) isométries vectorielles ; d) isométries en dimension 2 ; e) réduction des isométries ; f) autoadjoints ; g) autoadjoints positifs, définis positifs
- `04_topologie_evn` : 4. Topologie des espaces vectoriels normés — a) normes et evn ; b) suites ; c) comparaison des normes ; d) topologie ; e) étude locale, continuité ; f) applications linéaires et multilinéaires continues ; g) parties compactes ; h) applications continues sur un compact ; i) connexité par arcs ; j) dimension finie
- `05_series_numeriques` : 5. Séries numériques et vectorielles — a) séries à valeurs dans un evn de dimension finie ; b) compléments sur les séries numériques
- `06_suites_series_fonctions_entieres` : 6. Suites et séries de fonctions, séries entières — A) a) convergence simple/uniforme ; b) continuité, double limite ; c) intégration d'une limite uniforme sur un segment ; d) dérivation ; e) séries de fonctions ; f) approximation uniforme — B) a) généralités ; b) continuité de la somme (variable complexe) ; c) régularité (variable réelle) ; d) développement en série entière, développements usuels
- `07_fonctions_vectorielles` : 7. Fonctions vectorielles — a) dérivabilité en un point ; b) opérations ; c) intégration sur un segment ; d) intégrale fonction de sa borne supérieure ; e) formules de Taylor
- `08_integration_intervalle_quelconque` : 8. Intégration sur un intervalle quelconque — a) intégrales généralisées sur [a,+∞[ ; b) intégrabilité sur [a,+∞[ ; c) intervalle quelconque ; d) absolument convergentes, fonctions intégrables ; e) relations de comparaison ; f) convergence dominée ; g) intégration terme à terme ; h) intégrale à paramètre
- `09_variables_aleatoires_discretes` : 9. Variables aléatoires discrètes — a) ensembles dénombrables ; b) espaces probabilisés ; c) probabilités conditionnelles, indépendance ; d) espaces probabilisés discrets ; e) variables aléatoires discrètes ; f) variables indépendantes ; g) lois usuelles ; h) espérance ; i) variance, écart type, covariance ; j) inégalités probabilistes, loi faible des grands nombres ; k) fonctions génératrices
- `10_equations_differentielles_lineaires` : 10. Équations différentielles linéaires — a) généralités ; b) solutions ; c) exponentielle d'un endomorphisme, d'une matrice ; d) systèmes homogènes à coefficients constants ; e) variation des constantes
- `11_calcul_differentiel_optimisation` : 11. Calcul différentiel et optimisation — a) dérivée selon un vecteur, dérivées partielles ; b) différentielle ; c) opérations ; d) classe C¹ ; e) vecteurs tangents ; f) optimisation au premier ordre ; g) classe C^k ; h) optimisation au second ordre

## Index des chapitres — 1re année (MPSI/MP2I) : `programme/mpsi/`
Source : annexe 1 du programme MPSI/MP2I (2021). Mêmes conventions de colonnes (« Contenus | Capacités & Commentaires »).
- `mpsi/00_preambule` : objectifs, six compétences, architecture, statut des contenus (exigible / hors programme / non exigible)
- Semestre 1 :
  - `mpsi/01_raisonnement_ensembles` : logique, récurrence, ensembles, applications, relations
  - `mpsi/02_calcul_algebrique_trigonometrie` : sommes/produits, binôme, pivot (petits systèmes), inégalités, trigonométrie
  - `mpsi/03_nombres_complexes` : algèbre de C, module, e^{it}, Moivre, racines n-ièmes, exponentielle complexe, géométrie
  - `mpsi/04_calcul_differentiel_integral_techniques` : A) fonctions usuelles, dérivation, Arcsin/Arccos/Arctan, sh/ch/th ; B) primitives, IPP, changement de variable, équations différentielles linéaires d'ordre 1 et d'ordre 2 à coefficients constants
  - `mpsi/05_reels_suites` : borne supérieure, limites, monotonie, extraites, Bolzano-Weierstrass, suites particulières, uₙ₊₁ = f(uₙ)
  - `mpsi/06_fonctions_continuite_derivabilite_convexite` : limites, continuité, TVI, dérivabilité, Rolle/TAF, Cᵏ, convexité (Jensen)
  - `mpsi/07_arithmetique_Z` : division euclidienne, PGCD, Bézout, Gauss, premiers, congruences, Fermat
  - `mpsi/08_structures_algebriques` : lois, groupes, anneaux, corps
  - `mpsi/09_calcul_matriciel_systemes` : produit matriciel, opérations élémentaires, systèmes AX = B, Mₙ(K), inversibilité
  - `mpsi/10_polynomes_fractions_rationnelles` : K[X], racines, Viète, arithmétique, d'Alembert-Gauss, Lagrange, éléments simples
- Semestre 2 :
  - `mpsi/11_analyse_asymptotique` : O/o/∼, développements limités, Taylor-Young, Stirling
  - `mpsi/12_espaces_vectoriels_applications_lineaires` : ev, familles, dimension finie, applications linéaires, théorème du rang, hyperplans, sous-espaces affines
  - `mpsi/13_matrices` : matrice d'une application linéaire, rang, changement de base, équivalence/similitude, trace
  - `mpsi/14_groupe_symetrique_determinants` : permutations, signature, déterminants (forme n-linéaire alternée), comatrice
  - `mpsi/15_integration_segment` : continuité uniforme, intégrale (continues par morceaux), Riemann, Taylor avec reste intégral
  - `mpsi/16_denombrement` : cardinaux, listes, combinaisons
  - `mpsi/17_probabilites_univers_fini` : espaces probabilisés finis, conditionnelles, variables aléatoires, indépendance, espérance, variance, Markov/Bienaymé-Tchebychev
  - `mpsi/18_espaces_prehilbertiens` : produit scalaire, Cauchy-Schwarz, orthogonalité, Gram-Schmidt, projection orthogonale
  - `mpsi/19_procedes_sommatoires_discrets` : séries (positives, absolument convergentes, alternées), familles sommables, Fubini, produit de Cauchy
  - `mpsi/20_fonctions_deux_variables` : dérivées partielles, C¹, gradient, règle de la chaîne, points critiques

## Notes
- Les chapitres MPSI sont des reformulations fidèles (tableaux « Contenus | Capacités & Commentaires ») du programme officiel ; les symboles mathématiques ont été reconstitués à partir d'une extraction de PDF : en cas de doute sur une formule précise, signale-le à l'utilisateur plutôt que d'inventer.
- Seules les mathématiques sont couvertes ici (pas la physique-chimie).
- Lien MPSI → MP : le chapitre MP `02_reduction_endomorphismes` (a) « compléments d'algèbre linéaire » et les chapitres MP supposent acquis les chapitres MPSI 12–14 ; la MP `10_equations_differentielles_lineaires` prolonge `mpsi/04` (B) ; la MP `11_calcul_differentiel_optimisation` généralise `mpsi/20`.
