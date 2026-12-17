// What Your Smart Fridge Judges You For at 2 AM
//
// One sentence for the family group chat after the fourth 2 AM door
// opening. The line front-loads the premise ("Family, 2 AM, fourth
// opening") so no word is spent on setup, names the two foods that are
// always there watching (pickles, cheese), compresses the relatable
// crime into "the standing-up cheese incident", and saves the twist
// for the final word: the witnesses have agreed to testify.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Family, 2 AM, fourth opening: the pickles witnessed the standing-up cheese incident and have agreed to testify.";

// The gate wants UTF-8 text of 1-180 characters; fail loudly rather
// than ship an invalid line if the text is ever edited past the cap.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`line is ${LINE.length} chars, outside 1-180`);
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single sentence on one line");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
