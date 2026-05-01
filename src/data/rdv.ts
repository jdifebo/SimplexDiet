// Recommended Daily Values for a standard adult (2000 kcal reference)
// min: RDV/RDA. max: Tolerable Upper Intake Level (UL) where one exists.
// Units: g, mg, or µg as noted. Source: FDA/NIH DRI tables.
export interface RDV {
  nutrient: string;
  min: number;
  max?: number; // UL — omit if no established upper limit
  unit: string;
}

export const rdvs: RDV[] = [
  // Calories
  { nutrient: "kcal",           min: 0,     unit: "kcal" },

  // Macros
  { nutrient: "protein_g",      min: 50,    unit: "g"  },
  { nutrient: "fat_g",          min: 44,    unit: "g"  },
  { nutrient: "carb_g",         min: 130,   unit: "g"  },
  { nutrient: "fiber_g",        min: 28,    unit: "g"  },

  // Fat-soluble vitamins (ULs matter — toxicity is real)
  { nutrient: "vitamin_a_ug",   min: 900,   max: 3000,  unit: "µg" },
  { nutrient: "vitamin_d_ug",   min: 20,    max: 100,   unit: "µg" },
  { nutrient: "vitamin_e_mg",   min: 15,    max: 1000,  unit: "mg" },
  { nutrient: "vitamin_k_ug",   min: 120,               unit: "µg" }, // no UL established

  // Water-soluble vitamins
  { nutrient: "vitamin_c_mg",   min: 90,    max: 2000,  unit: "mg" },
  { nutrient: "thiamin_mg",     min: 1.2,               unit: "mg" }, // no UL
  { nutrient: "riboflavin_mg",  min: 1.3,               unit: "mg" }, // no UL
  { nutrient: "niacin_mg",      min: 16,    max: 35,    unit: "mg" },
  { nutrient: "b6_mg",          min: 1.7,   max: 100,   unit: "mg" },
  { nutrient: "folate_ug",      min: 400,   max: 1000,  unit: "µg" },
  { nutrient: "b12_ug",         min: 2.4,               unit: "µg" }, // no UL

  // Minerals
  { nutrient: "calcium_mg",     min: 1000,  max: 2500,  unit: "mg" },
  { nutrient: "iron_mg",        min: 8,     max: 45,    unit: "mg" },
  { nutrient: "magnesium_mg",   min: 420,               unit: "mg" }, // UL only applies to supplemental Mg, not food
  { nutrient: "phosphorus_mg",  min: 700,   max: 4000,  unit: "mg" },
  { nutrient: "potassium_mg",   min: 3400,              unit: "mg" }, // no UL for food sources
  { nutrient: "sodium_mg",      min: 500,   max: 2300,  unit: "mg" },
  { nutrient: "zinc_mg",        min: 11,    max: 40,    unit: "mg" },
  { nutrient: "selenium_ug",    min: 55,    max: 400,   unit: "µg" },
];
