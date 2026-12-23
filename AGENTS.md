# Instructions pour l'agent : workspace TIPE

Ce dossier aide un élève de CPGE à mener son TIPE. Ces consignes valent pour tout agent de code ou assistant.

## Références permanentes
- **`.claude/methodologie_tipe.md`** : étapes SCEI, MCOT, DOT, présentation, évaluation. À consulter dès qu'il s'agit du TIPE ; ne suppose pas une consigne, vérifie-la.
- **`.claude/THEME.md`** : thème de l'année et calendrier. **Seul fichier qui contient des informations propres à l'année** : n'écris jamais le thème ni les dates ailleurs.
- **Programme** : `.claude/skills/programme-maths/` et `.claude/skills/programme-physique/` (voir leur `SKILL.md`). Pour savoir si une notion est au programme, lis uniquement le chapitre concerné ou cherche par mot-clé ; ne réponds pas de mémoire.

## Règle d'or d'économie de tokens
- **Ne lis jamais `index.html` ni `app/`**, sauf demande de modification de l'interface. Dans ce cas : `app/README.md` (carte), puis uniquement le fichier concerné.
- Pour les données du TIPE, ouvre seulement le JSON ou le `.tex` utile à la tâche.

## Début de séance
Une nouvelle conversation ne sait rien des précédentes : la mémoire du projet est dans ces fichiers.
1. Avant de répondre à la première demande sur le TIPE, lis `notes/feuille_de_route.txt` et les 5 dernières lignes de `notes/journal_de_bord.md`. Dans le cloud, commence par la synchronisation (« Session dans le cloud »).
2. Si l'élève demande où il en est, ou ouvre la séance sans demande précise, réponds en 3 lignes au plus : où on en est, prochaine échéance (`THEME.md`), prochaine action.
3. Si la feuille de route manque, crée-la à partir de ce que tu constates dans le dossier et de ses réponses : « Fait », « À faire », « Questions ouvertes », sans recopier les dates de `THEME.md`. Mets-la à jour à chaque fin de tâche.

## Répartition des rôles
| Domaine | Responsable | Source de vérité | Sortie |
|---|---|---|---|
| MCOT | interface `index.html`, ou l'agent sur demande (il modifie le JSON) | `tex/mcot.json` | `tex/mcot.tex` |
| DOT (`dotScei` exporté, `dotMilestones` planning interne) | interface, ou l'agent sur demande | `tex/dot.json` | `tex/dot.tex` |
| Expériences | agent (+ interface pour l'index) | `workspace.json` (`experiencesIndex`), `experiences/*.tex` | |
| Présentation | agent | `tex/presentation.tex`, `tex/presentation/NN_*.tex` | `presentation.pdf` à la racine |
| Configuration | interface | `workspace.json` | |

Règles absolues :
- **`tex/mcot.tex` et `tex/dot.tex` sont générés, jamais écrits à la main** : par l'interface, ou par `python app/export_tex.py`, qui lance le même générateur sans l'ouvrir et liste les règles SCEI non respectées. Pour les corriger, modifie le JSON puis relance l'export ; tu peux ensuite les compiler.
- **L'interface recharge seule un JSON modifié hors d'elle** (quelques secondes après, une fois que l'élève a fini de saisir). Les saisies faites dans l'interface entre ta lecture et ton écriture sont perdues : relis toujours un JSON juste avant de le modifier, et modifie-le en une fois.
- N'invente jamais de mesures, de références ni de résultats. Le travail présenté doit rester celui de l'élève.

## Architecture
- `workspace.json` : titre, candidat, filière, visionneuse, index des expériences. Ce fichier, `tex/mcot.json`, `tex/dot.json` et les notes ne sont pas fournis par le modèle : l'interface les crée à la première ouverture du dossier. S'ils manquent quand tu en as besoin : `python app/export_tex.py --init` (à défaut, d'après `.claude/rules/schemas-json.md`).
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
| PDF prêts à rendre (`presentation.pdf`, `mcot.pdf`, `dot.pdf`) | `rendus/` : dernière version seulement |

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

## Git : à qui est le dépôt
- **Le modèle `github-MaxCE/TIPE_template` n'appartient pas à l'élève : n'y pousse jamais.** Seule exception : son mainteneur, si le `CLAUDE.md` du projet le dit. Pour proposer une amélioration, passe par la skill `contribute` (copie séparée, sans contenu du TIPE).
- Avant chaque `git push` depuis ce dossier, vérifie la destination avec `git remote get-url --push origin`. Ne pousse que vers un dépôt **de l'élève** et **privé** (`gh api repos/<compte>/<depot> --jq .private` doit donner `true`). Si c'est le modèle, un dépôt public ou un dépôt dont tu doutes, ne pousse pas et explique pourquoi. `DISABLED` signifie que le dossier reste sur l'ordinateur : c'est normal, ne le change pas sans demande.
- Jamais de `--force`.

## Session dans le cloud (tablette, téléphone, navigateur)
Tu y es si la variable `CLAUDE_CODE_REMOTE` vaut `true`. L'élève ne voit que la conversation : ni le dossier, ni l'interface.
- **Synchronise au début, et de nouveau quand l'élève revient dans une ancienne conversation** (une autre séance a pu avancer entre-temps), avant toute modification :
  1. committe ce qui traîne ; si `git rev-parse --is-shallow-repository` répond `true`, `git fetch --unshallow origin` ;
  2. `git fetch origin '+refs/heads/*:refs/remotes/origin/*'`, puis `git merge --no-edit origin/main` ;
  3. `git branch -r --no-merged origin/main` : une branche `claude/…` autre que la tienne contient du travail d'une séance passée, jamais fusionné. Dis à l'élève ce qu'elle contient (`git log --oneline origin/main..<branche>`) et propose de le récupérer ; ne le fusionne pas sans son accord, une autre séance est peut-être en cours.
- **Ce qui n'est pas poussé peut être perdu.** À la fin de chaque tâche : committe, pousse, et fusionne dans `main` si l'élève l'a autorisé (dans `CLAUDE.md` ou la conversation) ; sinon, propose-le. En cas de conflit, montre-lui les deux versions s'il s'agit de son texte ou de ses mesures.
- **Montre le résultat dans la conversation** : envoie le PDF compilé et cite les passages modifiés. Les PDF de la racine sont ignorés par git : quand une version est bonne à garder ou à déposer, copie-la dans `rendus/` et committe-la (pas à chaque compilation). Pour la présentation, vérifie alors les contraintes de `.claude/methodologie_tipe.md`, dont le poids maximal du fichier. Ne lui demande jamais d'ouvrir `index.html` ni de lancer une commande.
- **MCOT et DOT** : recueille ses réponses en quelques questions, une rubrique à la fois, écris le JSON, lance `python app/export_tex.py`, compile, envoie le PDF. Les idées et le texte restent les siens. Pour la saisie sur SCEI, donne chaque rubrique en texte brut, dans un bloc séparé facile à copier, telle qu'elle est dans le JSON.
- **Expérience** : suis « Séance guidée » dans la skill `exp`.
- **LaTeX absent** : la skill `compile` l'installe.
- **Une seule séance active à la fois** : `workspace.json` se fusionne mal. Quand le sujet change ou que la conversation devient longue, propose d'enregistrer puis d'ouvrir une nouvelle séance : elle consomme moins et reprend où vous en êtes.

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
- `mettre-a-jour` : récupérer la dernière version du modèle.
- `ranger` : ranger le dossier (doublons, fichiers périmés, notes en désordre).
- `contribute` : partager une amélioration d'outil (pull request ou zip).
- `programme-maths`, `programme-physique` : programmes officiels.
