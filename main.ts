import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Final line: concrete thrift-flip plan that spends the $25 and compounds it across all 7 days.
const line = "Buy $25 of thrift finds on day one, flip them online, and reinvest every sale into the next flip until day seven — the $25 never rests.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
