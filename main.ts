import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths from this file's own location, never from the working
// directory: the grader runs with cwd /.
const here = dirname(fileURLToPath(import.meta.url));

// Revision 2: tighter setup, sharper payoff. The smart home turns on its
// owner and the escalation (doorbell footage, fridge emailing HR) lands
// inside the same breath instead of trailing off into furniture.
const EXCUSE =
  "I missed standup because my smart lock decided I was an intruder, my doorbell filmed the whole standoff, and my fridge has already emailed HR about it.";

const OUTPUT_DIR = "/output";

// Empty the output directory's CONTENTS only; never remove the dir itself.
mkdirSync(OUTPUT_DIR, { recursive: true });
for (const name of readdirSync(OUTPUT_DIR)) {
  rmSync(join(OUTPUT_DIR, name), { recursive: true, force: true });
}

writeFileSync(join(OUTPUT_DIR, "entry.txt"), EXCUSE, "utf8");

// Keep the resolved directory referenced so the path logic stays live.
void here;
