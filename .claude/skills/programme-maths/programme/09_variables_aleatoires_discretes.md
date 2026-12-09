> Source : `programme_math_pc_mp.md`, lignes 339–383

### 9. Variables aléatoires discrètes

Les notions de tribu (aucun développement théorique), de construction d'espaces probabilisés, de convergences (presque sûre, en probabilité, en loi), de variable à densité et d'espérance conditionnelle sont hors programme.

| Contenus | Capacités & Commentaires |
| --- | --- |
| **a) Ensembles dénombrables** |  |
| Ensemble dénombrable (en bijection avec $\mathbb{N}$). Ensemble fini ou dénombrable (au plus dénombrable : en bijection avec une partie de $\mathbb{N}$). | Les parties infinies de $\mathbb{N}$ sont dénombrables. |
| Produit cartésien fini d'ensembles dénombrables. Réunion finie ou dénombrable d'ensembles finis ou dénombrables. L'ensemble $\mathbb{R}$ n'est pas dénombrable. | Les démonstrations ne sont pas exigibles. $\mathbb{N}^p$ ($p \in \mathbb{N}^*$), $\mathbb{Z}$ et $\mathbb{Q}$ sont dénombrables. Le support d'une famille sommable de nombres complexes est dénombrable. |
| **b) Espaces probabilisés** |  |
| Tribu sur un ensemble $\Omega$. Espace probabilisable $(\Omega, \mathcal{A})$. Événements. Probabilité sur $(\Omega, \mathcal{A})$, $\sigma$-additivité. Espace probabilisé $(\Omega, \mathcal{A}, P)$. | La manipulation de tribus n'est pas un objectif du programme. |
| Continuité croissante, continuité décroissante. Sous-additivité de $P$ pour une réunion dénombrable d'événements. | Application : limites quand $n \to +\infty$ de $P\left(\bigcup_{k=0}^n A_k\right)$ et $P\left(\bigcap_{k=0}^n A_k\right)$ pour une suite $(A_n)$ non nécessairement monotone. |
| Événements négligeables, événements presque sûrs. Réunion/intersection finie ou dénombrable d'événements négligeables/presque sûrs. |  |
| **c) Probabilités conditionnelles et indépendance** |  |
| Probabilité conditionnelle, formule des probabilités composées, formule des probabilités totales, formule de Bayes. | Système quasi-complet d'événements. Notations $P_B(A), P(A \mid B)$. |
| Indépendance de deux événements ($P(A \cap B) = P(A)P(B)$), famille d'événements indépendants. Si $A$ et $B$ sont indépendants, $\overline{A}$ et $B$ le sont aussi. | L'indépendance deux à deux n'implique pas l'indépendance mutuelle. |
| **d) Espaces probabilisés discrets** |  |
| Distribution de probabilités discrètes sur $\Omega$ (famille d'éléments de $\mathbb{R}^+$ indexée par $\Omega$ de somme $1$). Probabilité définie sur $\mathcal{A} = \mathcal{P}(\Omega)$ associée. | Le support est au plus dénombrable. Si $\Omega$ est au plus dénombrable, on obtient ainsi toutes les probabilités sur $\mathcal{P}(\Omega)$. |
| **e) Variables aléatoires discrètes** |  |
| Variable aléatoire discrète $X : \Omega \to E$ ($X(\Omega)$ au plus dénombrable et $\forall x \in X(\Omega), X^{-1}(\{x\}) \in \mathcal{A}$). Loi $P_X$ de $X$. | Notations $(X = x), (X \in A), (X \le x)$, etc. $P_X$ est déterminée par $(P(X = x))_{x \in X(\Omega)}$. |
| Notation $X \sim Y$. Variable aléatoire $f(X)$ : si $X \sim Y$, alors $f(X) \sim f(Y)$. Loi conditionnelle de $X$ sachant un événement $A$. |  |
| Couple de variables aléatoires. Loi conjointe, lois marginales. | Notation $P(X = x, Y = y)$. Extension aux $n$-uplets. |
| **f) Variables aléatoires indépendantes** |  |
| Couple, famille finie et famille quelconque de variables aléatoires indépendantes. | Notation $X \perp\!\!\!\perp Y$. Si $X \perp\!\!\!\perp Y$, alors $f(X) \perp\!\!\!\perp g(Y)$. |
| Lemme des coalitions : si $X_1, \dots, X_n$ sont indépendantes, $f(X_1, \dots, X_m)$ et $g(X_{m+1}, \dots, X_n)$ le sont aussi. | Extension au cas de plus de deux coalitions. |
| Existence d'espaces probabilisés portant une suite de variables indépendantes de lois discrètes données. | La démonstration est hors programme. Suites i.i.d. Modélisation du jeu de pile ou face infini (suite i.i.d. de Bernoulli). |
| **g) Lois usuelles** |  |
| Loi géométrique de paramètre $p \in ]0, 1[$ : notations $\mathcal{G}(p), X \sim \mathcal{G}(p)$. Loi de Poisson de paramètre $\lambda \in \mathbb{R}_+^*$ : notations $\mathcal{P}(\lambda), X \sim \mathcal{P}(\lambda)$. | Interprétation de $\mathcal{G}(p)$ comme rang du premier succès, et de $\mathcal{P}(\lambda)$ en termes d'événements rares. |
| **h) Espérance d'une variable aléatoire réelle ou complexe** |  |
| Espérance de $X$ à valeurs dans $\mathbb{R}^+ \cup \{+\infty\}$. Pour $X$ à valeurs dans $\mathbb{N} \cup \{+\infty\}$, $E(X) = \sum_{n=1}^{+\infty} P(X \ge n)$. | Notation $E(X)$. |
| Variable aléatoire complexe d'espérance finie (famille $(xP(X=x))$ sommable). Espérance d'une variable géométrique, d'une variable de Poisson. | Notation $X \in L^1$. Variables centrées. Caractérisation des variables à valeurs dans $\mathbb{R}^+$ d'espérance nulle. |
| Formule de transfert : $E(f(X)) = \sum_{x \in X(\Omega)} f(x)P(X = x)$. Linéarité, positivité, croissance, inégalité triangulaire. Si $ | X |
| Si $X, Y \in L^1$ et $X \perp\!\!\!\perp Y$, alors $XY \in L^1$ et $E(XY) = E(X)E(Y)$. | Extension au cas de $n$ variables aléatoires. |
| **i) Variance d'une variable aléatoire réelle, écart type et covariance** |  |
| Si $E(X^2) < +\infty$ ($X \in L^2$), $X$ est d'espérance finie. Inégalité de Cauchy-Schwarz : si $X, Y \in L^2$, $XY \in L^1$ et $E(XY)^2 \le E(X^2)E(Y^2)$. | Cas d'égalité de Cauchy-Schwarz. |
| Variance $V(X) = E(X^2) - E(X)^2$ et écart type $\sigma(X)$. Relation $V(aX + b) = a^2 V(X)$. Variable centrée réduite $\frac{X - E(X)}{\sigma(X)}$. Variance d'une loi géométrique, d'une loi de Poisson. | Caractérisation des variables de variance nulle. |
| Covariance $\text{Cov}(X, Y) = E(XY) - E(X)E(Y)$. Variance d'une somme de $n$ variables aléatoires, cas de variables décorrélées. |  |
| **j) Inégalités probabilistes et loi faible des grands nombres** |  |
| Inégalité de Markov. Inégalité de Bienaymé-Tchebychev. Loi faible des grands nombres : pour $(X_n)_{n \ge 1}$ suite i.i.d. de variance finie, $P\left(\left | \frac{S_n}{n} - m\right |
| **k) Fonctions génératrices** |  |
| Fonction génératrice de $X$ à valeurs dans $\mathbb{N}$ : $G_X(t) = E(t^X) = \sum_{k=0}^{+\infty} P(X = k)t^k$. Détermination de la loi de $X$ par $G_X$. | Rayon de convergence $\ge 1$, convergence normale sur le disque fermé $\overline{D}(0, 1)$, continuité de $G_X$. |
| $X$ est d'espérance finie ssi $G_X$ est dérivable en $1$ ; dans ce cas $E(X) = G_X'(1)$. Fonction génératrice d'une somme finie de variables indépendantes à valeurs dans $\mathbb{N}$. | La démonstration de la réciproque n'est pas exigible. Utilisation de $G_X$ pour calculer $E(X)$ et $V(X)$. Savoir calculer rapidement $G_X$ pour Bernoulli, binomiale, géométrique, Poisson.

 |

