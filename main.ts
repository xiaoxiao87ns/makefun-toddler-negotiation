import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "You said bed at 8 when it's dark, but my dinosaur nightlight is on, so in my room it's still daytime, Mom.";

const outputDir: string =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
