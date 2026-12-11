# Test n°1 : bilan automatique — corpus `france-humaniste-2026-12`

Généré par `npm run evaluate -- bilan --corpus france-humaniste-2026-12`. Échantillons tirés avec la graine 2027 (`echantillon.json`).

## Contrôles automatiques (258 mesures publiées)
- Citations exactes : 258 / 258 (100.0 %).
- Chiffres de la fiche présents dans la citation : 258 / 258 (100.0 %).
- Auto-validation : 258 / 258 (100.0 %) ; statuts : auto_validee 258.

## Rappel (lecture indépendante de 20 pages tirées au sort)
Lecteur : Claude (session Claude Code, 2026-12-10), lecture des vingt pages tirées pour relever chaque engagement ; même modèle que l'extraction, lecture faite après l'extraction. Consigne : Relever, page par page, chaque engagement de politique publique (ce que le candidat ferait ou ferait faire une fois élu), avec sa citation exacte : chaque proposition numérotée, plus les engagements des textes d'introduction formulés comme des actions. Un engagement qui regroupe plusieurs actions séparables est découpé. Exclus : constats et diagnostics, rappels historiques, lettre et conclusion du candidat sans action identifiable, aperçus des propositions sur la page d'accueil (renvois tronqués vers les chapitres, déjà relevés dans les chapitres).

- Engagements relevés : 137 ; appariés automatiquement à une mesure publiée (citations proches) : 135 ; couverts par une mesure à la citation différente (`couverture.json`) : 1.
- Rappel automatique seul : 98.5 % (IC 95 % : 94.8 % – 99.6 %, n = 137).
- **Rappel : 99.3 % (IC 95 % : 96.0 % – 99.9 %, n = 137).**

Couverts par une autre citation :
- « Il faut d’une part développer une politique des lieux de vie pour que l’espace public soit à nouveau moment de rencontre. » → m-5f8c28d428b6 (La proposition 178, juste après sur la même page, met en œuvre cette politique des lieux de vie (dotations pour des cafés et des lieux de vie dans les petites communes).)

Engagements non couverts :
- france-humaniste-2026-12-programme-reussir-a-nouveau-chapitre-17 p. 2 : « Il faut d’autre part une lutte adaptée contre les incivilités. » — Lutte adaptée contre les incivilités

## Précision et paramètres (relecture de 40 mesures tirées au sort)
Lecteur : Claude (session Claude Code, 2026-12-10), relecture de chaque fiche tirée contre ses citations et la page source ; même modèle que l'extraction. Consigne : Sens : la fiche (titre, résumés, phrases d'effet) dit ce que dit la citation, sans ajout, omission qui change le sens, ni engagement plus fort ou plus faible. Paramètres : taux, montants, durées, seuils et date d'effet conformes au programme ; « sans_parametre » si la fiche n'en porte aucun.

- **Précision : 100.0 % (IC 95 % : 91.2 % – 100.0 %, n = 40).**
- **Paramètres justes : 100.0 % (IC 95 % : 80.6 % – 100.0 %, n = 16).**

Écarts relevés :
- aucun

## Coût d'une extraction par l'API (estimation ≈)
Volumes réels : corpus 301 854 caractères (35 pages), sorties d'extraction 293 359 caractères, 258 mesures. Hypothèses : ≈ 3 caractères par jeton ; deux extractions indépendantes (A et B), chaque page envoyée avec le prompt `extract-v1` ; relecture croisée de chaque mesure (`crosscheck-v1`, ≈ 200 jetons de sortie) ; tarifs de `src/cost.ts` (USD par million de jetons), sans cache.

| Modèle | Coût par programme | Avec l'API Batch (−50 %) |
|---|---|---|
| claude-sonnet-5-5 | 3.57 $ | 1.78 $ |
| claude-opus-5-5 | 7.14 $ | 3.57 $ |
