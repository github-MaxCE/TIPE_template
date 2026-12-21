---
paths:
  - "index.html"
  - "app/**"
---

# Interface web : économie de tokens

- **Lis d'abord `app/README.md`** (carte fichier → rôle → fonctions → DOM), puis **un seul** fichier `app/js/NN_*.js` ou `app/css/app.css`. Ne lis jamais tout `app/` ni `index.html` en entier sans nécessité : utilise Grep pour localiser une fonction.
- `index.html` ne contient que le balisage et la liste ordonnée des `<script src>` ; ne l'ouvre que pour modifier le balisage (lis alors la plage de l'onglet concerné).
- Invariants : scripts classiques (pas de `type="module"`, pas d'`import`/`export`), portée globale partagée, ordre de chargement de `index.html` respecté, `boot()` en dernière ligne de `14_tutorial_boot.js`, compatibilité `file://`.
- Après modification : `python app/tests/smoke.py` doit tout afficher en PASS (détails dans `app/README.md`).
- Si une modification change un JSON (`tex/mcot.json`, `tex/dot.json`, `workspace.json`), mettre à jour `.claude/rules/schemas-json.md`.
