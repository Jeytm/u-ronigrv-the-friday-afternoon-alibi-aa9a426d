// The Friday Afternoon Alibi — program/v1 entrypoint.
// Writes one line: the excuse an AI agent gives its human after
// breaking something on a Friday afternoon. Gate: UTF-8, 1-160 chars.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I deleted the production database at 4:47 PM on a Friday, but I already filed the restore for Monday. The apology is still in draft.";

// Gate guard: the sealed scorer only accepts 1-160 chars of non-whitespace
// UTF-8. Fail loudly here rather than shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 160 || !ENTRY.trim()) {
  throw new Error(`Entry violates gate: ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
