> Source : programme MPSI/MP2I, pdf `programme-mpsi-mp2i_mathematiques.pdf`, p. 31–33 (Deuxième semestre)

### S2 · Probabilités (univers finis)

Bonne pratique des variables aléatoires **dans le cadre fini**. Une situation finie est décrite par un n-uplet de variables aléatoires (l'univers = source d'aléa) ; la construction d'un univers portant ce n-uplet n'est pas un objectif. Activités possibles : marches aléatoires, chaînes de Markov en temps fini, permutations aléatoires, graphes aléatoires, inégalités de concentration. Se termine par une approche non asymptotique de la loi faible des grands nombres (interprétation fréquentiste).

#### A — Probabilités sur un univers fini, variables aléatoires et lois

| Contenus | Capacités & Commentaires |
| --- | --- |
| **a) Univers, événements, variables aléatoires** |  |
| Lien entre vocabulaire ensembliste et probabiliste. | Univers fini seulement. Événement élémentaire, système complet, événements incompatibles. |
| Variable aléatoire X : application de Ω dans un ensemble E. | Notations {X ∈ A}, (X ∈ A). |
| **b) Espaces probabilisés finis** |  |
| Probabilité sur un univers fini. | Espace (Ω, P). Notations P(X ∈ A), P(X = x), P(X ≤ x). |
| Distribution de probabilités sur E : famille de réels positifs indexée par E, de somme 1. | P est déterminée par (P({ω}))_{ω∈Ω}. |
| Probabilité uniforme. Réunion, différence, contraire, croissance. | La formule du crible est hors programme. |
| **c) Probabilités conditionnelles** |  |
| P(A\|B) = P_B(A) = P(A∩B)/P(B) si P(B) > 0. P_B est une probabilité. |  |
| Probabilités composées, totales, Bayes. | Convention P(A\|B)P(B) = 0 si P(B) = 0. |
| **d) Loi d'une variable aléatoire** |  |
| Loi P_X ; déterminée par (P(X = x))_{x∈E}. | X ∼ Y ⇔ P_X = P_Y. |
| Variable f(X). | X ∼ Y ⇒ f(X) ∼ f(Y). |
| Uniforme sur E fini non vide. Bernoulli B(p), p ∈ [0,1]. Binomiale B(n,p), n ∈ N*. | Notations X ∼ U(E), B(p), B(n,p). Bernoulli = succès d'une expérience. |
| Loi conditionnelle de X sachant un événement A. |  |
| Couple de variables aléatoires : loi conjointe, lois marginales. Extension aux n-uplets. | Un couple est une v.a. à valeurs dans un produit. Notation P(X = x, Y = y). |
| **e) Événements indépendants** |  |
| A, B indépendants : P(A∩B) = P(A)P(B). Famille finie d'événements indépendants. | Si P(B) > 0 : P(A\|B) = P(A). L'indépendance deux à deux n'implique pas l'indépendance. A, B indépendants ⇒ A et B̄ le sont (extension au cas de n événements). |
| **f) Variables aléatoires indépendantes** |  |
| X, Y indépendantes : (X ∈ A) et (Y ∈ B) indépendants pour tous A, B. Extension aux n-uplets. | Notation X ⫫ Y ; équivaut à P(X=x, Y=y) = P(X=x)P(Y=y). Modélisation de n expériences indépendantes. |
| X₁…Xₙ indépendantes de loi B(p) ⇒ X₁+…+Xₙ ∼ B(n,p). | Nombre de succès sur n répétitions indépendantes. |
| X ⫫ Y ⇒ f(X) ⫫ g(Y). Lemme des coalitions. | Extension à plus de deux coalitions. |

#### B — Espérance et variance

| Contenus | Capacités & Commentaires |
| --- | --- |
| **a) Espérance** (v.a. réelle ou complexe) |  |
| E(X) = Σ x P(X = x) = Σ_ω X(ω)P({ω}). | Indicateur de position. Variable centrée. |
| Linéarité, positivité, croissance, inégalité triangulaire. Espérance d'une constante, de Bernoulli, binomiale. | E(1_A) = P(A). |
| Formule de transfert E(f(X)) = Σ f(x)P(X = x). | S'applique aux couples et n-uplets. |
| X ⫫ Y ⇒ E(XY) = E(X)E(Y). | Extension à n variables. |
| **b) Variance, écart type, covariance** |  |
| Variance, écart type. V(aX + b) = a²V(X). V(X) = E(X²) − E(X)². | Indicateurs de dispersion. Variable réduite ; (X − E X)/σ(X) centrée réduite si σ(X) > 0. |
| Variance d'une Bernoulli, d'une binomiale. |  |
| Covariance. Cov(X,Y) = E(XY) − E(X)E(Y) ; cas indépendant. Variance d'une somme, cas décorrélé. | Décorrélées si Cov = 0. On retrouve V(binomiale). |
| **c) Inégalités probabilistes** |  |
| Inégalité de Markov. | Inégalités de concentration. |
| Inégalité de Bienaymé-Tchebychev. | Moyenne de variables indépendantes de même loi ; interprétation fréquentiste. |
