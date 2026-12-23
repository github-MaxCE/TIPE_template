---
name: compile
description: "Compile un document LaTeX du workspace TIPE (par défaut tex/presentation.tex) et corrige les erreurs. À utiliser après toute modification d'un .tex de la présentation ou d'une expérience."
---

# Compiler un document LaTeX

Cible : le fichier demandé (par défaut `tex/presentation.tex`).

## Propriété des fichiers
- `tex/presentation.tex` (maître), `tex/presentation/*.tex` (sections) et `experiences/*.tex` : fichiers de **l'agent**, tu peux les corriger.
- Les sections sont des fragments inclus par le maître : **compile toujours `tex/presentation.tex`**. En cas d'erreur, lis le maître puis seulement la section en cause (le log donne le fichier et la ligne).
- `tex/mcot.tex` et `tex/dot.tex` sont **générés** par l'interface ou par `python app/export_tex.py` : tu peux les compiler, **jamais les éditer**. S'ils échouent, signale que le générateur (`app/js/05_tex.js`) ou la donnée (`tex/mcot.json`, `tex/dot.json`) est en cause.

## LaTeX absent
Si `latexmk` est introuvable :
- dans une session cloud (`CLAUDE_CODE_REMOTE=true`), lance `bash .claude/skills/compile/install_latex.sh` (environ une minute, à refaire dans chaque nouvelle session ; si l'élève compile souvent, propose-lui un environnement cloud personnel dont le script de démarrage reprend le contenu de ce fichier) ;
- sur l'ordinateur de l'élève, n'installe rien sans son accord : guide-le (MiKTeX ou TeX Live sous Windows, MacTeX sous macOS).

## Procédure
1. Si la cible est un fragment (sans `\documentclass`, cas des `experiences/*.tex`), crée une enveloppe temporaire hors du projet : préambule `article` (utf8, T1, french, amsmath, siunitx, graphicx, tikz, `\graphicspath` vers `experiences/`) et `\input{<chemin absolu du fragment>}`, puis compile l'enveloppe.
2. **Depuis la racine du projet, sans `-cd`** : `latexmk -pdf -interaction=nonstopmode <fichier.tex>`. Le PDF atterrit à la racine ; les chemins relatifs (`figures/…`) restent valides.
   Pour un document de `dossiers/<theme>/`, ajoute `-outdir=dossiers/<theme>` (le PDF reste à côté de sa source), ici et pour `latexmk -c`.
3. Succès : confirme le PDF, puis `latexmk -c <fichier.tex>` (jamais `-C`, qui supprimerait le PDF que la visionneuse surveille). Supprime l'enveloppe temporaire.
4. Échec : lis le `.log`, corrige si tu en as le droit, réessaie. Si l'échec persiste, rapporte l'erreur telle quelle. Si pdflatex échoue à écrire dans le dossier (erreur `fflush`, antivirus ou synchronisation), compile avec `-outdir` vers un dossier temporaire puis copie le PDF à la racine.
