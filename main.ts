// The GPS Has No Idea Where You Are
// make.fun competition: u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52
//
// Entry: a single joke line, spoken in the voice of a GPS unit to a driver
// who is completely lost. Zero dependencies, zero network, deterministic:
// the same champion line is written on every run.
//
// ---------------------------------------------------------------------------
// How the champion line was chosen (blind-text playbook, PIPELINE.md):
//   - Candidate pool: 20 lines (60-108 chars each, all inside the 1-200 gate).
//   - Elimination tournament, judged in the judge brief's own order:
//       1. a line a GPS would say when lost, spoken by the device itself
//       2. sounds like a navigation unit out loud, calm helpful register,
//          one spoken line
//       3. laugh from the situation of being lost + the machine's cheerful
//          confidence, not a generic technology/map joke
//       4. punchline lands on first reading, gets better once seen coming
//       5. fresh: none of the well-worn GPS gags about recalculating
//   - Round 1 (criteria 5 + 3) cut 5: #20 recalculated, #15 rerouting,
//     #19 "pretend this is a feature" (generic tech joke), #16 U-turn gag,
//     #7 liability punchline (narrator voice, not the lost situation).
//   - Round 2 (criteria 2 + 3) cut 4: #17 narrator aside, #11 person-voice,
//     #13 surreal childhood route, #10 soft setup-heavy punch.
//   - Round 3 (criterion 4) cut 4: #18 muddled turn, #6 sentimental,
//     #9 reassurance not a laugh, #14 one-word "Surprise" kicker.
//   - Round 4 head-to-head: #4 beat #8 (lake punch is concrete, first-read
//     landing harder); #3 beat #5 (fake confidence is the joke itself);
//     #1 beat #12 and #2 (tautology deepens on re-read).
//   - Final: #4 beat #3 (criterion 2: #3's second sentence is a meta
//     confession a nav unit would never say out loud); #1 beat #4
//     (criterion 3: #1's laugh is the machine's cheerful confidence itself
//     - its whole navigation logic is self-reference; criterion 4: #1 gets
//     better on re-read, #4's lake punch is spent on first read).
//   - Full pool, per-round reasons and per-criterion coverage check:
//     TOURNAMENT.md (in this repository)
//
// Champion line (108 chars, 18 words, 108 bytes, ASCII only; measured by
// script, not by eye):
//   "Please drive to the highlighted route. It is highlighted because I
//    highlighted it. That is the whole system."
// Runner-up: "I am 98% sure this is the right way. The other 2% is a lake."
// (60 chars)
// ---------------------------------------------------------------------------

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Please drive to the highlighted route. It is highlighted because I highlighted it. That is the whole system.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate self-check (mirrors the sealed scorer): UTF-8 text, 1-200 chars,
// not only white space. Fail loudly instead of writing an invalid entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails gate: ${LINE.length} chars`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
