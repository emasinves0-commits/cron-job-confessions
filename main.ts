import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "In my defense, * * * * * was a five-star review, so I kept the show running every minute — 43,200 encores nobody requested.";

if (excuse.length > 140) {
  throw new Error(`excuse is ${excuse.length} characters, over the 140 cap`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
