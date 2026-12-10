import { describe, expect, it } from "vitest";
import { Measure, ScenarioAttributes } from "./measure.ts";
import { checkIndexationCue, checkLegalRouteCue, checkPhasingCue } from "./scenario-cues.ts";

const quote = (q: string) => ({ documentId: "doc-1", page: 1, quote: q });

describe("ScenarioAttributes", () => {
  it("accepte des attributs non précisés (null)", () => {
    const a = { promptVersion: "extract-v2", legalRoute: null, indexation: null, phasing: null };
    expect(ScenarioAttributes.parse(a)).toEqual(a);
  });

  it("exige une citation pour chaque attribut renseigné", () => {
    expect(
      ScenarioAttributes.safeParse({
        promptVersion: "extract-v2",
        legalRoute: { value: "referendum" },
        indexation: null,
        phasing: null,
      }).success,
    ).toBe(false);
  });

  it("refuse une valeur hors de la liste fermée", () => {
    expect(
      ScenarioAttributes.safeParse({
        promptVersion: "extract-v2",
        legalRoute: { value: "par_magie", source: quote("[citation exacte du programme]") },
        indexation: null,
        phasing: null,
      }).success,
    ).toBe(false);
  });

  it("est facultatif sur une mesure (pas encore passée à l'extraction des attributs)", () => {
    expect(Measure.shape.scenario.safeParse(undefined).success).toBe(true);
  });
});

describe("mots qui fondent un attribut", () => {
  it("voie juridique : le mot doit être dans la citation", () => {
    expect(checkLegalRouteCue("referendum", "Nous soumettrons cette réforme au peuple par référendum.").ok).toBe(true);
    expect(checkLegalRouteCue("referendum", "Nous ferons cette réforme.").ok).toBe(false);
    expect(checkLegalRouteCue("loi_de_finances", "Dès la première loi de finances, le barème sera revu.").ok).toBe(true);
    expect(checkLegalRouteCue("decret", "Un décret fixera le plafond.").ok).toBe(true);
    expect(checkLegalRouteCue("negociation_sociale", "Une négociation s'ouvrira avec les partenaires.").ok).toBe(true);
  });

  it("ne confond pas un mot qui en contient un autre", () => {
    expect(checkLegalRouteCue("loi", "Créer un emploi pour chacun.").ok).toBe(false);
    expect(checkLegalRouteCue("accord_international", "Renforcer la queue de comète.").ok).toBe(false);
  });

  it("indexation", () => {
    expect(checkIndexationCue("montant_en_euros", "Une prime de 1 000 euros par an.").ok).toBe(true);
    expect(checkIndexationCue("montant_en_euros", "Une prime de 1 000 € par an.").ok).toBe(true);
    expect(checkIndexationCue("taux", "Un taux de 9 % sur les revenus.").ok).toBe(true);
    expect(checkIndexationCue("indexe_prix", "Les pensions seront indexées sur l'inflation.").ok).toBe(true);
    expect(checkIndexationCue("indexe_salaires", "La pension sera revalorisée comme les salaires.").ok).toBe(true);
    expect(checkIndexationCue("indexe_prix", "Les pensions seront revalorisées.").ok).toBe(false);
    expect(checkIndexationCue("gel", "Les prestations seront gelées pendant un an.").ok).toBe(true);
    expect(checkIndexationCue("gel", "Une année blanche pour les dépenses.").ok).toBe(true);
  });

  it("rythme, avec l'année écrite dans la citation", () => {
    expect(checkPhasingCue("immediat", null, "Dès l'été 2027, nous supprimerons ce dispositif.").ok).toBe(true);
    expect(checkPhasingCue("progressif", null, "Le taux baissera progressivement.").ok).toBe(true);
    expect(checkPhasingCue("echeance", 2030, "Atteindre 3 % d'ici 2030.").ok).toBe(true);
    expect(checkPhasingCue("echeance", 2032, "Atteindre 3 % d'ici 2030.").ok).toBe(false);
    expect(checkPhasingCue("echeance", null, "À l'horizon de la fin du quinquennat.").ok).toBe(true);
    expect(checkPhasingCue("immediat", null, "Nous le ferons.").ok).toBe(false);
  });
});
