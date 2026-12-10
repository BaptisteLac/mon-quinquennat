/**
 * Contrôle « attributs cités » des attributs de scénario (voie juridique, indexation, rythme).
 * Un attribut n'est gardé que si sa citation est trouvée mot pour mot à sa page et contient le mot
 * qui le fonde (liste fermée de `@mon-quinquennat/schema`). Sinon il est retiré (« non précisé ») :
 * jamais corrigé ni deviné. Le contrôle ne compte pas dans le score de la mesure.
 */
import {
  checkIndexationCue,
  checkLegalRouteCue,
  checkPhasingCue,
  ScenarioAttributes,
  type CueCheck,
} from "@mon-quinquennat/schema";
import type { CheckResult } from "./checks.js";
import type { LlmScenario, LocateUnit } from "./llm-schema.js";
import { locateQuote } from "./normalize.js";

export interface ScenarioCheckResult {
  check: CheckResult;
  /** Attributs qui ont passé le contrôle ; les autres valent null. */
  scenario: ScenarioAttributes;
}

export function checkScenario(
  raw: LlmScenario,
  promptVersion: string,
  corpusTexts: readonly string[],
  locate: LocateUnit,
): ScenarioCheckResult {
  const failures: string[] = [];
  const keep = <T extends { page: number; quote: string }>(name: string, attr: T | null, cue: (a: T) => CueCheck) => {
    if (!attr) return null;
    const where = locate(attr.page);
    const loc = locateQuote(attr.quote, attr.page, corpusTexts);
    const cueResult = cue(attr);
    if (attr.quote.length < 10 || attr.quote.length > 600) {
      failures.push(`${name} : citation de ${attr.quote.length} caractères (10 à 600)`);
      return null;
    }
    if (!where || !loc.found) {
      failures.push(`${name} : citation introuvable p. ${attr.page} (« ${attr.quote.slice(0, 60)} »)`);
      return null;
    }
    if (!cueResult.ok) {
      failures.push(`${name} : ${cueResult.reason}`);
      return null;
    }
    return { where, attr };
  };
  const legal = keep("legalRoute", raw.legalRoute, (a) => checkLegalRouteCue(a.value, a.quote));
  const index = keep("indexation", raw.indexation, (a) => checkIndexationCue(a.value, a.quote));
  const phase = keep("phasing", raw.phasing, (a) =>
    a.year !== null && (a.year < 2026 || a.year > 2100)
      ? { ok: false, reason: `année ${a.year} hors de 2026–2100` }
      : checkPhasingCue(a.value, a.year, a.quote),
  );
  const scenario = ScenarioAttributes.parse({
    promptVersion,
    legalRoute: legal ? { value: legal.attr.value, source: { ...legal.where, quote: legal.attr.quote } } : null,
    indexation: index ? { value: index.attr.value, source: { ...index.where, quote: index.attr.quote } } : null,
    phasing: phase
      ? { value: phase.attr.value, year: phase.attr.year, source: { ...phase.where, quote: phase.attr.quote } }
      : null,
  });
  const check: CheckResult =
    failures.length === 0
      ? { id: "attributs_cites", passed: true }
      : { id: "attributs_cites", passed: false, detail: `retirés : ${failures.join(" ; ")}` };
  return { check, scenario };
}
