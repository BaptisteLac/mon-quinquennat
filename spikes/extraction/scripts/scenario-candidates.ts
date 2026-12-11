/**
 * Aide à l'extraction des attributs de scénario d'un corpus déjà extrait (repassage, prompt extract-v2) :
 * pour chaque mesure, liste ses propres citations qui contiennent un mot fondant un attribut.
 * Ne décide rien : la session lit chaque candidat et écrit scenario.json ; le contrôle « attributs cités »
 * revérifie ensuite chaque citation à l'ingestion.
 *
 *   npm run scenario-candidates -- --corpus renaissance-2026-12 > /tmp/candidats.json
 */
import { readdir } from "node:fs/promises";
import { resolve } from "node:path";
import { parseArgs } from "node:util";
import { INDEXATION_CUES, LEGAL_ROUTE_CUES, normalizeCueText, PHASING_CUES } from "@mon-quinquennat/schema";
import { AuthoredFile, toLlmMeasure } from "../src/authored.js";
import { readJson, REPO_ROOT } from "../src/files.js";
import { allQuotes } from "../src/llm-schema.js";
import { measureKeys } from "../src/run.js";

const { values: args } = parseArgs({ options: { corpus: { type: "string" } } });
if (!args.corpus) {
  console.error("Usage : npm run scenario-candidates -- --corpus <id>");
  process.exit(1);
}
const dir = resolve(REPO_ROOT, "data/extractions", args.corpus);
const files = (await readdir(dir)).filter((f) => f.endsWith(".json") && !["relecture.json", "scenario.json"].includes(f)).sort();
const measures = [];
for (const f of files) measures.push(...AuthoredFile.parse(await readJson(resolve(dir, f))).measures.map(toLlmMeasure));
const keys = measureKeys(measures.map((m) => m.sources[0]?.quote ?? ""));

const hits = (table: Record<string, readonly RegExp[]>, text: string) =>
  Object.entries(table)
    .filter(([, cues]) => cues.some((re) => re.test(normalizeCueText(text))))
    .map(([value]) => value);

const out = measures.map((m, i) => {
  const quotes = allQuotes(m).map((q) => ({
    page: q.page,
    quote: q.quote,
    legalRoute: hits(LEGAL_ROUTE_CUES, q.quote),
    indexation: hits(INDEXATION_CUES, q.quote),
    phasing: hits(PHASING_CUES, q.quote),
  }));
  return {
    key: keys[i],
    title: m.title,
    quotes: quotes.filter((q) => q.legalRoute.length + q.indexation.length + q.phasing.length > 0),
  };
});
console.log(JSON.stringify(out, null, 1));
