---
name: source
description: "Ajoute une référence bibliographique annotée dans tex/mcot.json. À utiliser quand l'élève donne une source à ajouter."
---

# Ajouter une référence

1. Lis uniquement `tex/mcot.json` (s'il n'existe pas, crée-le) ; schéma dans `.claude/rules/schemas-json.md`.
2. Ajoute au tableau `sources` une entrée avec un `id` unique (`src_...`), `type`, `nature`, `title`, `author`, `details`, `year`, `url`, `consulted`, `level`, `resume` (2 phrases), `apport` (2 phrases liées à `texts.problematique`), `critique` (1 phrase).
3. Refuse si la limite de 10 sources serait dépassée. N'invente jamais une référence ou un détail bibliographique : vérifie-le, ou laisse le champ vide et signale-le.
4. N'écris ni dans `tex/mcot.tex` ni dans `workspace.json`.
