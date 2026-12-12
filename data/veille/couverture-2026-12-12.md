# Contrôle de couverture croisé — 12 décembre 2026

Comparaison de nos mesures publiées avec deux sites tiers qui recensent les programmes, pour repérer des engagements manqués. **Leurs listes ne sont jamais une source** : chaque écart est vérifié sur le site officiel du candidat, et seule une citation du site officiel entre dans une mesure.

## Sites tiers et conditions d'utilisation

| Site | Ce qu'il publie | Conditions | Usage retenu |
|---|---|---|---|
| votons-2027.fr | Mesures par candidat et par thème, chacune citée avec un lien vers sa source | Contenus éditoriaux et données agrégées citables avec attribution et lien vers la source primaire ; contenus tiers (programmes officiels) sous leur licence d'origine ; `robots.txt` autorise `/candidats/` (interdit `/api/`) | Lecture des pages `/candidats/<id>/programme/<thème>` (8 thèmes), une page à la fois, pour contrôle interne. Rien n'est republié. |
| poligraph.fr | 51 candidatures, 6 179 mesures ; API publique documentée (`/api/docs`) | Données « réutilisables pour des usages pédagogiques, journalistiques et de recherche » avec citation ; chaque catégorie garde la licence de sa source ; `robots.txt` : `Crawl-delay: 60`, pages paginées (`?page=`) interdites | L'API ne publie pas les mesures de la présidentielle et les pages de mesures sont paginées (interdites aux robots) derrière une vérification anti-robots : non exploité. Constat utile : pour Gabriel Attal, Poligraph cite les conventions thématiques de Renaissance (`doc.parti.re`), documents du parti et non programme du candidat. |

## Résultats par candidat (appariement automatique des citations, puis lecture des écarts)

| Candidat | votons-2027 | Source citée par votons | Écarts confirmés sur le site officiel | Suite |
|---|---|---|---|---|
| Gabriel Attal | 137 mesures | attalpresident.fr/programme | Aucun engagement manqué dans la collecte du 10/12 (les écarts restants ne figuraient pas sur le site ; le prix de 75 €/MWh pour les ménages y apparaît le 11/12, le référendum européen toujours pas). **Le site a été restructuré le 11/12** : quatre priorités à la place des six pages de chantier, une cinquantaine de pages-mesures réécrites (dont le droit au brut : suppression de la CSG, jusqu'à 270 €/mois dès l'été 2027 ; Messmer II : 75 €/MWh pour les ménages) et 24 nouvelles pages, dont 13 « propositions des jeunes » que le site dit absentes des mesures du candidat. | Nouvelle collecte `renaissance-2026-12-12` : 47 fiches recalées, 5 retirées (texte disparu), 11 mesures nouvelles (186) ; rappel 45/45 après 3 sous-mesures ajoutées, précision 40/40. |
| Raphaël Glucksmann | 279 mesures | place-publique.eu, « L'Acte I » (document du parti Place publique, « vision pour notre nation », sans le nom du candidat) | Hors programme du candidat (même règle que les conventions de Renaissance). En revanche, le simulateur officiel **monsalaire.glucks2027.fr** (« © 2026 Campagne de Raphaël Glucksmann ») publie le SMIC à 1 700 € net au 1er septembre 2027, une CSG progressive jusqu'à 4 000 € net, la prime d'activité recalibrée et le financement par les très grandes successions ; et six pages en ligne du livret ont été ajoutées le 10/12 au soir. | Nouvelle collecte `place-publique-2026-12-12` : 6 mesures de plus (39). |
| Dominique de Villepin | 234 mesures | lafrancehumaniste.fr/programme/reussir-a-nouveau/ | Aucun : les 234 sont couvertes par nos 258 mesures. | — |
| David Lisnard | 245 mesures | unenouvelleenergie.fr/notre-programme/ | Quatre points détaillés du *Livre noir de la bureaucratie* absents de nos fiches (« Zéro papier imposé », « Fin du fétichisme du mot », dérogations locales entre deux lois, retards de paiement public alignés sur la loi LME). | Ajoutés en sous-mesures des fiches existantes (`nouvelle-energie-2026-11`). « Garantir la souveraineté sur les semences… » (titre d'objectif du carnet agriculture, sans action identifiable) n'est pas retenu. |
| Bruno Retailleau | 133 mesures | avecretailleau.fr/projet | Aucun. | — |
| Édouard Philippe | 117 mesures | edouardphilippe.fr | Les écarts viennent de la version d'octobre du site (DATAR 2.0, plan « Aisance aquatique »…), absente du site refondu en novembre : rien à ajouter, le site actuel fait foi. | — |
| Jean-Luc Mélenchon | 1 034 mesures | melenchon2027.fr/programme/livre/ | Aucun (4 phrases d'intention générale, couvertes par les mesures sur l'urgence sociale et les traités européens). | — |

## Idées à retenir des sites tiers
- Glucksmann publie lui-même un calculateur de gain de revenu (célibataire sans enfant, temps plein) : ce sont ses propres hypothèses, pas une source de calcul pour nous (le LLM ne calcule pas, et nos montants viennent d'OpenFisca ou de la liste blanche).
- votons-2027 date chaque page et rappelle que les données changent en continu : le contrôle de couverture gagnerait à tourner après chaque veille hebdomadaire.
