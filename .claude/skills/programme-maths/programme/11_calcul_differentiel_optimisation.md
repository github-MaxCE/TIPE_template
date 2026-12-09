> Source : `programme_math_pc_mp.md`, lignes 406–445

### 11. Calcul différentiel et optimisation

Fonctions définies sur un ouvert $\Omega$ d'un $\mathbb{R}$-evn $E$ de dimension finie et à valeurs dans un $\mathbb{R}$-evn $F$ de dimension finie.

| Contenus | Capacités & Commentaires |
| --- | --- |
| **a) Dérivée selon un vecteur, dérivées partielles** |  |
| Dérivée de $f$ au point $a$ selon le vecteur $v$. Dérivées partielles dans une base. | Notations $D_v f(a), D_v f$ et $\frac{\partial f}{\partial x_i}(a), \partial_i f(a)$. Identification entre $f(x)$ et $f(x_1, \dots, x_n)$ dans une base fixée. |
| **b) Différentielle** |  |
| Application différentiable au point $a$. Si $f$ est différentiable en $a$, alors $f$ est continue en $a$ et dérivable en $a$ selon tout vecteur. | Notation $o(h)$. DL à l'ordre 1. Pour $f = (f_1, \dots, f_p)$, $f$ est différentiable en $a$ ssi toutes les $f_i$ le sont. |
| Différentielle de $f$ en $a$ (application linéaire tangente à $f$ en $a$). Unicité et relation $\mathrm{d}f(a)\cdot v = D_v f(a)$. Application différentiable sur $\Omega$, différentielle $\mathrm{d}f$ sur $\Omega$. | Notations $\mathrm{d}f(a), \mathrm{d}f$. Cas particuliers : application constante, application linéaire. |
| Lien entre différentielle et dérivées partielles. Cas d'une variable ($\Omega \subset \mathbb{R}$) : $\mathrm{d}f(a)\cdot 1 = f'(a)$. | Matrice jacobienne de $f$ en $a$ (matrice de $\mathrm{d}f(a)$ dans les bases canoniques de $\mathbb{R}^n$ et $\mathbb{R}^m$). |
| Si $E$ est euclidien, gradient $\nabla f(a)$ d'une application numérique différentiable en $a$. Expression en base orthonormée. | Interprétation géométrique : si $\nabla f(a) \neq 0$, $\nabla f(a)$ est positivement colinéaire au vecteur unitaire selon lequel la dérivée de $f$ en $a$ est maximale. |
| **c) Opérations sur les applications différentiables** |  |
| Différentielle d'une combinaison linéaire, de $M(f_1, \dots, f_p)$ ($M$ multilinéaire). Règle de la chaîne : différentielle d'une composée. |  |
| Dérivée le long d'un arc : $(f \circ \gamma)'(t) = \mathrm{d}f(\gamma(t))\cdot \gamma'(t)$. Dérivées partielles d'une composée d'applications différentiables. | Interprétation géométrique en termes de tangentes. Cas particulier fondamental : $\gamma(t) = x + tv$. Dérivation de $t \mapsto f(x_1(t), \dots, x_n(t))$ et dérivées partielles de $(u_1, \dots, u_m) \mapsto f(x_1(u_1, \dots, u_m), \dots, x_n(u_1, \dots, u_m))$. |
| **d) Applications de classe $\mathcal{C}^1$** |  |
| Définition ($\mathrm{d}f$ continue sur $\Omega$). Caractérisation : $f$ est de classe $\mathcal{C}^1$ sur $\Omega$ ssi ses dérivées partielles relativement à une base de $E$ existent en tout point de $\Omega$ et sont continues sur $\Omega$. Opérations algébriques. | La démonstration de la caractérisation n'est pas exigible. |
| Pour $f$ de classe $\mathcal{C}^1$ de $\Omega$ dans $F$ et $\gamma$ de classe $\mathcal{C}^1$ de $[0, 1]$ dans $\Omega$ avec $\gamma(0) = a, \gamma(1) = b$ : $f(b) - f(a) = \int_0^1 \mathrm{d}f(\gamma(t))\cdot \gamma'(t)\,\mathrm{d}t$. | Cas particulier $\gamma(t) = a + tv$. |
| Si $\Omega$ est connexe par arcs, caractérisation des fonctions constantes sur $\Omega$. | Démonstration pour $\Omega$ convexe. |
| **e) Vecteurs tangents à une partie d'un espace normé de dimension finie** |  |
| Vecteur $v$ tangent à une partie $X \subset E$ en $x \in X$ : il existe $\varepsilon > 0$ et un arc $\gamma : ]-\varepsilon, \varepsilon[ \to X$ dérivable en $0$ tel que $\gamma(0) = x, \gamma'(0) = v$. | Notation $T_x X$. Exemples : sous-espace affine, sphère euclidienne, graphe d'une fonction sur un ouvert de $\mathbb{R}^2$. |
| Si $g$ est de classe $\mathcal{C}^1$ sur $\Omega$, $X = g^{-1}(\{0\})$, $x \in X$ et $\mathrm{d}g(x) \neq 0$, alors $T_x X = \ker(\mathrm{d}g(x))$. | La démonstration de cet énoncé et le théorème des fonctions implicites sont hors programme. Traduction en termes de gradient si $E$ est euclidien (ex. plan tangent à une surface de $\mathbb{R}^3$ définie par une équation). |
| **f) Optimisation : étude au premier ordre** |  |
| Point critique d'une application différentiable. Condition nécessaire d'existence d'un extremum local en un point intérieur. | Exemples de recherches d'extremums globaux. |
| Si la restriction de $f$ à $X \subset \Omega$ admet un extremum local en $x$ et si $f$ est différentiable en $x$, alors $\mathrm{d}f(x)$ s'annule en tout vecteur tangent à $X$ en $x$. |  |
| Théorème d'optimisation sous une contrainte : si $f, g$ sont de classe $\mathcal{C}^1$ sur $\Omega$, $X = g^{-1}(\{0\})$, $x \in X$, $\mathrm{d}g(x) \neq 0$ et si $f_{\mid X}$ admet un extremum local en $x$, alors $\mathrm{d}f(x)$ est colinéaire à $\mathrm{d}g(x)$. | Si $E$ est euclidien, traduction en termes de gradient. Exemples de recherches d'extremums sous contrainte. |
| **g) Applications de classe $\mathcal{C}^k$** |  |
| Dérivées partielles d'ordre $k$ sur un ouvert de $\mathbb{R}^n$. Application de classe $\mathcal{C}^k$ sur $\Omega \subset \mathbb{R}^n$. Théorème de Schwarz. Opérations algébriques et composition. | Notations $\frac{\partial^k f}{\partial x_{j_k}\dots\partial x_{j_1}}, \partial_{j_k}\dots\partial_{j_1} f, \partial_{j_1,\dots,j_k}^k f$. La notion de différentielle seconde est hors programme. Les démonstrations ne sont pas exigibles. Exemples simples d'EDP d'ordre 1 et 2. |
| **h) Optimisation : étude au second ordre** |  |
| Matrice hessienne $H_f(x)$ en un point d'une fonction de classe $\mathcal{C}^2$ sur un ouvert de $\mathbb{R}^n$, à valeurs réelles. Formule de Taylor-Young à l'ordre 2 : $f(x+h) \underset{h \to 0}{=} f(x) + \langle \nabla f(x), h \rangle + \frac{1}{2}\langle H_f(x)\cdot h, h \rangle + o(\|h\|^2) = f(x) + \nabla f(x)^\top h + \frac{1}{2}h^\top H_f(x)h + o(\|h\$. | La démonstration n'est pas exigible. |
| Si $f$ est de classe $\mathcal{C}^2$ sur un ouvert de $\mathbb{R}^n$ et admet un minimum local en $x$, alors $x$ est point critique de $f$ et $H_f(x) \in \mathcal{S}_n^+(\mathbb{R})$. | Adaptation au cas d'un maximum local. |
| Si $f$ est de classe $\mathcal{C}^2$ sur un ouvert de $\mathbb{R}^n$, si $x$ est point critique de $f$ et si $H_f(x) \in \mathcal{S}_n^{++}(\mathbb{R})$, alors $f$ atteint un minimum local strict en $x$. | Adaptation au cas d'un maximum local. Explicitation pour $n = 2$ (trace et déterminant).

 |

---

---

