# Test n°1 : bilan automatique — corpus `renaissance-2026-12-12`

Généré par `npm run evaluate -- bilan --corpus renaissance-2026-12-12`. Échantillons tirés avec la graine 2027 (`echantillon.json`).

## Contrôles automatiques (186 mesures publiées)
- Citations exactes : 186 / 186 (100.0 %).
- Chiffres de la fiche présents dans la citation : 186 / 186 (100.0 %).
- Auto-validation : 186 / 186 (100.0 %) ; statuts : auto_validee 186.

## Rappel (lecture indépendante de 20 pages tirées au sort)
Lecteur : Claude (session Claude Code, 2026-12-12), lecture des vingt pages tirées pour relever chaque engagement, y compris secondaire ; même modèle que l'extraction. Corpus recollecté après la restructuration du site du 11 décembre 2026. Rappel calculé après les corrections tirées de ces lectures : 3 sous-mesures ajoutées le 2026-12-12 (levée des obstacles et volet sobriété du plan Messmer II, « pas d'interdiction sans solution, pas de surtransposition ») ; avant elles, 42 engagements sur 45 étaient couverts (93,3 %). Consigne : Relever, page par page, chaque engagement de politique publique (ce que le candidat ferait ou ferait faire une fois élu), avec sa citation exacte. Exclus : constats, chiffres de diagnostic, rappels historiques, chiffrages de financement, slogans sans action identifiable, listes « Autres mesures » et « Dans les actualités » (renvois vers d'autres pages), listes de mesures des pages de priorités et de chapitres (renvois vers les pages-mesures, relues à part), pages « Proposition des jeunes du Pacte pour la jeunesse » (le site précise qu'elles ne figurent pas parmi les mesures du candidat). Un engagement qui regroupe plusieurs actions séparables est découpé.

- Engagements relevés : 45 ; appariés automatiquement à une mesure publiée (citations proches) : 42 ; couverts par une mesure à la citation différente (`couverture.json`) : 3.
- Rappel automatique seul : 93.3 % (IC 95 % : 82.1 % – 97.7 %, n = 45).
- **Rappel : 100.0 % (IC 95 % : 92.1 % – 100.0 %, n = 45).**

Couverts par une autre citation :
- « une révision en profondeur de l'AI Act européen, déséquilibré au détriment de la liberté d'entreprendre » → m-170316ef3001 (« Créer une politique européenne commune de l'IA… » porte la demande de révision en profondeur de l'AI Act (citation de la page PIAC))
- « Ces prix planchers s'accompagnent d'une contractualisation pluriannuelle de trois à cinq ans imposée à la grande distribution. » → m-df1a089d93c7 (« Imposer des contrats de trois à cinq ans entre la grande distribution et les producteurs » : même engagement, cité depuis sa propre page)
- « Il veut même permettre aux grands-parents de transmettre à leurs petits-enfants comme ils le font avec leurs enfants. » → m-8163cfb21c83 (« Aligner la fiscalité des donations aux petits-enfants sur celle des enfants » : même engagement, cité depuis sa propre page)

Engagements non couverts :
- aucun

## Précision et paramètres (relecture de 40 mesures tirées au sort)
Lecteur : Claude (session Claude Code, 2026-12-12), relecture de chaque fiche tirée contre ses citations et la page source ; même modèle que l'extraction. Verdicts du 2026-12-10 repris pour les fiches inchangées déjà tirées.. Consigne : Sens : la fiche (titre, résumés, phrases d'effet) dit ce que dit la citation, sans ajout, omission qui change le sens, ni engagement plus fort ou plus faible. Paramètres : taux, montants, durées, seuils et date d'effet conformes au programme ; « sans_parametre » si la fiche n'en porte aucun.

- **Précision : 100.0 % (IC 95 % : 91.2 % – 100.0 %, n = 40).**
- **Paramètres justes : 100.0 % (IC 95 % : 85.7 % – 100.0 %, n = 23).**

Écarts relevés :
- aucun

## Coût d'une extraction par l'API (estimation ≈)
Volumes réels : corpus 842 640 caractères (230 pages), sorties d'extraction 308 550 caractères, 186 mesures. Hypothèses : ≈ 3 caractères par jeton ; deux extractions indépendantes (A et B), chaque page envoyée avec le prompt `extract-v2` ; relecture croisée de chaque mesure (`crosscheck-v1`, ≈ 200 jetons de sortie) ; tarifs de `src/cost.ts` (USD par million de jetons), sans cache.

| Modèle | Coût par programme | Avec l'API Batch (−50 %) |
|---|---|---|
| claude-sonnet-5-5 | 6.10 $ | 3.05 $ |
| claude-opus-5-5 | 12.20 $ | 6.10 $ |
