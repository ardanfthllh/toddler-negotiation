// Toddler's One-Line Negotiation — make.fun entry
// One line, spoken by a toddler negotiating bedtime with a parent.
// The joke: the child outsources the argument to his own eyes,
// which apparently only take orders from Mama.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Mama, tell my eyes it's bedtime — I'll sleep when they do, but they only listen to you.";

function validate(text: string): void {
  if (text.trim().length === 0 || text !== text.trim()) {
    throw new Error("entry must not be only whitespace or padded");
  }
  if (text.length < 1 || text.length > 118) {
    throw new Error(`entry must be 1-118 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must stay truly one line");
  }
  if (/[\t\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("entry must not contain tab or control characters");
  }
}

function outputDir(): string {
  return (
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output"
  );
}

function main(): void {
  validate(entry);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), entry, "utf8");
  console.log(`wrote ${entry.length} characters to ${join(dir, "entry.txt")}`);
}

main();
