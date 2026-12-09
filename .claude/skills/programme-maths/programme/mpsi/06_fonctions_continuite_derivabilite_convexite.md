> Source : programme MPSI/MP2I, pdf `programme-mpsi-mp2i_mathematiques.pdf`, p. 13–16 (Premier semestre)

### S1 · Fonctions d'une variable réelle : limites et continuité, dérivabilité, convexité

Fonctions définies sur un intervalle I non vide non réduit à un point, à valeurs réelles sauf en A-d) et B-e). « Vrai au voisinage de a » : vrai sur l'intersection de I avec un intervalle ouvert centré en a (ou ]A,+∞[, ]−∞,A[). L'étude des suites uₙ₊₁ = f(uₙ) introduit la vitesse de convergence (lente, géométrique, quadratique ; méthode de Newton possible) ; la dérivabilité sert de prétexte à la discrétisation (méthode d'Euler). Calculs de limites très simples à ce stade (en attendant les DL).

#### A — Limites et continuité

| Contenus | Capacités & Commentaires |
| --- | --- |
| **a) Limite en un point** |  |
| Limite finie ou infinie en a (a ∈ I ou extrémité de I). Unicité. | Définitions avec inégalités larges. Notations f(x) → ℓ, lim_{x→a}. |
| Si f définie en a et a une limite en a, alors lim = f(a). Limite finie en a ⇒ f bornée au voisinage de a. |  |
| Limite à droite, à gauche. | Notations lim_{x→a⁺}, x>a. |
| Caractérisation séquentielle de la limite. Opérations : combinaison linéaire, produit, quotient, composition. |  |
| Passage à la limite d'une inégalité large. Existence par encadrement, minoration, majoration. Théorème de la limite monotone. |  |
| **b) Continuité en un point** |  |
| Continuité, prolongement par continuité. | Continuité en a : f(x) → f(a). |
| Continuité à gauche, à droite. Caractérisation séquentielle. Opérations (combinaison linéaire, produit, quotient, composition). |  |
| **c) Continuité sur un intervalle** |  |
| Théorème des valeurs intermédiaires. Image d'un intervalle ; cas continu strictement monotone. | Principe de démonstration par dichotomie. |
| Théorème des bornes atteintes : f continue sur un segment est bornée et atteint ses bornes. Image d'un segment. |  |
| f continue injective sur un intervalle ⇒ strictement monotone. | Démonstration non exigible. |
| f strictement monotone continue sur un intervalle : bijection réciproque de même monotonie, continue, sur un intervalle. | Démonstration non exigible. |
| **d) Fonctions complexes** |  |
| Brève extension. | Limite et continuité via parties réelle et imaginaire. |

#### B — Dérivabilité

| Contenus | Capacités & Commentaires |
| --- | --- |
| **a) Nombre dérivé, fonction dérivée** |  |
| Dérivabilité en un point, nombre dérivé. Dérivabilité ⇒ continuité. À gauche, à droite. | Définition par taux d'accroissement. f dérivable en a ⇔ DL à l'ordre 1 : f(a+h) = f(a) + f'(a)h + hε(h). Interprétations : tangente, vitesse instantanée. |
| Dérivabilité sur un intervalle. Opérations : combinaison linéaire, produit, quotient, composition, réciproque. | Tangente au graphe d'une réciproque. |
| **b) Extremum local, point critique** |  |
| Condition nécessaire d'extremum local en un point intérieur. | Point critique = zéro de la dérivée. |
| **c) Rolle et accroissements finis** |  |
| Théorème de Rolle. Égalité des accroissements finis. | Interprétations géométrique et cinématique. |
| Inégalité des accroissements finis : \|f'\| ≤ K ⇒ f K-lipschitzienne. | Notion de fonction lipschitzienne introduite ; application aux suites uₙ₊₁ = f(uₙ). |
| Caractérisation des dérivables constantes, monotones, strictement monotones. |  |
| Théorème de la limite de la dérivée : f continue sur I, dérivable sur I \ {a}, f'(x) → ℓ ∈ R ⇒ f dérivable en a, f'(a) = ℓ. Extension ℓ = ±∞. | f' est alors continue en a. |
| **d) Fonctions de classe Cᵏ** |  |
| Cᵏ pour k ∈ N ∪ {∞}. Opérations : combinaison linéaire, produit (formule de Leibniz), quotient, composition, réciproque. | Démonstrations relatives à composition et réciproque non exigibles. |
| **e) Fonctions complexes** |  |
| Brève extension. | Dérivabilité via parties réelle et imaginaire. |
| Inégalité des accroissements finis pour une fonction complexe de classe C¹. | Résulte d'une majoration d'intégrale, justifiée dans « Intégration ». |

#### C — Convexité

| Contenus | Capacités & Commentaires |
| --- | --- |
| **a) Généralités** |  |
| f convexe sur I : ∀(x,y) ∈ I², ∀λ ∈ [0,1], f((1−λ)x + λy) ≤ (1−λ)f(x) + λf(y). | Interprétation géométrique. |
| Inégalité de Jensen : f(Σλᵢxᵢ) ≤ Σλᵢf(xᵢ), λᵢ ≥ 0 de somme 1, xᵢ ∈ I. | Tout développement général sur les barycentres est **hors programme**. |
| Caractérisation par la croissance des pentes. Position du graphe par rapport aux sécantes. |  |
| **b) Fonctions convexes dérivables, deux fois dérivables** |  |
| Caractérisation des convexes dérivables. Position du graphe par rapport aux tangentes. Caractérisation des convexes deux fois dérivables. |  |
