import { mkdirSync, writeFileSync } from "node:fs";

// One Line, No Mercy: Roast Your Wi-Fi
// u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6
//
// The roast: my Wi-Fi is framed as a bad relationship — I pay for it
// every month and it still ghosts me mid-sentence, right in the middle
// of a call. One breath, one sting, no setup wasted.
//
// v3 (final): one word added — "just". "Pay every month just to be
// ghosted" sells the absurdity: the money buys nothing but the
// ghosting itself. Read aloud three times, each pass harsher than the
// last; this is the sharpest cut. 112 chars, 114 bytes, well inside
// the 180-char gate, and short enough that the smaller-text tie-break
// still favours it over most of the field.
const LINE =
  "My Wi-Fi is the only relationship where I pay every month just to be ghosted mid-sentence — and I keep renewing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
