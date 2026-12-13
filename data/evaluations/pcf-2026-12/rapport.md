# Test n°1 : bilan automatique — corpus `pcf-2026-12`

Généré par `npm run evaluate -- bilan --corpus pcf-2026-12`. Échantillons tirés avec la graine 2027 (`echantillon.json`).

## Contrôles automatiques (20 mesures publiées)
- Citations exactes : 20 / 20 (100.0 %).
- Chiffres de la fiche présents dans la citation : 20 / 20 (100.0 %).
- Auto-validation : 20 / 20 (100.0 %) ; statuts : auto_validee 20.

## Rappel (lecture indépendante de 20 pages tirées au sort)
Lecteur : Claude (session Claude Code, 2026-12-13), lecture des vingt pages tirées pour relever chaque engagement ; même modèle que l'extraction, lecture faite après l'extraction. Consigne : Relever, page par page, chaque engagement de politique publique (ce que le candidat ferait ou ferait faire une fois élu), avec sa citation exacte ; un engagement qui regroupe plusieurs actions séparables est découpé. Exclus : constats, chiffres de contexte, déclarations passées (« il a exigé… »). La page « Nos propositions » reprend mot pour mot les vingt pages-mesures : ses engagements sont relevés sur les pages-mesures, pour ne pas les compter deux fois.

- Engagements relevés : 45 ; appariés automatiquement à une mesure publiée (citations proches) : 43 ; couverts par une mesure à la citation différente (`couverture.json`) : 0.
- Rappel automatique seul : 95.6 % (IC 95 % : 85.2 % – 98.8 %, n = 45).
- **Rappel : 95.6 % (IC 95 % : 85.2 % – 98.8 %, n = 45).**

Couverts par une autre citation :
- aucun

Engagements non couverts :
- pcf-2026-12-de-la-production-d-electricite-decarbonee-d-ici-2050 p. 1 : « Cette transition serait organisée et financée par l'État, dans le cadre d'un pôle public de l'énergie qui échapperait aux règles du marché. » — Transition organisée et financée par l'État
- pcf-2026-12-les-budgets-et-l-independance-des-medias-publics p. 1 : « défend une télévision et une radio publiques qui investissent dans des programmes accessibles à tous, avec moins de publicité » — Moins de publicité

## Précision et paramètres (relecture de 20 mesures tirées au sort)
Lecteur : Claude (session Claude Code, 2026-12-13), relecture de chaque fiche tirée contre ses citations et la page source ; même modèle que l'extraction. Consigne : Sens : la fiche (titre, résumés, phrases d'effet) dit ce que dit la citation, sans ajout, omission qui change le sens, ni engagement plus fort ou plus faible. Paramètres : taux, montants, durées, seuils et date d'effet conformes au programme ; « sans_parametre » si la fiche n'en porte aucun.

- **Précision : 100.0 % (IC 95 % : 83.9 % – 100.0 %, n = 20).**
- **Paramètres justes : 100.0 % (IC 95 % : 77.2 % – 100.0 %, n = 13).**

Écarts relevés :
- aucun

## Coût d'une extraction par l'API (estimation ≈)
Volumes réels : corpus 28 252 caractères (21 pages), sorties d'extraction 28 832 caractères, 20 mesures. Hypothèses : ≈ 3 caractères par jeton ; deux extractions indépendantes (A et B), chaque page envoyée avec le prompt `extract-v2` ; relecture croisée de chaque mesure (`crosscheck-v1`, ≈ 200 jetons de sortie) ; tarifs de `src/cost.ts` (USD par million de jetons), sans cache.

| Modèle | Coût par programme | Avec l'API Batch (−50 %) |
|---|---|---|
| claude-sonnet-5-5 | 0.51 $ | 0.25 $ |
| claude-opus-5-5 | 1.01 $ | 0.51 $ |
