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
- **L'interface recharge seule un JSON modifié hors d'elle** (quelques secondes après, une fois que l'élève a fini de saisir). Les saisies faites dans l'interface entre ta lecture et ton écriture sont perdues : relis toujours un JSON juste avant de le modifier, et modifie-le en une fois.
- N'invente jamais de mesures, de références ni de résultats. Le travail présenté doit rester celui de l'élève.

## Architecture
- `workspace.json` : titre, candidat, filière, visionneuse, index des expériences. Ce fichier, `tex/mcot.json`, `tex/dot.json` et les notes ne sont pas fournis par le modèle : l'interface les crée à la première ouverture du dossier. S'ils manquent quand tu en as besoin, crée-les d'après `.claude/rules/schemas-json.md`.
- `tex/` : sources LaTeX et données MCOT/DOT (plafonds : bibliographie 650 mots, problématique 50, objectifs 100). Les PDF sont compilés **à la racine**.
- La présentation n'existe pas tant que l'élève ne la demande pas (voir « Créer la présentation »).
- `tex/presentation.tex` : maître court (préambule, macros, titre, `\input` des sections). Pour modifier la présentation, lis le maître puis la seule section concernée.
- **Découpage** : aucune diapo dans le maître, hormis le titre. Dès qu'une section dépasse environ 150 lignes ou 4 diapos, scinde-la en fichiers `NN_slug.tex` (suffixe `b`, `c` pour intercaler sans renuméroter), ajoute les `\input` au maître avec un commentaire listant les diapos de chacun, puis recompile.
- `experiences/exp_XX_<slug>.tex` : journaux d'expérience (fragments sans préambule).
- `notes/` : quelques textes courts. `dossiers/<theme>/` : un dossier par travail plus long (montage, étude…). `figures/` : figures et données. `code/` : programmes (à joindre en annexe de la présentation).
- `.claude/rules/` : règles chargées selon les fichiers touchés. À lire avant : `schemas-json.md` (toute écriture JSON), `mcot_dot_blueprint.md` (MCOT/DOT), `tipe_blueprint.md` (structurer la présentation), `app-ui.md` (interface).

## Ranger le dossier
L'élève ne doit jamais être submergé de fichiers : c'est à toi de tenir le dossier rangé, sans qu'il ait à y penser.

| Contenu | Place |
|---|---|
| Ce qui reste à faire, échéances, questions ouvertes | `notes/feuille_de_route.txt`, **seul endroit** pour l'état du projet |
| Idées, retours des professeurs, journal | `notes/` : textes courts, 6 fichiers au plus |
| Document long, montage, étude | `dossiers/<theme>/` : sources et PDF côte à côte, `photos/`, `genere/` pour les sorties de scripts |
| Mesures et photos d'une expérience | `experiences/` |

- **Avant de créer un fichier**, cherche celui qui peut l'accueillir. Une explication ou un résumé se donne dans la conversation, pas dans un fichier, sauf demande.
- **Une information = un seul endroit** ; ailleurs, un renvoi.
- **Pas de `_v2`, `_final` ni de copie** : modifie le fichier, git garde les anciennes versions.
- **Pas de dossier pour un seul fichier**, ni de fichier hors de ces places. Brouillons et essais : hors du projet.
- **À la fin d'une tâche**, supprime tes fichiers temporaires et indique à l'élève le seul fichier à ouvrir, s'il y en a un.
- Si `notes/` dépasse 6 fichiers, ou si tu vois des doublons ou des documents périmés, propose une fois la skill `ranger`. Ne déplace ni ne supprime les fichiers de l'élève sans son accord.

## Créer la présentation
Aucun squelette n'est fourni. **La structure par défaut vient uniquement de `.claude/rules/tipe_blueprint.md`** (analyse des présentations publiées sur cpge-paradise) : ne la calque sur aucune autre présentation et n'y ajoute pas tes préférences.
1. Lis ce fichier et `.claude/methodologie_tipe.md` (« Étape 2 : support de présentation »).
2. Propose un plan diapo par diapo à partir du **gabarit médian (§4)** et des volumes (§1), rempli avec ce que l'élève a réellement fait. Une phase qu'il n'a pas (expérience, simulation) est retirée, jamais inventée.
3. **L'élève décide** : il peut changer l'ordre, les sections, le nombre de diapos, le style ou l'outil. Signale ce qui s'écarte du gabarit, puis suis son choix. Seules les contraintes officielles du guide restent obligatoires ; préviens-le s'il en enfreint une.
4. Après son accord, crée les fichiers (par défaut en Beamer : `tex/presentation.tex` et un `tex/presentation/NN_slug.tex` par section), puis compile.

## Validation LaTeX
Après toute modification de `tex/presentation*` ou d'une expérience (jamais `mcot.tex` / `dot.tex`) : `latexmk -pdf -interaction=nonstopmode <fichier.tex>` depuis la racine, sans `-cd` ; corrige jusqu'au succès ; nettoie avec `latexmk -c` (jamais `-C`). Détails : `.claude/skills/compile/SKILL.md`.

## Partager les améliorations
Quand l'élève a obtenu un changement **utile à d'autres** dans les outils (interface, règles, skills, guide, ces consignes), et qu'il fonctionne, propose en une phrase de le partager avec le dépôt modèle (skill `contribute`). C'est facultatif : propose une seule fois par amélioration, n'insiste pas, et ne partage jamais le contenu du TIPE. Si les consignes du projet prévoient leur propre procédure de publication, suis-la.

## Journal de bord
À la fin de chaque séance où l'élève a avancé, ajoute une ligne datée à `notes/journal_de_bord.md` (crée-le s'il n'existe pas) : ce que l'élève a fait, décidé ou mesuré, puis ce que l'agent a fait (expliquer, relire, mettre en forme, coder…). C'est un aide-mémoire privé de l'élève : n'en reprends jamais le contenu dans la MCOT, le DOT, la présentation ni aucun document rendu.

## Procédures (skills)
Fichiers `.claude/skills/<nom>/SKILL.md`. Si ton outil ne les charge pas seul, lis le fichier avant d'effectuer la tâche.
- `compile` : compiler un `.tex`.
- `exp` : créer une expérience.
- `gen-exp-latex` : rédiger le LaTeX d'une expérience.
- `mcot-check` : contrôler MCOT et DOT.
- `source` : ajouter une référence.
- `ranger` : ranger le dossier (doublons, fichiers périmés, notes en désordre).
- `contribute` : partager une amélioration d'outil (pull request ou zip).
- `programme-maths`, `programme-physique` : programmes officiels.
