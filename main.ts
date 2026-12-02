// The Seriously Upgraded Fried Rice Recipe.
// Writes the entry text verbatim to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output/entry.txt). Deterministic, no network, no env reads
// beyond the output directory. Entry is 995 characters, inside the
// 1-1000 character gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Kecap-Caramel Crust Fried Rice

Rice 400g cold day-old jasmine. Sauce: 2 tbsp kecap manis, 1 tbsp light soy, 1 tsp fish sauce, 1 tsp rice vinegar, 1/2 tsp sugar. Chicken 150g thigh, diced 1cm. Veg: 80g carrot, 80g green beans, 3 spring onions. Egg: 2, beaten. Aromatics: 4 garlic cloves, 2 shallots, 1 red chilli, 1 tsp ginger.

1. Wok high 2 min till smoking. 1 tbsp oil, fry chicken 3 min; set aside. 2. 1 tbsp oil, fry garlic, shallot, chilli, ginger 30 sec. 3. Egg in, scramble 30 sec; carrot, beans, fry 1 min. 4. Rice and sauce in, toss 2 min on high. Press flat 90 sec till the base caramelises and crackles. Scrape, toss, press 60 sec more. 5. Chicken back, toss 30 sec, top with spring onions.

Variations: prawns for chicken (step 4, 2 min); vegetarian: tofu, fried egg on top.
Tips: 1. Cold day-old rice only; fresh rice steams and clumps. 2. Never stir during the press: stillness makes the smoky crust. 3. Sauce on the rice, never the bare wok, or it burns and turns the rice soggy.`;

// Fail fast if an edit ever pushes the entry outside the 1-1000 gate.
if ([...ENTRY].length < 1 || [...ENTRY].length > 1000 || !ENTRY.trim()) {
  throw new Error(`entry is ${[...ENTRY].length} characters, outside the 1-1000 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${[...ENTRY].length} characters)`);
