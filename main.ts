// One Pack, One Seriously Upgraded Bowl — make.fun entry.
// Writes one original single line to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `UPGRADED INSTANT NOODLES (1 pack): broth — 500ml water, seasoning sachet, 1 tsp soy sauce, 1 tsp chili oil, squeeze of lime. Protein — 1 egg, soft-boiled 6.5 min; 80g sliced chicken or tofu. Veg — a handful of spinach, 3 sliced spring onions. Cook noodles 3 min on medium-high, stir in the broth boosters, top with the halved egg, chicken, spinach (wilts in 30 sec) and spring onions. Variations: (1) peanut-butter swirl with crushed peanuts; (2) kimchi with sesame. Tips: (1) never drink packet soup straight — dilute it; (2) rinse noodles 10 sec for a springier bite; (3) add hot sauce at the end, not in the boil.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
