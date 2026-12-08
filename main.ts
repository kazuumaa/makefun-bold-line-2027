import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One bold line: a crypto + AI prediction for 2027.
// One exact number ($1 billion), one concrete reason (agents can sign,
// trade, and settle on-chain with no human in the loop). No ranges,
// no hedging, no second guesses.
const PREDICTION =
  "By December 2027, the first AI agent will hold $1 billion in crypto it manages itself, because agents can now sign, trade, and settle on-chain with no human in the loop.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const line = PREDICTION.trim();
if (line.length < 1 || line.length > 200) {
  throw new Error(
    `prediction line must be 1-200 characters, got ${line.length}`,
  );
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("prediction line must be a single line");
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

// Self-verify: read the file back and confirm it holds exactly the
// intended line, with no trailing newline added by the write.
const written = readFileSync(outPath, "utf8");
if (written !== line) {
  throw new Error("entry.txt does not match the intended prediction line");
}
