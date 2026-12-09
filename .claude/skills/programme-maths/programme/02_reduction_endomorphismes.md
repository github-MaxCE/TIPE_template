> Source : `programme_math_pc_mp.md`, lignes 77–131

### 2. Réduction des endomorphismes et des matrices carrées

Approches géométrique (sous-espaces stables, éléments propres) et algébrique (polynômes annulateurs). Les notions de première année s'étendent à un corps quelconque, mais toute cette section est traitée sous l'hypothèse que $\mathbb{K}$ est un sous-corps de $\mathbb{C}$.

| Contenus | Capacités & Commentaires |
| --- | --- |
| **a) Compléments d'algèbre linéaire** |  |
| Somme, somme directe d'une famille finie de sous-espaces vectoriels. | Projecteurs associés à une décomposition de $E$ en somme directe. |
| Si $F_1, \dots, F_p$ sont des sous-espaces de dimension finie, $\dim\left(\sum_{i=1}^p F_i\right) \le \sum_{i=1}^p \dim(F_i)$, avec égalité si et seulement si la somme est directe. | Base adaptée à une décomposition en somme directe. |
| Si $E_1, \dots, E_p$ sont des sous-espaces de $E$ tels que $E = \bigoplus_{i=1}^p E_i$ et si $u_i \in \mathcal{L}(E_i, F)$ pour tout $i$, alors il existe une et une seule $u \in \mathcal{L}(E, F)$ telle que $u_{\mid E_i} = u_i$ pour tout $i$. |  |
| Matrices définies par blocs. Opérations par blocs de tailles compatibles (combinaison linéaire, produit, transposition). | Interprétation géométrique des blocs. La démonstration concernant le produit par blocs n'est pas exigible. |
| Déterminant d'une matrice triangulaire par blocs. | Transvections par blocs. Invariance du déterminant. |
| **b) Éléments propres d'un endomorphisme, d'une matrice carrée** |  |
| Sous-espace stable par un endomorphisme. Endomorphisme induit. | En dimension finie, traduction matricielle. |
| Droite stable par un endomorphisme. Valeur propre, vecteur propre (non nul), sous-espace propre. Spectre d'un endomorphisme en dimension finie. | Équation aux éléments propres $u(x) = \lambda x$. La notion de valeur spectrale est hors programme. |
| La somme d'une famille finie de sous-espaces propres d'un endomorphisme est directe. | Toute famille de vecteurs propres associés à des valeurs propres distinctes est libre. |
| Le spectre d'un endomorphisme d'un espace de dimension finie $n$ est fini, et de cardinal au plus $n$. |  |
| Si deux endomorphismes $u$ et $v$ commutent, tout sous-espace propre de $u$ est stable par $v$. | Le noyau et l'image de $u$ sont stables par $v$. |
| Valeur propre, vecteur propre, sous-espace propre et spectre d'une matrice carrée. | Équation aux éléments propres $MX = \lambda X$. Deux matrices semblables ont même spectre. Si $\mathbb{K}$ est un sous-corps de $\mathbb{K}'$ et si $M \in \mathcal{M}_n(\mathbb{K})$, le spectre de $M$ dans $\mathbb{K}$ est contenu dans le spectre de $M$ dans $\mathbb{K}'$. |
| **c) Polynôme caractéristique** |  |
| Polynôme caractéristique d'une matrice carrée, d'un endomorphisme d'un espace vectoriel de dimension finie. | Par convention le polynôme caractéristique est unitaire. Notations $\chi_A, \chi_u$. Coefficients de degrés $0$ et $n-1$. Deux matrices semblables ont même polynôme caractéristique. |
| Les valeurs propres d'un endomorphisme d'un espace vectoriel de dimension finie sont les racines de son polynôme caractéristique. |  |
| Polynôme caractéristique d'une matrice triangulaire. Polynôme caractéristique d'un endomorphisme induit. |  |
| Multiplicité d'une valeur propre. La dimension du sous-espace propre associé à $\lambda$ est majorée par la multiplicité de $\lambda$. |  |
| **d) Endomorphismes et matrices carrées diagonalisables** |  |
| Un endomorphisme d'un espace vectoriel $E$ de dimension finie est dit diagonalisable s'il existe une base de $E$ dans laquelle sa matrice est diagonale. | Une telle base est constituée de vecteurs propres. Cas des projecteurs, des symétries. |
| Pour qu'un endomorphisme soit diagonalisable, il faut et il suffit que la somme de ses sous-espaces propres soit égale à $E$. | Caractérisation par la somme des dimensions des sous-espaces propres. |
| Une matrice carrée est dite diagonalisable si elle est semblable à une matrice diagonale. | Interprétation en termes d'endomorphisme. Dans les exercices pratiques, on se limite à $n = 2$ ou $n = 3$. |
| Cas d'un endomorphisme d'un espace de dimension $n$ admettant $n$ valeurs propres distinctes. | Traduction matricielle. |
| Pour qu'un endomorphisme $u$ soit diagonalisable, il faut et il suffit que $\chi_u$ soit scindé et que, pour toute valeur propre de $u$, la dimension de l'espace propre associé soit égale à sa multiplicité. | Traduction matricielle. Cas où $\chi_u$ est scindé à racines simples. |
| **e) Endomorphismes et matrices carrées trigonalisables** |  |
| Un endomorphisme d'un espace vectoriel $E$ de dimension finie est dit trigonalisable s'il existe une base de $E$ dans laquelle sa matrice est triangulaire. | Interprétation géométrique. |
| Une matrice carrée est dite trigonalisable si elle est semblable à une matrice triangulaire. | Interprétation en termes d'endomorphisme. La pratique de la trigonalisation n'est pas un objectif du programme. |
| Un endomorphisme est trigonalisable si et seulement si son polynôme caractéristique est scindé. | Traduction matricielle. Expression à l'aide des valeurs propres de la trace et du déterminant d'un endomorphisme trigonalisable, d'une matrice trigonalisable. |
| **f) Endomorphismes nilpotents, matrices nilpotentes** |  |
| Endomorphisme nilpotent d'un espace vectoriel $E$ de dimension finie, matrice nilpotente. |  |
| Un endomorphisme est nilpotent si et seulement s'il est trigonalisable avec pour seule valeur propre $0$. L'indice de nilpotence est majoré par la dimension de $E$. | Caractérisation des endomorphismes nilpotents et des matrices nilpotentes par le polynôme caractéristique. |
| **g) Polynômes d'un endomorphisme, d'une matrice carrée** |  |
| Pour $u \in \mathcal{L}(E)$, morphisme d'algèbres $P \mapsto P(u)$ de $\mathbb{K}[X]$ dans $\mathcal{L}(E)$. Le noyau de ce morphisme est l'idéal annulateur de $u$. Son image est la sous-algèbre commutative $\mathbb{K}[u]$ de $\mathcal{L}(E)$. | Traduction matricielle. |
| Polynôme minimal d'un endomorphisme d'un espace de dimension finie, d'une matrice carrée. | Le polynôme minimal est unitaire. Notations $\pi_u, \mu_u$. |
| Si $d$ est le degré du polynôme minimal de $u$, alors la famille $(u^k)_{0 \le k \le d-1}$ est une base de $\mathbb{K}[u]$. |  |
| Si $P$ annule $u$, toute valeur propre de $u$ est racine de $P$. Les racines de $\pi_u$ dans $\mathbb{K}$ sont les valeurs propres de $u$. | Si $u(x) = \lambda x$, alors $P(u)(x) = P(\lambda)x$. |
| **h) Lemme de décomposition des noyaux** |  |
| Si $P_1, \dots, P_r$ sont des éléments de $\mathbb{K}[X]$ deux à deux premiers entre eux de produit égal à $P$, alors : $\ker(P(u)) = \bigoplus_{i=1}^r \ker(P_i(u))$. |  |
| **i) Polynômes annulateurs et réduction** |  |
| Un endomorphisme est diagonalisable si et seulement s'il annule un polynôme simplement scindé, ou encore si et seulement si son polynôme minimal est simplement scindé. | Traduction matricielle. |
| Polynôme minimal d'un endomorphisme induit. Diagonalisabilité d'un endomorphisme induit par un endomorphisme diagonalisable. |  |
| Un endomorphisme est trigonalisable si et seulement s'il annule un polynôme scindé, ou encore si et seulement si son polynôme minimal est scindé. | Traduction matricielle. |
| **j) Théorème de Cayley-Hamilton et sous-espaces caractéristiques** |  |
| Théorème de Cayley-Hamilton. | La démonstration n'est pas exigible. |
| Sous-espaces caractéristiques d'un endomorphisme à polynôme caractéristique scindé ; $E$ est somme directe des sous-espaces caractéristiques de $u$. | Dimension d'un sous-espace caractéristique. |
| Traduction matricielle de cette décomposition : similitude à une matrice diagonale par blocs, chaque bloc diagonal étant triangulaire et à termes diagonaux égaux. | 

 |

