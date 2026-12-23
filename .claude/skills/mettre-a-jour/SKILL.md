---
name: mettre-a-jour
description: "Récupère la dernière version du modèle de TIPE (interface, consignes, skills, thème) sans toucher au travail de l'élève. À utiliser quand l'élève demande de mettre à jour son dossier TIPE."
---

# Mettre à jour depuis le modèle

Si le `CLAUDE.md` du projet décrit sa propre procédure, suis-la. Le modèle est lu, **jamais modifié** : aucun push vers lui.

1. `git status` : committe d'abord les changements en cours. Dans le cloud, pars du dernier `main` du dépôt de l'élève.
2. Si `git rev-parse --is-shallow-repository` répond `true` (cas du cloud), complète l'historique, sinon git ne trouve pas l'ancêtre commun : `git fetch --unshallow origin`.
3. `git fetch https://github.com/github-MaxCE/TIPE_template main`, puis `git log --oneline HEAD..FETCH_HEAD` : si la liste est vide, dis que tout est à jour et arrête-toi.
4. `git merge --no-edit FETCH_HEAD`. Si git refuse (`unrelated histories`), le dépôt a été créé sans l'historique du modèle : relance **une fois** avec `--allow-unrelated-histories`.
5. Conflits :
   - **travail de l'élève** (`CLAUDE.md`, `workspace.json`, `tex/`, `experiences/`, `notes/`, `dossiers/`, `figures/`, `code/`, `rendus/`) : garde sa version ;
   - **outils** (`index.html`, `app/`, `AGENTS.md`, `GEMINI.md`, `README.md`, `.claude/`) : prends celle du modèle. Si l'élève avait modifié l'outil, montre-lui ce qui serait perdu avant de choisir.
6. Vérifie avec `git diff --stat ORIG_HEAD HEAD` qu'aucun fichier de l'élève n'a été supprimé ni modifié. Sinon, `git merge --abort` (avant le commit) ou explique le problème, sans rien pousser.
7. Si `.claude/THEME.md` a changé d'année, signale-le : un TIPE en cours garde le thème de son année.
8. Dans le cloud, pousse vers le dépôt **de l'élève** (`AGENTS.md`, « Git : à qui est le dépôt »). Résume les nouveautés en quelques lignes simples.
