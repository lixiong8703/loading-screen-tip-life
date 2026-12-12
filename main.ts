import { mkdirSync, writeFileSync } from "node:fs";

// Entry for make.fun "Funniest Loading Screen Tip for Real Life Wins"
// (u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb).
//
// Picked from 20 candidates by a knockout scored on the judge brief, in
// order: (1) single sentence, at most 25 words, a loading tip about
// surviving everyday adult life; (2) laugh in a small, familiar adult
// indignity, not generic tired/busy; (3) one clean turn, lands first read;
// (4) loading voice — second person, short, a little fake helpfulness;
// (5) quotable enough to send to a friend.
//
// The line: imperative fake-helpful advice ("Record your car's mystery
// noise now") turns once at the semicolon into the indignity every car
// owner knows — the noise performs perfect, expensive silence at the
// mechanic. 16 words, 102 characters.
//
// R3 independent review kept this champion unchanged: the semicolon joins
// two independent clauses but orthographically it is still one sentence
// (a single terminal period), and the "Tip:" label is the loading-screen
// frame, not a separate sentence. R4 therefore only hardens the guard
// below to enforce that judgment in code; the line itself is untouched.
const LINE =
  "Tip: Record your car's mystery noise now; at the mechanic, it will perform perfect, expensive silence.";

// Guards, mirroring both constraints: the judge's cap of 25 words and
// single-sentence rule (criterion 1), and the sealed gate's 1-160 UTF-8
// characters, non-blank, no newline.
function verifyLine(line: string): void {
  const words = line.trim().split(/\s+/).length;
  if (words > 25) {
    throw new Error(`entry must be at most 25 words, got ${words}`);
  }
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry must be 1-160 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
  // Single-sentence guard (added R4 per R3 review): exactly one terminal
  // period, and it must be the final character. A semicolon mid-line is
  // fine — it does not end a sentence.
  const periods = (line.match(/\./g) ?? []).length;
  if (periods !== 1 || !line.endsWith(".")) {
    throw new Error(
      `entry must be a single sentence ending in one period, got ${periods} periods`,
    );
  }
}

verifyLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is exactly the one sentence.
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
