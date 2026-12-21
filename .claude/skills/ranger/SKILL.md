---
name: ranger
description: "Range le dossier du TIPE : trop de fichiers, doublons, versions périmées, notes en désordre. À utiliser quand l'élève demande de ranger ou ne s'y retrouve plus, ou quand notes/ dépasse 6 fichiers."
---

# Ranger le dossier

But : l'élève retrouve tout sans aide, avec le moins de fichiers possible. Les règles de placement sont dans `AGENTS.md` (« Ranger le dossier »).

## 1. Regarder
1. `git status` : s'il y a des changements non committés, propose de les committer d'abord (point de retour).
2. Liste les fichiers avec leur taille et leur date (sans `app/`, `.claude/` ni les programmes). Lis le début des textes, pas les fichiers entiers.
3. Repère : doublons et versions (`_v2`, `_final`, copies), documents remplacés par un autre, même information à plusieurs endroits, fichiers générés mêlés aux sources, fichiers mal placés, renvois vers des fichiers disparus.

## 2. Proposer
Montre à l'élève un plan court : **déplacer**, **fusionner**, **supprimer**, avec une raison par ligne. Attends son accord. S'il a déjà demandé le rangement précis, exécute-le.
- Fusionner : vérifie que rien d'utile n'existe seulement dans la version supprimée ; reporte-le sinon.
- Supprimer : seulement un fichier suivi par git (récupérable). Un fichier non suivi se committe d'abord, ou se garde.
- Mesures, photos et textes de l'élève : on les déplace, on ne les supprime pas.

## 3. Exécuter
1. Déplace avec `git mv`.
2. Cherche chaque ancien chemin avec `git grep` et corrige les renvois : `\input`, `\includegraphics`, scripts de `code/`, consignes, notes. Dans un historique daté, laisse l'ancien nom.
3. Vérifie : relance les scripts touchés et compile les `.tex` touchés (skill `compile`).
4. Mets à jour la table de `CLAUDE.md` si elle cite un fichier déplacé, puis committe le rangement seul.

## 4. Conclure
Dis en quelques lignes où se trouve maintenant chaque chose, et les un à trois fichiers à ouvrir au quotidien.

## Chemins à ne pas déplacer
L'interface les attend à leur place : `index.html`, `app/`, `workspace.json`, `tex/`, `experiences/`, `notes/presentation_notes.txt`, `notes/teacher_feedback.txt`. Elle liste les notes `.txt` placées directement dans `notes/`, et les PDF de la racine, de `notes/`, `experiences/`, `tex/`, `figures/` et de chaque `dossiers/<theme>/` (pas plus profond).
