import { mkdirSync, writeFileSync } from "node:fs";

// Gate (competition.yaml): /output/entry.txt must be UTF-8 text of
// 1 to 180 characters, not only whitespace.
// Judge brief: one sentence, 25 words or fewer, closing with a star
// rating that is part of the joke, a product review of being human.
// Determinism: the line below is fixed; every run writes the same
// bytes, with no input, randomness, clock, or network involved.

const LINE =
  "Wonderful concept, terrible battery life: eight hours of sleep and I still wake up at three percent every morning, two stars.";

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function validate(text: string): void {
  if (text.length < 1 || text.length > 180) {
    throw new Error(`gate: length ${text.length} outside 1-180`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: text is only whitespace");
  }
  if (wordCount(text) > 25) {
    throw new Error(`gate: ${wordCount(text)} words exceeds 25`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: text must be a single line");
  }
  if (Buffer.byteLength(text, "utf8") !== text.length) {
    throw new Error("gate: text must be plain ASCII/UTF-8 without multibyte surprises");
  }
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !text.endsWith(".")) {
    throw new Error("gate: text must be a single sentence");
  }
  if (!/two stars\.$/.test(text)) {
    throw new Error("gate: text must close with a star rating");
  }
}

validate(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
