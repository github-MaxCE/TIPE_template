---
name: gen-exp-latex
description: "Rédige le contenu LaTeX d'une expérience existante (matériel, protocole, incertitudes, schéma). À utiliser pour compléter un journal d'expérience."
---

# Rédiger le LaTeX d'une expérience

1. Cherche l'expérience ciblée dans `experiencesIndex` de `workspace.json`, puis ouvre son `.tex` dans `experiences/`. Ne lis ni `index.html`, ni `tex/`.
2. Garde le squelette (`Objectif`, `Matériel et montage`, `Protocole`, `Mesures brutes`, `Observations`) :
   - conserve l'en-tête de commentaires `%` (id, date, statut, projet) et mets-le à jour si l'index a changé ;
   - `Matériel et montage` : liste `itemize` ;
   - `Protocole` : liste `enumerate` d'étapes reproductibles ;
   - ajoute `Incertitudes` avec les formules GUM adaptées (type A / type B, propagation), cohérente avec `uncertainty`, `varIndep`, `varDep` ;
   - si un schéma est utile, un `tikz` simple et propre.
3. N'écrase jamais `Mesures brutes` ni `Observations` s'ils contiennent déjà des valeurs. N'invente jamais de mesures.
4. Valide avec la skill `compile`.

Ne modifie pas `workspace.json` sauf demande explicite (l'interface garde l'index en mémoire).
