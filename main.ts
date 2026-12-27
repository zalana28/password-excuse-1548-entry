// Forgot Your Password Again: The One-Line Excuse
//
// Why this line works:
// "changed it at 2 a.m." pins the crime to the hour when
// willpower is lowest and snack delivery looks like destiny.
// "to stop myself ordering fried chicken" is the one believable
// personal detail: a password as a diet plan.
// "locked out of his own ambush" flips it - the trap worked,
// it just caught the trapper.
//
// The program keeps the promise the brief makes: exactly one line,
// plain ASCII so any judge renders it the same, inside the
// 140-character cap, written to the output path.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I changed it at 2 a.m. to stop myself ordering fried chicken, and morning-me has been locked out of his own ambush ever since.";

const LIMIT = 140;

if (line.length < 1 || line.length > LIMIT) {
  throw new Error(`line must be 1-${LIMIT} characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must not contain a newline");
}
if (!/^[\x20-\x7e]+$/.test(line)) {
  throw new Error("line must be plain printable ASCII");
}

const target = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/${LIMIT} characters -> ${target})`);
