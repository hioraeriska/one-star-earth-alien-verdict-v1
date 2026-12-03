import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "The locals communicate by shouting into glowing rectangles and ignoring the person standing right in front of them. One star — I travelled forty light-years for a conversation and got a voicemail.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The house harness reads exactly one file: /output/entry.txt (1-250 chars).
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
