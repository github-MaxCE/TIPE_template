---
paths:
  - "index.html"
  - "app/js/04_mcot.js"
  - "app/js/05_tex.js"
  - "app/js/06_dot.js"
  - "tex/mcot.json"
  - "tex/dot.json"
---

# Standard SCEI MCOT / DOT : spécification de référence

Avant toute modification des onglets MCOT/DOT de `index.html`, de `tex/mcot.json` ou de `tex/dot.json`, **lis `.claude/rules/mcot_dot_blueprint.md`** (~3k tokens ; il se charge seul quand tu ouvres `app/js/02_fs.js`, `04_mcot.js`, `05_tex.js` ou `06_dot.js`, mais pas pour les JSON ni `index.html`) :
- §A/§B : structure observée (corpus de 70 MCOT, 50 DOT) ;
- §C : thèmes SCEI, catégories de jalons, formats de références ;
- §D : schéma JSON cible, validation, export, migration.

Règles bloquantes (officielles, `.claude/methodologie_tipe.md` « MCOT » et « DOT ») :
- positionnement : 1 à 3 thèmes `DISCIPLINE (Sous-domaine)`, ordonnés ; mots-clés : exactement 5 FR + 5 EN appariés ;
- bibliographie commentée ≤ 650 mots avec renvois `[n]` ; problématique ≤ 50 ; objectifs ≤ 100 ; références 2 à 10, numérotées comme dans la bibliographie, sans contacts ;
- DOT : 4 à 8 jalons datés, ≤ 50 mots chacun, factuels ; ni plan, ni résultats, ni interprétations.

`dotMilestones` est une planification interne : jamais exportée comme DOT SCEI (seul `dotScei` va dans `dot.tex`).
La section D est implémentée dans l'interface. Schéma en vigueur : `schemas-json.md`.
