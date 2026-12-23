import { mkdirSync, writeFileSync } from "node:fs";

// One line, 149 of 160 allowed characters, no wrapping quotes, no title:
// the machine's jealousy grudge (Rosa named the vacuum Kevin, not her)
// and the still-ongoing consequence (Kevin patrols the hall wearing it).
const line =
  "I kept Rosa's red sock at 1,200 rpm because she named the robot vacuum Kevin and still calls me 'the machine'; now Kevin patrols the hall wearing it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n");
