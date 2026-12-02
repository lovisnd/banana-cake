import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `ONE POUND, ONE PERFECT BANANA CAKE

Heat oven to 350°F (175°C); grease and line a 9-inch (23 cm) round tin.

Beat 1 lb (454 g) butter and 1 lb (454 g) sugar until fluffy, 4 minutes. Beat in 1 lb (454 g) eggs (about 9), one at a time, plus 1 tsp vanilla. Mash 1 lb (454 g) very ripe bananas (skins nearly black) until smooth. Fold in the bananas, then 1 lb (454 g) self-raising flour and 1/2 tsp salt.

Bake 50-60 minutes until golden and a skewer comes out clean. Cool 10 minutes, then turn out — tender, buttery, damp crumb, warm banana aroma.

VARIATIONS
1. Chocolate chip: fold in 100 g dark chocolate chips and cinnamon.
2. Walnut crumble: scatter chopped walnuts and brown sugar on top first.

TIPS
1. Moist crumb: use bananas so ripe they are nearly black — their sugars keep it damp.
2. Even rise: beat butter and sugar 4 minutes and keep the oven shut until 40 minutes, or the centre sinks.
3. Banana flavour: mash the bananas, never slice them, and add a squeeze of lemon.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} characters)`);
