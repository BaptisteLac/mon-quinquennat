# Mon quinquennat

**Vis ton quinquennat 2027–2032 selon les programmes officiels des candidats à la présidentielle.**

Tu crées ton personnage (âge, famille, travail, logement…), tu choisis jusqu'à trois candidats, et tu traverses cinq années mois par mois. À la fin, un ticket de caisse « Ma vie en 2032 » montre ce qui change pour toi : ton portefeuille, ton temps, ta vie. Chaque ligne renvoie à la phrase exacte du programme qui la justifie.

> Projet en construction. Lancement visé avant le 1er tour de l'élection présidentielle 2027.
> Démo en cours : [mon-quinquennat.vercel.app](https://mon-quinquennat.vercel.app)

**Stack** : Next.js 16 · React 19 · TypeScript · Zod · Python / OpenFisca · Pydantic · LLM (Claude) · GitHub Actions · Vitest · Playwright · pytest

**Où en est le pipeline IA** (bilan sur le programme Nouvelle Énergie, 260 mesures, [détails](spikes/extraction/RESULTATS.md)) :

| Citations exactes | Précision | Rappel |
|---|---|---|
| 260 / 260 (100 %) | 97,5 % | 90,7 % |

## Ce qui le distingue
- **Sourcé jusqu'à la phrase.** Une mesure n'apparaît que si elle cite mot pour mot un programme officiel, archivé et horodaté.
- **Calculé, pas deviné.** Les montants viennent d'[OpenFisca](https://openfisca.org), le moteur de calcul open source de la législation française, ou de formules publiques. L'IA lit les programmes ; elle ne calcule jamais.
- **Neutre.** Même traitement pour tous les candidats, ordre tiré au sort, aucune couleur de parti.
- **Privé.** Ton profil ne quitte pas ton navigateur. Le serveur calcule tous les candidats à chaque fois et ne sait pas lesquels tu as choisis.
- **Automatisé et vérifiable.** Les programmes sont surveillés chaque semaine ; chaque mesure passe six contrôles automatiques, et le taux d'erreur mesuré est publié sur la page Méthode.

## Comment ça marche
```
programme officiel ──► archive + empreinte ──► extraction IA ──► 6 contrôles ──► publication
                                                                      │
                                                                      └─► doute → file d'exceptions
profil (navigateur) ──► API sans état ──► OpenFisca / formules ──► ticket
```

Détails : [`docs/cadrage.md`](docs/cadrage.md).

## Développement
Prérequis : Node 22 (`.nvmrc`), Python 3.11+ pour la partie calcul.

```bash
npm install
npm run typecheck
npm test
```

Étape en cours : [tests de faisabilité](docs/faisabilite.md).

## Signaler une erreur
Une mesure mal comprise, un chiffre faux ? Ouvre une issue avec le lien de la fiche concernée. Chaque correction devient un cas de test.

## Licence
À définir.

---

## In English

**Mon quinquennat** simulates how each 2027 French presidential programme would change *your* life (money, time, daily life) from 2027 to 2032. Work in progress, launch planned before the first round.

**Why it is interesting technically**
- **LLM extraction pipeline with guardrails.** Official programmes are crawled, archived and hashed; an LLM extracts structured measures (Zod schema), then six automatic checks run: schema, verbatim quote present in the archive, every number present in the quote, an independent meaning review bound to a content hash, and a confidence score that routes doubtful measures to a GitHub issue queue (`/approuver`, `/rejeter`, `/corriger`).
- **Measured, not assumed.** On a 260-measure programme: 100% exact quotes, 97.5% precision, 90.7% recall, published on the Method page.
- **The LLM never computes money.** Amounts come from [OpenFisca](https://openfisca.org) (French tax and benefit engine) behind a stateless Python service, or from whitelisted public formulas.
- **Privacy by design.** The profile stays in the browser; the API computes every candidate on each call, so the server never knows which ones you picked.
- **Monorepo**: Next.js app (`apps/web`), shared schema and formulas packages, Python calc service (`calc/`), scheduled GitHub Actions for monitoring programme changes. Unit tests (Vitest, pytest) and end-to-end tests (Playwright).

Built by [Baptiste Lacoste](https://www.linkedin.com/in/lacostebaptiste), with Claude Code as a pair programmer.

