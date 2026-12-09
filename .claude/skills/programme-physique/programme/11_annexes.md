> Source : `programme_math_pc_mp.md`, lignes 664–689

## Annexes du Programme de Physique-Chimie

### Annexe 1 : Matériel (complétant la liste de MPSI)

* **Domaine optique :** Polariseur ; Interféromètre de Michelson motorisé ; Capteur photographique numérique ; Spectromètre à fibre optique.
* **Domaine électrique :** Oscilloscope numérique avec analyseur de spectre ; Carte d'acquisition dont l'API est publiée ; Microcontrôleur ; Émetteur et récepteur dans le domaine des ondes centimétriques.
* **Domaine de la chimie :** Calorimètre ; Électrode de référence ; Électrolyseur et électrodes.



### Annexe 2 : Outils mathématiques (complétant la liste de MPSI)

Seules les expressions des opérateurs en coordonnées cartésiennes sont exigibles (elles doivent être systématiquement rappelées en coordonnées cylindriques et sphériques, de même que les formules d'analyse vectorielle à l'exception de celle du laplacien vectoriel ci-dessous).

| Domaines | Notions et contenus | Capacités exigibles |
| --- | --- | --- |
| **1. Analyse vectorielle** | Gradient, Divergence, Rotationnel, Laplacien scalaire et vectoriel. Cas des champs proportionnels à $\exp(i\omega t - i\vec{k}\cdot\vec{r})$ ou $\exp(i\vec{k}\cdot\vec{r} - i\omega t)$. | Citer le lien entre gradient et différentielle ; utiliser le fait que $\overrightarrow{\text{grad}}\,f$ est perpendiculaire aux surfaces iso-$f$ et orienté vers les $f$ croissants. Citer et utiliser les théorèmes d'Ostrogradski et de Stokes. Définir le laplacien scalaire via divergence et gradient ($\Delta f = \text{div}(\overrightarrow{\text{grad}}\,f)$). Exprimer tous ces opérateurs en coordonnées cartésiennes. Utiliser la formule $\overrightarrow{\text{rot}}(\overrightarrow{\text{rot}}\,\vec{A}) = \overrightarrow{\text{grad}}(\text{div}\,\vec{A}) - \Delta\vec{A}$. Exprimer l'action des opérateurs d'analyse vectorielle sur une onde plane harmonique à l'aide du vecteur $\pm i\vec{k}$. |
| **2. Analyse de Fourier** | Décomposition d'une fonction périodique en série de Fourier. Synthèse spectrale d'un signal non périodique. | Utiliser un développement en série de Fourier fourni et un raisonnement par superposition. Citer et utiliser la relation en ordre de grandeur $\Delta f \cdot \Delta t \sim 1$ entre largeur spectrale et durée caractéristique d'un signal non périodique. |
| **3. Équations aux dérivées partielles** | Équations de Laplace, de diffusion, de d'Alembert, de Schrödinger. | Identifier une EDP connue, transposer une solution familière d'un domaine à un autre, obtenir des solutions de forme donnée par substitution, utiliser des conditions initiales et aux limites. |
| **4. Calcul différentiel** | Différentielle d'une fonction de plusieurs variables, dérivée partielle, théorème de Schwarz. | Connaître l'expression de la différentielle en fonction des dérivées partielles, identifier la valeur d'une dérivée partielle à partir de la différentielle, utiliser le théorème de Schwarz (admis).

 |

### Annexe 3 : Outils numériques (Python, complétant la MPSI)

* **Équation de diffusion à une dimension :** Mettre en œuvre une méthode des différences finies explicite pour résoudre l'équation de diffusion à une dimension en régime variable.
