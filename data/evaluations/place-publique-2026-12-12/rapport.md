# Test n°1 : bilan automatique — corpus `place-publique-2026-12-12`

Généré par `npm run evaluate -- bilan --corpus place-publique-2026-12-12`. Échantillons tirés avec la graine 2027 (`echantillon.json`).

## Contrôles automatiques (39 mesures publiées)
- Citations exactes : 39 / 39 (100.0 %).
- Chiffres de la fiche présents dans la citation : 39 / 39 (100.0 %).
- Auto-validation : 39 / 39 (100.0 %) ; statuts : auto_validee 39.

## Rappel (lecture indépendante de 20 pages tirées au sort)
Lecteur : Claude (session Claude Code, 2026-12-12) ; pages du livret PDF déjà lues pour le bilan de place-publique-2026-12 (texte identique, même empreinte) : engagements transposés et revérifiés mot pour mot ; pages 7, 9 et 15 du livret, page de méthodologie du simulateur et page d'accueil lues ; les parties en ligne du livret reprennent son texte : engagements des pages correspondantes, retrouvés mot pour mot. Consigne : Relever, page par page, chaque engagement de politique publique (ce que le candidat ferait ou ferait faire une fois élu), avec sa citation exacte. Exclus : constats, chiffres de diagnostic, rappels historiques, chiffrages de financement, slogans sans action identifiable, annonces de publications à venir, exemples illustratifs de la page 23 (personnages fictifs). Un engagement qui regroupe plusieurs actions séparables est découpé ; un engagement répété sur une autre page est relevé à chaque fois.

- Engagements relevés : 56 ; appariés automatiquement à une mesure publiée (citations proches) : 56 ; couverts par une mesure à la citation différente (`couverture.json`) : 0.
- Rappel automatique seul : 100.0 % (IC 95 % : 93.6 % – 100.0 %, n = 56).
- **Rappel : 100.0 % (IC 95 % : 93.6 % – 100.0 %, n = 56).**

Couverts par une autre citation :
- aucun

Engagements non couverts :
- aucun

## Précision et paramètres (relecture de 39 mesures tirées au sort)
Lecteur : Claude (session Claude Code, 2026-12-12) ; les 33 fiches reportées de place-publique-2026-12 ont le même texte (seuls les numéros de page du corpus changent) : verdicts du 10 décembre transposés, y compris les deux écarts dont le résumé a été corrigé depuis ; les 6 fiches nouvelles relues contre leurs citations ; même modèle que l'extraction. Consigne : Sens : la fiche (titre, résumés, phrases d'effet) dit ce que dit la citation, sans ajout, omission qui change le sens, ni engagement plus fort ou plus faible. Paramètres : taux, montants, durées, seuils et date d'effet conformes au programme ; « sans_parametre » si la fiche n'en porte aucun.

- **Précision : 94.9 % (IC 95 % : 83.1 % – 98.6 %, n = 39).**
- **Paramètres justes : 100.0 % (IC 95 % : 83.9 % – 100.0 %, n = 20).**

Écarts relevés :
- m-b35e63c67c6f : sens incorrect, paramètres sans_parametre — Résumé simple : « La France proposerait à ses partenaires un grand emprunt » est plus faible que « nous lancerons avec nos partenaires européens un grand emprunt ». Verdict du 10 décembre conservé : le bilan mesure l'extraction ; le résumé a été corrigé depuis.
- m-f5d7115c639a : sens incorrect, paramètres sans_parametre — Résumé simple : « la France sortirait du libre-échange » est plus fort que « en sortant des logiques de libre-échange ». Verdict du 10 décembre conservé : le bilan mesure l'extraction ; le résumé a été corrigé depuis.

## Coût d'une extraction par l'API (estimation ≈)
Volumes réels : corpus 70 460 caractères (34 pages), sorties d'extraction 57 314 caractères, 39 mesures. Hypothèses : ≈ 3 caractères par jeton ; deux extractions indépendantes (A et B), chaque page envoyée avec le prompt `extract-v2` ; relecture croisée de chaque mesure (`crosscheck-v1`, ≈ 200 jetons de sortie) ; tarifs de `src/cost.ts` (USD par million de jetons), sans cache.

| Modèle | Coût par programme | Avec l'API Batch (−50 %) |
|---|---|---|
| claude-sonnet-5-5 | 0.95 $ | 0.47 $ |
| claude-opus-5-5 | 1.90 $ | 0.95 $ |
