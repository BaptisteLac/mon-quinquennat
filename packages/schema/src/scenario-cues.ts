/**
 * Contrôle « attributs cités » : un attribut de scénario n'existe que si sa citation contient
 * le mot qui le fonde (« référendum » pour `referendum`, « progressivement » pour `progressif`…).
 * Condition nécessaire, pas suffisante : la citation doit aussi être trouvée mot pour mot dans le
 * programme (contrôle « citation exacte »), et l'extraction choisit la valeur en lisant le texte.
 * Liste fermée, la même pour tous les candidats.
 */
import type { Indexation, LegalRoute, Phasing } from "./measure.ts";

/** Minuscules, apostrophes et espaces normalisés, accents conservés. */
export function normalizeCueText(text: string): string {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[‘’‚‛ʼ`´]/g, "'")
    .replace(/[\s  ]+/g, " ");
}

/** Limite de mot Unicode : `\b` de JavaScript ignore les lettres accentuées (« à », « é »). */
const B = String.raw`(?:(?<![\p{L}\d])(?=[\p{L}\d])|(?<=[\p{L}\d])(?![\p{L}\d]))`;
function w(pattern: string): RegExp {
  return new RegExp(pattern.replaceAll(String.raw`\b`, B), "u");
}

const YEAR = /\b20[2-5]\d\b/;

export const LEGAL_ROUTE_CUES: Record<LegalRoute, readonly RegExp[]> = {
  decret: [w(String.raw`\bdécrets?\b`), w(String.raw`\bréglementaires?\b`)],
  ordonnance: [w(String.raw`\bordonnances?\b`)],
  loi: [w(String.raw`\blois?\b`), w(String.raw`\blégislati`), w(String.raw`\bparlement`)],
  loi_organique: [w(String.raw`\bloi organique\b`)],
  loi_de_finances: [w(String.raw`\bloi de finances\b`), w(String.raw`\bbudgets?\b`), w(String.raw`\bplf\b`)],
  loi_de_financement_secu: [w(String.raw`\bfinancement de la sécurité sociale\b`), w(String.raw`\bp?lfss\b`)],
  revision_constitutionnelle: [w(String.raw`\bconstitution`)],
  referendum: [w(String.raw`\bréférendum`), w(String.raw`\breferendum`)],
  accord_international: [
    w(String.raw`\beurop`),
    w(String.raw`\bue\b`),
    w(String.raw`\bbruxelles\b`),
    w(String.raw`\btraités?\b`),
    w(String.raw`\binternationa`),
    w(String.raw`\bonu\b`),
    w(String.raw`\bnations unies\b`),
  ],
  negociation_sociale: [w(String.raw`\bpartenaires sociaux\b`), w(String.raw`\bnégoci`), w(String.raw`\bdialogue social\b`), w(String.raw`\bsyndica`)],
};

export const INDEXATION_CUES: Record<Indexation, readonly RegExp[]> = {
  montant_en_euros: [w(String.raw`\d\s*(€|euros?\b)`)],
  taux: [w(String.raw`\d\s*(%|pour ?cents?\b|points?\b)`)],
  indexe_prix: [w(String.raw`\b(index|revaloris|suivr|suivant|suivra)[^.;]*\b(inflation|prix|coût de la vie)`)],
  indexe_salaires: [w(String.raw`\b(index|revaloris|suivr|suivant|suivra)[^.;]*\b(salaires?|smic)\b`)],
  gel: [w(String.raw`\bgel\b`), w(String.raw`\bgeler\b`), w(String.raw`\bgel(é|e)e?s?\b`), w(String.raw`\bdésindex`), w(String.raw`\bsous-index`), w(String.raw`\bannée blanche\b`), w(String.raw`\bpas revaloris`)],
};

export const PHASING_CUES: Record<Phasing, readonly RegExp[]> = {
  immediat: [
    w(String.raw`\bdès\b`),
    w(String.raw`\bimmédiat`),
    w(String.raw`\bpremier jour\b`),
    w(String.raw`\b(cent|100) (premiers )?jours\b`),
    w(String.raw`\bpremiers mois\b`),
    w(String.raw`\bsans attendre\b`),
    w(String.raw`\bpremière année\b`),
    w(String.raw`\bpremier été\b`),
  ],
  progressif: [
    w(String.raw`\bprogressi`),
    w(String.raw`\bgradu`),
    w(String.raw`\bpar (étapes|paliers?|tranches)\b`),
    w(String.raw`\bchaque année\b`),
    w(String.raw`\bmontée en (charge|puissance)\b`),
    w(String.raw`\bpas à pas\b`),
    w(String.raw`\b(en|sur) \w+ ans\b`),
    w(String.raw`\btrajectoire\b`),
    w(String.raw`\bd'ici\b`),
  ],
  echeance: [w(String.raw`\bd'ici\b`), w(String.raw`\bà l'horizon\b`), w(String.raw`\bavant\b`), w(String.raw`\bfin du (quinquennat|mandat)\b`), w(String.raw`\bau terme\b`), YEAR],
};

export type CueCheck = { ok: true } | { ok: false; reason: string };

function matches(cues: readonly RegExp[], quote: string): boolean {
  const text = normalizeCueText(quote);
  return cues.some((re) => re.test(text));
}

export function checkLegalRouteCue(value: LegalRoute, quote: string): CueCheck {
  return matches(LEGAL_ROUTE_CUES[value], quote)
    ? { ok: true }
    : { ok: false, reason: `voie juridique « ${value} » sans mot qui la fonde dans la citation` };
}

export function checkIndexationCue(value: Indexation, quote: string): CueCheck {
  return matches(INDEXATION_CUES[value], quote)
    ? { ok: true }
    : { ok: false, reason: `indexation « ${value} » sans mot qui la fonde dans la citation` };
}

/** Le rythme doit être fondé par un mot de la citation ; une année, si elle est donnée, doit y être écrite. */
export function checkPhasingCue(value: Phasing, year: number | null, quote: string): CueCheck {
  if (!matches(PHASING_CUES[value], quote)) {
    return { ok: false, reason: `rythme « ${value} » sans mot qui le fonde dans la citation` };
  }
  if (year !== null && !normalizeCueText(quote).includes(String(year))) {
    return { ok: false, reason: `année ${year} absente de la citation` };
  }
  return { ok: true };
}
