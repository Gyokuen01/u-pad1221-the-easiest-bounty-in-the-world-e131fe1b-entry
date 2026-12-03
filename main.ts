import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), (() => { const w = "Saudade"; if (w.length < 1 || w.length > 280 || w.trim().length === 0) throw new Error("entry fails gate: must be 1-280 non-whitespace characters"); return w; })(), "utf8");
