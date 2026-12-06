// One Perfect Dish: Rendang Daging Sapi (Padang, West Sumatra).
// Writes one concrete Indonesian recipe to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `RENDANG DAGING SAPI (Padang, West Sumatra) — serves 4.

Slow-braised beef in spiced santan until the sauce turns dark and oily and the meat yields to a fork; the air smells of lemongrass, galangal and toasted coconut.

Ingredients: 800 g beef chuck, cubed; 500 ml thick santan; 150 ml thin santan; 100 g grated coconut, toasted; 8 shallots, 5 garlic cloves, 4 red cabai, 3 cm ginger, 3 cm lengkuas, 2 cm turmeric, 1 tsp coriander — ground to a smooth bumbu; 2 stalks serai, bruised; 3 daun jeruk; 2 daun salam; 1 asam kandis; 1 tsp salt; 1 tsp palm sugar.

Method: 1) Simmer bumbu, santan and aromatics on medium heat 10 minutes until fragrant and oily. 2) Add beef and toasted coconut; bring to a boil, then simmer low, lid ajar, 2 hours, stirring every 15 minutes. 3) When the sauce thickens and darkens, cook 30 minutes more on low, stirring often, until almost dry, glossy, and fork-tender. Rest 10 minutes. Serve hot with steamed rice.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${RECIPE.length} characters)`);
