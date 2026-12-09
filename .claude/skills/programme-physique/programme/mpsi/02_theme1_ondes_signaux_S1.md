> Source : programme MPSI de physique-chimie, pdf `programme-mpsi_physique-chimie.pdf`, pp. 12–18 (Premier semestre)

### S1 · Thème 1 : Ondes et signaux (1)

Tableau « Notions et contenus | Capacités exigibles » (en gras dans l'original : approche expérimentale privilégiée — ici repéré par « *(exp.)* » ou « **Capacité numérique** »).

#### 1.1. Formation des images
Approche expérimentale privilégiée ; interroger le concept de modèle et ses limites ; ouverture sur le guidage par fibre optique ; applications laissées à l'appréciation (lunette, microscope, smartphone…).

| Notions et contenus | Capacités exigibles |
| --- | --- |
| **Sources lumineuses** : modèle de la source ponctuelle monochromatique. Spectre. | Caractériser une source par son spectre. Relier longueur d'onde dans le vide et couleur. |
| **Modèle de l'optique géométrique** : rayon lumineux, indice d'un milieu transparent. | Définir le modèle ; indiquer ses limites. |
| Réflexion, réfraction. Lois de Snell-Descartes. | Établir la condition de réflexion totale. |
| **Approximation de Gauss et applications** : stigmatisme ; miroir plan ; conditions de l'approximation de Gauss. | Construire l'image par un miroir plan. Énoncer les conditions de Gauss et ses conséquences. Relier le stigmatisme approché aux caractéristiques d'un détecteur. |
| Lentilles minces dans l'approximation de Gauss. | Propriétés du centre optique, foyers principaux et secondaires, distance focale, vergence. Construire l'image d'un objet à distance finie ou infinie (réelle/virtuelle). Exploiter les formules de conjugaison et de grandissement (Descartes et Newton). Établir et utiliser la condition de formation de l'image réelle d'un objet réel par une lentille convergente. |
| **Modèles de dispositifs optiques** : l'œil (punctum proximum, remotum). | Modéliser l'œil par lentille de vergence variable + capteur plan fixe. Ordres de grandeur : résolution angulaire, plage d'accommodation. |
| L'appareil photographique. | Modéliser par lentille + capteur. Construire géométriquement la profondeur de champ. Influence de la focale, de la durée d'exposition, du diaphragme. |
| La fibre optique à saut d'indice. | Établir les expressions du cône d'acceptance et de la dispersion intermodale. |

#### 1.2. Signaux électriques dans l'ARQS
Bases de l'étude des circuits dans l'ARQS ; dipôles R, L, C ; en TP, composants intégrés ou non linéaires possibles si aucune connaissance préalable n'est nécessaire.

| Notions et contenus | Capacités exigibles |
| --- | --- |
| Charge électrique, intensité. Potentiel, référence, tension. Puissance. | Justifier que les grandeurs continues sont compatibles avec la quantification de la charge. Intensité = débit de charge. Condition de l'ARQS en fonction de la taille du circuit et de la fréquence. Loi des nœuds ↔ conservation de la charge. Loi des mailles. Algébriser ; conventions récepteur et générateur. Ordres de grandeur des intensités et tensions. |
| Dipôles : résistances, condensateurs, bobines, sources (modèle linéaire). | Relations intensité–tension. Ordres de grandeur de R, L, C. Puissance Joule. Énergie stockée (condensateur, bobine). Représentation de Thévenin d'une source. |
| Association de deux résistances. | Résistance équivalente (série, parallèle). Diviseurs de tension et de courant. |
| Résistance de sortie, résistance d'entrée. | Évaluer via notice ou appareil ; influence sur le signal d'un GBF, sur la mesure d'un oscilloscope ou multimètre. |

#### 1.3. Circuit linéaire du premier ordre
Comprendre les principes des méthodes et leur exploitation (régime libre puis forcé).

| Notions et contenus | Capacités exigibles |
| --- | --- |
| Régime libre, réponse à un échelon de tension. | Distinguer régime transitoire et permanent sur un relevé. Continuité de la tension aux bornes d'un condensateur, de l'intensité dans une bobine. Établir l'équation différentielle du 1er ordre (1 ou 2 mailles). Déterminer la réponse (régime libre, échelon). Ordre de grandeur de la durée du transitoire. *(exp.)* Acquisition d'un régime transitoire du 1er ordre et confrontation à la théorie. **Capacité numérique** : méthode d'Euler pour simuler la réponse d'un système linéaire du 1er ordre à une excitation quelconque. |
| Stockage et dissipation d'énergie. | Bilan énergétique. |

#### 1.4. Oscillateurs libres et forcés
Électrique et mécanique présentés simultanément (analogies formelles).

| Notions et contenus | Capacités exigibles |
| --- | --- |
| Oscillateur harmonique ; circuit LC, oscillateur mécanique. | Établir et reconnaître l'équation différentielle ; la résoudre selon les conditions initiales. Amplitude, phase, période, fréquence, pulsation. Bilan énergétique. |
| Circuit RLC série et oscillateur mécanique amorti par frottement visqueux. | Analyser sur relevés l'évolution des régimes transitoires selon les paramètres. Prévoir par considérations énergétiques. Forme canonique : pulsation propre, facteur de qualité. Nature de la réponse selon Q. Réponse détaillée (régime libre, échelon) via les racines du polynôme caractéristique. Ordre de grandeur de la durée du transitoire selon Q. Similitude mécanique/électronique. *(exp.)* Acquisition d'un régime transitoire du 2nd ordre. |
| Stockage et dissipation d'énergie. | Bilan énergétique. |
| Impédances complexes. Association de deux impédances. | Impédance de R, C, L. Impédance équivalente (série, parallèle). |
| Oscillateur soumis à une excitation sinusoïdale. Résonance. | Représentation complexe du régime forcé. Acuité de la résonance ↔ facteur de qualité. Déterminer pulsation propre et Q à partir de graphes d'amplitude et de phase. *(exp.)* Caractériser un phénomène de résonance. |

#### 1.5. Filtrage linéaire
Objectif : interpréter les propriétés du signal de sortie connaissant celles de l'entrée et le rôle central de la linéarité ; **pas** de formation aux aspects techniques des calculs de fonctions de transfert ni des tracés de Bode.

| Notions et contenus | Capacités exigibles |
| --- | --- |
| Signaux périodiques. | Analyser une décomposition fournie en somme de sinusoïdes. Valeur moyenne, valeur efficace. Établir par le calcul la valeur efficace d'un signal sinusoïdal. Le carré de la valeur efficace = somme des carrés des valeurs efficaces des harmoniques. |
| Fonction de transfert harmonique. Diagramme de Bode. | Tracer le diagramme de Bode (amplitude, phase) d'une fonction d'ordre 1. Utiliser une fonction de transfert donnée d'ordre 1 ou 2 pour la réponse à une excitation sinusoïdale, à une somme finie de sinusoïdes, à un signal périodique. Échelles logarithmiques ; interpréter les zones rectilignes. *(exp.)* Utilité des fonctions de transfert (un ou plusieurs étages). |
| Modèles de filtres passifs : passe-bas et passe-haut d'ordre 1, passe-bas et passe-bande d'ordre 2. | Choisir un filtre selon un cahier des charges. Conditions d'un comportement moyenneur, intégrateur, dérivateur. Intérêt (cascade) d'une faible impédance de sortie et forte impédance d'entrée. Nature du filtrage d'un dispositif mécanique (sismomètre, amortisseur, accéléromètre…). *(exp.)* Filtrage d'un signal non sinusoïdal via analyse spectrale. Détecter une non-linéarité par l'apparition de nouvelles fréquences. **Capacité numérique** : simuler l'action d'un filtre sur un signal périodique de spectre fourni. |

#### 1.6. Propagation d'un signal
Approche expérimentale/simulation recommandée, **sans équation d'onde**. Interférences : rôle du déphasage ; différence de chemin optique pour la lumière.

| Notions et contenus | Capacités exigibles |
| --- | --- |
| Exemples de signaux. Signal sinusoïdal. | Identifier les grandeurs physiques de signaux acoustiques, électriques, électromagnétiques. |
| **Onde progressive** (milieu illimité, non dispersif, transparent) : 1D non dispersive ; célérité, retard. | Écrire f(x − ct), g(x + ct) ; f(t − x/c), g(t + x/c). Prévoir l'évolution temporelle à position fixée, spatiale à instants donnés. |
| Onde progressive sinusoïdale 1D : vitesse de phase, déphasage, double périodicité. | Ordres de grandeur de fréquences (acoustique, mécanique, électromagnétique). Relation fréquence–longueur d'onde–vitesse de phase. Déphasage ↔ retard de propagation. *(exp.)* Mesurer vitesse de phase, longueur d'onde, déphasage. |
| Milieux dispersifs ou non. | Définir un milieu dispersif ; exemples. |
| **Interférences** entre deux ondes acoustiques ou mécaniques de même fréquence. | Conditions d'interférences constructives/destructives. Amplitude résultante selon le déphasage. |
| Interférences de deux ondes lumineuses de même fréquence ; trous d'Young, source monochromatique. Différence de chemin optique. Formule de Fresnel. | Déphasage ↔ différence de chemin optique. Établir l'expression littérale de la différence de chemin optique. Exploiter la formule de Fresnel **fournie** pour la répartition d'intensité. *(exp.)* Visualiser et caractériser les interférences. |
