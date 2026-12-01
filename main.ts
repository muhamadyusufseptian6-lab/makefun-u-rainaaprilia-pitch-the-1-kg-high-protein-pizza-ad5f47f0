// Pitch the 1 kg High-Protein Pizza — make.fun entry
// Writes one short pitch text to /output/entry.txt (1-600 chars, UTF-8).
// Node 22, stdlib only, deterministic: same output on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH: string =
  "Your cheat meal just got a promotion. This 1 kg pizza packs about 145g of protein: " +
  "a crust of 300g Greek yogurt and 300g flour that bakes crisp outside and chewy inside, " +
  "100g rich tomato sauce, 150g mozzarella that actually stretches, 150g grilled chicken " +
  "and 20g parmesan on top. Fifteen minutes at 220°C in a normal home oven, no yeast, " +
  "no protein powder, no sad diet food. Cut it in four and each quarter carries 36g of " +
  "protein — or eat the whole kilo, call it leg day, and start again tomorrow.";

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
