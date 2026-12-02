// Entry for "The Microwave's Best Excuse" (make.fun).
// One line, 172 characters (gate: 1-280), the funniest excuse a
// microwave gives when it stops heating food but keeps spinning:
//   "My heating element quit this morning, but nobody told the
//    turntable. It has spun your soup 63 times since, and the
//    noodles have now filed a formal complaint about the ride."
// The joke is an appliance status report in the first person: the
// heating element quit, the turntable never got the memo, and the
// concrete detail (63 spins) makes the scene vivid. The punchline
// is the noodles filing a formal complaint about the ride — the
// food itself objecting to being spun instead of heated, which is
// exactly the failure the title describes: spinning, not heating.
// Deadpan, like a device log, no "haha", no explanation of the joke.
// Deterministic, Node 22 standard library only, no network. It
// writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default
// /output/entry.txt) and prints it. The text is fixed: the program
// takes no input and no arguments, so both runs print the same bytes.
// Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "My heating element quit this morning, but nobody told the turntable. It has spun your soup 63 times since, and the noodles have now filed a formal complaint about the ride.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 280 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-280 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY}\n(${chars} chars)`);
}

main();
