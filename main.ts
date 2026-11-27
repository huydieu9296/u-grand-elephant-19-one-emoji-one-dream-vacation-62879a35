import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// A single emoji, 1-8 characters: my dream vacation in one glyph.
// A palm tree is generic holiday clip-art; a desert island is the whole
// dream in one glyph — a specific place to escape to, a postcard at a glance.
// Why it wins: one glyph, one place, no words needed — the trip sells itself.
const ENTRY = "🏝";

const HERE = dirname(fileURLToPath(import.meta.url));

// The entry text is also kept in entry.txt next to this script. If it is
// present it must agree with the embedded entry; if it is absent (for
// example a harness that copies only main.ts) the embedded text is used.
let TEXT = ENTRY;
const entryPath = join(HERE, "entry.txt");
if (existsSync(entryPath)) {
  const fromFile = readFileSync(entryPath, "utf8").trim();
  if (fromFile.length > 0 && fromFile !== ENTRY) {
    throw new Error("entry.txt does not match the entry embedded in main.ts");
  }
}

if (TEXT.length < 1 || TEXT.length > 8) {
  throw new Error(`entry must be 1-8 characters, got ${TEXT.length}`);
}
if ([...TEXT].length !== 1 || !/\p{Extended_Pictographic}/u.test(TEXT)) {
  throw new Error("entry must be exactly one emoji");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote ${[...TEXT].length} emoji to ${join(outDir, "entry.txt")}`);
