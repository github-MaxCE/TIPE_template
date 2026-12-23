---
name: contribute
description: "Propose au dépôt modèle une amélioration d'outil faite par l'élève : pull request GitHub, ou fichier zip à envoyer. À utiliser quand l'élève accepte de partager une amélioration, ou le demande."
---

# Partager une amélioration d'outil

Toujours **facultatif** : l'élève peut refuser à toute étape. Rien n'est envoyé sans son accord.

## Ce qui peut être partagé
Uniquement des outils : `index.html`, `app/`, `AGENTS.md`, `GEMINI.md`, `README.md`, `.claude/rules/`, `.claude/skills/`, `.claude/methodologie_tipe.md`, `.claude/THEME.md` (mise à jour d'année).
**Jamais** : `workspace.json`, `tex/`, `experiences/`, `notes/`, `dossiers/`, `figures/`, `code/`, `rendus/`, `CLAUDE.md`, ni aucune autre donnée du TIPE.

## Préparer (les deux voies)
1. Dis à l'élève quels fichiers tu veux partager et ce que le changement apporte.
2. Prépare des **copies dans un dossier hors du workspace** ; n'y garde que l'amélioration et retire tout ce qui est personnel : noms, lycée, sujet, données, chemins de son ordinateur. Ne modifie pas ses originaux.
3. Montre le diff par rapport au modèle et attends son accord.
4. Demande : **pull request GitHub** (compte nécessaire, la contribution est publique et porte son nom d'utilisateur) ou **fichier zip** (sans connexion).

## Voie A : pull request
1. Si `gh auth status` échoue, demande à l'élève de se connecter lui-même : `gh auth login` (dans Claude Code : `! gh auth login`). Ne demande et ne saisis jamais de mot de passe ou de jeton. Si `gh` n'est pas installé : <https://cli.github.com>.
2. Dans un dossier temporaire hors du workspace : `gh repo fork github-MaxCE/TIPE_template --clone`. N'envoie jamais rien depuis le workspace.
3. Crée une branche, copie les fichiers préparés, règle pour ce clone seulement un e-mail privé GitHub (`<id>+<login>@users.noreply.github.com`), committe.
4. Relis `git diff` contre `upstream/main`, puis `git push` et `gh pr create` avec un titre clair, ce qui change et comment c'est testé. Donne le lien.

## Voie B : fichier zip
1. Crée `TIPE_template_contribution_AAAA-MM-JJ.zip` à la racine du workspace (les `.zip` sont ignorés par git), contenant les fichiers préparés avec leur chemin relatif et un `CHANGEMENTS.md` (quoi, pourquoi, comment c'est testé, commit du modèle de départ si connu).
2. Dis à l'élève d'**envoyer ce zip à la personne qui lui a partagé le modèle**. Ne demande ni ne donne de coordonnées.
