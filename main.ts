import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.env.OUTPUT_DIR ?? "/output";

const entry = `Midnight Toast
1 slice thick sourdough.
1. 1 tbsp peanut butter, warmed
2. 1 tsp chili crisp
3. 2 tsp honey
4. 1 tsp lime juice, plus a pinch of zest
Toast the sourdough until dark gold, with crisp, lacy edges. Spread the warm peanut butter edge to edge so it melts into every crumb. Spoon chili crisp in bright streaks, ribbon the honey over it, then finish with lime juice and zest. Rest 20 seconds, cut diagonally, and eat while the crunch still crackles.`;

mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), entry, "utf8");
