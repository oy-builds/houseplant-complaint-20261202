import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The houseplant's complaint: one line, written to /output/entry.txt.
const line =
  "My soil is dust, so I've already interviewed my replacement. He's plastic, and frankly, he's thriving.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
