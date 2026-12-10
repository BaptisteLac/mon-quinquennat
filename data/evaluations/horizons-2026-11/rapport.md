# Test n°1 : bilan automatique — corpus `horizons-2026-11`

Généré par `npm run evaluate -- bilan --corpus horizons-2026-11`. Échantillons tirés avec la graine 2027 (`echantillon.json`).

## Contrôles automatiques (155 mesures publiées)
- Citations exactes : 155 / 155 (100.0 %).
- Chiffres de la fiche présents dans la citation : 155 / 155 (100.0 %).
- Auto-validation : 155 / 155 (100.0 %) ; statuts : auto_validee 155.

## Rappel (lecture indépendante de 4 pages tirées au sort)
Lecteur : Claude (session Claude Code, 2026-11-26), lecture des quatre pages tirées au sort pour relever chaque engagement, y compris secondaire ; même modèle que l'extraction ; complétée le 2026-12-10 par une seconde lecture indépendante des mêmes pages (session Claude Code, même modèle), qui a relevé 7 engagements de plus. Rappel calculé sur les 155 mesures de l'extraction, avant les corrections tirées de ces lectures (4 mesures ajoutées le 2026-11-26, 5 mesures et des citations ajoutées le 2026-12-10). Consigne : Relever, page par page, chaque engagement de politique publique (ce que le candidat ferait ou ferait faire une fois élu), avec sa citation exacte. Exclus : constats, chiffres de diagnostic, rappels historiques, chiffrages de financement, slogans de thème sans action identifiable. Un engagement qui regroupe plusieurs actions séparables est découpé.

- Engagements relevés : 70 ; appariés automatiquement à une mesure publiée (citations proches) : 53 ; couverts par une mesure à la citation différente (`couverture.json`) : 8.
- Rappel automatique seul : 75.7 % (IC 95 % : 64.5 % – 84.2 %, n = 70).
- **Rappel : 87.1 % (IC 95 % : 77.3 % – 93.1 %, n = 70).**

Couverts par une autre citation :
- « aligner l’exécution des peines des grands trafiquants sur celle des terroristes » → m-02279cf8dfdc (Même engagement, cité depuis la page Sécurité.)
- « Les jeunes des classes moyennes qui travaillent et ont des enfants seront par ailleurs exemptés d’impôt sur le revenu pendant trois ans après la naissance. » → m-719b9b8b4d8a (Même engagement, cité depuis la page Famille (impôt sur le revenu supprimé pour les classes moyennes les trois premières années de l'enfant).)
- « des tests de décodage seront organisés pour repérer très tôt les élèves en difficulté » → m-356333951522 (La fiche sur la lecture dès la maternelle reprend les tests de décodage.)
- « pour les professeurs, l’IA sera encouragée pour la préparation des cours » → m-ad7d78bea9f5 (La fiche sur l'IA à l'école le reprend dans son résumé (citation ajoutée le 2026-12-10).)
- « Faire de la lutte contre le narcotrafic une priorité aux Antilles notamment avec une présence en mer renforcée. » → m-c29533cee5e8 (Même engagement (navires doublés aux Antilles contre le narcotrafic), cité depuis la page Défense.)
- « relancer une conférence régionale sur les sargasses dans les Antilles, lancer un plan de protection des mangroves et des coraux » → m-a98d6ba6cbcc (La fiche de la loi de programmation économique pour les outre-mer reprend sargasses, mangroves et coraux dans son résumé.)
- « Il demandera aussi que Frontex, l’agence européenne de garde-frontières aujourd’hui absente de Mayotte, aide à accélérer ces retours. » → m-cb2338271415 (La fiche du centre de retour le reprend dans son résumé (citation ajoutée le 2026-12-10).)
- « Il veut aider les territoires ultramarins à adapter leur agriculture au changement climatique » → m-a98d6ba6cbcc (La fiche de la loi de programmation économique pour les outre-mer le reprenait dans son résumé (mesure distincte créée le 2026-12-10).)

Engagements non couverts :
- horizons-2026-11-programme-ecole p. 1 : « le renforcement de l’écoute, à l’image du 3018, le numéro national contre le harcèlement, dont les moyens doivent être consolidés » — Le renforcement de l’écoute, à l’image du 3018, le numéro national contre le harcèlement, dont les moyens doivent être consolidés
- horizons-2026-11-programme-ecole p. 1 : « mieux les associer au projet d’établissement » — Associer davantage les enseignants au projet d'établissement
- horizons-2026-11-programme-outre-mer p. 1 : « la question de la surrémunération ne sera pas abordée lors du prochain quinquennat » — La question de la surrémunération ne sera pas abordée lors du prochain quinquennat
- horizons-2026-11-programme-outre-mer p. 1 : « À La Réunion, il veut accélérer la création de retenues collinaires pour stocker l’eau qui tombe. » — À La Réunion, il veut accélérer la création de retenues collinaires pour stocker l’eau qui tombe
- horizons-2026-11-programme-outre-mer p. 1 : « Édouard Philippe est convaincu qu’il est dans l’intérêt général de développer le ferroviaire à La Réunion et en Guyane » — Édouard Philippe est convaincu qu’il est dans l’intérêt général de développer le ferroviaire à La Réunion et en Guyane
- horizons-2026-11-programme-outre-mer p. 1 : « mobilisera tous les leviers, de l’aide au développement aux visas, en passant par les accords de coopération et les transferts de fonds, contre tout État qui voudrait faire de Mayotte un moyen de pression sur la France » — Mobilisera tous les leviers, de l’aide au développement aux visas, en passant par les accords de coopération et les transferts de fonds, contre tout État qui voudrait faire de Mayotte un moyen de pres
- horizons-2026-11-programme-outre-mer p. 1 : « Plus largement, il veut développer la présence en mer de l’État et de nos armées dans tous les Outre-mer. » — Développer la présence en mer de l'État et des armées dans tous les outre-mer
- horizons-2026-11-programme-outre-mer p. 1 : « faciliter leur intégration dans leur environnement régional, par des accords universitaires et économiques, pour en faire des hubs régionaux d’excellence » — Intégrer les outre-mer dans leur région par des accords universitaires et économiques
- horizons-2026-11-programme-outre-mer p. 1 : « développer les énergies renouvelables et l’économie bleue » — Développer les énergies renouvelables et l'économie bleue outre-mer

## Précision et paramètres (relecture de 40 mesures tirées au sort)
Lecteur : Claude (session Claude Code, 2026-11-26), relecture de chaque fiche tirée contre ses citations et la page source ; même modèle que l'extraction. Consigne : Sens : la fiche (titre, résumés, phrases d'effet) dit ce que dit la citation, sans ajout, omission qui change le sens, ni engagement plus fort ou plus faible. Paramètres : taux, montants, durées, seuils et date d'effet conformes au programme ; « sans_parametre » si la fiche n'en porte aucun.

- **Précision : 100.0 % (IC 95 % : 91.2 % – 100.0 %, n = 40).**
- **Paramètres justes : 100.0 % (IC 95 % : 77.2 % – 100.0 %, n = 13).**

Écarts relevés :
- aucun

## Coût d'une extraction par l'API (estimation ≈)
Volumes réels : corpus 131 053 caractères (18 pages), sorties d'extraction 168 801 caractères, 155 mesures. Hypothèses : ≈ 3 caractères par jeton ; deux extractions indépendantes (A et B), chaque page envoyée avec le prompt `extract-v1` ; relecture croisée de chaque mesure (`crosscheck-v1`, ≈ 200 jetons de sortie) ; tarifs de `src/cost.ts` (USD par million de jetons), sans cache.

| Modèle | Coût par programme | Avec l'API Batch (−50 %) |
|---|---|---|
| claude-sonnet-5-5 | 1.99 $ | 1.00 $ |
| claude-opus-5-5 | 3.98 $ | 1.99 $ |
