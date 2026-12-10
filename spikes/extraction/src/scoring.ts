/**
 * Score de confiance et routage d'une mesure extraite.
 *
 * Les programmes officiels font foi : on ne vérifie que la fidélité de l'extraction.
 * - format et citation exacte : bloquants (échec → rejetée, jamais publiée) ;
 * - chiffres fidèles et relecture du sens : comptent dans le score.
 * Score = part des contrôles passés. Auto-validée si score ≥ seuil, sinon en attente.
 */
import { createHash } from "node:crypto";
import { checkCitations, riskLevel, type CheckResult, type Review } from "./checks.js";
import { checkFigures } from "./figures.js";
import type { LlmMeasure, MeasureDraft } from "./llm-schema.js";

export const SCORED_CHECKS = ["format", "citation_exacte", "chiffres_fideles", "relecture_sens"] as const;

/** La relecture porte sur un contenu précis : toute modification ultérieure de la mesure l'invalide. */
export interface MeaningReview {
  verdict: "fidele" | "a_revoir";
  contentSha256: string;
  note?: string | undefined;
}

/**
 * Empreinte du contenu relu. Les attributs de scénario n'en font pas partie : ils ont leur propre
 * contrôle (« attributs cités »), et les ajouter n'invalide pas la relecture du sens de la mesure.
 */
export function contentSha256(raw: LlmMeasure): string {
  const { scenario: _scenario, ...content } = raw;
  return createHash("sha256").update(JSON.stringify(content)).digest("hex");
}

export function meaningCheck(review: MeaningReview | undefined, sha: string): CheckResult {
  if (!review) return { id: "relecture_sens", passed: false, detail: "relecture du sens non faite" };
  if (review.contentSha256 !== sha) {
    return { id: "relecture_sens", passed: false, detail: "relecture obsolète : la mesure a changé depuis la relecture" };
  }
  return review.verdict === "fidele"
    ? { id: "relecture_sens", passed: true }
    : { id: "relecture_sens", passed: false, detail: review.note ?? "sens à revoir" };
}

export function scoreChecks(checks: readonly CheckResult[]): number {
  const passed = SCORED_CHECKS.filter((id) => checks.some((c) => c.id === id && c.passed)).length;
  return passed / SCORED_CHECKS.length;
}

export function routeByScore(checks: readonly CheckResult[], threshold: number): Pick<Review, "status" | "score"> {
  const score = scoreChecks(checks);
  const blocked = checks.some((c) => (c.id === "format" || c.id === "citation_exacte") && !c.passed);
  if (blocked) return { status: "rejetee", score };
  return { status: score >= threshold ? "auto_validee" : "en_attente", score };
}

/** Tous les contrôles d'une mesure : la citation est vérifiée sur la sortie brute (pages du corpus). */
export function runChecks(args: {
  raw: LlmMeasure;
  draft: MeasureDraft | null;
  formatErrors: readonly string[];
  corpusTexts: readonly string[];
  meaning: MeaningReview | undefined;
}): CheckResult[] {
  const checks: CheckResult[] = [
    args.draft ? { id: "format", passed: true } : { id: "format", passed: false, detail: args.formatErrors.join(" ; ") },
    checkCitations(args.raw, args.corpusTexts),
  ];
  if (args.draft) checks.push(checkFigures(args.draft));
  checks.push(meaningCheck(args.meaning, contentSha256(args.raw)));
  return checks;
}

export { riskLevel };
