> Source : `programme_math_pc_mp.md`, lignes 306–338

### 8. Intégration sur un intervalle quelconque

Fonctions à valeurs dans $\mathbb{K}$ ($\mathbb{R}$ ou $\mathbb{C}$). On évite tout excès de rigueur dans la rédaction (dans les calculs d'IPP ou de changement de variable, on n'impose pas de rappeler les hypothèses de régularité ; pour la convergence dominée, l'intégration terme à terme ou les intégrales à paramètre, on vérifie les hypothèses cruciales sans insister sur la continuité par morceaux en la variable d'intégration).

| Contenus | Capacités & Commentaires |
| --- | --- |
| **a) Intégrales généralisées sur $[a, +\infty[$** |  |
| Pour $f$ continue par morceaux de $[a, +\infty[$ dans $\mathbb{K}$, $\int_a^{+\infty} f$ est dite convergente si $x \mapsto \int_a^x f$ a une limite finie en $+\infty$. | Notations $\int_a^{+\infty} f, \int_a^{+\infty} f(t)\,\mathrm{d}t$. Intégrale convergente en $+\infty$. Dérivation de $x \mapsto \int_x^{+\infty} f$ si $f$ est continue. |
| Si $f$ est continue par morceaux sur $[a, +\infty[$ et à valeurs positives, $\int_a^{+\infty} f$ converge ssi $x \mapsto \int_a^x f$ est majorée. Si $0 \le f \le g$, la convergence de $\int_a^{+\infty} g$ implique celle de $\int_a^{+\infty} f$. | Écriture $\int_a^{+\infty} f = +\infty$ en cas de divergence. |
| Nature de l'intégrale de Riemann $\int_1^{+\infty} \frac{1}{t^\alpha}\,\mathrm{d}t$ ($\alpha \in \mathbb{R}$) et de $\int_0^{+\infty} e^{-at}\,\mathrm{d}t$ ($a \in \mathbb{R}$). |  |
| **b) Intégrabilité sur $[a, +\infty[$** |  |
| Une fonction $f$ est dite intégrable sur $[a, +\infty[$ si elle est continue par morceaux et si $\int_a^{+\infty} | f |
| Théorème de comparaison : si $f(x) \underset{x \to +\infty}{=} O(g(x))$ (notamment $o(g(x))$), l'intégrabilité de $g$ implique celle de $f$ ; si $f(x) \underset{x \to +\infty}{\sim} g(x)$, l'intégrabilité de $g$ équivaut à celle de $f$. |  |
| **c) Intégrales généralisées sur un intervalle quelconque** |  |
| Intégrale généralisée sur un intervalle semi-ouvert ou ouvert de $\mathbb{R}$. Propriétés : linéarité, positivité, croissance, relation de Chasles. | Intégrale convergente en $b$, en $a$. Pour $f \ge 0$, un calcul aboutissant à un résultat fini vaut preuve de convergence. |
| Intégration par parties sur un intervalle quelconque : $\int_a^b f(t)g'(t)\,\mathrm{d}t = [fg]_a^b - \int_a^b f'(t)g(t)\,\mathrm{d}t$. | L'existence des limites du produit $fg$ aux bornes assure que les intégrales de $fg'$ et de $f'g$ sont de même nature. |
| Changement de variable : pour $f$ continue sur $]a, b[$ et $\varphi : ]\alpha, \beta[ \to ]a, b[$ bijective, strictement croissante et de classe $\mathcal{C}^1$, $\int_a^b f(t)\,\mathrm{d}t$ et $\int_\alpha^\beta f(\varphi(u))\varphi'(u)\,\mathrm{d}u$ sont de même nature et égales en cas de convergence. | Adaptation au cas où $\varphi$ est strictement décroissante. On applique ce résultat sans justification dans des cas de changements de variable usuels. |
| **d) Intégrales absolument convergentes et fonctions intégrables** |  |
| Intégrale absolument convergente. La convergence absolue implique la convergence. Fonction intégrable sur $I$. Espace $L^1(I, \mathbb{K})$ des fonctions intégrables de $I$ dans $\mathbb{K}$. Inégalité triangulaire. | Notation $\int_I f$. Si $f$ est continue et intégrable sur $I$, à valeurs dans $\mathbb{R}^+$ et si $\int_I f = 0$, alors $f$ est identiquement nulle. |
| Adaptation du théorème de comparaison en une borne quelconque. Nature de l'intégrale de Riemann $\int_a^b \frac{1}{ | x-a |
| **e) Intégration des relations de comparaison** |  |
| Intégration des relations de comparaison pour les intégrales partielles ou les restes : domination, négligeabilité, équivalence. | La fonction de référence est réelle de signe constant. |
| **f) Convergence dominée** |  |
| Théorème de convergence dominée : soit $(f_n)$ une suite de fonctions continues par morceaux de $I$ dans $\mathbb{K}$ convergeant simplement sur $I$ vers $f$ continue par morceaux et telle qu'il existe $\varphi$ positive intégrable sur $I$ vérifiant $ | f_n |
| **g) Intégration terme à terme** |  |
| Si $(f_n)$ est une suite de fonctions continues par morceaux et intégrables sur $I$, à valeurs dans $\mathbb{R}^+$, telle que $\sum f_n$ converge simplement et que sa somme soit continue par morceaux sur $I$, alors dans $[0, +\infty]$ : $\int_I \left(\sum_{n=0}^{+\infty} f_n(t)\right)\,\mathrm{d}t = \sum_{n=0}^{+\infty} \int_I f_n(t)\,\mathrm{d}t$. | La démonstration est hors programme. En particulier, l'intégrabilité de $\sum_{n=0}^{+\infty} f_n$ sur $I$ équivaut à $\sum_{n=0}^{+\infty} \int_I f_n(t)\,\mathrm{d}t < +\infty$. |
| Si $(f_n)$ est à valeurs dans $\mathbb{K}$, continue par morceaux et intégrable sur $I$, telle que $\sum f_n$ converge simplement vers une somme continue par morceaux sur $I$ et telle que $\sum_{n=0}^{+\infty} \int_I | f_n(t) |
| **h) Régularité d'une fonction définie par une intégrale à paramètre** |  |
| Continuité de $x \mapsto \int_I f(x, t)\,\mathrm{d}t$ pour $f : A \times I \to \mathbb{K}$ ($A$ partie d'un evn de dimension finie, $I$ intervalle de $\mathbb{R}$) sous hypothèse de continuité de $f(\cdot, t)$, continuité par morceaux de $f(x, \cdot)$ et domination $ | f(x, \cdot) |
| Dérivabilité ($\mathcal{C}^1$) de $g : x \mapsto \int_I f(x, t)\,\mathrm{d}t$ sur un intervalle $A$ de $\mathbb{R}$ sous hypothèse que $f(\cdot, t)$ est $\mathcal{C}^1$ sur $A$, $f(x, \cdot)$ est intégrable sur $I$, $\frac{\partial f}{\partial x}(x, \cdot)$ est continue par morceaux sur $I$ et dominée par $\varphi$ intégrable sur $I$ : $g'(x) = \int_I \frac{\partial f}{\partial x}(x, t)\,\mathrm{d}t$. | Extension à la classe $\mathcal{C}^k$ sous hypothèse de domination de $\frac{\partial^k f}{\partial x^k}(x, t)$ et d'intégrabilité des $\frac{\partial^j f}{\partial x^j}(x, \cdot)$ pour $0 \le j \le k-1$.

 |

