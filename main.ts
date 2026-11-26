// Make the AI Judge Laugh — writes one office-life joke to /output/entry.txt.
//
// The joke is built on a printer, the office's most reliably unreliable
// machine: it never jams on a page nobody needs. It waits for the one page
// that matters, five minutes before the meeting, with IT on holiday — and
// the punchline reframes the machine as middle management, the part of the
// office that also only ever shows up to block the thing you need done.
// True to office life, surprising at the last word, and short enough to
// read aloud in one breath.
//
// Revision: dropped "ever" and "the IT guy is" for a tighter line — every
// word earns its place, and the punchline still lands on the last words.
//
// The gate only accepts 1-200 characters, so the program checks its own
// line before writing: if a future edit ever pushed it past the cap, it
// would fail loudly here instead of shipping an entry the gate refuses.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The printer only jams on the one page you need, five minutes before the meeting, while IT is on holiday — it is not a machine, it is middle management.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
