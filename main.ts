// The Funniest Sick-Day Excuse — u-zeroxfive-the-funniest-sick-day-excuse-37423a36
// Writes one line (1-200 chars) to /output/entry.txt.
//
// v2 revision notes (vs v1): beat 2 now carries a number and a named role
// ("Two firefighters are in my kitchen") instead of the bare pronoun
// ("They're in my kitchen") — a specific noun/number in EVERY beat per
// playbook rule 3. "quarterly report" tightened to "Q3 report" to stay
// inside the 120-180 target window. Punch unchanged: the deliverable the
// reader holds ("The report's in your inbox.").
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Finished the Q3 report at 3am, then my smoke alarm mistook my burnt toast for a fire and called the fire brigade. Two firefighters are in my kitchen. The report's in your inbox.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
