import { describe, expect, it } from "vitest";
import { toLlmMeasure, AuthoredFile, ScenarioFile } from "./authored.js";
import { CORPUS, llmMeasure } from "./fixtures.test-helpers.js";
import { ingest, ingestReport } from "./ingest.js";
import { checkScenario } from "./scenario.js";
import { contentSha256 } from "./scoring.js";

const texts = CORPUS.units.map((u) => u.text);
const locate = (p: number) => {
  const u = CORPUS.units[p - 1];
  return u ? { documentId: u.documentId, page: u.page } : null;
};
const QUOTE = "le taux fictif de la tranche test passera à 9 % en 2028";

describe("checkScenario", () => {
  it("garde un attribut cité mot pour mot avec le mot qui le fonde", () => {
    const { check, scenario } = checkScenario(
      { legalRoute: null, indexation: { value: "taux", page: 2, quote: QUOTE }, phasing: { value: "echeance", year: 2028, page: 2, quote: QUOTE } },
      "extract-v2",
      texts,
      locate,
    );
    expect(check.passed).toBe(true);
    expect(scenario.indexation?.value).toBe("taux");
    expect(scenario.phasing).toMatchObject({ value: "echeance", year: 2028, source: locate(2) });
    expect(scenario.promptVersion).toBe("extract-v2");
  });

  it("retire un attribut dont la citation ne contient pas le mot attendu, sans le corriger", () => {
    const { check, scenario } = checkScenario(
      { legalRoute: { value: "referendum", page: 2, quote: QUOTE }, indexation: null, phasing: null },
      "extract-v2",
      texts,
      locate,
    );
    expect(check.passed).toBe(false);
    expect(check.detail).toContain("legalRoute");
    expect(scenario.legalRoute).toBeNull();
  });

  it("retire un attribut dont la citation est introuvable, ou dont l'année n'est pas écrite", () => {
    const { check, scenario } = checkScenario(
      {
        legalRoute: { value: "loi", page: 2, quote: "[citation absente du programme] par la loi" },
        indexation: null,
        phasing: { value: "echeance", year: 2030, page: 2, quote: QUOTE },
      },
      "extract-v2",
      texts,
      locate,
    );
    expect(check.passed).toBe(false);
    expect(scenario.legalRoute).toBeNull();
    expect(scenario.phasing).toBeNull();
  });
});

describe("attributs de scénario à l'ingestion", () => {
  const raw = toLlmMeasure(
    AuthoredFile.parse({
      measures: [
        {
          theme: "fiscalite",
          title: "Taux fictif à 9 %",
          summary: { simple: "Un taux fictif baisse.", normal: "Le taux fictif passe à 9 % en 2028." },
          sources: [{ page: 2, quote: QUOTE }],
          precision: "precise",
        },
      ],
    }).measures[0]!,
  );
  const extractedBy = { model: "test", promptVersion: "extract-v1", at: "2026-10-24T00:00:00Z" };
  const [first] = ingest({ corpus: CORPUS, measures: [{ raw, file: "t.json" }], meaning: {}, threshold: 1, extractedBy });
  const key = first!.key;
  const meaning = { [key]: { verdict: "fidele" as const, contentSha256: first!.contentSha256 } };

  it("sans scenario.json, la mesure n'a pas d'attributs (pas encore passée)", () => {
    expect(first?.measure?.scenario).toBeUndefined();
  });

  it("ajoute les attributs de scenario.json sans invalider la relecture du sens", () => {
    const scenario = ScenarioFile.parse({
      promptVersion: "extract-v2",
      measures: { [key]: { legalRoute: null, indexation: { value: "taux", page: 2, quote: QUOTE }, phasing: null } },
    });
    const [item] = ingest({ corpus: CORPUS, measures: [{ raw, file: "t.json" }], meaning, scenario, threshold: 1, extractedBy });
    expect(item?.measure?.scenario?.indexation?.value).toBe("taux");
    expect(item?.measure?.scenario?.promptVersion).toBe("extract-v2");
    expect(item?.review.status).toBe("auto_validee");
    expect(item?.review.checks.find((c) => c.id === "attributs_cites")?.passed).toBe(true);
    expect(ingestReport([item!], 1, CORPUS)).toContain("Attributs de scénario (1 mesures)");
  });

  it("un attribut qui échoue est retiré mais la mesure reste publiée", () => {
    const scenario = ScenarioFile.parse({
      promptVersion: "extract-v2",
      measures: { [key]: { legalRoute: { value: "referendum", page: 2, quote: QUOTE }, indexation: null, phasing: null } },
    });
    const [item] = ingest({ corpus: CORPUS, measures: [{ raw, file: "t.json" }], meaning, scenario, threshold: 1, extractedBy });
    expect(item?.review.status).toBe("auto_validee");
    expect(item?.measure?.scenario?.legalRoute).toBeNull();
    expect(ingestReport([item!], 1, CORPUS)).toContain("Retirés par le contrôle « attributs cités » : 1");
  });

  it("l'empreinte relue ignore les attributs de scénario", () => {
    const withScenario = llmMeasure({
      scenario: { legalRoute: null, indexation: { value: "taux", page: 2, quote: QUOTE }, phasing: null },
    });
    expect(contentSha256(withScenario)).toBe(contentSha256(llmMeasure()));
  });
});
