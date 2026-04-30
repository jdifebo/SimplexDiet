import { createRequire } from "module";
import type { GLPK, LP } from "glpk.js";
import { foods, type Food } from "../data/foods.js";
import { rdvs } from "../data/rdv.js";

const require = createRequire(import.meta.url);
// glpk.js v4 ships a CJS module; the factory is synchronous in Node.
const glpk: GLPK = require("glpk.js")();

export type Objective = keyof Food;

export interface SolverResult {
  status: string;
  objective: number;
  servings: { food: string; grams: number }[];
}

export function solve(objective: Objective = "kcal", maximize = false): SolverResult {
  const lp: LP = {
    name: "nutrition",
    objective: {
      direction: maximize ? glpk.GLP_MAX : glpk.GLP_MIN,
      name: "obj",
      vars: foods.map((f, i) => ({ name: `x${i}`, coef: (f[objective] as number) / 100 })),
    },
    subjectTo: rdvs.map((rdv) => ({
      name: rdv.nutrient,
      vars: foods.map((f, i) => ({
        name: `x${i}`,
        coef: (f[rdv.nutrient as keyof Food] as number) / 100,
      })),
      bnds: rdv.max != null
        ? { type: glpk.GLP_DB, lb: rdv.min, ub: rdv.max }
        : { type: glpk.GLP_LO, lb: rdv.min, ub: 0 },
    })),
    bounds: foods.map((_, i) => ({
      name: `x${i}`,
      type: glpk.GLP_LO,
      lb: 0,
      ub: 0,
    })),
  };

  const result = glpk.solve(lp, { msglev: glpk.GLP_MSG_OFF });

  const servings = foods
    .map((f, i) => ({ food: f.name, grams: result.result.vars[`x${i}`] ?? 0 }))
    .filter((s) => s.grams > 0.5)
    .sort((a, b) => b.grams - a.grams);

  return {
    status: result.result.status === glpk.GLP_OPT ? "optimal" : "infeasible",
    objective: result.result.z,
    servings,
  };
}
