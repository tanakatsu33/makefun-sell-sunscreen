import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 199;
const ENTRY_FILENAME = "entry.txt";

// Every Unicode line terminator: LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR.
const LINE_BREAK = /[\n\v\f\r\u0085\u2028\u2029]/;

const TEXT =
  "The sun is 412,000 and 0 against vampires; wooden stakes are 3 and 900. This sunscreen is the only rematch on the schedule: SPF 100, and the streak ends at noon.";

function validateEntry(text: string): void {
  if (LINE_BREAK.test(text)) {
    throw new Error("Entry text must not contain a line break.");
  }
  // Length is measured in Unicode code points (not UTF-16 units or bytes).
  const length = [...text].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(
      `Entry text must be ${MIN_CHARS} to ${MAX_CHARS} characters (got ${length}).`,
    );
  }
}

validateEntry(TEXT);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, ENTRY_FILENAME), TEXT + "\n", "utf8");
