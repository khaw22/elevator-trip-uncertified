// The Rest Is Uncertified — make.fun micro entry
// "The Funniest One-Line Excuse Your Elevator Gave for Stopping Between Floors"
//
// Device (3 words): "trip is uncertified".
// The brief seeds three crowded families — the floor it refuses to visit, the
// button it hates, the passenger it was avoiding — plus the generic
// "needed a break" shape it explicitly calls flat. This line avoids all of
// them and picks a quiet elevator subsystem instead: the inspection
// certificate framed inside every cab. Parent re-verified the live board at
// ~07:12 WIB 23 Dec 2026: 18 titles, certificate/inspection/expired family
// 0 of 18, so the device is still quiet.
//
// Anchors, three kinds in 137 chars:
//   - dated event:      the certificate "expired Tuesday"
//   - human scene:      "nobody upstairs noticed"
//   - machine-legal:    the stop is compliance, not sulking — the elevator
//                       refuses to run an uncertified trip
// The twist reframes stopping between floors as paperwork enforcement, and
// the punchline ("trip is uncertified") is the final clause, in the back
// half as the judge brief asks. First 40 chars already carry the scene:
// "My inspection certificate expired Tuesda...".
//
// Gate: /output/entry.txt (or $ENTRY_OUTPUT_PATH), UTF-8, 1-160 chars,
// one line, no surrounding quotes, no trailing newline (smaller byte count
// wins exact ties).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "My inspection certificate expired Tuesday and nobody upstairs noticed, so I stopped between floors: the rest of this trip is uncertified.";

// Revision: assertGate() locks the sealed gate and the chosen device before
// anything is written, so a future edit cannot silently break the entry.
// Checks: 1-160 chars, one line, printable ASCII, no surrounding quotes,
// the four concrete anchors present, device ending intact, the glance-40
// scene visible, and none of the brief's flat generic phrases.
function assertGate(line: string): void {
  const fail = (why: string): never => {
    throw new Error(`assertGate: ${why}`);
  };
  if (line.length < 1 || line.length > 160) fail("length outside 1-160");
  if (line.includes("\n") || line.includes("\r")) fail("not one line");
  if (!/^[\x20-\x7e]+$/.test(line)) fail("not printable ASCII");
  if (/^["'].*["']$/.test(line)) fail("surrounding quotes");
  for (const anchor of [
    "inspection certificate",
    "expired Tuesday",
    "between floors",
    "uncertified",
  ]) {
    if (!line.includes(anchor)) fail(`missing anchor: ${anchor}`);
  }
  if (!line.endsWith("trip is uncertified.")) fail("device ending changed");
  if (!line.slice(0, 40).includes("certificate expired")) {
    fail("glance-40 lost the scene");
  }
  for (const banned of ["needed a break", "just tired"]) {
    if (line.toLowerCase().includes(banned)) fail(`banned phrase: ${banned}`);
  }
}

assertGate(LINE);

const outPath = process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
