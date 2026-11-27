// Two-Sentence Horror — make.fun entry (u-suroto-two-sentence-horror-acea9253).
// The program writes one horror story of exactly two sentences to /output/entry.txt.
// The story: a daughter always knocks twice before coming in, so her parent
// always knows it is her; one night something knocks three times, then twice.
// The second sentence turns the first: the knock-code that identifies her is
// now being learned and performed by something else, and the reader is left
// to fill in what is standing outside the door.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "My daughter always knocks twice before she comes in, so I always know it is her. " +
  "Tonight something knocked three times, then twice.";

// The gate needs exactly two sentences and 1-400 characters: fail loudly
// here rather than shipping an invalid entry.
const sentences = STORY.split(".").filter((part) => part.trim().length > 0);
if (sentences.length !== 2 || STORY.length > 400) {
  throw new Error(`entry must be exactly two sentences under 400 chars, got ${sentences.length} sentences / ${STORY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
// Leave the output file world-readable; never chmod the output dir itself,
// since the grader runs as another user.
try {
  chmodSync("/output/entry.txt", 0o644);
} catch {
  // Best effort only.
}
