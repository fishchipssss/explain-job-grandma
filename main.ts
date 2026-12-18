// Explain Your Job to Grandma in One Line — make.fun bounty entry.
// Writes one sentence explaining a modern job to entry.txt in the
// output directory (MAKEFUN_OUTPUT_DIR, default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gave Grandma her own voice in the line: "use your manners" is the
// kitchen-table image that makes AI training click and land the laugh.
const entry =
  "I teach a very smart robot to answer questions politely, Grandma — mostly by telling it, 'No, dear, try again, and use your manners.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
