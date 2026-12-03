import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "The brochure promised one moon and ocean views, but my room kept rotating into daylight, the air arrived as weather, and locals charged extra to stand in lines. Beautiful lobby, appalling management; I would not reincarnate here.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, review + "\n", "utf8");
