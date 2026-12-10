# TIPE template

Un espace de travail pour mener son TIPE en CPGE, avec une interface locale et des consignes pour les agents d'IA. Pensé pour la filière MP.

## Contenu
| Élément | Rôle |
|---|---|
| `index.html` + `app/` | interface locale : sujet, MCOT, DOT, expériences, visionneuse PDF, calendrier SCEI |
| `AGENTS.md` (+ `CLAUDE.md`, `GEMINI.md`) | consignes pour les agents |
| `.claude/THEME.md` | thème et dates de l'année |
| `.claude/methodologie_tipe.md` | guide du TIPE |
| `.claude/rules/` | schémas JSON, repères MCOT/DOT et présentation |
| `.claude/skills/` | procédures (compiler, expérience, contrôle MCOT, source) et programmes de maths et physique-chimie |
| `tex/` | MCOT et DOT ; la présentation y est créée par l'agent à votre demande |
| `experiences/`, `notes/`, `figures/`, `code/` | vos travaux |

## Démarrer
1. Copiez ce dossier (un dossier par TIPE).
2. Vérifiez que `.claude/THEME.md` correspond à votre année.
3. Ouvrez `index.html` dans Chrome, Chromium ou Edge (Firefox et Safari ne gèrent pas la File System Access API), puis choisissez ce dossier.
4. Pour compiler la présentation : une distribution LaTeX avec `latexmk`, depuis la racine : `latexmk -pdf tex/presentation.tex`.
5. Avec un agent : lancez Claude Code, Gemini CLI ou un autre agent à la racine. Pour un agent qui ne lit pas `AGENTS.md`, indiquez-lui ce fichier.

## Vous avez déjà un dossier TIPE ?
Ouvrez votre agent dans ce dossier et collez-lui le texte suivant. Votre dossier devient un clone local de ce dépôt, que vous pouvez mettre à jour avec `git pull`. Rien n'est envoyé en ligne.

```text
Turn my TIPE folder (this one) into a local clone of https://github.com/github-MaxCE/TIPE_template, so I can pull updates directly into it. Nothing is ever pushed.

1. Back up the folder, then explore it. Don't assume any file exists. Show me your plan and wait for my approval.
2. Set up git here on top of origin/main without overwriting my files (e.g. git init -b main, add the remote, fetch, git reset origin/main), then restore the template files I don't have. Disable pushing: git remote set-url --push origin DISABLED.
3. Fit my content into the template's structure. Update CLAUDE.md and any other file as needed, keeping my own instructions and content. Put long topic details in notes/.
4. Commit locally, and check nothing is missing compared with the backup.
5. Add to CLAUDE.md: "To update: commit my changes, then git pull. On conflicts, keep my content and take the template's tool changes. Never push."
```

## Changer d'année
**Thème, année, dates et idées de sujets** : `.claude/THEME.md` seulement. L'interface lit son en-tête à l'ouverture du dossier.

**Règles SCEI** (plafonds de mots, formats, thèmes de positionnement, coefficients) : elles changent rarement, mais sont répétées à plusieurs endroits. Vérifiez la notice de l'année et, si une règle a changé, corrigez :
- `.claude/methodologie_tipe.md` ;
- `.claude/rules/standard-scei-mcot-dot.md` et `mcot_dot_blueprint.md` ;
- `.claude/skills/mcot-check/SKILL.md` et `source/SKILL.md` ;
- `app/js/01_model.js` (`LIMITS`, `SCEI_THEMES`, `REF_FORMATS`), `12_calendar.js` (`CAL_STEPS`, `CAL_INFO`), `14_tutorial_boot.js`.

**Programmes** : si le programme officiel change, mettez à jour `.claude/skills/programme-*`.

## Avertissement
Les résumés de consignes et les statistiques ne remplacent pas les textes officiels (SCEI, BO). Les fichiers de programme reprennent les programmes publiés au Bulletin officiel. Les agents aident à travailler, mais le TIPE doit rester votre travail.

## Contribuer
Vous avez amélioré un outil ? Demandez à votre agent de le partager (skill `contribute`) : il prépare une pull request, ou, sans compte GitHub, un fichier zip à envoyer à la personne qui vous a partagé ce dépôt.

## Licence
MIT (voir `LICENSE`). Elle couvre le code, les consignes et les gabarits de ce dépôt. Les programmes officiels reproduits dans `.claude/skills/programme-*/programme/` proviennent du Bulletin officiel et restent soumis aux conditions de leurs auteurs.
