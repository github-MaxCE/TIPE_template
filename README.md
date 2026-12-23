# Mon TIPE avec Claude

Un dossier prêt à l'emploi pour mener son TIPE en CPGE (pensé pour la filière MP), avec deux outils :

- **une interface** dans le navigateur, pour remplir sa MCOT et son DOT, tenir le journal de ses expériences et suivre le calendrier SCEI ;
- **Claude**, qui connaît déjà les consignes officielles du TIPE, les programmes de maths et de physique-chimie, et la façon dont ce dossier est rangé.

**Pourquoi un dossier plutôt qu'une conversation ?** Votre travail est dans le dossier, pas dans l'assistant. Plus besoin de remonter d'anciens messages pour retrouver une idée, une mesure ou une version de votre MCOT : tout est rangé dans des fichiers, et Claude repart de là à chaque nouvelle conversation, sans que vous ayez à tout réexpliquer.

> [!NOTE]
> Pas besoin de savoir programmer ni d'utiliser un terminal : vous parlez à Claude, il s'occupe du reste.
> Vous utilisez plutôt Gemini ou ChatGPT ? Voir [Avec un autre assistant](#8-avec-un-autre-assistant).

---

## 1. Installer le dossier

> [!NOTE]
> Pas d'ordinateur ? Voir [Depuis une tablette](#9-depuis-une-tablette-sans-ordinateur).

1. Installez l'application **Claude** pour ordinateur depuis [claude.ai/download](https://claude.ai/download) et connectez-vous.
2. Créez un dossier vide, par exemple `TIPE` dans `Documents`.
3. Dans Claude, ouvrez l'onglet **Code** et choisissez ce dossier.
4. Collez ce message à Claude :

```text
Installe dans ce dossier (vide) le modèle de TIPE https://github.com/github-MaxCE/TIPE_template :
1. Si git n'est pas installé, guide-moi pas à pas pour l'installer.
2. Clone le dépôt directement dans ce dossier (git clone <url> .), puis désactive l'envoi : git remote set-url --push origin DISABLED.
3. Lis l'année scolaire dans l'en-tête de .claude/THEME.md. Si ce n'est pas l'année scolaire en cours, signale-moi l'écart et arrête-toi là : ne lance plus aucune commande et ne modifie aucun fichier.
4. Sinon, ajoute à la fin de CLAUDE.md : « Pour mettre à jour : committer mes changements, puis git pull. En cas de conflit, garder mon contenu et prendre les changements d'outils du modèle. Ne jamais pousser. » et committe.
5. Présente-moi le dossier en quelques lignes simples.
```

> [!WARNING]
> L'onglet **Code** demande un abonnement Claude payant (Pro ou supérieur). Il n'existe pas avec l'offre gratuite.

> [!TIP]
> Pendant l'installation, Claude demande l'autorisation de lancer quelques commandes : c'est normal, acceptez. Ensuite, le dossier l'autorise d'avance à modifier vos fichiers et à lancer les commandes courantes (compiler, mettre à jour) : il ne vous demandera que pour le reste.

> [!IMPORTANT]
> Un dossier = un TIPE. Gardez-le au même endroit toute l'année : tout votre travail est dedans.

## 2. Travailler avec Claude

Ouvrez toujours ce dossier dans l'onglet **Code** de Claude, et parlez-lui normalement. Il lit tout seul les consignes du dossier.

Quelques idées pour commencer :

- « Explique-moi comment se déroule le TIPE cette année, ce que je dois rendre et quand. »
- « Mon idée de sujet : … Est-ce qu'elle colle au thème de l'année ? Aide-moi à formuler une problématique. »
- « Je veux faire une expérience pour mesurer … Crée-la avec un protocole étape par étape. »
- « Relis ma MCOT et dis-moi ce qui ne va pas avant le dépôt sur SCEI. »
- « Ajoute cette source à ma bibliographie : … »
- « Crée ma présentation à partir de ce que j'ai fait. »
- « Range mon dossier, je ne m'y retrouve plus. »
- « Est-ce que la transformée de Fourier est au programme de MP ? »

> [!TIP]
> Si Claude demande une autorisation, c'est pour une action inhabituelle : lisez ce qu'il propose avant d'accepter.

> [!NOTE]
> Claude tient un **journal de bord** dans `notes/journal_de_bord.md` : une ligne par séance, avec ce que vous avez fait et ce qu'il a fait. Il vous sert d'aide-mémoire, et ne finit dans aucun document rendu.

> [!TIP]
> **Vous n'avez pas à ranger.** Claude place chaque chose au bon endroit et évite les fichiers inutiles. Au quotidien, deux endroits suffisent : l'interface (`index.html`) et `notes/feuille_de_route.txt`, qui dit ce qu'il reste à faire.

## 3. Utiliser l'interface

1. Ouvrez le fichier `index.html` du dossier avec **Chrome** ou **Edge** (clic droit, puis « Ouvrir avec »).
2. Cliquez sur **Ouvrir** en haut, choisissez votre dossier `TIPE` et autorisez l'accès.

Vous y trouverez les onglets **Sujet**, **MCOT / DOT**, **Expériences** (voir ci-dessous), **Viewer** (vos PDF) et **Calendrier** (dates SCEI). Tout est enregistré dans votre dossier.

> [!WARNING]
> Firefox et Safari ne fonctionnent pas : ils ne savent pas enregistrer dans vos fichiers.

> [!NOTE]
> Si Claude modifie vos fichiers pendant que l'interface est ouverte, elle se met à jour toute seule en quelques secondes, dès que vous avez fini de saisir.

### L'onglet Expériences : votre protocole pendant la manip

Demandez une expérience à Claude (« Je veux mesurer … Crée-la avec un protocole étape par étape. ») : elle apparaît dans l'onglet, prête à suivre.

- **Étapes à cocher** : chacune se déplie pour montrer le détail, le résultat attendu et les pièges à éviter.
- **Mesures au bon endroit** : une case par grandeur, avec son unité, et un espace pour vos remarques.
- **Photos du montage** : glissez-les dans l'étape, ou collez-les avec `Ctrl+V`.

Claude peut ensuite relire vos mesures et vos remarques pour vous aider à les exploiter. La vue **Journal** contient le compte rendu en LaTeX.

<img src="app/capture_experiences.png" width="750" alt="Onglet Expériences : étapes cochées, étape dépliée avec sous-étapes, résultat attendu et cases de mesure">

*Exemple fictif : période d'un pendule simple.*

## 4. La présentation en PDF

Claude rédige la présentation et la transforme en PDF. Elle apparaît dans le dossier (`presentation.pdf`) et dans l'onglet **Viewer** de l'interface.

> [!NOTE]
> Il faut pour cela que LaTeX soit installé. Au besoin, demandez : « Est-ce que LaTeX est installé ? Sinon, guide-moi pour l'installer. »

## 5. Recevoir les nouvelles versions

Le modèle s'améliore au fil de l'année. Pour récupérer les nouveautés sans rien perdre de votre travail, dites simplement à Claude :

> **« Mets à jour mon dossier TIPE. »**

<details>
<summary>Vous aviez déjà commencé votre TIPE dans un autre dossier ?</summary>

Ouvrez ce dossier-là dans l'onglet **Code** de Claude et collez ce message. Claude fait d'abord une sauvegarde et vous montre son plan, puis rattache votre dossier au modèle sans rien effacer. Ensuite, « Mets à jour mon dossier TIPE » fonctionnera aussi.

```text
Turn my TIPE folder (this one) into a local clone of https://github.com/github-MaxCE/TIPE_template, so I can pull updates directly into it. Nothing is ever pushed.

1. Back up the folder, then explore it. Don't assume any file exists. Show me your plan and wait for my approval.
2. Set up git here on top of origin/main without overwriting my files (e.g. git init -b main, add the remote, fetch, git reset origin/main), then restore the template files I don't have. Disable pushing: git remote set-url --push origin DISABLED.
3. Fit my content into the template's structure. Update CLAUDE.md and any other file as needed, keeping my own instructions and content. Put short notes in notes/ and longer topic documents in dossiers/<topic>/.
4. Commit locally, and check nothing is missing compared with the backup.
5. Add to CLAUDE.md: "To update: commit my changes, then git pull. On conflicts, keep my content and take the template's tool changes. Never push."
```

</details>

## 6. À garder en tête

> [!CAUTION]
> **Le TIPE reste votre travail.** Claude explique, relit, vérifie et met en forme, mais il ne doit jamais inventer de mesures, de résultats ou de sources à votre place. Le jury vous interrogera sur tout.

> [!IMPORTANT]
> **Les textes officiels font foi.** En cas de doute sur une règle, vérifiez la notice SCEI de l'année ou le Bulletin officiel.

## 7. Partager une amélioration

Vous avez amélioré un outil du dossier (l'interface, une consigne pour Claude…) et ça marche ? Dites à Claude :

> **« Partage cette amélioration avec le modèle. »**

Il prépare un fichier zip à envoyer à la personne qui vous a donné ce dossier (ou une pull request si vous avez un compte GitHub). Votre travail de TIPE, lui, n'est jamais partagé.

## 8. Avec un autre assistant

Le dossier est écrit pour Claude, mais d'autres assistants capables de travailler dans un dossier de votre ordinateur savent aussi lire ses consignes. Tout ce guide reste valable : remplacez « Claude » par votre assistant et collez-lui les mêmes messages.

- **Antigravity** (Google, avec Gemini) : installez Antigravity et ouvrez votre dossier `TIPE` comme espace de travail. Il lit `GEMINI.md`, qui le renvoie aux consignes du dossier.
- **Codex** (OpenAI, avec un abonnement ChatGPT) : ouvrez votre dossier `TIPE` dans Codex. Il lit directement `AGENTS.md`, les consignes communes à tous les assistants.

> [!WARNING]
> Pour Antigravity, il faut un abonnement **Google AI Pro payant** : l'offre gratuite pour les étudiants ne suffit pas pour un travail régulier.

> [!TIP]
> Si un assistant semble ignorer les consignes (il invente la structure de la présentation, ne connaît pas le calendrier…), dites-lui d'abord : « Lis AGENTS.md. »
>
> Vous pouvez aussi changer d'assistant en cours d'année, ou en utiliser plusieurs : votre travail est dans le dossier, pas dans l'assistant.

## 9. Depuis une tablette, sans ordinateur

Tout peut se faire en parlant à Claude : MCOT, DOT, expériences, présentation. Seule l'interface (`index.html`) demande un ordinateur ; ici, Claude pose les questions, remplit les fichiers et vous envoie les PDF dans la conversation.

**Il vous faut** un abonnement Claude payant (Pro ou supérieur), un compte [GitHub](https://github.com/signup) gratuit et une connexion internet.

1. **Copiez le modèle dans un dépôt privé.** Connecté à GitHub, ouvrez [github.com/new/import](https://github.com/new/import). Indiquez l'adresse `https://github.com/github-MaxCE/TIPE_template`, choisissez un nom (par exemple `mon-tipe`) et cochez **Private**.
2. **Ouvrez-le dans Claude.** Dans l'onglet **Code** ([claude.ai/code](https://claude.ai/code) ou l'application), connectez GitHub si on vous le demande, autorisez l'accès à ce dépôt et choisissez-le. S'il n'apparaît pas dans la liste, donnez-y accès à l'application GitHub de Claude : [claude.ai/connect-github](https://claude.ai/connect-github).
3. **Collez ce message** :

```text
Prépare ce dépôt pour mon TIPE. Je travaille depuis une tablette, sans ordinateur :
1. Vérifie que ce dépôt est à moi et qu'il est privé. Sinon, arrête-toi et explique-moi quoi faire.
2. Lis l'année scolaire dans l'en-tête de .claude/THEME.md. Si ce n'est pas l'année scolaire en cours, signale-moi l'écart et arrête-toi là.
3. Crée les fichiers de départ : python app/export_tex.py --init, puis la feuille de route (notes/feuille_de_route.txt).
4. Ajoute à la fin de CLAUDE.md : « Je travaille depuis une tablette. J'autorise Claude à pousser vers ce dépôt et à fusionner son travail dans main à la fin de chaque tâche. Ne jamais pousser vers le modèle github-MaxCE/TIPE_template. »
5. Committe, pousse et fusionne dans main, puis présente-moi en quelques lignes simples ce que tu peux faire pour moi.
```

> [!CAUTION]
> N'utilisez pas le bouton **Fork** de GitHub : la copie serait publique, et votre TIPE visible par tout le monde.

### Au quotidien
Claude travaille sur un ordinateur provisoire, effacé après une période d'inactivité. **Votre travail est dans le dépôt GitHub, pas dans la conversation** : chaque nouvelle séance repart du dépôt, et Claude y relit où vous en êtes.

- **Reprendre** : ouvrez une nouvelle séance sur votre dépôt et demandez « Où en est-on ? ».
- **Une séance par sujet**, plutôt qu'une conversation sans fin : les longues conversations épuisent plus vite les limites de votre abonnement, partagées avec vos autres conversations.
- **Une seule séance à la fois** : deux séances en parallèle peuvent se contredire.
- **Avant de partir**, demandez : « Est-ce que tout est enregistré dans main ? »
- **Pour déposer sur SCEI** : « Donne-moi ma MCOT rubrique par rubrique, à copier » ou « Prépare le PDF final de ma présentation » (gardé dans `rendus/`).
- **Photos d'expérience** : envoyez-les dans la conversation. Si Claude ne peut pas les enregistrer, ajoutez-les depuis le site GitHub (**Add file > Upload files**).

> [!TIP]
> **Pendant une manip**, dites « Guide-moi étape par étape pour l'expérience 1 » : Claude donne les étapes une par une et note les mesures que vous lui dictez.
>
> Si vous avez parfois un ordinateur, vous pouvez y cloner votre dépôt pour utiliser l'interface. Ne travaillez qu'à un endroit à la fois.

---

<details>
<summary><b>Pour la personne qui maintient le modèle</b></summary>

### Contenu du dossier
| Élément | Rôle |
|---|---|
| `index.html` + `app/` | interface locale : sujet, MCOT, DOT, expériences, visionneuse PDF, calendrier SCEI ; `app/export_tex.py` génère MCOT et DOT sans l'ouvrir |
| `AGENTS.md` (+ `CLAUDE.md`, `GEMINI.md`) | consignes pour les agents |
| `.claude/THEME.md` | thème et dates de l'année |
| `.claude/methodologie_tipe.md` | guide du TIPE |
| `.claude/rules/` | schémas JSON, repères MCOT/DOT et présentation |
| `.claude/settings.json` | autorisations données d'avance à Claude Code (modifications du dossier, compilation, git sauf `push`, qui n'est pas autorisé d'avance) |
| `.claude/skills/` | procédures (compiler, expérience, contrôle MCOT, source, rangement, mise à jour, contribution) et programmes de maths et physique-chimie |
| `tex/` | MCOT et DOT ; la présentation y est créée par l'agent à la demande |
| `workspace.json`, `tex/*.json`, `notes/*.txt` | données de l'élève, **absentes du modèle** : créées par l'interface à la première ouverture, pour que les mises à jour ne touchent jamais au travail des élèves |
| `experiences/`, `notes/`, `dossiers/`, `figures/`, `code/`, `rendus/` | travaux de l'élève (`dossiers/<theme>/` : un dossier par travail long ; `rendus/` : PDF à rendre) |

Autres agents (Antigravity, Gemini CLI, Codex…) : lancés à la racine, ils lisent `AGENTS.md` directement ou via `GEMINI.md` ; sinon, indiquez-leur ce fichier. Compilation manuelle : `latexmk -pdf tex/presentation.tex` depuis la racine.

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
