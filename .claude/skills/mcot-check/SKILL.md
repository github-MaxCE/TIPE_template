---
name: mcot-check
description: "Vérifie la MCOT et le DOT : plafonds de mots, conformité SCEI, cohérence scientifique. À utiliser avant de déposer sur SCEI ou après une relecture."
---

# Contrôle MCOT / DOT

Lis `tex/mcot.json` (et `tex/dot.json` pour le DOT). Ne lis pas `index.html`.

1. **Plafonds** : compte les mots de `texts.bibliographie` (650), `texts.problematique` (50) et `texts.objectifs` (100) en découpant sur les espaces (règle de l'interface). Mets à jour `mcotStatus.wordCounts`.
2. **Conformité SCEI** : 1 à 3 entrées `positionnement` ; 5 mots-clés FR et 5 EN non vides ; 2 à 10 `sources` avec `level`, `resume`, `apport`, `critique` ; bibliographie en texte continu ; DOT de 4 à 8 jalons de 50 mots maximum.
3. **Cohérence** : problématique ↔ objectifs ↔ bibliographie ↔ sources ↔ ancrage au thème (`.claude/THEME.md`), puis jalons (dates croissantes sans chevauchement, un livrable et un critère par jalon).
4. Pour un point non conforme, propose une reformulation prête à coller et demande confirmation avant de modifier les textes. Seule `wordCounts` se met à jour sans demander.

N'édite pas `tex/mcot.tex` / `tex/dot.tex`. Si un JSON a changé, régénère-les avec `python app/export_tex.py` : il liste aussi les règles de forme non respectées (point 2), selon le contrôle de l'interface.
