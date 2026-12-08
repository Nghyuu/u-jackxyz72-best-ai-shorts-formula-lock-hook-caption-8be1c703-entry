import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this file, never the working directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

// Dense AI-Shorts formula applied beat by beat to
// "I Let My AI Farm a Testnet While I Slept" (30s faceless Short).
// HOOK locks the first 2s, CAP sets the caption system, RET maps every
// second with re-hooks, TOOLS pins the rerunnable chain, SERIES carries
// the three locks into the next episode.
const ENTRY =
  "HOOK 0-2s: 06:00 alarm, $X→$Y; voice 'AI farmed as I slept.' Loop: win? " +
  "CAP: w/w bld white, yel $/#, low. " +
  "RET: 2-8s 02:00,3:30,5:00; 8s '1 thing broke'; 12-20s fail; 20-28s bal; " +
  "28-30s 'sell 2moro?' loopback. " +
  "TOOLS: GPT→11Labs v3→CapCut→cut 30s. " +
  "SERIES: same hook+cap, new loop.";

// Hard gate: the entry must be 1-280 UTF-8 chars, never only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // chmod is best effort; the file is already written.
}
