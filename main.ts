// Fridge-Raid Breakfast: The $5 Student Recipe — make.fun entry
// Writes one complete 10-minute high-protein breakfast recipe to
// /output/entry.txt.
// Protein figure computed from real amounts, verified against USDA-based
// nutrition sources at build time (3 Dec 2026): 2 large eggs ~12.6g,
// 40g rolled oats ~5.3g, 150g plain Greek yogurt ~15g, 1 slice bread
// ~3.5g — about 36g protein per serving. One pan, one kettle, 10 minutes,
// ingredients a student actually has in a basic fridge. The skillet is
// the whole method: oats drink up the egg, the pan does the work, the
// yogurt does the protein. No fancy kit, no long prep, ten minutes flat.
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const recipe =
  "The $5 Fridge-Raid Skillet\n" +
  "2 large eggs, 40g rolled oats, 150g plain Greek yogurt, 1 slice bread, salt, pepper.\n" +
  "1. Whisk the eggs with the oats and a pinch of salt, rest 2 minutes so the oats soften and drink up the egg.\n" +
  "2. Warm a small pan over medium heat 1 minute with a knob of butter or a splash of oil.\n" +
  "3. Pour in the mix, cook 2 minutes until the edges set, flip, cook 2 minutes more until golden.\n" +
  "4. Toast the bread while the skillet cooks, then plate the skillet on the toast.\n" +
  "5. Dollop the yogurt on top, season, eat hot. About 36g protein per serving.\n" +
  "Why it works: the oats turn the egg into a thick, filling cake, and the yogurt adds cold tang and most of the protein. Total: 10 minutes, one pan, one kettle, under $5.\n" +
  "Swap: no oats? Use torn bread in the egg instead. No yogurt? Cottage cheese works the same way.\n" +
  "Tip: make the skillet the night before and reheat 1 minute in the pan.";

mkdirSync(outputDir, { recursive: true });
// Empty the output directory's contents only — never remove the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), recipe + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (${recipe.length} chars)`);
