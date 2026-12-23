---
name: exp
description: "Crée une nouvelle expérience (entrée dans workspace.json et journal LaTeX dans experiences/). À utiliser quand l'élève veut ajouter une expérience."
---

# Nouvelle expérience

Sujet de l'expérience : la demande de l'élève.

1. Lis uniquement `workspace.json` (prochain numéro `exp_XX`, titre du projet). S'il n'existe pas, crée-le d'après `.claude/rules/schemas-json.md`.
2. Ajoute l'entrée dans `experiencesIndex` (`id`, `title`, `date`, `status`, `file`, `objective`, `apparatus`, `varIndep`, `varDep`, `uncertainty`, `attachments`, `todos`, `steps`), schéma dans `.claude/rules/schemas-json.md`.
   Mets le protocole à suivre dans `steps` : un titre court par étape dans `text`, des sous-étapes détaillées dans `detail` (une par ligne, puis « Attendu : … » et « Attention : … »), les grandeurs à relever dans `fields` (`label`, `unit`, `value` vide), `remark` vide (l'élève y écrit).
3. Crée `experiences/exp_XX_<slug>.tex` (fragment sans préambule) avec `\section*{Objectif}`, `\section*{Matériel et montage}`, `\section*{Protocole}` (détaillé), `\section*{Mesures brutes}`, `\section*{Observations}`, `\section*{Incertitudes}`.
4. Valide avec la skill `compile`.

Ne touche à aucun fichier de `tex/`.

## Séance guidée (l'élève n'a pas l'interface sous les yeux)
Quand il fait la manip depuis une tablette ou un téléphone, la conversation remplace l'onglet Expériences :
1. Donne **une étape à la fois** : `text`, les sous-étapes de `detail`, ce qui est attendu, les pièges, puis les grandeurs à relever avec leur unité.
2. Il te dicte ses valeurs et ses remarques : recopie-les **telles quelles** dans `fields[].value` et `remark`, puis mets `done` et `doneAt` quand il dit que l'étape est finie. Relis-lui les valeurs notées. N'arrondis pas, ne convertis pas et ne complète jamais une valeur manquante. Si une valeur paraît anormale, signale-le et laisse-le décider.
3. Photos : si elles te parviennent sous forme de fichiers, range-les dans `experiences/<id>_fichiers/` et ajoute leur chemin à `files` ; sinon, dis-le-lui.
4. Committe et pousse **après chaque étape** : une séance interrompue ne doit pas perdre de mesures.
