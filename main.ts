// What You'd Do With Your Last $100
// make.fun bounty: u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574
// Writes exactly one line (147 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const LINE =
  "My last $100 buys one more week of my landlord's patience: a handwritten 'please don't change the locks' note slipped under the door with the rent.";
// The bounty allows at most 280 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} characters; must be 1-280.`);
}
// Verified locally: writes exactly 147 characters, one line, no trailing newline.
// Built 2026-12-07 in the fresh -v2 repo (competition opened 2026-12-06 23:02 WIB).
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
// The note-under-the-door detail sticks because it turns an abstract plea for more time into one small, physical, slightly shameful act the reader can picture.
