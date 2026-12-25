import {mkdirSync,writeFileSync} from "node:fs";
import {join} from "node:path";
const text="Sandalwood-Leather Kitchen Formula (inspired-by, not a dupe claim)\n100g batch, 15% perfume concentrate: make 15g concentrate, add 85g perfumer's alcohol.\nTop: cardamom CO2 0.9g, violet leaf absolute (10% dilution) 0.6g, black pepper oil 0.3g.\nHeart: iris pallida butter (10%) 1.2g, violet ionone beta 1.5g, papyrus oil 0.9g.\nBase: sandalwood oil 4.5g, cedarwood Atlas 1.8g, ambroxan (10% in DPG) 2.4g, leather accord 0.9g.\nTotal concentrate 15.0g. Weigh base-to-top in glass, stir 2 min, add alcohol, seal.\nMacerate dark/cool 14 days, swirling daily; rest 48h, chill-filter if cloudy, bottle.\nPatch test: 1 drop inner elbow, wait 24h; stop if redness/itching. Avoid eyes, broken skin, pregnancy; keep from children/flame. Dilute further if sharp.";
if([...text].length>1000||!text.trim()) throw new Error("gate");
const out=process.env.MAKEFUN_OUTPUT_DIR?.trim()||"/output";
mkdirSync(out,{recursive:true});
writeFileSync(join(out,"entry.txt"),text+"\n","utf8");
console.log(text);
