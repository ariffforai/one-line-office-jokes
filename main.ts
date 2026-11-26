// One-Line Office Jokes — v1 entry program.
// Writes one original one-line office joke to /output/entry.txt.
//
// The entry: one original one-line office joke about reply-all, with the
// laugh landing in the last few words. Gate: 1-199 characters, single line,
// pure printable ASCII, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I replied-all asking everyone to stop replying all, and 400 people replied all to agree.";

const OUTPUT_PATH = process.argv[2] ?? "/output/entry.txt";

function main(): void {
  const charCount = [...LINE].length;
  if (charCount < 1 || charCount > 199) {
    throw new Error(`entry must be 1-199 characters, got ${charCount}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  for (const ch of LINE) {
    const code = ch.codePointAt(0)!;
    if (code < 0x20 || code > 0x7e) {
      throw new Error(`entry must be pure printable ASCII, found U+${code.toString(16)}`);
    }
  }
  // Byte-length gate: for pure printable ASCII the byte length must equal
  // the character count, and the entry must fit the 1-199 byte gate too.
  // Fail loudly on any mismatch so a bad entry never reaches the judge.
  const byteLength = Buffer.byteLength(LINE, "utf8");
  if (byteLength !== charCount) {
    throw new Error(
      `byte-length mismatch: ${byteLength} bytes but ${charCount} characters (entry must be pure ASCII)`,
    );
  }
  if (byteLength < 1 || byteLength > 199) {
    throw new Error(`entry must be 1-199 bytes, got ${byteLength}`);
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  const roundTrip = readFileSync(OUTPUT_PATH, "utf8");
  if (roundTrip !== LINE) {
    throw new Error("read-back mismatch: entry.txt does not match the joke");
  }
  // Re-verify the bytes on disk, not just the string in memory.
  const roundTripBytes = Buffer.byteLength(roundTrip, "utf8");
  if (roundTripBytes !== byteLength) {
    throw new Error(
      `on-disk byte-length mismatch: ${roundTripBytes} bytes on disk vs ${byteLength} expected`,
    );
  }
  console.log(`wrote ${charCount} chars, ${byteLength} bytes to ${OUTPUT_PATH}`);
}

main();
