import { solve, type Objective } from "./solver/lp.js";
import { rdvs } from "./data/rdv.js";
import { foods } from "./data/foods.js";

const arg = process.argv[2] ?? "kcal|min";
const [objective, dir] = arg.includes("|") ? arg.split("|") : [arg, "min"];
const maximize = dir === "max";
console.log(`\nSolving: ${maximize ? "maximize" : "minimize"} ${objective}...\n`);

const result = solve(objective as Objective, maximize);
if (result.status !== "optimal") { console.error("No feasible solution found."); process.exit(1); }

console.log(`Status: ${result.status}   Total ${String(objective)}: ${result.objective.toFixed(1)}\n`);

// Build lookup: food name -> Food record
const foodMap = Object.fromEntries(foods.map(f => [f.name, f]));
const servings = result.servings;

// Column widths
const nutrientW = 18;
const colW = 10;
const foodCols = servings.map(s => s.food.length > colW ? s.food.slice(0, colW - 1) + "…" : s.food);

// Header rows
const header1 = "Nutrient".padEnd(nutrientW) + "RDV".padStart(colW) + foodCols.map(n => n.padStart(colW)).join("") + "Total".padStart(colW) + "% RDV".padStart(8);
const sep = "-".repeat(header1.length);

// Grams row
const gramsRow = "grams".padEnd(nutrientW) + "".padStart(colW) +
  servings.map(s => s.grams.toFixed(1).padStart(colW)).join("") + "".padStart(colW);

console.log(header1);
console.log(gramsRow);
console.log(sep);

// One row per nutrient
for (const rdv of rdvs) {
  const key = rdv.nutrient as keyof typeof foodMap[string];
  const values = servings.map(s => (foodMap[s.food][key] as number) * s.grams / 100);
  const total = values.reduce((a, b) => a + b, 0);
  const rdvStr = `${rdv.min}${rdv.unit}` + (rdv.max != null ? `/${rdv.max}` : "");
  const row =
    rdv.nutrient.padEnd(nutrientW) +
    rdvStr.padStart(colW) +
    values.map(v => v.toFixed(1).padStart(colW)).join("") +
    total.toFixed(1).padStart(colW) +
    `${Math.round(total / rdv.min * 100)}%`.padStart(8);
  console.log(row);
}

console.log(sep);

// Calorie total row
const kcalValues = servings.map(s => (foodMap[s.food]["kcal"] as number) * s.grams / 100);
const kcalTotal = kcalValues.reduce((a, b) => a + b, 0);
console.log(
  "kcal".padEnd(nutrientW) + "".padStart(colW) +
  kcalValues.map(v => v.toFixed(1).padStart(colW)).join("") +
  kcalTotal.toFixed(1).padStart(colW)
);
