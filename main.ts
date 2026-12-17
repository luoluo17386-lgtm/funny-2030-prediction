// The Funniest 2030 Prediction in One Line — entry point.
// Writes the one-line prediction to /output/entry.txt for the judge.
// MAKEFUN_OUTPUT_DIR stands in for /output outside the grader.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const prediction =
  "In 2030, a household robot will fold my laundry perfectly, but one sock " +
  "will still vanish — some traditions even robots respect.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), prediction, "utf8");
console.log(prediction);
