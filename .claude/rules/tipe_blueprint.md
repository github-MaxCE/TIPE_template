---
paths:
  - "tex/presentation.tex"
  - "tex/presentation/*.tex"
---

# Blueprint structurel des TIPE publiés (cpge-paradise)
Corpus : 86 présentations exploitables, 70 MCOT. Pas de notes publiées : ces statistiques décrivent des TIPE jugés dignes d'être partagés, pas un classement. Notation : médiane [Q1–Q3]. « Diapo » = diapo logique (overlays Beamer fusionnés). « Corps » = diapos avant les annexes.

## 1. Présentation : volumes
| | Tous | Maths/Info | Physique/Chimie/SI |
|---|---|---|---|
| n | 86 | 48 | 38 |
| Diapos totales | 40 [31–50] | 41 [32–50] | 39 [30–47] |
| Diapos du corps | 30 [24–38] | 28 [21–36] | 31 [26–38] |
| Avec annexes | 84 % | 88 % | 79 % |
| Diapos d'annexe (si présentes) | 8.50 [5–15] | 10 [6–15] | 7 [5–14] |
| Beamer (LaTeX) | 56 % | 65 % | 45 % |
| Barre de navigation | 30 % | 40 % | 18 % |
| Mots par diapo (corps) | 33 [19–47] | 39 [29–48] | 22 [16–35] |
| Diapos avec équations | 46 [27–58] % | 48 [35–62] % | 41 [27–50] % |
| Diapos avec figure | 61 [46–83] % | 51 [33–78] % | 69 [54–90] % |

## 2. Arc narratif (étiquetage LLM, 86 présentations)
Étiquettes issues d'un LLM à partir des titres de diapos : tendances fiables, découpage fin bruité (les retours à une phase déjà vue sont sous-estimés). Les sections 1 et 3 sont mesurées directement.

| Phase | Présente dans | Diapos (si présente) | Début (% du corps) |
|---|---|---|---|
| Titre | 100 % | 1 [1–2] | 0 [0–0] |
| Accroche/Contexte | 76 % | 3 [2–4] | 3.57 [2.70–5] |
| Problématique | 31 % | 1 [1–1] | 11 [7.23–15] |
| Plan | 53 % | 1 [1–1.75] | 12 [7.74–15] |
| Théorie/Modèle | 94 % | 11 [7–18] | 16 [12–21] |
| Simulation/Numérique | 78 % | 7 [3–9] | 54 [43–71] |
| Protocole/Dispositif | 43 % | 7 [4–9] | 64 [57–73] |
| Confrontation modèle-expérience | 8 % | 4 [2.50–4.50] | 80 [76–82] |
| Critique/Limites | 5 % | 2.50 [1.75–4] | 82 [74–90] |
| Résultats | 62 % | 3 [1–6] | 86 [75–91] |
| Bibliographie | 23 % | 1 [1–1] | 94 [89–97] |
| Conclusion | 86 % | 1 [1–2] | 95 [92–97] |

**Phase dominante par décile du corps :** 0–10 % : Accroche/Contexte (55 %) | 10–20 % : Théorie/Modèle (43 %) | 20–30 % : Théorie/Modèle (84 %) | 30–40 % : Théorie/Modèle (79 %) | 40–50 % : Théorie/Modèle (63 %) | 50–60 % : Théorie/Modèle (48 %) | 60–70 % : Simulation/Numérique (38 %) | 70–80 % : Simulation/Numérique (34 %) | 80–90 % : Simulation/Numérique (27 %) | 90–100 % : Conclusion (30 %)

**Retours à une phase déjà vue** (alternance modèle ↔ expérience, etc.) : 0 [0–0] par exposé ; 3 % des exposés en ont au moins un.

**Séquences de phases les plus fréquentes** (hors titre, plan, biblio) :
- (11×) Accroche/Contexte → Problématique → Théorie/Modèle → Simulation/Numérique → Résultats → Conclusion
- (9×) Accroche/Contexte → Théorie/Modèle → Simulation/Numérique → Protocole/Dispositif → Résultats → Conclusion
- (6×) Accroche/Contexte → Théorie/Modèle → Simulation/Numérique → Résultats → Conclusion
- (5×) Accroche/Contexte → Problématique → Théorie/Modèle → Simulation/Numérique → Protocole/Dispositif → Résultats → Conclusion
- (5×) Accroche/Contexte → Théorie/Modèle → Simulation/Numérique → Conclusion
- (4×) Théorie/Modèle → Simulation/Numérique → Conclusion

**Types de transitions :** resultat_vers_critique 32 %, annonce_de_plan 26 %, autre 20 %, besoin_de_validation 8 %, retour_problematique 5 %, amelioration_iterative 5 %, changement_d_echelle 2 %, question_ouverte 2 %

## 3. MCOT (70)
| Rubrique | Mots | Plafond | ≥ 90 % du plafond |
|---|---|---|---|
| biblio | 443 [390–573] | 650 | 24 % |
| problematique | 28 [21–37] | 50 | 13 % |
| objectifs | 62 [43–78] | 100 | 19 % |

- **Mots-clés** (FR+EN) : 10 [10–10] ; **domaines** du positionnement : 4 [3–4].
- **Références** : 6 [5–7]. Mix des types : web 40 %, article 30 %, autre 18 %, livre 8 %, these 3 %, cours 1 %, video 1 %.
- **Bibliographie commentée** : 5.50 [1.25–9.75] paragraphes ; 6 [5–9] appels [n] (1.50 [1.20–1.73] pour 100 mots) ; part des références citées : 1 [0.88–1] ; premier appel à 0.17 [0.12–0.24] du texte ; appels dans l'ordre croissant : 84 % ; aucun appel : 3 %.
- **Problématique** : forme interrogative 77 % ; 1 [1–2] phrase(s).
- **Objectifs** : 3 [3–4] items énumérés ; énumération explicite dans 77 % des MCOT.
- MCOT avec partie « étape 2 » : 31 % ; TIPE de groupe : 19 %.
- Nombre d'objectifs (LLM) : 4 [3–4] ; verbes-types présents : modeliser 81 %, comparer 66 %, simuler 61 %, optimiser 52 %, mesurer 28 %, implementer 16 %, demontrer 15 %, dimensionner 4 %.
- Progression de la bibliographie (LLM) : historique 39 %, theorie_puis_experience 22 %, general_vers_specifique 21 %, par_axe_thematique 16 %, par_source 1 %.

## 4. Gabarit médian (déduit des statistiques)
Corps de 30 diapos ; phases présentes dans ≥ 40 % des exposés :
- ~0 % → **Titre** (1 diapos, 100 % des exposés)
- ~4 % → **Accroche/Contexte** (3 diapos, 76 % des exposés)
- ~12 % → **Plan** (1 diapos, 53 % des exposés)
- ~16 % → **Théorie/Modèle** (11 diapos, 94 % des exposés)
- ~54 % → **Simulation/Numérique** (7 diapos, 78 % des exposés)
- ~64 % → **Protocole/Dispositif** (7 diapos, 43 % des exposés)
- ~86 % → **Résultats** (3 diapos, 62 % des exposés)
- ~95 % → **Conclusion** (1 diapos, 86 % des exposés)
