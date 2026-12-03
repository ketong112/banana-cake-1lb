import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `ONE POUND BANANA CAKE (9x5-in loaf)
BATTER: 1 lb (454 g) flour, 1 lb (454 g) butter, 1 lb (454 g) sugar, 1 lb (454 g) eggs (8 large, beaten), 1 lb (454 g) very ripe bananas (4, mashed), 2 tsp baking powder, 1 tsp vanilla, pinch of salt.
1. Heat oven to 175C (350F). Grease and line a 9x5-in loaf pan.
2. Cream butter and sugar 4 min until pale. Beat in eggs one at a time, then vanilla.
3. Fold in banana, then flour, baking powder and salt in 2 batches; stir just until no dry streaks remain.
4. Pour into pan, smooth top. Bake 60-70 min until golden; a skewer in the centre comes out clean.
5. Cool in pan 15 min, then onto a rack.
VARIATIONS: (1) Walnut crunch: fold in 100 g chopped walnuts. (2) Spiced: brown the butter first, add 1 tsp cinnamon.
TIPS: (1) Moist crumb: black-spotted bananas; never overmix once flour is in. (2) Even rise: room-temp eggs and butter, hot oven, don't open the door for 45 min. (3) Banana flavour: blacker banana, stronger taste; a pinch of salt lifts it.`;

// Gate: /output/entry.txt must be UTF-8 text of 1-1000 characters.
// Refuse to write anything outside the gate rather than submit invalid.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(
    `recipe is ${RECIPE.length} characters, outside the 1-1000 gate`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} characters to ${join(outDir, "entry.txt")}`);
