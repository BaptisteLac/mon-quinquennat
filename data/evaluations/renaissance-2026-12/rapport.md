# Test n°1 : bilan automatique — corpus `renaissance-2026-12`

Généré par `npm run evaluate -- bilan --corpus renaissance-2026-12`. Échantillons tirés avec la graine 2027 (`echantillon.json`).

## Contrôles automatiques (176 mesures publiées)
- Citations exactes : 176 / 176 (100.0 %).
- Chiffres de la fiche présents dans la citation : 176 / 176 (100.0 %).
- Auto-validation : 176 / 176 (100.0 %) ; statuts : auto_validee 176.

## Rappel (lecture indépendante de 20 pages tirées au sort)
Lecteur : Claude (session Claude Code, 2026-12-10), lecture des vingt pages tirées pour relever chaque engagement, y compris secondaire ; même modèle que l'extraction. Rappel et précision calculés sur les 176 mesures de l'extraction, avant les corrections tirées de ces lectures (4 mesures ajoutées depuis la page « Dette écologique » et date d'effet du droit à la climatisation corrigée, le 2026-12-10). Consigne : Relever, page par page, chaque engagement de politique publique (ce que le candidat ferait ou ferait faire une fois élu), avec sa citation exacte. Exclus : constats, chiffres de diagnostic, rappels historiques, chiffrages de financement, slogans sans action identifiable, listes « Autres mesures » et « Dans les actualités » (renvois vers d'autres pages). Un engagement qui regroupe plusieurs actions séparables est découpé. La page « Dette écologique » est une page de chantier : ses orientations formulées comme des engagements (« nous devons… », « Je veux une France… ») sont relevées.

- Engagements relevés : 36 ; appariés automatiquement à une mesure publiée (citations proches) : 30 ; couverts par une mesure à la citation différente (`couverture.json`) : 2.
- Rappel automatique seul : 83.3 % (IC 95 % : 68.1 % – 92.1 %, n = 36).
- **Rappel : 88.9 % (IC 95 % : 74.7 % – 95.6 %, n = 36).**

Couverts par une autre citation :
- « En sortant notamment de notre dépendance aux énergies fossiles. » → m-56e9b4846589 (« Plan Messmer II : ramener les énergies fossiles à 30 % en 2035 » porte la sortie de la dépendance aux énergies fossiles)
- « Gabriel Attal veut créer des fonds pour investir dans les entreprises de la défense. » → m-62f7e50c4741 (« Créer des fonds d'investissement dédiés aux PME et ETI de la défense » : même engagement, citée par le chapeau de la même page)

Engagements non couverts :
- renaissance-2026-12-programme-dette-ecologique p. 1 : « nous devons tripler notre rythme annuel de réduction des émissions entre maintenant et 2030 : passer de 1,8 % à 5 % par an » — nous devons tripler notre rythme annuel de réduction des émissions entre maintenant et 2030 : passer de 1,8 % à 5 % par an
- renaissance-2026-12-programme-dette-ecologique p. 1 : « une rénovation thermique massive pour que chaque foyer soit protégé des canicules comme du froid » — une rénovation thermique massive pour que chaque foyer soit protégé des canicules comme du froid
- renaissance-2026-12-programme-dette-ecologique p. 1 : « l’électrique développé massivement et accessible à tous » — l’électrique développé massivement et accessible à tous
- renaissance-2026-12-programme-dette-ecologique p. 1 : « une industrie décarbonée qui crée les emplois de demain sur notre territoire » — une industrie décarbonée qui crée les emplois de demain sur notre territoire

## Précision et paramètres (relecture de 40 mesures tirées au sort)
Lecteur : Claude (session Claude Code, 2026-12-10), relecture de chaque fiche tirée contre ses citations et la page source ; même modèle que l'extraction. Consigne : Sens : la fiche (titre, résumés, phrases d'effet) dit ce que dit la citation, sans ajout, omission qui change le sens, ni engagement plus fort ou plus faible. Paramètres : taux, montants, durées, seuils et date d'effet conformes au programme ; « sans_parametre » si la fiche n'en porte aucun.

- **Précision : 100.0 % (IC 95 % : 91.2 % – 100.0 %, n = 40).**
- **Paramètres justes : 94.1 % (IC 95 % : 73.0 % – 99.0 %, n = 17).**

Écarts relevés :
- m-4f8111f02ed4 : sens correct, paramètres faux — Date d'effet : la fiche garde la date par défaut (1er janvier 2028) alors que le programme écrit « Ce droit doit protéger les Français dès l'été prochain ».

## Coût d'une extraction par l'API (estimation ≈)
Volumes réels : corpus 402 862 caractères (185 pages), sorties d'extraction 221 246 caractères, 176 mesures. Hypothèses : ≈ 3 caractères par jeton ; deux extractions indépendantes (A et B), chaque page envoyée avec le prompt `extract-v1` ; relecture croisée de chaque mesure (`crosscheck-v1`, ≈ 200 jetons de sortie) ; tarifs de `src/cost.ts` (USD par million de jetons), sans cache.

| Modèle | Coût par programme | Avec l'API Batch (−50 %) |
|---|---|---|
| claude-sonnet-5-5 | 3.84 $ | 1.92 $ |
| claude-opus-5-5 | 7.68 $ | 3.84 $ |
