// Kitchen Perfumery entry: a small inspired-by fragrance formula.
// The recipe is assembled from named parts so the gram weights stay auditable.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const heading = "Sandalwood-Leather Kitchen Formula (inspired-by, not a dupe claim)";
const batch = "100g batch, 15% perfume concentrate: make 15g concentrate, add 85g perfumer's alcohol.";
const topNotes = "Top: cardamom CO2 0.9g, violet leaf absolute (10% dilution) 0.6g, black pepper oil 0.3g.";
const heartNotes = "Heart: iris pallida butter (10%) 1.2g, violet ionone beta 1.5g, papyrus oil 0.9g.";
const baseNotes = "Base: sandalwood oil 4.5g, cedarwood Atlas 1.8g, ambroxan (10% in DPG) 2.4g, leather accord 0.9g.";
const blending = "Total concentrate 15.0g. Weigh base-to-top in glass, stir 2 min, add alcohol, seal.";
const resting = "Macerate dark/cool 14 days, swirling daily; rest 48h, chill-filter if cloudy, bottle.";
const safety = "Patch test: 1 drop inner elbow, wait 24h; stop if redness/itching. Avoid eyes, broken skin, pregnancy; keep from children/flame. Dilute further if sharp.";

const formula = [heading, batch, topNotes, heartNotes, baseNotes, blending, resting, safety].join("\n");
if ([...formula].length > 1000 || !formula.trim()) throw new Error("entry text outside gate");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), formula + "\n", "utf8");
console.log(`${[...formula].length} chars written to entry.txt`);
