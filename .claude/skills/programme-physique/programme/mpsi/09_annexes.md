> Source : programme MPSI de physique-chimie, pdf `programme-mpsi_physique-chimie.pdf`, pp. 38–43 (annexes 1 à 3, fin de 1re année). Complétées par `../11_annexes.md` pour la 2e année.

### Annexes MPSI

#### Annexe 1 : matériel
Matériel à savoir utiliser avec une notice simplifiée (hors liste possible en évaluation, avec introduction guidée détaillée).
- **Optique** : goniomètre ; viseur à frontale fixe ; lunette autocollimatrice ; spectromètre à fibre optique ; laser à gaz ; lampes spectrales ; source de lumière blanche à condenseur.
- **Électrique** : oscilloscope numérique ; carte d'acquisition + logiciel ; GBF ; multimètre numérique ; multiplieur analogique ; émetteur/récepteur acoustique (audible et ultrasons) ; microcontrôleur.
- **Mécanique et thermodynamique** : dynamomètre ; capteur de pression ; accéléromètre ; stroboscope ; webcam + logiciel ; appareil photo/caméra numérique ; thermomètre, thermocouple, thermistance, capteur infrarouge ; calorimètre ; machines thermiques dithermes.
- **Chimie** : verrerie de chimie analytique (burettes, pipettes jaugées et graduées, fioles jaugées, erlenmeyers, béchers) ; chauffage/refroidissement, agitation, filtration (pression atmosphérique et réduite) ; spectrophotomètre UV-visible ; pH-mètre et électrodes ; voltmètre et électrodes ; conductimètre et cellule ; thermomètre ; balance de précision.

#### Annexe 2 : outils mathématiques (niveau fin de 1re année)
Les situations purement techniques sont traitées à l'aide d'outils numériques.

| Outils mathématiques | Capacités exigibles |
| --- | --- |
| **1. Équations algébriques** — systèmes linéaires n × p | Identifier les inconnues ; expression formelle des solutions **dans le seul cas n = p = 2**. |
| Équations non linéaires | Représenter graphiquement f(x) = g(x) ; interpréter graphiquement les solutions. |
| **2. Équations différentielles** — linéaires à coefficients constants | Identifier l'ordre ; forme canonique. |
| 1er ordre y' + ay = f(x) | Solution de l'homogène ; solutions pour f constante ou de la forme A cos(ωx + φ) (notation complexe). |
| 2nd ordre y'' + ay' + by = f(x) | Équation caractéristique pour l'homogène ; caractère borné (critère de stabilité) ; f constante ou A exp(λx), λ complexe ; solution de l'équation complète avec conditions initiales ; représentation graphique. |
| Autres équations d'ordre 1 ou 2 | Intégrale première de x'' = f(x) et exploitation graphique ; séparation des variables ; lien conditions initiales / graphe. |
| **3. Fonctions** — usuelles | Exponentielle, logarithme népérien et décimal, cos, sin, tan, puissance réelle x ↦ x^a. |
| Dérivée, notation dx/dt | Formule de Taylor à l'ordre 1 ou 2 ; interprétation graphique. |
| Développements limités | **Ordre 1** de (1+x)^α, e^x, ln(1+x) ; **ordre 2** de cos x, sin x. |
| Primitive et intégrale | Intégrale = somme de contributions infinitésimales (lien méthode des rectangles). |
| Valeur moyenne | Expression intégrale ; valeur moyenne sur une période de cos, sin, cos², sin². |
| Représentation graphique | Comportement asymptotique ; extremum local ; échelles logarithmiques ; loi de puissance = droite en log-log. |
| Série de Fourier d'une fonction périodique | Utiliser un développement **fourni par un formulaire**. |
| **4. Géométrie** — vecteurs et coordonnées | Coordonnées dans une base orthonormée ; cartésiennes, cylindriques, sphériques. |
| Projection, produit scalaire | Interprétation géométrique, expression en coordonnées, bilinéarité, symétrie. |
| Produit vectoriel | Interprétation géométrique, expression en base orthonormée directe, bilinéarité, antisymétrie, orientation des trièdres. |
| Transformations géométriques | Symétries par rapport à un plan, translations, rotations de l'espace ; effet sur l'orientation. |
| Courbes planes | Équation cartésienne d'une droite, d'un cercle ; représentation polaire (grapheur). |
| Courbes paramétrées | Identifier une ellipse (x = a cos ωt, y = b cos(ωt − φ)) ; tracer pour φ = 0, π/2, π. |
| Longueurs, aires, volumes | Périmètre du cercle, aire du disque, aire de la sphère, volume de la boule, du cylindre. |
| Barycentre | Définition, associativité, symétries d'un système homogène. |
| **5. Trigonométrie** — angle orienté | Convention d'orientation ; lier l'orientation d'un axe de rotation à l'orientation des angles du plan perpendiculaire. |
| cos, sin, tan | Cercle trigonométrique comme aide-mémoire (cos² + sin² = 1, relations en π ± x, π/2 ± x, parités, périodicité, angles usuels) ; citer addition et duplication, formulaire pour le reste. |
| Complexes dans le plan | Partie réelle, imaginaire, module, argument ; interprétation géométrique. |
| **6. Analyse vectorielle** — gradient d'un champ scalaire | Lien gradient/différentielle ; différentielle via dérivées partielles ; gradient en cartésiennes (cylindriques/sphériques par **formulaire fourni**) ; ∇f ⟂ surfaces iso-f, orienté vers les valeurs croissantes. |

#### Annexe 3 : outils numériques (Python, niveau fin de 1re année)

| Domaines | Capacités exigibles |
| --- | --- |
| **1. Outils graphiques** | `matplotlib` : nuage de points ; courbe d'une fonction ; courbe plane paramétrée. |
| **2. Équations algébriques** | Dichotomie : choisir un intervalle à partir d'un graphe ; la mettre en œuvre à précision donnée ; `scipy.optimize.bisect` (spécification fournie). |
| **3. Intégration – dérivation** | Méthode des rectangles ; schéma numérique pour un nombre dérivé. |
| **4. Équations différentielles** | Euler explicite (ordre 1) ; transformer une équation d'ordre n en système de n équations d'ordre 1 ; `scipy.integrate.odeint` (spécification fournie). |
| **5. Probabilités – statistiques** | `random`/`numpy` pour des tirages (spécifications fournies) ; `matplotlib.pyplot.hist` ; moyenne et écart-type d'un ensemble de tirages. |
| Régression linéaire | `numpy.polyfit` (spécification fournie) ; `numpy.random.normal` pour simuler un processus aléatoire. |
