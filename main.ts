/**
 * Frozen Dashi Cube — one-line ramen recipe.
 *
 * Recipe logic: a clear chicken broth is built from wings with charred
 * ginger and scallion, strained over a shoyu-mirin tare, then served with
 * 90-second noodles and topped with a 6.5-minute egg and nori. The trick
 * is a frozen dashi cube dropped in at the end: it halts the noodles from
 * overcooking while melting in extra umami.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Simmer 2 chicken wings, charred ginger, scallion in 600ml water 35 min; strain over 1 tbsp shoyu, 1 tsp mirin, add 120g noodles (90 sec), 6.5-min egg, nori, and a frozen dashi cube to stop cooking.";

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("Entry line must not be empty.");
  }
  if (line.length > 200) {
    throw new Error(`Entry line is ${line.length} characters; limit is 200.`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry line must be a single line without newlines.");
  }
}

function main(): void {
  validate(ENTRY_LINE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE + "\n", "utf8");
}

main();
