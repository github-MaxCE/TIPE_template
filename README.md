# Mon TIPE avec Claude

Un dossier prêt à l'emploi pour mener son TIPE en CPGE (pensé pour la filière MP), avec deux outils :

- **une interface** à ouvrir dans le navigateur, pour remplir sa MCOT et son DOT, tenir le journal de ses expériences et suivre le calendrier SCEI ;
- **Claude**, qui connaît déjà les consignes officielles du TIPE, les programmes de maths et de physique-chimie, et la façon dont ce dossier est rangé.

Pas besoin de savoir programmer ni d'utiliser un terminal.

---

## 1. Récupérer le dossier

1. Téléchargez le dossier : sur la page GitHub, bouton vert **Code**, puis **Download ZIP** (ou utilisez le zip qu'on vous a envoyé).
2. Décompressez-le et rangez-le où vous voulez, par exemple dans `Documents`, puis renommez-le `TIPE`.

Un dossier = un TIPE. Gardez-le au même endroit toute l'année.

## 2. Ouvrir le dossier avec Claude

1. Installez l'application **Claude** pour ordinateur (Windows ou Mac) depuis [claude.ai/download](https://claude.ai/download) et connectez-vous.
2. Passez dans l'onglet **Code** de l'application, puis choisissez votre dossier `TIPE`.
3. Parlez-lui normalement, en français. Claude lit tout seul les consignes du dossier.

Pour commencer, essayez par exemple :

> Explique-moi comment se déroule le TIPE cette année et ce que je dois rendre, et quand.

> Mon idée de sujet : … Est-ce qu'elle colle au thème de l'année ? Aide-moi à formuler une problématique.

> Je veux faire une expérience pour mesurer … Crée-la avec un protocole étape par étape.

> Relis ma MCOT et dis-moi ce qui ne va pas avant le dépôt sur SCEI.

> Ajoute cette source à ma bibliographie : …

> Crée ma présentation à partir de ce que j'ai fait.

> Est-ce que la transformée de Fourier est au programme de MP ?

Si Claude vous demande l'autorisation de modifier un fichier ou de lancer une commande, c'est normal : il travaille dans votre dossier. Lisez ce qu'il propose, puis acceptez.

## 3. Utiliser l'interface

1. Ouvrez le fichier `index.html` du dossier avec **Google Chrome** ou **Microsoft Edge** (clic droit, puis « Ouvrir avec »). Firefox et Safari ne fonctionnent pas : ils ne peuvent pas enregistrer dans vos fichiers.
2. Cliquez sur **Ouvrir** en haut, sélectionnez votre dossier `TIPE` et autorisez l'accès.

Vous y trouverez les onglets **Sujet**, **MCOT / DOT**, **Expériences** (protocole à cocher, valeurs relevées, photos), **Viewer** (pour lire vos PDF) et **Calendrier** (dates SCEI). Tout est enregistré dans votre dossier, rien n'est envoyé en ligne.

**À savoir :** si Claude modifie quelque chose pendant que l'interface est ouverte, cliquez sur **Changer** en haut de l'interface et sélectionnez à nouveau votre dossier pour voir ses changements. Claude vous le rappellera.

## 4. La présentation en PDF

Claude rédige la présentation en LaTeX et la transforme en PDF pour vous. Il faut pour cela que LaTeX soit installé sur votre ordinateur. Si ce n'est pas le cas, demandez-lui :

> Est-ce que LaTeX est installé ? Sinon, guide-moi pour l'installer.

Le PDF apparaît à la racine du dossier (`presentation.pdf`) et s'affiche aussi dans l'onglet **Viewer** de l'interface.

## 5. Recevoir les nouvelles versions

Le dossier modèle s'améliore au fil de l'année. Pour récupérer les nouveautés sans rien perdre de votre travail, collez ce message à Claude **une seule fois** :

```text
Turn my TIPE folder (this one) into a local clone of https://github.com/github-MaxCE/TIPE_template, so I can pull updates directly into it. Nothing is ever pushed.

1. Back up the folder, then explore it. Don't assume any file exists. Show me your plan and wait for my approval.
2. Set up git here on top of origin/main without overwriting my files (e.g. git init -b main, add the remote, fetch, git reset origin/main), then restore the template files I don't have. Disable pushing: git remote set-url --push origin DISABLED.
3. Fit my content into the template's structure. Update CLAUDE.md and any other file as needed, keeping my own instructions and content. Put long topic details in notes/.
4. Commit locally, and check nothing is missing compared with the backup.
5. Add to CLAUDE.md: "To update: commit my changes, then git pull. On conflicts, keep my content and take the template's tool changes. Never push."
```

Ensuite, il suffira de lui dire : **« Mets à jour mon dossier TIPE. »** Le message marche aussi si vous aviez déjà commencé votre TIPE dans un autre dossier : ouvrez ce dossier-là avec Claude et collez-le.

## 6. Ce qu'il faut garder en tête

- **Le TIPE reste votre travail.** Claude explique, relit, vérifie et met en forme, mais il ne doit jamais inventer de mesures, de résultats ou de sources à votre place. Le jury vous interrogera sur tout.
- **Les textes officiels font foi.** En cas de doute sur une règle (SCEI, Bulletin officiel), vérifiez la notice officielle de l'année.
- **Rien n'est publié.** Votre dossier reste sur votre ordinateur.

## 7. Partager une amélioration

Vous avez amélioré un outil du dossier (l'interface, une consigne pour Claude…) et ça marche ? Dites à Claude : **« Partage cette amélioration avec le modèle. »** Il prépare un fichier zip à envoyer à la personne qui vous a donné ce dossier (ou une pull request si vous avez un compte GitHub). Votre travail de TIPE n'est jamais partagé.

---

<details>
<summary><b>Pour la personne qui maintient le modèle</b></summary>

### Contenu du dossier
| Élément | Rôle |
|---|---|
| `index.html` + `app/` | interface locale : sujet, MCOT, DOT, expériences, visionneuse PDF, calendrier SCEI |
| `AGENTS.md` (+ `CLAUDE.md`, `GEMINI.md`) | consignes pour les agents |
| `.claude/THEME.md` | thème et dates de l'année |
| `.claude/methodologie_tipe.md` | guide du TIPE |
| `.claude/rules/` | schémas JSON, repères MCOT/DOT et présentation |
| `.claude/skills/` | procédures (compiler, expérience, contrôle MCOT, source, contribution) et programmes de maths et physique-chimie |
| `tex/` | MCOT et DOT ; la présentation y est créée par l'agent à la demande |
| `experiences/`, `notes/`, `figures/`, `code/` | travaux de l'élève |

D'autres agents que Claude fonctionnent aussi (Gemini CLI, etc.) : lancez-les à la racine ; s'ils ne lisent pas `AGENTS.md`, indiquez-leur ce fichier. Compilation manuelle : `latexmk -pdf tex/presentation.tex` depuis la racine.

### Changer d'année
**Thème, année, dates et idées de sujets** : `.claude/THEME.md` seulement. L'interface lit son en-tête à l'ouverture du dossier.

**Règles SCEI** (plafonds de mots, formats, thèmes de positionnement, coefficients) : elles changent rarement, mais sont répétées à plusieurs endroits. Vérifiez la notice de l'année et, si une règle a changé, corrigez :
- `.claude/methodologie_tipe.md` ;
- `.claude/rules/standard-scei-mcot-dot.md` et `mcot_dot_blueprint.md` ;
- `.claude/skills/mcot-check/SKILL.md` et `source/SKILL.md` ;
- `app/js/01_model.js` (`LIMITS`, `SCEI_THEMES`, `REF_FORMATS`), `12_calendar.js` (`CAL_STEPS`, `CAL_INFO`), `14_tutorial_boot.js`.

**Programmes** : si le programme officiel change, mettez à jour `.claude/skills/programme-*`.

### Avertissement
Les résumés de consignes et les statistiques ne remplacent pas les textes officiels (SCEI, BO). Les fichiers de programme reprennent les programmes publiés au Bulletin officiel.

</details>

## Licence
MIT (voir `LICENSE`). Elle couvre le code, les consignes et les gabarits de ce dossier. Les programmes officiels reproduits dans `.claude/skills/programme-*/programme/` proviennent du Bulletin officiel et restent soumis aux conditions de leurs auteurs.
