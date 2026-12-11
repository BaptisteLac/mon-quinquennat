# Test n°1 : bilan automatique — corpus `place-publique-2026-12`

Généré par `npm run evaluate -- bilan --corpus place-publique-2026-12`. Échantillons tirés avec la graine 2027 (`echantillon.json`).

## Contrôles automatiques (33 mesures publiées)
- Citations exactes : 33 / 33 (100.0 %).
- Chiffres de la fiche présents dans la citation : 33 / 33 (100.0 %).
- Auto-validation : 33 / 33 (100.0 %) ; statuts : auto_validee 33.

## Rappel (lecture indépendante de 20 pages tirées au sort)
Lecteur : Claude (session Claude Code, 2026-12-10), lecture des vingt pages tirées pour relever chaque engagement, y compris secondaire ; même modèle que l'extraction, et lecture faite après l'extraction (le corpus ne compte que 25 pages, dont 20 tirées). Consigne : Relever, page par page, chaque engagement de politique publique (ce que le candidat ferait ou ferait faire une fois élu), avec sa citation exacte. Exclus : constats, chiffres de diagnostic, rappels historiques, chiffrages de financement, slogans sans action identifiable, annonces de publications à venir, exemples illustratifs de la page 23 (personnages fictifs). Un engagement qui regroupe plusieurs actions séparables est découpé ; un engagement répété sur une autre page est relevé à chaque fois.

- Engagements relevés : 31 ; appariés automatiquement à une mesure publiée (citations proches) : 31 ; couverts par une mesure à la citation différente (`couverture.json`) : 0.
- Rappel automatique seul : 100.0 % (IC 95 % : 89.0 % – 100.0 %, n = 31).
- **Rappel : 100.0 % (IC 95 % : 89.0 % – 100.0 %, n = 31).**

Couverts par une autre citation :
- aucun

Engagements non couverts :
- aucun

## Précision et paramètres (relecture de 33 mesures tirées au sort)
Lecteur : Claude (session Claude Code, 2026-12-10), relecture de chaque fiche tirée contre ses citations et la page source ; même modèle que l'extraction. Consigne : Sens : la fiche (titre, résumés, phrases d'effet) dit ce que dit la citation, sans ajout, omission qui change le sens, ni engagement plus fort ou plus faible. Paramètres : taux, montants, durées, seuils et date d'effet conformes au programme ; « sans_parametre » si la fiche n'en porte aucun.

- **Précision : 93.9 % (IC 95 % : 80.4 % – 98.3 %, n = 33).**
- **Paramètres justes : 100.0 % (IC 95 % : 81.6 % – 100.0 %, n = 17).**

Écarts relevés :
- m-b35e63c67c6f : sens incorrect, paramètres sans_parametre — Résumé simple : « La France proposerait à ses partenaires un grand emprunt » est plus faible que « nous lancerons avec nos partenaires européens un grand emprunt ».
- m-f5d7115c639a : sens incorrect, paramètres sans_parametre — Résumé simple : « la France sortirait du libre-échange » est plus fort que « en sortant des logiques de libre-échange ».

## Coût d'une extraction par l'API (estimation ≈)
Volumes réels : corpus 28 992 caractères (25 pages), sorties d'extraction 39 194 caractères, 33 mesures. Hypothèses : ≈ 3 caractères par jeton ; deux extractions indépendantes (A et B), chaque page envoyée avec le prompt `extract-v1` ; relecture croisée de chaque mesure (`crosscheck-v1`, ≈ 200 jetons de sortie) ; tarifs de `src/cost.ts` (USD par million de jetons), sans cache.

| Modèle | Coût par programme | Avec l'API Batch (−50 %) |
|---|---|---|
| claude-sonnet-5-5 | 0.58 $ | 0.29 $ |
| claude-opus-5-5 | 1.16 $ | 0.58 $ |
