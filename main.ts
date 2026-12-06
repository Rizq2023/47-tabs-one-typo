// 47 Tabs, One Typo — make.fun entry (Node 22).
//
// An agent opens 47 browser tabs to fix a single typo for Dave. One tab
// finds the typo, one tab fixes it, and the other 45 hold the meeting
// where everyone decides Dave spelled it right all along. The machine
// reasons its way into absurdity, deadpan, one line at a time.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, exactly as it will be judged.
const ENTRY = {
  text: "I opened 47 tabs to fix one typo for Dave: 1 to find it, 1 to fix it, and 45 to hold the meeting where we decided Dave spelled it right all along.",
  limit: 200,
};

function checkEntry(entry: { text: string; limit: number }): void {
  const { text, limit } = entry;
  if (text.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (text.length > limit) {
    throw new Error(`entry is ${text.length} characters; the gate allows at most ${limit}`);
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must fit on a single line");
  }
}

function run(): void {
  checkEntry(ENTRY);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, ENTRY.text, "utf8");
  console.log(`entry.txt written (${ENTRY.text.length} chars) to ${outDir}`);
}

run();
