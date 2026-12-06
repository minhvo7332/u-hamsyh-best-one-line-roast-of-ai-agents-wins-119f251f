// One-line roast of overhyped AI agents.
// The program writes exactly one sentence (<=160 chars) to /output/entry.txt.
//
// The line is built as two beats with a counted consequence:
//   beat 1 (setup): the hyped promise — a 40,000-agent workforce.
//   beat 2 (reversal): the workforce is one intern named Dave, 47 tabs open,
//   billing by the hour, asking his manager for permission to press send.
// The angle is the fake workforce, not the stock chatbot jokes.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "The 40,000-agent workforce turned out to be one intern named Dave with 47 tabs open, billing by the hour and asking his manager for permission to press send.";

if (ROAST.length > 160) {
  throw new Error(`roast is ${ROAST.length} chars, over the 160-char cap`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
