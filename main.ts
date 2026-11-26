// The Moon Gets One Star.
// A one-star review of the Moon: it ghosted us for three nights, came
// back full of itself, and still takes credit for the Sun's light.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a genuine-sounding one-star review of the Moon itself.
const ENTRY =
  "★ One star. The Moon ghosted us for three nights, came back full of itself, and takes credit for the Sun's light.";

// The gate: 1 to 120 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 120 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the entry text.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
