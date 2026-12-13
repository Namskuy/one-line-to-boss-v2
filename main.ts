import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line to Your Boss You'd Never Send — final line N01 (188 chars),
// chosen by the 30 -> 12 -> 6 -> 3 + control -> 1 funnel in FUNNEL.md.
// The boss's 'Performance Review' invite carried his own resignation
// draft; the narrator proofread it, dated it Friday, filed it with HR,
// and HR confirmed Friday. Said straight to the boss, who pays the price.
const LINE =
  "Your 'Performance Review' invite had your resignation draft attached instead of my review. I fixed the typos, dated it Friday, and sent HR the corrected copy. They said Friday works, boss.";

// Gate guard: the sealed scorer accepts only UTF-8 text of 1-200 chars,
// not only whitespace. Fail loudly instead of writing an entry it would
// reject. Count code points, not bytes, so the check matches the gate.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  console.error(`entry line invalid: ${chars} chars`);
  process.exit(1);
}

// One line means one line: no control characters, no embedded newline.
if (/[\u0000-\u001f\u007f]/.test(LINE)) {
  console.error("entry line contains control characters");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Never chmod the output directory itself: in the grader it is a mount
// this program does not own, and chmod throws EPERM after the write.
// Only ensure the path exists so the write below can land.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
