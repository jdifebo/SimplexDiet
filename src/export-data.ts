import { foods } from "./data/foods.js";
import { rdvs } from "./data/rdv.js";
import { writeFileSync } from "fs";

writeFileSync("src/data/foods.json", JSON.stringify(foods, null, 2));
writeFileSync("src/data/rdv.json", JSON.stringify(rdvs, null, 2));
console.log(`Exported ${foods.length} foods and ${rdvs.length} RDVs`);
