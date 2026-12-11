/**
 * Extractions écrites dans une session Claude Code (sans appel d'API) : même contenu que la sortie
 * du LLM (`LlmMeasure`), avec des valeurs par défaut pour ne pas répéter les champs vides.
 * Fichiers : data/extractions/<corpus>/*.json ; relecture du sens : data/extractions/<corpus>/relecture.json.
 */
import { z } from "zod";
import { START_OF_TERM } from "./figures.js";
import { LlmMeasure, LlmScenario } from "./llm-schema.js";

/** Règle unique pour tous les candidats quand le programme ne donne pas de date. */
export const DEFAULT_SCHEDULE = {
  effectiveDate: "2028-01-01",
  dateOrigin: "estimee" as const,
  estimationRule: "Date non annoncée : 1er janvier suivant la première loi de finances du quinquennat (règle par défaut)",
};

/** Mesure annoncée pour l'entrée en fonction (« le premier jour », « dès son arrivée au pouvoir »). */
export const START_OF_TERM_SCHEDULE = {
  effectiveDate: START_OF_TERM,
  dateOrigin: "estimee" as const,
  estimationRule:
    "Annoncée dès l'entrée en fonction (« le premier jour », « dès son arrivée au pouvoir ») : début du mandat retenu, le 14 mai 2027 (le mandat en cours s'achève le 13 mai 2027)",
};

const s = LlmMeasure.shape;
const effect = s.effects.element.shape;
const computation = effect.computation.shape;

const AuthoredComputation = z.object({
  kind: computation.kind,
  reform: computation.reform.default([]),
  formulaId: computation.formulaId.default(null),
  params: computation.params.default([]),
  hypothesisLabel: computation.hypothesisLabel.default(null),
  hypothesisSourceId: computation.hypothesisSourceId.default(null),
  hypothesisCondition: computation.hypothesisCondition.default(null),
});

const AuthoredEffect = z.object({
  ticketLine: effect.ticketLine,
  section: effect.section,
  appliesTo: effect.appliesTo.default({ all: [] }),
  computation: AuthoredComputation.default({ kind: "qualitatif" }),
  sentence: effect.sentence.default(null),
});

export const AuthoredMeasure = z
  .object({
    theme: s.theme,
    title: s.title,
    summary: s.summary,
    sources: s.sources,
    rationale: s.rationale.default(null),
    subMeasures: s.subMeasures.default([]),
    precision: s.precision,
    legalPath: s.legalPath.default("inconnu"),
    schedule: s.schedule.default(DEFAULT_SCHEDULE),
    effects: z.array(AuthoredEffect).default([]),
    /** Le plus souvent absent : les attributs de scénario d'une session sont dans scenario.json (voir plus bas). */
    scenario: s.scenario,
  })
  .strict();

export const AuthoredFile = z.object({ measures: z.array(AuthoredMeasure) }).strict();

/** Après application des valeurs par défaut, c'est exactement une sortie de LLM. */
export function toLlmMeasure(m: z.infer<typeof AuthoredMeasure>): LlmMeasure {
  return LlmMeasure.parse(m);
}

/**
 * data/extractions/<corpus>/scenario.json : attributs de scénario des mesures d'un corpus, par clé de mesure
 * (comme relecture.json), extraits en session avec le prompt `promptVersion`. Un fichier séparé ne touche
 * pas aux extractions déjà relues. Quand il existe, il couvre toutes les mesures du corpus.
 */
export const ScenarioFile = z
  .object({
    promptVersion: z.string().min(1),
    measures: z.record(z.string(), LlmScenario.strict()),
  })
  .strict();
export type ScenarioFile = z.infer<typeof ScenarioFile>;

export const MeaningReviews = z.record(
  z.string(),
  z
    .object({
      verdict: z.enum(["fidele", "a_revoir"]),
      contentSha256: z.string().regex(/^[0-9a-f]{64}$/),
      note: z.string().optional(),
    })
    .strict(),
);
