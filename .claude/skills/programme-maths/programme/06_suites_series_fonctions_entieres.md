> Source : `programme_math_pc_mp.md`, lignes 234–284

### 6. Suites et séries de fonctions, séries entières

Fonctions définies sur une partie $A$ d'un ev $E$ de dimension finie et à valeurs dans un evn $F$ de dimension finie.

#### A - Suites et séries de fonctions

| Contenus | Capacités & Commentaires |
| --- | --- |
| **a) Convergence simple, convergence uniforme** |  |
| Convergence simple d'une suite de fonctions. Convergence uniforme. La convergence uniforme entraîne la convergence simple. | Pour des fonctions bornées, interprétation en termes de norme. |
| **b) Continuité, double limite** |  |
| Si les $u_n$ sont continues en $a$ et si $(u_n)$ converge uniformément vers $u$ sur $A$, alors $u$ est continue en $a$. Toute limite uniforme de fonctions continues sur $A$ est continue sur $A$. | S'applique lorsque la convergence uniforme est satisfaite localement, en particulier sur tout segment (ou intervalles adaptés). |
| Théorème de la double limite : soit $(u_n)$ une suite de fonctions de $A$ dans $F$ convergeant uniformément vers $u$ sur $A$, et soit $a$ un point adhérent à $A$ ; si, pour tout $n$, $u_n$ admet une limite $l_n$ en $a$, alors $(l_n)$ admet une limite $l$ et $u(x) \underset{x \to a}{\longrightarrow} l$. | La démonstration est hors programme. Adaptation, si $A \subset \mathbb{R}$, aux cas où $a = +\infty$ et $a = -\infty$. |
| **c) Intégration d'une limite uniforme sur un segment** |  |
| Soit $(u_n)$ une suite de fonctions continues sur un intervalle $I$ de $\mathbb{R}$ à valeurs dans $F$, $a \in I$. Si $(u_n)$ converge uniformément sur tout segment de $I$ vers $u$, alors $U_n(x) = \int_a^x u_n$ converge uniformément vers $U(x) = \int_a^x u$ sur tout segment de $I$. | En particulier, si $(u_n)$ converge uniformément vers $u$ sur $[a, b]$, alors $\int_a^b u_n \longrightarrow \int_a^b u$. |
| **d) Dérivation d'une suite de fonctions** |  |
| Soit $(u_n)$ une suite de fonctions de classe $\mathcal{C}^1$ sur un intervalle $I$ de $\mathbb{R}$ à valeurs dans $F$. Si $(u_n)$ converge simplement sur $I$ vers $u$, et si $(u_n')$ converge uniformément sur tout segment de $I$ vers $v$, alors $(u_n)$ converge uniformément vers $u$ sur tout segment de $I$, $u$ est de classe $\mathcal{C}^1$ sur $I$ et $u' = v$. | En pratique, on vérifie la convergence uniforme de $(u_n')$ sur des intervalles adaptés à la situation. |
| Extension aux suites de fonctions de classe $\mathcal{C}^k$ sous l'hypothèse de convergence simple de $(u_n^{(j)})$ pour $0 \le j \le k-1$ et de convergence uniforme sur tout segment de $(u_n^{(k)})$. |  |
| **e) Séries de fonctions** |  |
| Convergence simple, convergence uniforme. Une série de fonctions converge uniformément ssi elle converge simplement et si la suite de ses restes converge uniformément vers $0$. Adaptation des résultats précédents aux séries de fonctions. |  |
| Convergence normale d'une série de fonctions. La convergence normale implique la convergence uniforme. | Implique la convergence absolue en tout point. Exemples : régularité, étude asymptotique, comparaison série-intégrale. |
| **f) Approximation uniforme** |  |
| Approximation uniforme d'une fonction continue par morceaux sur un segment par des fonctions en escalier. | La démonstration n'est pas exigible. |
| Théorème de Weierstrass : toute fonction continue sur un segment $S$ et à valeurs dans $\mathbb{K}$ est limite uniforme sur $S$ de fonctions polynomiales à coefficients dans $\mathbb{K}$. | La démonstration n'est pas exigible.

 |

#### B - Séries entières

Coefficients réels ou complexes.

| Contenus | Capacités & Commentaires |
| --- | --- |
| **a) Généralités** |  |
| Série entière de la variable réelle, de la variable complexe. Lemme d'Abel : si $(a_n z_0^n)$ est bornée alors, pour tout $z \in \mathbb{C}$ tel que $ | z |
| Rayon de convergence $R = \sup \{ r \in \mathbb{R}^+ \mid (a_n r^n) \text{ est bornée} \}$ dans $[0, +\infty]$. | Intervalle ouvert de convergence. Disque ouvert de convergence. |
| La série $\sum a_n z^n$ converge absolument si $ | z |
| Somme et produit de Cauchy de deux séries entières. |  |
| **b) Continuité de la somme d'une série entière de la variable complexe** |  |
| Convergence normale d'une série entière sur tout disque fermé de centre $0$ contenu dans le disque ouvert de convergence. Continuité de la somme sur le disque ouvert de convergence. |  |
| **c) Régularité de la somme d'une série entière de la variable réelle** |  |
| Théorème d'Abel radial : si $\sum a_n x^n$ a pour rayon de convergence $R \in \mathbb{R}_+^*$ et si $\sum a_n R^n$ converge, alors $\sum_{n=0}^{+\infty} a_n x^n \underset{x \to R^-}{\longrightarrow} \sum_{n=0}^{+\infty} a_n R^n$. | La démonstration est hors programme. |
| La somme d'une série entière est de classe $\mathcal{C}^\infty$ sur l'intervalle ouvert de convergence et ses dérivées s'obtiennent par dérivation terme à terme. | Relation $R(\sum a_n x^n) = R(\sum n a_n x^n)$. |
| Expression des coefficients d'une série entière de rayon de convergence strictement positif à l'aide des dérivées en $0$ de sa somme. | Si $x \mapsto \sum_{n=0}^{+\infty} a_n x^n$ et $x \mapsto \sum_{n=0}^{+\infty} b_n x^n$ coïncident sur $]0, \alpha]$ avec $\alpha > 0$, alors $\forall n \in \mathbb{N}, a_n = b_n$. |
| **d) Fonctions développables en série entière, développements usuels** |  |
| Fonction développable en série entière sur le disque ouvert $D(0, R)$, sur $]-R, R[$. | Dans le cas réel, lien avec la série de Taylor. |
| Développement de $\exp(z)$ sur $\mathbb{C}$. Développement de $\frac{1}{1-z}$ sur ${z \in \mathbb{C}, | z |
| Développements usuels dans le domaine réel. | Connaître les DSE des fonctions exponentielle, hyperboliques, circulaires, $\arctan$, $x \mapsto \ln(1+x)$ et $x \mapsto (1+x)^\alpha$. Savoir développer une fonction en série entière à l'aide d'une équation différentielle linéaire.

 |

