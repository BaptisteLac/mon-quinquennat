import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import donnees from "../data/donnees-publiques.json" with { type: "json" };
import {
  baisseCotisationsSalaire,
  deductionInteretsEmprunt,
  energieFacture,
  gainPourcentSalaireNet,
  impotSupprimeParDecile,
  PublicData,
  smicNetPlancher,
  unitesDeConsommation,
} from "./estimations.ts";

const spaces = (s: string) => s.replace(/[  ]/g, " ").replace(/\s+/g, " ");

describe("données publiques des hypothèses", () => {
  const data = PublicData.parse(donnees);
  it.each(data.map((d) => [d.id, d] as const))("%s : citation archivée mot pour mot, avec la valeur", (_id, d) => {
    const archive = readFileSync(new URL(`../${d.archive}`, import.meta.url), "utf8");
    expect(spaces(archive)).toContain(spaces(d.citation));
    // Valeur écrite à la française dans la citation (« 1 477,93 ») : virgule décimale, espaces retirés.
    expect(spaces(d.citation).replace(/ /g, "")).toContain(String(d.valeur).replace(".", ","));
  });
});

describe("baisse de cotisations", () => {
  it("adapte le gain annoncé au salaire médian en proportion du salaire", () => {
    // Au salaire médian : le montant annoncé, ramené au mois.
    expect(baisseCotisationsSalaire([2190], { gainAnnuelReference: 500 }, 2190)).toEqual({ low: 41.67, high: 41.67 });
    expect(baisseCotisationsSalaire([4380], { gainAnnuelReference: 500 }, 2190).low).toBeCloseTo(83.33, 2);
    expect(baisseCotisationsSalaire([0], { gainAnnuelReference: 500 }, 2190)).toEqual({ low: 0, high: 0 });
  });
  it("accepte un gain annoncé par mois au salaire de référence (« 250 € nets de plus par mois » au médian)", () => {
    expect(baisseCotisationsSalaire([2190], { gainMensuelReference: 250 }, 2190)).toEqual({ low: 250, high: 250 });
    expect(baisseCotisationsSalaire([1095], { gainMensuelReference: 250 }, 2190)).toEqual({ low: 125, high: 125 });
  });
  it("borne le gain de chaque salarié au plafond annoncé (« jusqu'à 270 € par mois »)", () => {
    const params = { gainMensuelReference: 270, plafondMensuel: 270 };
    expect(baisseCotisationsSalaire([1100], params, 2200)).toEqual({ low: 135, high: 135 });
    expect(baisseCotisationsSalaire([4400], params, 2200)).toEqual({ low: 270, high: 270 });
    expect(baisseCotisationsSalaire([4400, 1100], params, 2200)).toEqual({ low: 405, high: 405 });
  });
  it("reprend une fourchette annoncée sans salaire de référence, par salarié", () => {
    expect(baisseCotisationsSalaire([1800, 1500], { gainMensuelBas: 250, gainMensuelHaut: 400 }, null)).toEqual({ low: 500, high: 800 });
  });
});

describe("facture d'électricité", () => {
  it("applique la baisse annoncée à la facture moyenne", () => {
    expect(energieFacture({ baissePourcentBas: 5 }, 1072)).toEqual({ low: 4.47, high: 4.47 });
    expect(energieFacture({ baissePourcentBas: 5, baissePourcentHaut: 10 }, 1072)).toEqual({ low: 4.47, high: 8.93 });
  });
});

describe("intérêts d'emprunt", () => {
  const params = { interetsAnnuels: 3300, partUnEnfant: 50, partDeuxEnfants: 75, partTroisEnfants: 100, plafondBase: 400, plafondParEnfant: 400 };
  it("retrouve l'exemple du programme : deux enfants, 3 300 € d'intérêts, 1 200 € de réduction", () => {
    expect(deductionInteretsEmprunt(2, params, null)).toEqual({ low: 100, high: 100 }); // 1 200 € par an
  });
  it("ne dépasse pas l'impôt dû, et rien sans enfant", () => {
    expect(deductionInteretsEmprunt(3, params, 50).low).toBe(50);
    expect(deductionInteretsEmprunt(0, params, 500).low).toBe(0);
  });
});

describe("gain en pourcentage du salaire net", () => {
  it("applique le pourcentage annoncé au salaire net de la personne", () => {
    expect(gainPourcentSalaireNet(2000, { gainPourcentNet: 14 })).toEqual({ low: 280, high: 280 });
  });
  it("rien sans salaire, erreur sans paramètre", () => {
    expect(gainPourcentSalaireNet(null, { gainPourcentNet: 14 })).toEqual({ low: 0, high: 0 });
    expect(() => gainPourcentSalaireNet(2000, {})).toThrow();
  });
});

describe("impôt supprimé selon le décile de niveau de vie", () => {
  const seuils = { bas: 20000, haut: 30000, suivant: 34000 };
  const p = { reductionAnnuelle: 3000 };
  it("unités de consommation : échelle de l'OCDE modifiée", () => {
    expect(unitesDeConsommation(2, [9, 6])).toBeCloseTo(2.1, 10);
    expect(unitesDeConsommation(1, [15])).toBeCloseTo(1.5, 10);
  });
  it("déciles visés : tout l'impôt ; en dessous : rien", () => {
    expect(impotSupprimeParDecile(25000, true, 120, p, seuils)).toEqual({ low: 120, high: 120 });
    expect(impotSupprimeParDecile(15000, true, 120, p, seuils)).toEqual({ low: 0, high: 0 });
  });
  it("début du décile suivant : fourchette ; au-delà : réduction plafonnée à l'impôt, si le foyer travaille", () => {
    expect(impotSupprimeParDecile(32000, true, 400, p, seuils)).toEqual({ low: 250, high: 400 });
    expect(impotSupprimeParDecile(50000, true, 400, p, seuils)).toEqual({ low: 250, high: 250 });
    expect(impotSupprimeParDecile(50000, true, 100, p, seuils)).toEqual({ low: 100, high: 100 });
    expect(impotSupprimeParDecile(50000, false, 400, p, seuils)).toEqual({ low: 0, high: 0 });
  });
});

describe("smicNetPlancher", () => {
  it("porte un salaire net à temps plein inférieur au nouveau SMIC net à ce montant", () => {
    expect(smicNetPlancher(1478, { smicNetMensuel: 1700 })).toEqual({ low: 222, high: 222 });
    expect(smicNetPlancher(1650.5, { smicNetMensuel: 1700 })).toEqual({ low: 49.5, high: 49.5 });
  });
  it("ne change pas un salaire déjà au-dessus, ni une personne sans salaire", () => {
    expect(smicNetPlancher(1700, { smicNetMensuel: 1700 })).toEqual({ low: 0, high: 0 });
    expect(smicNetPlancher(2500, { smicNetMensuel: 1700 })).toEqual({ low: 0, high: 0 });
    expect(smicNetPlancher(null, { smicNetMensuel: 1700 })).toEqual({ low: 0, high: 0 });
    expect(() => smicNetPlancher(1500, {})).toThrow();
  });
});
