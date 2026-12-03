// One-Line Office Joke Laugh-Off — make.fun entry.
//
// One line, at most 200 characters: a joke about office life that
// lands in a single read. The joke turns on escalation — one person
// reply-alls the whole company to unsubscribe, and the cure becomes
// the disease: four hundred people reply-all to demand everyone
// stop reply-alling. It prints the line to stdout and writes the
// exact same line, with no trailing newline, to /output/entry.txt.
// Standard library only, no network access, no files read: the line
// is a constant here, and the 200-character gate is checked on every
// run. The output is fully deterministic: the same constant, the
// same bytes, every run. No setup, no explanation afterwards — the
// line is the whole joke.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Someone hit reply-all to the whole company to say 'unsubscribe', and now 400 people are hitting reply-all to tell everyone to stop hitting reply-all.";

const MAX_CHARS = 200;

function main(): void {
  if (LINE.length < 1 || LINE.length > MAX_CHARS) {
    throw new Error(
      `line is ${LINE.length} chars, must be 1-${MAX_CHARS}`,
    );
  }
  if (LINE.includes("\n")) {
    throw new Error("line must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf-8");
  console.log(LINE);
}

main();
