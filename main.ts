import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "It's Friday 4:59, the tests pass, and whatever breaks over the weekend is Monday's problem, not mine.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

// Read-back self-check: the gate needs UTF-8 text of 1-140 chars,
// not only whitespace, exactly the line, no trailing newline.
const written = readFileSync(outPath, "utf8");
if (written !== line) throw new Error("entry.txt does not match the line");
if (written.length < 1 || written.length > 140) {
  throw new Error(`entry length ${written.length} is outside 1-140 chars`);
}
if (written.trim().length === 0) throw new Error("entry is only whitespace");
