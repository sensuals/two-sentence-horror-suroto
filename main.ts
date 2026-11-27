// Two-Sentence Horror — make.fun entry (u-suroto-two-sentence-horror-acea9253).
// The program writes one horror story of exactly two sentences to /output/entry.txt.
// The story: a parent locks a sleepwalking daughter's door from the outside every
// night; one night the door is locked from the inside, and the daughter is already
// asleep in the parent's bed. The second sentence turns the first: the lock meant
// to keep her safe was used by something else, inside her room.
import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "Every night I lock my daughter's bedroom door from the outside, because she sleepwalks. " +
  "Tonight I found it locked from the inside, and she was already asleep in my bed.";

// The gate needs exactly two sentences and 1-400 characters: fail loudly
// here rather than shipping an invalid entry.
const sentences = STORY.split(".").filter((part) => part.trim().length > 0);
if (sentences.length !== 2 || STORY.length > 400) {
  throw new Error(`entry must be exactly two sentences under 400 chars, got ${sentences.length} sentences / ${STORY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
