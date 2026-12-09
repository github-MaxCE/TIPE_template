# Instructions pour l'agent : workspace TIPE

Ce dossier aide un élève de CPGE à mener son TIPE. Ces consignes valent pour tout agent de code ou assistant.

## Références permanentes
- **`.claude/methodologie_tipe.md`** : étapes SCEI, MCOT, DOT, présentation, évaluation. À consulter dès qu'il s'agit du TIPE ; ne suppose pas une consigne, vérifie-la.
- **`.claude/THEME.md`** : thème de l'année et calendrier. **Seul fichier qui contient des informations propres à l'année** : n'écris jamais le thème ni les dates ailleurs.
- **Programme** : `.claude/skills/programme-maths/` et `.claude/skills/programme-physique/` (voir leur `SKILL.md`). Pour savoir si une notion est au programme, lis uniquement le chapitre concerné ou cherche par mot-clé ; ne réponds pas de mémoire.

## Règle d'or d'économie de tokens
- **Ne lis jamais `index.html` ni `app/`**, sauf demande de modification de l'interface. Dans ce cas : `app/README.md` (carte), puis uniquement le fichier concerné.
- Pour les données du TIPE, ouvre seulement le JSON ou le `.tex` utile à la tâche.

## Répartition des rôles
| Domaine | Responsable | Source de vérité | Sortie |
|---|---|---|---|
| MCOT | interface `index.html` (l'agent relit ou corrige le JSON sur demande) | `tex/mcot.json` | `tex/mcot.tex` |
| DOT (`dotScei` exporté, `dotMilestones` planning interne) | interface | `tex/dot.json` | `tex/dot.tex` |
| Expériences | agent (+ interface pour l'index) | `workspace.json` (`experiencesIndex`), `experiences/*.tex` | |
| Présentation | agent | `tex/presentation.tex`, `tex/presentation/NN_*.tex` | `presentation.pdf` à la racine |
| Configuration | interface | `workspace.json` | |

Règles absolues :
- **`tex/mcot.tex` et `tex/dot.tex` sont générés uniquement par l'interface.** Ne les crée, n'édite ni ne régénère jamais ; tu peux les compiler pour contrôle.
- **L'interface ne recharge pas les fichiers toute seule** : après avoir modifié un JSON, demande à l'élève de rouvrir le workspace (bouton « Changer »). D'ici là elle refuse d'écraser le fichier, et les saisies faites entre-temps dans ce fichier sont perdues. Relis toujours un JSON avant de le modifier.
- N'invente jamais de mesures, de références ni de résultats. Le travail présenté doit rester celui de l'élève.

## Architecture
- `workspace.json` : titre, candidat, filière, visionneuse, index des expériences.
- `tex/` : sources LaTeX et données MCOT/DOT (plafonds : bibliographie 650 mots, problématique 50, objectifs 100). Les PDF sont compilés **à la racine**.
- La présentation n'existe pas tant que l'élève ne la demande pas (voir « Créer la présentation »).
- `tex/presentation.tex` : maître court (préambule, macros, titre, `\input` des sections). Pour modifier la présentation, lis le maître puis la seule section concernée.
- **Découpage** : aucune diapo dans le maître, hormis le titre. Dès qu'une section dépasse environ 150 lignes ou 4 diapos, scinde-la en fichiers `NN_slug.tex` (suffixe `b`, `c` pour intercaler sans renuméroter), ajoute les `\input` au maître avec un commentaire listant les diapos de chacun, puis recompile.
- `experiences/exp_XX_<slug>.tex` : journaux d'expérience (fragments sans préambule).
- `notes/` : notes en texte brut (présentation, retours des professeurs). `figures/` : figures et données. `code/` : programmes (à joindre en annexe de la présentation).
- `.claude/rules/` : règles chargées selon les fichiers touchés. À lire avant : `schemas-json.md` (toute écriture JSON), `mcot_dot_blueprint.md` (MCOT/DOT), `tipe_blueprint.md` (structurer la présentation), `app-ui.md` (interface).

## Créer la présentation
Aucun squelette n'est fourni : construis-la selon le sujet et le travail réel de l'élève.
1. Lis `.claude/methodologie_tipe.md` (« Étape 2 : support de présentation ») et `.claude/rules/tipe_blueprint.md` (arc et volumes observés : des repères, pas un plan imposé).
2. Propose à l'élève un plan diapo par diapo, à partir de ce qu'il a réellement fait ; attends son accord. Une partie qu'il n'a pas (expérience, simulation) n'a pas de section.
3. Crée `tex/presentation.tex` (Beamer `aspectratio=43`, numéros de diapositives, numéro de candidat sur la première, pas de nom de lycée) et un fichier `tex/presentation/NN_slug.tex` par section retenue.
4. S'il y a des programmes, ajoute leurs listings en annexe après la conclusion.
5. Compile.

## Validation LaTeX
Après toute modification de `tex/presentation*` ou d'une expérience (jamais `mcot.tex` / `dot.tex`) : `latexmk -pdf -interaction=nonstopmode <fichier.tex>` depuis la racine, sans `-cd` ; corrige jusqu'au succès ; nettoie avec `latexmk -c` (jamais `-C`). Détails : `.claude/skills/compile/SKILL.md`.

## Procédures (skills)
Fichiers `.claude/skills/<nom>/SKILL.md`. Si ton outil ne les charge pas seul, lis le fichier avant d'effectuer la tâche.
- `compile` : compiler un `.tex`.
- `exp` : créer une expérience.
- `gen-exp-latex` : rédiger le LaTeX d'une expérience.
- `mcot-check` : contrôler MCOT et DOT.
- `source` : ajouter une référence.
- `programme-maths`, `programme-physique` : programmes officiels.
