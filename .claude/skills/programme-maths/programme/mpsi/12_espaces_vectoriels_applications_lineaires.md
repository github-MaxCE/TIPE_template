> Source : programme MPSI/MP2I, pdf `programme-mpsi-mp2i_mathematiques.pdf`, p. 22–26 (Deuxième semestre)

### S2 · Espaces vectoriels et applications linéaires

Objectifs : notions de base (indépendance linéaire) ; reconnaître les problèmes linéaires ; dimension (paramétrisation linéaire vs équations linéaires) ; notions de géométrie affine. K = R ou C. **Tout développement théorique sur la dimension infinie est hors programme.**

#### A — Espaces vectoriels

| Contenus | Capacités & Commentaires |
| --- | --- |
| **a) Espaces vectoriels** |  |
| Structure de K-ev. Produit fini d'ev. | Espaces Kⁿ, K[X], Mₙ,ₚ(K). |
| Ev des fonctions d'un ensemble dans un ev. | Espace K^Ω, cas particulier K^N. |
| Famille presque nulle de scalaires, combinaison linéaire d'une famille de vecteurs. | On commence par les familles finies. |
| **b) Sous-espaces vectoriels** |  |
| Définition, caractérisation. | Sous-espace nul, droite vectorielle, plan vectoriel de R³, Kₙ[X]. |
| Intersection d'une famille de sev. | Solutions d'un système linéaire homogène. |
| Sev engendré par une partie A. | Notations Vect(A), Vect(xᵢ)ᵢ∈I. Tout sev contenant A contient Vect(A). |
| **c) Familles de vecteurs** |  |
| Famille génératrice. Famille libre, liée. | Ajout d'un vecteur à une famille libre. Liberté d'une famille de polynômes de degrés distincts. |
| Base, coordonnées. | Bases canoniques de Kⁿ, Mₙ,ₚ(K), Kₙ[X], K[X]. Bases de polynômes à degrés échelonnés. |
| **d) Somme de deux sous-espaces** |  |
| Somme. Somme directe, caractérisation par l'intersection. | F + G directe si la décomposition est unique. |
| Sous-espaces supplémentaires. | Figures en dimension 2 et 3. |

#### B — Espaces de dimension finie

| Contenus | Capacités & Commentaires |
| --- | --- |
| **a) Existence de bases** |  |
| Dimension finie = famille génératrice finie. Théorèmes de la base extraite et de la base incomplète. | Existence de bases en dimension finie. |
| **b) Dimension** |  |
| Dans un espace engendré par n vecteurs, toute famille de n + 1 vecteurs est liée. Dimension. | dim Kⁿ, Kₙ[X], Mₙ,ₚ(K). Dimension de l'espace des solutions d'une équa. diff. linéaire homogène d'ordre 1, d'ordre 2 à coefficients constants, des suites vérifiant une récurrence linéaire homogène d'ordre 2 à coefficients constants. |
| Dimension n : bases = familles libres ou génératrices de n vecteurs. Dimension d'un produit fini. |  |
| Rang d'une famille finie de vecteurs. | Notation rg(x₁,…,xₙ). |
| **c) Sous-espaces et dimension** |  |
| Dimension d'un sev, cas d'égalité. Formule de Grassmann. |  |
| Existence d'un supplémentaire. Caractérisation dimensionnelle des supplémentaires. Base adaptée. |  |

#### C — Applications linéaires

| Contenus | Capacités & Commentaires |
| --- | --- |
| **a) Généralités** |  |
| Application linéaire. Combinaison linéaire, composition. Isomorphisme, réciproque. | Ev L(E,F). Bilinéarité de la composition. |
| Image directe/réciproque d'un sev. Image, noyau. | Caractérisation de l'injectivité. Si (xᵢ) engendre E, Im u = Vect(u(xᵢ)). |
| Application linéaire de rang fini. | Notation rg(u). rg(v∘u) ≤ min(rg u, rg v). Invariance du rang par composition par un isomorphisme. |
| **b) Endomorphismes** |  |
| Identité, homothéties. Anneau (L(E), +, ∘). | Notations id_E, vu, uᵏ. Non commutativité si dim E ≥ 2. |
| Projecteur, symétrie : définition géométrique, caractérisation par p² = p, s² = id. | Figures en dimension 2 et 3. |
| Automorphismes. Groupe linéaire. | Notation GL(E). uᵏ pour k ∈ Z si u ∈ GL(E). |
| **c) Détermination d'une application linéaire** |  |
| Base (eᵢ) de E, famille (fᵢ) de F : ∃! u ∈ L(E,F), u(eᵢ) = fᵢ. | Caractérisation de injectivité, surjectivité, bijectivité. |
| Ev isomorphes : caractérisation par la dimension. | |
| Entre ev de même dimension finie : injectivité ⇔ surjectivité ⇔ bijectivité. Endomorphisme inversible à gauche ou à droite est inversible. dim L(E,F). |  |
| E = E₁ ⊕ E₂, u₁ ∈ L(E₁,F), u₂ ∈ L(E₂,F) : ∃! u prolongeant u₁ et u₂. |  |
| **d) Théorème du rang** |  |
| Forme géométrique : S supplémentaire de Ker u, u induit un isomorphisme de S sur Im u. |  |
| Théorème du rang : dim E = n, n = dim Ker u + rg(u). |  |
| **e) Formes linéaires et hyperplans** |  |
| Forme linéaire. | Formes coordonnées dans une base. |
| Hyperplan = noyau d'une forme linéaire non nulle. H hyperplan, D droite non incluse : E = H ⊕ D. Réciproquement tout supplémentaire d'une droite est un hyperplan. | Équations d'un hyperplan en dimension finie. En dimension n, hyperplans = sev de dimension n − 1. |
| Comparaison de deux équations d'un même hyperplan. Intersection de m hyperplans de dimension ≥ n − m ; tout sev de dimension n − m est intersection de m hyperplans. | Système d'équations d'un sev ; droites de R², droites et plans de R³. L'étude de la **dualité** est hors programme. |

#### D — Sous-espaces affines d'un espace vectoriel

But : étendre la géométrie affine du lycée ; modéliser par u(x) = a. À illustrer par des figures.

| Contenus | Capacités & Commentaires |
| --- | --- |
| Présentation informelle de la structure affine : points et vecteurs. Translation. | B = A + u⃗ ⇔ AB⃗ = u⃗. |
| Sous-espace affine, direction. Hyperplan affine. Intersection de sous-espaces affines. | Sous-espaces affines de R² et R³. |
| Équation linéaire u(x) = a (u ∈ L(E,F), a ∈ F) : solutions vides ou sous-espace affine dirigé par Ker u. | Retour sur les systèmes linéaires, équa. diff. d'ordres 1 et 2, suites arithmético-géométriques, polynômes interpolateurs. |
