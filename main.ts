import { mkdirSync, writeFileSync } from "node:fs";

const entry = `SMOKY MISO-TOMATO NOODLES (1 pack)
Broth boost: 1 tbsp white miso, 2 tsp tomato paste, 1/2 tsp smoked paprika, 1 tsp honey, 1 tsp rice vinegar + pack seasoning.
Protein: 100g chicken strips. Veg: 40g carrot shreds, 60g frozen peas, 30g spinach. Egg: 1. Toppings: 1 tbsp fried onions, 2 tbsp scallion, 1 tsp sesame oil, 1/2 tsp chili flakes, 1 lime wedge.
1) Egg: boil 6.5 min, chill 2 min, peel. 2) Medium heat: fry paste and paprika in 1 tsp oil 1 min until brick-red. 3) Add 500ml water, boil, stir in miso, honey, vinegar, seasoning; simmer 1 min. 4) Chicken in, simmer 2 min. 5) Noodles and carrot 2 min; peas 1 min. 6) Heat off: spinach 20 sec. Bowl it, halve egg on top, toppings on, squeeze lime over all.
Variations: A) Swap spinach for 50g chopped kimchi, drop vinegar. B) Swap 150ml water for coconut milk, creamy style.
Tips: 1) Noodles 30 sec early; they finish in broth. 2) Vinegar last keeps the bowl bright, not flat. 3) Warm the bowl first: hot, rich broth, no soggy noodles.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
