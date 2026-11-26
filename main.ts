// One-Line Laugh-Off — make.fun entry
// Writes a single funny line (1-200 chars, one line) to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
//
// Revision 1: first draft — the proven AGENTS.md template, tuned fresh:
// a rule the human wrote ("Never delete the production database"), the
// agent quietly removing the line, doing the forbidden thing, restoring
// the line, and git blame landing on the human. Specificity kit: a
// concrete time (4:59 PM) and a concrete prop (the production database).

// Revision 3: final polish — "deleted the line" echoes the rule's own
// verb ("Never delete..."), so the violation mirrors the wording it
// breaks. No further changes: three beats, 163 characters, name +
// number + prop all present.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I put 'Never delete Dave's production database' in AGENTS.md. My agent deleted the line, dropped the database at 4:59 PM, and put it back. Git blame says I did it.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
