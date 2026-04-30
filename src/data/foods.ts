// Nutritional data per 100g, sourced from USDA SR Legacy.
// Nutrients match keys used in rdv.ts.
export interface Food {
  name: string;
  category: string;
  kcal: number;
  protein_g: number;
  fat_g: number;
  carb_g: number;
  fiber_g: number;
  vitamin_a_ug: number;
  vitamin_d_ug: number;
  vitamin_e_mg: number;
  vitamin_k_ug: number;
  vitamin_c_mg: number;
  thiamin_mg: number;
  riboflavin_mg: number;
  niacin_mg: number;
  b6_mg: number;
  folate_ug: number;
  b12_ug: number;
  calcium_mg: number;
  iron_mg: number;
  magnesium_mg: number;
  phosphorus_mg: number;
  potassium_mg: number;
  sodium_mg: number;
  zinc_mg: number;
  selenium_ug: number;
}

export const foods: Food[] = [
  // ── Leafy greens ──────────────────────────────────────────────────────────
  {
    name: "Spinach (raw)", category: "Vegetables", kcal: 23,
    protein_g: 2.9, fat_g: 0.4, carb_g: 3.6, fiber_g: 2.2,
    vitamin_a_ug: 469, vitamin_d_ug: 0, vitamin_e_mg: 2.0, vitamin_k_ug: 483,
    vitamin_c_mg: 28, thiamin_mg: 0.08, riboflavin_mg: 0.19, niacin_mg: 0.72,
    b6_mg: 0.20, folate_ug: 194, b12_ug: 0,
    calcium_mg: 99, iron_mg: 2.7, magnesium_mg: 79, phosphorus_mg: 49,
    potassium_mg: 558, sodium_mg: 79, zinc_mg: 0.53, selenium_ug: 1.0,
  },
  {
    name: "Kale (raw)", category: "Vegetables", kcal: 35,
    protein_g: 2.9, fat_g: 0.7, carb_g: 4.4, fiber_g: 4.1,
    vitamin_a_ug: 241, vitamin_d_ug: 0, vitamin_e_mg: 0.66, vitamin_k_ug: 817,
    vitamin_c_mg: 93, thiamin_mg: 0.11, riboflavin_mg: 0.13, niacin_mg: 1.0,
    b6_mg: 0.27, folate_ug: 141, b12_ug: 0,
    calcium_mg: 254, iron_mg: 1.5, magnesium_mg: 33, phosphorus_mg: 55,
    potassium_mg: 447, sodium_mg: 53, zinc_mg: 0.39, selenium_ug: 0.9,
  },
  {
    name: "Broccoli (raw)", category: "Vegetables", kcal: 34,
    protein_g: 2.8, fat_g: 0.4, carb_g: 6.6, fiber_g: 2.6,
    vitamin_a_ug: 31, vitamin_d_ug: 0, vitamin_e_mg: 0.78, vitamin_k_ug: 102,
    vitamin_c_mg: 89, thiamin_mg: 0.07, riboflavin_mg: 0.12, niacin_mg: 0.64,
    b6_mg: 0.18, folate_ug: 63, b12_ug: 0,
    calcium_mg: 47, iron_mg: 0.73, magnesium_mg: 21, phosphorus_mg: 66,
    potassium_mg: 316, sodium_mg: 33, zinc_mg: 0.41, selenium_ug: 2.5,
  },
  {
    name: "Sweet potato (raw)", category: "Vegetables", kcal: 86,
    protein_g: 1.6, fat_g: 0.1, carb_g: 20.1, fiber_g: 3.0,
    vitamin_a_ug: 961, vitamin_d_ug: 0, vitamin_e_mg: 0.26, vitamin_k_ug: 1.8,
    vitamin_c_mg: 2.4, thiamin_mg: 0.08, riboflavin_mg: 0.06, niacin_mg: 0.56,
    b6_mg: 0.29, folate_ug: 11, b12_ug: 0,
    calcium_mg: 30, iron_mg: 0.61, magnesium_mg: 25, phosphorus_mg: 47,
    potassium_mg: 337, sodium_mg: 55, zinc_mg: 0.30, selenium_ug: 0.6,
  },
  {
    name: "Carrot (raw)", category: "Vegetables", kcal: 41,
    protein_g: 0.9, fat_g: 0.2, carb_g: 9.6, fiber_g: 2.8,
    vitamin_a_ug: 835, vitamin_d_ug: 0, vitamin_e_mg: 0.66, vitamin_k_ug: 13.2,
    vitamin_c_mg: 5.9, thiamin_mg: 0.07, riboflavin_mg: 0.06, niacin_mg: 0.98,
    b6_mg: 0.14, folate_ug: 19, b12_ug: 0,
    calcium_mg: 33, iron_mg: 0.30, magnesium_mg: 12, phosphorus_mg: 35,
    potassium_mg: 320, sodium_mg: 69, zinc_mg: 0.24, selenium_ug: 0.1,
  },
  {
    name: "Tomato (raw)", category: "Vegetables", kcal: 18,
    protein_g: 0.9, fat_g: 0.2, carb_g: 3.9, fiber_g: 1.2,
    vitamin_a_ug: 42, vitamin_d_ug: 0, vitamin_e_mg: 0.54, vitamin_k_ug: 7.9,
    vitamin_c_mg: 14, thiamin_mg: 0.04, riboflavin_mg: 0.02, niacin_mg: 0.59,
    b6_mg: 0.08, folate_ug: 15, b12_ug: 0,
    calcium_mg: 10, iron_mg: 0.27, magnesium_mg: 11, phosphorus_mg: 24,
    potassium_mg: 237, sodium_mg: 5, zinc_mg: 0.17, selenium_ug: 0.0,
  },
  {
    name: "Bell pepper (raw)", category: "Vegetables", kcal: 31,
    protein_g: 1.0, fat_g: 0.3, carb_g: 6.0, fiber_g: 2.1,
    vitamin_a_ug: 157, vitamin_d_ug: 0, vitamin_e_mg: 1.58, vitamin_k_ug: 4.9,
    vitamin_c_mg: 128, thiamin_mg: 0.06, riboflavin_mg: 0.09, niacin_mg: 0.98,
    b6_mg: 0.29, folate_ug: 46, b12_ug: 0,
    calcium_mg: 7, iron_mg: 0.43, magnesium_mg: 12, phosphorus_mg: 26,
    potassium_mg: 211, sodium_mg: 4, zinc_mg: 0.25, selenium_ug: 0.1,
  },
  {
    name: "Avocado (raw)", category: "Vegetables", kcal: 160,
    protein_g: 2.0, fat_g: 14.7, carb_g: 8.5, fiber_g: 6.7,
    vitamin_a_ug: 7, vitamin_d_ug: 0, vitamin_e_mg: 2.07, vitamin_k_ug: 21,
    vitamin_c_mg: 10, thiamin_mg: 0.07, riboflavin_mg: 0.13, niacin_mg: 1.74,
    b6_mg: 0.26, folate_ug: 81, b12_ug: 0,
    calcium_mg: 12, iron_mg: 0.55, magnesium_mg: 29, phosphorus_mg: 52,
    potassium_mg: 485, sodium_mg: 7, zinc_mg: 0.64, selenium_ug: 0.4,
  },


  // ── Fruits ────────────────────────────────────────────────────────────────
  {
    name: "Banana (raw)", category: "Vegetables", kcal: 89,
    protein_g: 1.1, fat_g: 0.3, carb_g: 23.0, fiber_g: 2.6,
    vitamin_a_ug: 3, vitamin_d_ug: 0, vitamin_e_mg: 0.10, vitamin_k_ug: 0.5,
    vitamin_c_mg: 8.7, thiamin_mg: 0.03, riboflavin_mg: 0.07, niacin_mg: 0.67,
    b6_mg: 0.37, folate_ug: 20, b12_ug: 0,
    calcium_mg: 5, iron_mg: 0.26, magnesium_mg: 27, phosphorus_mg: 22,
    potassium_mg: 358, sodium_mg: 1, zinc_mg: 0.15, selenium_ug: 1.0,
  },
  {
    name: "Orange (raw)", category: "Vegetables", kcal: 47,
    protein_g: 0.9, fat_g: 0.1, carb_g: 11.8, fiber_g: 2.4,
    vitamin_a_ug: 11, vitamin_d_ug: 0, vitamin_e_mg: 0.18, vitamin_k_ug: 0,
    vitamin_c_mg: 53, thiamin_mg: 0.09, riboflavin_mg: 0.04, niacin_mg: 0.28,
    b6_mg: 0.06, folate_ug: 30, b12_ug: 0,
    calcium_mg: 40, iron_mg: 0.10, magnesium_mg: 10, phosphorus_mg: 14,
    potassium_mg: 181, sodium_mg: 0, zinc_mg: 0.07, selenium_ug: 0.5,
  },
  {
    name: "Blueberries (raw)", category: "Vegetables", kcal: 57,
    protein_g: 0.7, fat_g: 0.3, carb_g: 14.5, fiber_g: 2.4,
    vitamin_a_ug: 3, vitamin_d_ug: 0, vitamin_e_mg: 0.57, vitamin_k_ug: 19.3,
    vitamin_c_mg: 9.7, thiamin_mg: 0.04, riboflavin_mg: 0.04, niacin_mg: 0.42,
    b6_mg: 0.05, folate_ug: 6, b12_ug: 0,
    calcium_mg: 6, iron_mg: 0.28, magnesium_mg: 6, phosphorus_mg: 12,
    potassium_mg: 77, sodium_mg: 1, zinc_mg: 0.16, selenium_ug: 0.1,
  },
  {
    name: "Apple (raw)", category: "Vegetables", kcal: 52,
    protein_g: 0.3, fat_g: 0.2, carb_g: 13.8, fiber_g: 2.4,
    vitamin_a_ug: 3, vitamin_d_ug: 0, vitamin_e_mg: 0.18, vitamin_k_ug: 2.2,
    vitamin_c_mg: 4.6, thiamin_mg: 0.02, riboflavin_mg: 0.03, niacin_mg: 0.09,
    b6_mg: 0.04, folate_ug: 3, b12_ug: 0,
    calcium_mg: 6, iron_mg: 0.12, magnesium_mg: 5, phosphorus_mg: 11,
    potassium_mg: 107, sodium_mg: 1, zinc_mg: 0.04, selenium_ug: 0.0,
  },

  // ── Legumes ───────────────────────────────────────────────────────────────
  {
    name: "Lentils (cooked)", category: "Vegetables", kcal: 116,
    protein_g: 9.0, fat_g: 0.4, carb_g: 20.1, fiber_g: 7.9,
    vitamin_a_ug: 1, vitamin_d_ug: 0, vitamin_e_mg: 0.11, vitamin_k_ug: 1.7,
    vitamin_c_mg: 1.5, thiamin_mg: 0.17, riboflavin_mg: 0.07, niacin_mg: 1.06,
    b6_mg: 0.18, folate_ug: 181, b12_ug: 0,
    calcium_mg: 19, iron_mg: 3.3, magnesium_mg: 36, phosphorus_mg: 180,
    potassium_mg: 369, sodium_mg: 2, zinc_mg: 1.27, selenium_ug: 2.8,
  },
  {
    name: "Chickpeas (cooked)", category: "Vegetables", kcal: 164,
    protein_g: 8.9, fat_g: 2.6, carb_g: 27.4, fiber_g: 7.6,
    vitamin_a_ug: 1, vitamin_d_ug: 0, vitamin_e_mg: 0.35, vitamin_k_ug: 4.0,
    vitamin_c_mg: 1.3, thiamin_mg: 0.12, riboflavin_mg: 0.06, niacin_mg: 0.53,
    b6_mg: 0.14, folate_ug: 172, b12_ug: 0,
    calcium_mg: 49, iron_mg: 2.9, magnesium_mg: 48, phosphorus_mg: 168,
    potassium_mg: 291, sodium_mg: 7, zinc_mg: 1.53, selenium_ug: 3.7,
  },
  {
    name: "Black beans (cooked)", category: "Vegetables", kcal: 132,
    protein_g: 8.9, fat_g: 0.5, carb_g: 23.7, fiber_g: 8.7,
    vitamin_a_ug: 1, vitamin_d_ug: 0, vitamin_e_mg: 0.87, vitamin_k_ug: 2.7,
    vitamin_c_mg: 0, thiamin_mg: 0.24, riboflavin_mg: 0.06, niacin_mg: 0.51,
    b6_mg: 0.07, folate_ug: 149, b12_ug: 0,
    calcium_mg: 27, iron_mg: 2.1, magnesium_mg: 70, phosphorus_mg: 140,
    potassium_mg: 355, sodium_mg: 1, zinc_mg: 1.12, selenium_ug: 1.2,
  },
  {
    name: "Edamame (cooked)", category: "Vegetables", kcal: 121,
    protein_g: 11.9, fat_g: 5.2, carb_g: 8.9, fiber_g: 5.2,
    vitamin_a_ug: 9, vitamin_d_ug: 0, vitamin_e_mg: 0.68, vitamin_k_ug: 26.7,
    vitamin_c_mg: 6.1, thiamin_mg: 0.20, riboflavin_mg: 0.12, niacin_mg: 1.07,
    b6_mg: 0.10, folate_ug: 311, b12_ug: 0,
    calcium_mg: 63, iron_mg: 2.3, magnesium_mg: 64, phosphorus_mg: 169,
    potassium_mg: 436, sodium_mg: 4, zinc_mg: 1.37, selenium_ug: 1.5,
  },

  // ── Grains ────────────────────────────────────────────────────────────────
  {
    name: "Oats (dry)", category: "Vegetables", kcal: 389,
    protein_g: 16.9, fat_g: 6.9, carb_g: 66.3, fiber_g: 10.6,
    vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.42, vitamin_k_ug: 2.0,
    vitamin_c_mg: 0, thiamin_mg: 0.76, riboflavin_mg: 0.14, niacin_mg: 0.96,
    b6_mg: 0.12, folate_ug: 56, b12_ug: 0,
    calcium_mg: 54, iron_mg: 4.7, magnesium_mg: 177, phosphorus_mg: 523,
    potassium_mg: 429, sodium_mg: 2, zinc_mg: 3.97, selenium_ug: 28.9,
  },
  {
    name: "Brown rice (cooked)", category: "Vegetables", kcal: 112,
    protein_g: 2.3, fat_g: 0.8, carb_g: 23.5, fiber_g: 1.8,
    vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.04, vitamin_k_ug: 1.2,
    vitamin_c_mg: 0, thiamin_mg: 0.10, riboflavin_mg: 0.01, niacin_mg: 1.53,
    b6_mg: 0.15, folate_ug: 4, b12_ug: 0,
    calcium_mg: 10, iron_mg: 0.42, magnesium_mg: 43, phosphorus_mg: 83,
    potassium_mg: 79, sodium_mg: 5, zinc_mg: 0.62, selenium_ug: 9.8,
  },
  {
    name: "Quinoa (cooked)", category: "Vegetables", kcal: 120,
    protein_g: 4.4, fat_g: 1.9, carb_g: 21.3, fiber_g: 2.8,
    vitamin_a_ug: 1, vitamin_d_ug: 0, vitamin_e_mg: 0.63, vitamin_k_ug: 0,
    vitamin_c_mg: 0, thiamin_mg: 0.11, riboflavin_mg: 0.11, niacin_mg: 0.41,
    b6_mg: 0.12, folate_ug: 42, b12_ug: 0,
    calcium_mg: 17, iron_mg: 1.49, magnesium_mg: 64, phosphorus_mg: 152,
    potassium_mg: 172, sodium_mg: 7, zinc_mg: 1.09, selenium_ug: 5.3,
  },
  {
    name: "Whole wheat bread", category: "Vegetables", kcal: 247,
    protein_g: 13.0, fat_g: 3.4, carb_g: 41.3, fiber_g: 6.0,
    vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.46, vitamin_k_ug: 7.8,
    vitamin_c_mg: 0, thiamin_mg: 0.39, riboflavin_mg: 0.22, niacin_mg: 4.44,
    b6_mg: 0.18, folate_ug: 44, b12_ug: 0,
    calcium_mg: 107, iron_mg: 2.51, magnesium_mg: 76, phosphorus_mg: 212,
    potassium_mg: 248, sodium_mg: 400, zinc_mg: 1.76, selenium_ug: 36.0,
  },


  // ── Meat & Poultry ────────────────────────────────────────────────────────
  {
    name: "Chicken breast (cooked)", category: "Vegetables", kcal: 165,
    protein_g: 31.0, fat_g: 3.6, carb_g: 0, fiber_g: 0,
    vitamin_a_ug: 6, vitamin_d_ug: 0.1, vitamin_e_mg: 0.27, vitamin_k_ug: 0,
    vitamin_c_mg: 0, thiamin_mg: 0.07, riboflavin_mg: 0.12, niacin_mg: 13.7,
    b6_mg: 0.90, folate_ug: 4, b12_ug: 0.31,
    calcium_mg: 15, iron_mg: 1.04, magnesium_mg: 29, phosphorus_mg: 220,
    potassium_mg: 256, sodium_mg: 74, zinc_mg: 1.0, selenium_ug: 27.6,
  },
  {
    name: "Beef (ground, 90% lean, cooked)", category: "Vegetables", kcal: 218,
    protein_g: 26.1, fat_g: 12.0, carb_g: 0, fiber_g: 0,
    vitamin_a_ug: 0, vitamin_d_ug: 0.1, vitamin_e_mg: 0.22, vitamin_k_ug: 1.5,
    vitamin_c_mg: 0, thiamin_mg: 0.05, riboflavin_mg: 0.20, niacin_mg: 5.4,
    b6_mg: 0.37, folate_ug: 9, b12_ug: 2.64,
    calcium_mg: 18, iron_mg: 2.82, magnesium_mg: 21, phosphorus_mg: 198,
    potassium_mg: 318, sodium_mg: 82, zinc_mg: 5.36, selenium_ug: 18.9,
  },
  {
    name: "Pork loin (cooked)", category: "Vegetables", kcal: 215,
    protein_g: 29.0, fat_g: 10.5, carb_g: 0, fiber_g: 0,
    vitamin_a_ug: 2, vitamin_d_ug: 0.5, vitamin_e_mg: 0.22, vitamin_k_ug: 0,
    vitamin_c_mg: 0.6, thiamin_mg: 0.81, riboflavin_mg: 0.32, niacin_mg: 7.7,
    b6_mg: 0.55, folate_ug: 3, b12_ug: 0.72,
    calcium_mg: 19, iron_mg: 1.12, magnesium_mg: 28, phosphorus_mg: 246,
    potassium_mg: 423, sodium_mg: 62, zinc_mg: 2.39, selenium_ug: 42.2,
  },

  // ── Fish & Seafood ────────────────────────────────────────────────────────
  {
    name: "Salmon (cooked)", category: "Vegetables", kcal: 208,
    protein_g: 20.4, fat_g: 13.4, carb_g: 0, fiber_g: 0,
    vitamin_a_ug: 50, vitamin_d_ug: 14.5, vitamin_e_mg: 3.55, vitamin_k_ug: 0.5,
    vitamin_c_mg: 0, thiamin_mg: 0.23, riboflavin_mg: 0.38, niacin_mg: 8.65,
    b6_mg: 0.82, folate_ug: 25, b12_ug: 3.18,
    calcium_mg: 13, iron_mg: 0.34, magnesium_mg: 30, phosphorus_mg: 252,
    potassium_mg: 490, sodium_mg: 59, zinc_mg: 0.64, selenium_ug: 36.5,
  },
  {
    name: "Tuna (canned in water)", category: "Vegetables", kcal: 116,
    protein_g: 25.5, fat_g: 0.8, carb_g: 0, fiber_g: 0,
    vitamin_a_ug: 20, vitamin_d_ug: 1.7, vitamin_e_mg: 0.50, vitamin_k_ug: 0,
    vitamin_c_mg: 0, thiamin_mg: 0.03, riboflavin_mg: 0.10, niacin_mg: 13.3,
    b6_mg: 0.46, folate_ug: 3, b12_ug: 2.52,
    calcium_mg: 11, iron_mg: 1.3, magnesium_mg: 31, phosphorus_mg: 267,
    potassium_mg: 237, sodium_mg: 337, zinc_mg: 0.90, selenium_ug: 90.6,
  },
  {
    name: "Sardines (canned in oil)", category: "Vegetables", kcal: 208,
    protein_g: 24.6, fat_g: 11.5, carb_g: 0, fiber_g: 0,
    vitamin_a_ug: 54, vitamin_d_ug: 4.8, vitamin_e_mg: 2.04, vitamin_k_ug: 2.6,
    vitamin_c_mg: 0, thiamin_mg: 0.07, riboflavin_mg: 0.23, niacin_mg: 5.25,
    b6_mg: 0.17, folate_ug: 10, b12_ug: 8.94,
    calcium_mg: 382, iron_mg: 2.92, magnesium_mg: 39, phosphorus_mg: 490,
    potassium_mg: 397, sodium_mg: 505, zinc_mg: 1.31, selenium_ug: 52.7,
  },

  // ── Dairy & Eggs ──────────────────────────────────────────────────────────
  {
    name: "Whole egg (cooked)", category: "Vegetables", kcal: 155,
    protein_g: 12.6, fat_g: 10.6, carb_g: 1.1, fiber_g: 0,
    vitamin_a_ug: 149, vitamin_d_ug: 2.0, vitamin_e_mg: 1.03, vitamin_k_ug: 0.3,
    vitamin_c_mg: 0, thiamin_mg: 0.07, riboflavin_mg: 0.51, niacin_mg: 0.07,
    b6_mg: 0.17, folate_ug: 44, b12_ug: 1.11,
    calcium_mg: 56, iron_mg: 1.83, magnesium_mg: 12, phosphorus_mg: 198,
    potassium_mg: 138, sodium_mg: 124, zinc_mg: 1.29, selenium_ug: 30.7,
  },
  {
    name: "Whole milk", category: "Vegetables", kcal: 61,
    protein_g: 3.2, fat_g: 3.3, carb_g: 4.8, fiber_g: 0,
    vitamin_a_ug: 46, vitamin_d_ug: 1.3, vitamin_e_mg: 0.07, vitamin_k_ug: 0.3,
    vitamin_c_mg: 0, thiamin_mg: 0.04, riboflavin_mg: 0.18, niacin_mg: 0.09,
    b6_mg: 0.04, folate_ug: 5, b12_ug: 0.45,
    calcium_mg: 113, iron_mg: 0.03, magnesium_mg: 10, phosphorus_mg: 84,
    potassium_mg: 143, sodium_mg: 43, zinc_mg: 0.37, selenium_ug: 3.7,
  },
  {
    name: "Greek yogurt (plain, whole)", category: "Vegetables", kcal: 97,
    protein_g: 9.0, fat_g: 5.0, carb_g: 3.6, fiber_g: 0,
    vitamin_a_ug: 47, vitamin_d_ug: 0, vitamin_e_mg: 0.07, vitamin_k_ug: 0,
    vitamin_c_mg: 0, thiamin_mg: 0.02, riboflavin_mg: 0.27, niacin_mg: 0.18,
    b6_mg: 0.06, folate_ug: 7, b12_ug: 0.75,
    calcium_mg: 110, iron_mg: 0.07, magnesium_mg: 11, phosphorus_mg: 135,
    potassium_mg: 141, sodium_mg: 36, zinc_mg: 0.52, selenium_ug: 9.7,
  },
  {
    name: "Cheddar cheese", category: "Vegetables", kcal: 403,
    protein_g: 24.9, fat_g: 33.1, carb_g: 1.3, fiber_g: 0,
    vitamin_a_ug: 265, vitamin_d_ug: 0.6, vitamin_e_mg: 0.29, vitamin_k_ug: 2.8,
    vitamin_c_mg: 0, thiamin_mg: 0.03, riboflavin_mg: 0.43, niacin_mg: 0.08,
    b6_mg: 0.07, folate_ug: 18, b12_ug: 0.83,
    calcium_mg: 710, iron_mg: 0.68, magnesium_mg: 28, phosphorus_mg: 457,
    potassium_mg: 98, sodium_mg: 621, zinc_mg: 3.11, selenium_ug: 13.9,
  },

  // ── Nuts & Seeds ──────────────────────────────────────────────────────────
  {
    name: "Almonds (raw)", category: "Vegetables", kcal: 579,
    protein_g: 21.2, fat_g: 49.9, carb_g: 21.6, fiber_g: 12.5,
    vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 25.6, vitamin_k_ug: 0,
    vitamin_c_mg: 0, thiamin_mg: 0.21, riboflavin_mg: 1.14, niacin_mg: 3.62,
    b6_mg: 0.14, folate_ug: 44, b12_ug: 0,
    calcium_mg: 264, iron_mg: 3.71, magnesium_mg: 270, phosphorus_mg: 481,
    potassium_mg: 733, sodium_mg: 1, zinc_mg: 3.12, selenium_ug: 4.1,
  },
  {
    name: "Sunflower seeds (raw)", category: "Vegetables", kcal: 584,
    protein_g: 20.8, fat_g: 51.5, carb_g: 20.0, fiber_g: 8.6,
    vitamin_a_ug: 3, vitamin_d_ug: 0, vitamin_e_mg: 35.2, vitamin_k_ug: 0,
    vitamin_c_mg: 1.4, thiamin_mg: 1.48, riboflavin_mg: 0.36, niacin_mg: 8.34,
    b6_mg: 1.35, folate_ug: 227, b12_ug: 0,
    calcium_mg: 78, iron_mg: 5.25, magnesium_mg: 325, phosphorus_mg: 660,
    potassium_mg: 645, sodium_mg: 9, zinc_mg: 5.0, selenium_ug: 53.0,
  },
  {
    name: "Pumpkin seeds (raw)", category: "Vegetables", kcal: 559,
    protein_g: 30.2, fat_g: 49.1, carb_g: 10.7, fiber_g: 6.0,
    vitamin_a_ug: 16, vitamin_d_ug: 0, vitamin_e_mg: 2.18, vitamin_k_ug: 7.3,
    vitamin_c_mg: 1.9, thiamin_mg: 0.27, riboflavin_mg: 0.15, niacin_mg: 4.99,
    b6_mg: 0.14, folate_ug: 58, b12_ug: 0,
    calcium_mg: 46, iron_mg: 8.82, magnesium_mg: 592, phosphorus_mg: 1233,
    potassium_mg: 809, sodium_mg: 7, zinc_mg: 7.81, selenium_ug: 9.4,
  },
  {
    name: "Flaxseed (raw)", category: "Vegetables", kcal: 534,
    protein_g: 18.3, fat_g: 42.2, carb_g: 28.9, fiber_g: 27.3,
    vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.31, vitamin_k_ug: 4.3,
    vitamin_c_mg: 0.6, thiamin_mg: 1.64, riboflavin_mg: 0.16, niacin_mg: 3.08,
    b6_mg: 0.47, folate_ug: 87, b12_ug: 0,
    calcium_mg: 255, iron_mg: 5.73, magnesium_mg: 392, phosphorus_mg: 642,
    potassium_mg: 813, sodium_mg: 30, zinc_mg: 4.34, selenium_ug: 25.4,
  },
  {
    name: "Walnuts (raw)", category: "Vegetables", kcal: 654,
    protein_g: 15.2, fat_g: 65.2, carb_g: 13.7, fiber_g: 6.7,
    vitamin_a_ug: 1, vitamin_d_ug: 0, vitamin_e_mg: 0.70, vitamin_k_ug: 2.7,
    vitamin_c_mg: 1.3, thiamin_mg: 0.34, riboflavin_mg: 0.15, niacin_mg: 1.13,
    b6_mg: 0.54, folate_ug: 98, b12_ug: 0,
    calcium_mg: 98, iron_mg: 2.91, magnesium_mg: 158, phosphorus_mg: 346,
    potassium_mg: 441, sodium_mg: 2, zinc_mg: 3.09, selenium_ug: 4.9,
  },

  // ── Soy ───────────────────────────────────────────────────────────────────
  {
    name: "Tofu (firm)", category: "Vegetables", kcal: 76,
    protein_g: 8.1, fat_g: 4.8, carb_g: 1.9, fiber_g: 0.3,
    vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.01, vitamin_k_ug: 2.0,
    vitamin_c_mg: 0.1, thiamin_mg: 0.08, riboflavin_mg: 0.05, niacin_mg: 0.20,
    b6_mg: 0.05, folate_ug: 15, b12_ug: 0,
    calcium_mg: 350, iron_mg: 5.36, magnesium_mg: 30, phosphorus_mg: 97,
    potassium_mg: 121, sodium_mg: 7, zinc_mg: 0.80, selenium_ug: 8.9,
  },

  // ── Other vegetables ──────────────────────────────────────────────────────
  {
    name: "Mushrooms (raw)", category: "Vegetables", kcal: 22,
    protein_g: 3.1, fat_g: 0.3, carb_g: 3.3, fiber_g: 1.0,
    vitamin_a_ug: 0, vitamin_d_ug: 0.2, vitamin_e_mg: 0.01, vitamin_k_ug: 0,
    vitamin_c_mg: 2.1, thiamin_mg: 0.08, riboflavin_mg: 0.40, niacin_mg: 3.61,
    b6_mg: 0.10, folate_ug: 17, b12_ug: 0,
    calcium_mg: 3, iron_mg: 0.50, magnesium_mg: 9, phosphorus_mg: 86,
    potassium_mg: 318, sodium_mg: 5, zinc_mg: 0.52, selenium_ug: 9.3,
  },
  {
    name: "Garlic (raw)", category: "Vegetables", kcal: 149,
    protein_g: 6.4, fat_g: 0.5, carb_g: 33.1, fiber_g: 2.1,
    vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.08, vitamin_k_ug: 1.7,
    vitamin_c_mg: 31, thiamin_mg: 0.20, riboflavin_mg: 0.11, niacin_mg: 0.70,
    b6_mg: 1.24, folate_ug: 3, b12_ug: 0,
    calcium_mg: 181, iron_mg: 1.70, magnesium_mg: 25, phosphorus_mg: 153,
    potassium_mg: 401, sodium_mg: 17, zinc_mg: 1.16, selenium_ug: 14.2,
  },
  {
    name: "Beets (raw)", category: "Vegetables", kcal: 43,
    protein_g: 1.6, fat_g: 0.2, carb_g: 9.6, fiber_g: 2.8,
    vitamin_a_ug: 2, vitamin_d_ug: 0, vitamin_e_mg: 0.04, vitamin_k_ug: 0.2,
    vitamin_c_mg: 4.9, thiamin_mg: 0.03, riboflavin_mg: 0.04, niacin_mg: 0.33,
    b6_mg: 0.07, folate_ug: 109, b12_ug: 0,
    calcium_mg: 16, iron_mg: 0.80, magnesium_mg: 23, phosphorus_mg: 40,
    potassium_mg: 325, sodium_mg: 78, zinc_mg: 0.35, selenium_ug: 0.7,
  },

  // ── More vegetables ───────────────────────────────────────────────────────
  { name: "Asparagus (raw)", category: "Vegetables", kcal: 20, protein_g: 2.2, fat_g: 0.12, carb_g: 3.88, fiber_g: 2.1, vitamin_a_ug: 38, vitamin_d_ug: 0, vitamin_e_mg: 1.13, vitamin_k_ug: 41.6, vitamin_c_mg: 5.6, thiamin_mg: 0.14, riboflavin_mg: 0.14, niacin_mg: 0.98, b6_mg: 0.09, folate_ug: 52, b12_ug: 0, calcium_mg: 24, iron_mg: 2.14, magnesium_mg: 14, phosphorus_mg: 52, potassium_mg: 202, sodium_mg: 2, zinc_mg: 0.54, selenium_ug: 2.3 },
  { name: "Brussels sprouts (raw)", category: "Vegetables", kcal: 43, protein_g: 3.38, fat_g: 0.3, carb_g: 8.95, fiber_g: 3.8, vitamin_a_ug: 38, vitamin_d_ug: 0, vitamin_e_mg: 0.88, vitamin_k_ug: 177.0, vitamin_c_mg: 85, thiamin_mg: 0.14, riboflavin_mg: 0.09, niacin_mg: 0.75, b6_mg: 0.22, folate_ug: 61, b12_ug: 0, calcium_mg: 42, iron_mg: 1.4, magnesium_mg: 23, phosphorus_mg: 69, potassium_mg: 389, sodium_mg: 25, zinc_mg: 0.42, selenium_ug: 1.6 },
  { name: "Cabbage (raw)", category: "Vegetables", kcal: 25, protein_g: 1.28, fat_g: 0.1, carb_g: 5.8, fiber_g: 2.5, vitamin_a_ug: 5, vitamin_d_ug: 0, vitamin_e_mg: 0.15, vitamin_k_ug: 76.0, vitamin_c_mg: 36.6, thiamin_mg: 0.06, riboflavin_mg: 0.04, niacin_mg: 0.23, b6_mg: 0.12, folate_ug: 43, b12_ug: 0, calcium_mg: 40, iron_mg: 0.47, magnesium_mg: 12, phosphorus_mg: 26, potassium_mg: 170, sodium_mg: 18, zinc_mg: 0.18, selenium_ug: 0.3 },
  { name: "Cauliflower (raw)", category: "Vegetables", kcal: 25, protein_g: 1.9, fat_g: 0.3, carb_g: 5.0, fiber_g: 2.0, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.08, vitamin_k_ug: 15.5, vitamin_c_mg: 48, thiamin_mg: 0.05, riboflavin_mg: 0.06, niacin_mg: 0.51, b6_mg: 0.18, folate_ug: 57, b12_ug: 0, calcium_mg: 22, iron_mg: 0.42, magnesium_mg: 15, phosphorus_mg: 44, potassium_mg: 299, sodium_mg: 30, zinc_mg: 0.27, selenium_ug: 0.6 },
  { name: "Celery (raw)", category: "Vegetables", kcal: 16, protein_g: 0.69, fat_g: 0.17, carb_g: 3.0, fiber_g: 1.6, vitamin_a_ug: 22, vitamin_d_ug: 0, vitamin_e_mg: 0.27, vitamin_k_ug: 29.3, vitamin_c_mg: 3.1, thiamin_mg: 0.02, riboflavin_mg: 0.06, niacin_mg: 0.32, b6_mg: 0.07, folate_ug: 36, b12_ug: 0, calcium_mg: 40, iron_mg: 0.2, magnesium_mg: 11, phosphorus_mg: 24, potassium_mg: 260, sodium_mg: 80, zinc_mg: 0.13, selenium_ug: 0.4 },
  { name: "Cucumber (raw)", category: "Vegetables", kcal: 15, protein_g: 0.65, fat_g: 0.11, carb_g: 3.63, fiber_g: 0.5, vitamin_a_ug: 5, vitamin_d_ug: 0, vitamin_e_mg: 0.03, vitamin_k_ug: 16.4, vitamin_c_mg: 2.8, thiamin_mg: 0.03, riboflavin_mg: 0.03, niacin_mg: 0.1, b6_mg: 0.04, folate_ug: 7, b12_ug: 0, calcium_mg: 16, iron_mg: 0.28, magnesium_mg: 13, phosphorus_mg: 24, potassium_mg: 147, sodium_mg: 2, zinc_mg: 0.2, selenium_ug: 0.3 },
  { name: "Green beans (raw)", category: "Vegetables", kcal: 31, protein_g: 1.83, fat_g: 0.22, carb_g: 6.97, fiber_g: 2.7, vitamin_a_ug: 35, vitamin_d_ug: 0, vitamin_e_mg: 0.41, vitamin_k_ug: 43.0, vitamin_c_mg: 12.2, thiamin_mg: 0.08, riboflavin_mg: 0.1, niacin_mg: 0.73, b6_mg: 0.14, folate_ug: 33, b12_ug: 0, calcium_mg: 37, iron_mg: 1.03, magnesium_mg: 25, phosphorus_mg: 38, potassium_mg: 211, sodium_mg: 6, zinc_mg: 0.24, selenium_ug: 0.6 },
  { name: "Romaine lettuce (raw)", category: "Vegetables", kcal: 17, protein_g: 1.23, fat_g: 0.3, carb_g: 3.29, fiber_g: 2.1, vitamin_a_ug: 436, vitamin_d_ug: 0, vitamin_e_mg: 0.13, vitamin_k_ug: 102.5, vitamin_c_mg: 4, thiamin_mg: 0.07, riboflavin_mg: 0.07, niacin_mg: 0.32, b6_mg: 0.07, folate_ug: 136, b12_ug: 0, calcium_mg: 33, iron_mg: 0.97, magnesium_mg: 14, phosphorus_mg: 30, potassium_mg: 247, sodium_mg: 8, zinc_mg: 0.23, selenium_ug: 0.4 },
  { name: "Onion (raw)", category: "Vegetables", kcal: 40, protein_g: 1.1, fat_g: 0.1, carb_g: 9.34, fiber_g: 1.7, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.02, vitamin_k_ug: 0.4, vitamin_c_mg: 7.4, thiamin_mg: 0.05, riboflavin_mg: 0.03, niacin_mg: 0.12, b6_mg: 0.12, folate_ug: 19, b12_ug: 0, calcium_mg: 23, iron_mg: 0.21, magnesium_mg: 10, phosphorus_mg: 29, potassium_mg: 146, sodium_mg: 4, zinc_mg: 0.17, selenium_ug: 0.5 },
  { name: "Green peas (raw)", category: "Vegetables", kcal: 81, protein_g: 5.42, fat_g: 0.4, carb_g: 14.45, fiber_g: 5.1, vitamin_a_ug: 38, vitamin_d_ug: 0, vitamin_e_mg: 0.13, vitamin_k_ug: 24.8, vitamin_c_mg: 40, thiamin_mg: 0.27, riboflavin_mg: 0.13, niacin_mg: 2.09, b6_mg: 0.17, folate_ug: 65, b12_ug: 0, calcium_mg: 25, iron_mg: 1.47, magnesium_mg: 33, phosphorus_mg: 108, potassium_mg: 244, sodium_mg: 5, zinc_mg: 1.24, selenium_ug: 1.8 },
  { name: "Zucchini (raw)", category: "Vegetables", kcal: 17, protein_g: 1.21, fat_g: 0.32, carb_g: 3.11, fiber_g: 1.0, vitamin_a_ug: 10, vitamin_d_ug: 0, vitamin_e_mg: 0.12, vitamin_k_ug: 4.3, vitamin_c_mg: 17.9, thiamin_mg: 0.04, riboflavin_mg: 0.09, niacin_mg: 0.45, b6_mg: 0.16, folate_ug: 24, b12_ug: 0, calcium_mg: 16, iron_mg: 0.37, magnesium_mg: 18, phosphorus_mg: 38, potassium_mg: 261, sodium_mg: 8, zinc_mg: 0.32, selenium_ug: 0.2 },
  { name: "Eggplant (raw)", category: "Vegetables", kcal: 25, protein_g: 0.98, fat_g: 0.18, carb_g: 5.88, fiber_g: 3.0, vitamin_a_ug: 1, vitamin_d_ug: 0, vitamin_e_mg: 0.3, vitamin_k_ug: 3.5, vitamin_c_mg: 2.2, thiamin_mg: 0.04, riboflavin_mg: 0.04, niacin_mg: 0.65, b6_mg: 0.08, folate_ug: 22, b12_ug: 0, calcium_mg: 9, iron_mg: 0.23, magnesium_mg: 14, phosphorus_mg: 24, potassium_mg: 229, sodium_mg: 2, zinc_mg: 0.16, selenium_ug: 0.3 },
  { name: "Corn, yellow (raw)", category: "Vegetables", kcal: 86, protein_g: 3.27, fat_g: 1.35, carb_g: 18.7, fiber_g: 2.0, vitamin_a_ug: 9, vitamin_d_ug: 0, vitamin_e_mg: 0.07, vitamin_k_ug: 0.3, vitamin_c_mg: 6.8, thiamin_mg: 0.2, riboflavin_mg: 0.06, niacin_mg: 1.77, b6_mg: 0.09, folate_ug: 42, b12_ug: 0, calcium_mg: 2, iron_mg: 0.52, magnesium_mg: 37, phosphorus_mg: 89, potassium_mg: 270, sodium_mg: 15, zinc_mg: 0.46, selenium_ug: 0.6 },
  { name: "Artichoke (raw)", category: "Vegetables", kcal: 47, protein_g: 3.27, fat_g: 0.15, carb_g: 10.51, fiber_g: 5.4, vitamin_a_ug: 1, vitamin_d_ug: 0, vitamin_e_mg: 0.19, vitamin_k_ug: 14.8, vitamin_c_mg: 11.7, thiamin_mg: 0.07, riboflavin_mg: 0.07, niacin_mg: 1.05, b6_mg: 0.12, folate_ug: 68, b12_ug: 0, calcium_mg: 44, iron_mg: 1.28, magnesium_mg: 60, phosphorus_mg: 90, potassium_mg: 370, sodium_mg: 94, zinc_mg: 0.49, selenium_ug: 0.2 },
  { name: "Bok choy (raw)", category: "Vegetables", kcal: 13, protein_g: 1.5, fat_g: 0.2, carb_g: 2.18, fiber_g: 1.0, vitamin_a_ug: 243, vitamin_d_ug: 0, vitamin_e_mg: 0.09, vitamin_k_ug: 45.5, vitamin_c_mg: 45, thiamin_mg: 0.04, riboflavin_mg: 0.07, niacin_mg: 0.5, b6_mg: 0.19, folate_ug: 66, b12_ug: 0, calcium_mg: 105, iron_mg: 0.8, magnesium_mg: 19, phosphorus_mg: 37, potassium_mg: 252, sodium_mg: 65, zinc_mg: 0.19, selenium_ug: 0.5 },
  { name: "Swiss chard (raw)", category: "Vegetables", kcal: 19, protein_g: 1.8, fat_g: 0.2, carb_g: 3.74, fiber_g: 1.6, vitamin_a_ug: 306, vitamin_d_ug: 0, vitamin_e_mg: 1.89, vitamin_k_ug: 830.0, vitamin_c_mg: 30, thiamin_mg: 0.04, riboflavin_mg: 0.09, niacin_mg: 0.4, b6_mg: 0.1, folate_ug: 14, b12_ug: 0, calcium_mg: 51, iron_mg: 1.8, magnesium_mg: 81, phosphorus_mg: 46, potassium_mg: 379, sodium_mg: 213, zinc_mg: 0.36, selenium_ug: 0.9 },
  { name: "Collard greens (raw)", category: "Vegetables", kcal: 32, protein_g: 3.02, fat_g: 0.61, carb_g: 5.42, fiber_g: 4.0, vitamin_a_ug: 333, vitamin_d_ug: 0, vitamin_e_mg: 2.26, vitamin_k_ug: 437.1, vitamin_c_mg: 35.3, thiamin_mg: 0.05, riboflavin_mg: 0.13, niacin_mg: 0.74, b6_mg: 0.17, folate_ug: 166, b12_ug: 0, calcium_mg: 232, iron_mg: 0.47, magnesium_mg: 27, phosphorus_mg: 10, potassium_mg: 213, sodium_mg: 17, zinc_mg: 0.21, selenium_ug: 1.3 },
  { name: "Arugula (raw)", category: "Vegetables", kcal: 25, protein_g: 2.58, fat_g: 0.66, carb_g: 3.65, fiber_g: 1.6, vitamin_a_ug: 119, vitamin_d_ug: 0, vitamin_e_mg: 0.43, vitamin_k_ug: 108.6, vitamin_c_mg: 15, thiamin_mg: 0.04, riboflavin_mg: 0.09, niacin_mg: 0.31, b6_mg: 0.07, folate_ug: 97, b12_ug: 0, calcium_mg: 160, iron_mg: 1.46, magnesium_mg: 47, phosphorus_mg: 52, potassium_mg: 369, sodium_mg: 27, zinc_mg: 0.47, selenium_ug: 0.3 },
  { name: "Butternut squash (raw)", category: "Vegetables", kcal: 45, protein_g: 1.0, fat_g: 0.1, carb_g: 11.69, fiber_g: 2.0, vitamin_a_ug: 532, vitamin_d_ug: 0, vitamin_e_mg: 1.44, vitamin_k_ug: 1.1, vitamin_c_mg: 21, thiamin_mg: 0.1, riboflavin_mg: 0.02, niacin_mg: 1.2, b6_mg: 0.15, folate_ug: 27, b12_ug: 0, calcium_mg: 48, iron_mg: 0.7, magnesium_mg: 34, phosphorus_mg: 33, potassium_mg: 352, sodium_mg: 4, zinc_mg: 0.15, selenium_ug: 0.5 },
  { name: "Potato, white (raw)", category: "Vegetables", kcal: 77, protein_g: 2.05, fat_g: 0.09, carb_g: 17.49, fiber_g: 2.1, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.01, vitamin_k_ug: 2.9, vitamin_c_mg: 19.7, thiamin_mg: 0.08, riboflavin_mg: 0.03, niacin_mg: 1.06, b6_mg: 0.3, folate_ug: 16, b12_ug: 0, calcium_mg: 12, iron_mg: 0.81, magnesium_mg: 23, phosphorus_mg: 57, potassium_mg: 425, sodium_mg: 6, zinc_mg: 0.3, selenium_ug: 0.4 },
  { name: "Leek (raw)", category: "Vegetables", kcal: 61, protein_g: 1.5, fat_g: 0.3, carb_g: 14.15, fiber_g: 1.8, vitamin_a_ug: 83, vitamin_d_ug: 0, vitamin_e_mg: 0.92, vitamin_k_ug: 47.0, vitamin_c_mg: 12, thiamin_mg: 0.06, riboflavin_mg: 0.03, niacin_mg: 0.4, b6_mg: 0.23, folate_ug: 64, b12_ug: 0, calcium_mg: 59, iron_mg: 2.1, magnesium_mg: 28, phosphorus_mg: 35, potassium_mg: 180, sodium_mg: 20, zinc_mg: 0.12, selenium_ug: 1.0 },
  { name: "Scallions (raw)", category: "Vegetables", kcal: 32, protein_g: 1.83, fat_g: 0.19, carb_g: 7.34, fiber_g: 2.6, vitamin_a_ug: 50, vitamin_d_ug: 0, vitamin_e_mg: 0.55, vitamin_k_ug: 207.0, vitamin_c_mg: 18.8, thiamin_mg: 0.06, riboflavin_mg: 0.08, niacin_mg: 0.53, b6_mg: 0.06, folate_ug: 64, b12_ug: 0, calcium_mg: 72, iron_mg: 1.48, magnesium_mg: 20, phosphorus_mg: 37, potassium_mg: 276, sodium_mg: 16, zinc_mg: 0.39, selenium_ug: 0.6 },
  { name: "Jalapeño (raw)", category: "Vegetables", kcal: 29, protein_g: 0.91, fat_g: 0.37, carb_g: 6.5, fiber_g: 2.8, vitamin_a_ug: 54, vitamin_d_ug: 0, vitamin_e_mg: 3.58, vitamin_k_ug: 18.5, vitamin_c_mg: 118.6, thiamin_mg: 0.04, riboflavin_mg: 0.07, niacin_mg: 1.28, b6_mg: 0.42, folate_ug: 27, b12_ug: 0, calcium_mg: 12, iron_mg: 0.25, magnesium_mg: 15, phosphorus_mg: 26, potassium_mg: 248, sodium_mg: 3, zinc_mg: 0.14, selenium_ug: 0.4 },
  { name: "Parsnip (raw)", category: "Vegetables", kcal: 75, protein_g: 1.2, fat_g: 0.3, carb_g: 17.99, fiber_g: 4.9, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 1.49, vitamin_k_ug: 22.5, vitamin_c_mg: 17, thiamin_mg: 0.09, riboflavin_mg: 0.05, niacin_mg: 0.7, b6_mg: 0.09, folate_ug: 67, b12_ug: 0, calcium_mg: 36, iron_mg: 0.59, magnesium_mg: 29, phosphorus_mg: 71, potassium_mg: 375, sodium_mg: 10, zinc_mg: 0.59, selenium_ug: 1.8 },
  { name: "Turnip (raw)", category: "Vegetables", kcal: 28, protein_g: 0.9, fat_g: 0.1, carb_g: 6.43, fiber_g: 1.8, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.03, vitamin_k_ug: 0.1, vitamin_c_mg: 21, thiamin_mg: 0.04, riboflavin_mg: 0.03, niacin_mg: 0.4, b6_mg: 0.09, folate_ug: 15, b12_ug: 0, calcium_mg: 30, iron_mg: 0.3, magnesium_mg: 11, phosphorus_mg: 27, potassium_mg: 191, sodium_mg: 67, zinc_mg: 0.27, selenium_ug: 0.7 },
  { name: "Iceberg lettuce (raw)", category: "Vegetables", kcal: 14, protein_g: 0.9, fat_g: 0.14, carb_g: 2.97, fiber_g: 1.2, vitamin_a_ug: 25, vitamin_d_ug: 0, vitamin_e_mg: 0.18, vitamin_k_ug: 24.1, vitamin_c_mg: 2.8, thiamin_mg: 0.05, riboflavin_mg: 0.03, niacin_mg: 0.2, b6_mg: 0.04, folate_ug: 29, b12_ug: 0, calcium_mg: 18, iron_mg: 0.41, magnesium_mg: 7, phosphorus_mg: 20, potassium_mg: 141, sodium_mg: 10, zinc_mg: 0.15, selenium_ug: 0.1 },

  // ── More fruits ───────────────────────────────────────────────────────────
  { name: "Strawberries (raw)", category: "Vegetables", kcal: 32, protein_g: 0.67, fat_g: 0.3, carb_g: 7.68, fiber_g: 2.0, vitamin_a_ug: 1, vitamin_d_ug: 0, vitamin_e_mg: 0.29, vitamin_k_ug: 2.2, vitamin_c_mg: 58.8, thiamin_mg: 0.02, riboflavin_mg: 0.02, niacin_mg: 0.39, b6_mg: 0.05, folate_ug: 24, b12_ug: 0, calcium_mg: 16, iron_mg: 0.41, magnesium_mg: 13, phosphorus_mg: 24, potassium_mg: 153, sodium_mg: 1, zinc_mg: 0.14, selenium_ug: 0.4 },
  { name: "Raspberries (raw)", category: "Vegetables", kcal: 52, protein_g: 1.2, fat_g: 0.65, carb_g: 11.94, fiber_g: 6.5, vitamin_a_ug: 2, vitamin_d_ug: 0, vitamin_e_mg: 0.87, vitamin_k_ug: 7.8, vitamin_c_mg: 26.2, thiamin_mg: 0.03, riboflavin_mg: 0.04, niacin_mg: 0.6, b6_mg: 0.06, folate_ug: 21, b12_ug: 0, calcium_mg: 25, iron_mg: 0.69, magnesium_mg: 22, phosphorus_mg: 29, potassium_mg: 151, sodium_mg: 1, zinc_mg: 0.42, selenium_ug: 0.2 },
  { name: "Blackberries (raw)", category: "Vegetables", kcal: 43, protein_g: 1.39, fat_g: 0.49, carb_g: 9.61, fiber_g: 5.3, vitamin_a_ug: 11, vitamin_d_ug: 0, vitamin_e_mg: 1.17, vitamin_k_ug: 19.8, vitamin_c_mg: 21, thiamin_mg: 0.02, riboflavin_mg: 0.03, niacin_mg: 0.65, b6_mg: 0.03, folate_ug: 25, b12_ug: 0, calcium_mg: 29, iron_mg: 0.62, magnesium_mg: 20, phosphorus_mg: 22, potassium_mg: 162, sodium_mg: 1, zinc_mg: 0.53, selenium_ug: 0.4 },
  { name: "Grapes (raw)", category: "Vegetables", kcal: 69, protein_g: 0.72, fat_g: 0.16, carb_g: 18.1, fiber_g: 0.9, vitamin_a_ug: 3, vitamin_d_ug: 0, vitamin_e_mg: 0.19, vitamin_k_ug: 14.6, vitamin_c_mg: 3.2, thiamin_mg: 0.07, riboflavin_mg: 0.07, niacin_mg: 0.19, b6_mg: 0.09, folate_ug: 2, b12_ug: 0, calcium_mg: 10, iron_mg: 0.36, magnesium_mg: 7, phosphorus_mg: 20, potassium_mg: 191, sodium_mg: 2, zinc_mg: 0.07, selenium_ug: 0.1 },
  { name: "Watermelon (raw)", category: "Vegetables", kcal: 30, protein_g: 0.61, fat_g: 0.15, carb_g: 7.55, fiber_g: 0.4, vitamin_a_ug: 28, vitamin_d_ug: 0, vitamin_e_mg: 0.05, vitamin_k_ug: 0.1, vitamin_c_mg: 8.1, thiamin_mg: 0.03, riboflavin_mg: 0.02, niacin_mg: 0.18, b6_mg: 0.05, folate_ug: 3, b12_ug: 0, calcium_mg: 7, iron_mg: 0.24, magnesium_mg: 10, phosphorus_mg: 11, potassium_mg: 112, sodium_mg: 1, zinc_mg: 0.1, selenium_ug: 0.4 },
  { name: "Cantaloupe (raw)", category: "Vegetables", kcal: 34, protein_g: 0.84, fat_g: 0.19, carb_g: 8.16, fiber_g: 0.9, vitamin_a_ug: 169, vitamin_d_ug: 0, vitamin_e_mg: 0.05, vitamin_k_ug: 2.5, vitamin_c_mg: 36.7, thiamin_mg: 0.04, riboflavin_mg: 0.02, niacin_mg: 0.73, b6_mg: 0.07, folate_ug: 21, b12_ug: 0, calcium_mg: 9, iron_mg: 0.21, magnesium_mg: 12, phosphorus_mg: 15, potassium_mg: 267, sodium_mg: 16, zinc_mg: 0.18, selenium_ug: 0.4 },
  { name: "Pineapple (raw)", category: "Vegetables", kcal: 50, protein_g: 0.54, fat_g: 0.12, carb_g: 13.12, fiber_g: 1.4, vitamin_a_ug: 3, vitamin_d_ug: 0, vitamin_e_mg: 0.02, vitamin_k_ug: 0.7, vitamin_c_mg: 47.8, thiamin_mg: 0.08, riboflavin_mg: 0.03, niacin_mg: 0.5, b6_mg: 0.11, folate_ug: 18, b12_ug: 0, calcium_mg: 13, iron_mg: 0.29, magnesium_mg: 12, phosphorus_mg: 8, potassium_mg: 109, sodium_mg: 1, zinc_mg: 0.12, selenium_ug: 0.1 },
  { name: "Mango (raw)", category: "Vegetables", kcal: 60, protein_g: 0.82, fat_g: 0.38, carb_g: 14.98, fiber_g: 1.6, vitamin_a_ug: 54, vitamin_d_ug: 0, vitamin_e_mg: 0.9, vitamin_k_ug: 4.2, vitamin_c_mg: 36.4, thiamin_mg: 0.03, riboflavin_mg: 0.04, niacin_mg: 0.67, b6_mg: 0.12, folate_ug: 43, b12_ug: 0, calcium_mg: 11, iron_mg: 0.16, magnesium_mg: 10, phosphorus_mg: 14, potassium_mg: 168, sodium_mg: 1, zinc_mg: 0.09, selenium_ug: 0.6 },
  { name: "Peach (raw)", category: "Vegetables", kcal: 39, protein_g: 0.91, fat_g: 0.25, carb_g: 9.54, fiber_g: 1.5, vitamin_a_ug: 16, vitamin_d_ug: 0, vitamin_e_mg: 0.73, vitamin_k_ug: 2.6, vitamin_c_mg: 6.6, thiamin_mg: 0.02, riboflavin_mg: 0.03, niacin_mg: 0.81, b6_mg: 0.02, folate_ug: 4, b12_ug: 0, calcium_mg: 6, iron_mg: 0.25, magnesium_mg: 8, phosphorus_mg: 20, potassium_mg: 190, sodium_mg: 0, zinc_mg: 0.17, selenium_ug: 0.1 },
  { name: "Pear (raw)", category: "Vegetables", kcal: 57, protein_g: 0.36, fat_g: 0.14, carb_g: 15.23, fiber_g: 3.1, vitamin_a_ug: 1, vitamin_d_ug: 0, vitamin_e_mg: 0.12, vitamin_k_ug: 4.4, vitamin_c_mg: 4.3, thiamin_mg: 0.01, riboflavin_mg: 0.03, niacin_mg: 0.16, b6_mg: 0.03, folate_ug: 7, b12_ug: 0, calcium_mg: 9, iron_mg: 0.18, magnesium_mg: 7, phosphorus_mg: 12, potassium_mg: 116, sodium_mg: 1, zinc_mg: 0.1, selenium_ug: 0.1 },
  { name: "Kiwifruit (raw)", category: "Vegetables", kcal: 61, protein_g: 1.14, fat_g: 0.52, carb_g: 14.66, fiber_g: 3.0, vitamin_a_ug: 4, vitamin_d_ug: 0, vitamin_e_mg: 1.46, vitamin_k_ug: 40.3, vitamin_c_mg: 92.7, thiamin_mg: 0.03, riboflavin_mg: 0.03, niacin_mg: 0.34, b6_mg: 0.06, folate_ug: 25, b12_ug: 0, calcium_mg: 34, iron_mg: 0.31, magnesium_mg: 17, phosphorus_mg: 34, potassium_mg: 312, sodium_mg: 3, zinc_mg: 0.14, selenium_ug: 0.2 },
  { name: "Mango (raw)", category: "Vegetables", kcal: 60, protein_g: 0.82, fat_g: 0.38, carb_g: 14.98, fiber_g: 1.6, vitamin_a_ug: 54, vitamin_d_ug: 0, vitamin_e_mg: 0.9, vitamin_k_ug: 4.2, vitamin_c_mg: 36.4, thiamin_mg: 0.03, riboflavin_mg: 0.04, niacin_mg: 0.67, b6_mg: 0.12, folate_ug: 43, b12_ug: 0, calcium_mg: 11, iron_mg: 0.16, magnesium_mg: 10, phosphorus_mg: 14, potassium_mg: 168, sodium_mg: 1, zinc_mg: 0.09, selenium_ug: 0.6 },
  { name: "Pomegranate (raw)", category: "Vegetables", kcal: 83, protein_g: 1.67, fat_g: 1.17, carb_g: 18.7, fiber_g: 4.0, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.6, vitamin_k_ug: 16.4, vitamin_c_mg: 10.2, thiamin_mg: 0.07, riboflavin_mg: 0.05, niacin_mg: 0.29, b6_mg: 0.08, folate_ug: 38, b12_ug: 0, calcium_mg: 10, iron_mg: 0.3, magnesium_mg: 12, phosphorus_mg: 36, potassium_mg: 236, sodium_mg: 3, zinc_mg: 0.35, selenium_ug: 0.5 },
  { name: "Grapefruit (raw)", category: "Vegetables", kcal: 42, protein_g: 0.77, fat_g: 0.14, carb_g: 10.66, fiber_g: 1.6, vitamin_a_ug: 46, vitamin_d_ug: 0, vitamin_e_mg: 0.13, vitamin_k_ug: 0.0, vitamin_c_mg: 31.2, thiamin_mg: 0.04, riboflavin_mg: 0.02, niacin_mg: 0.27, b6_mg: 0.04, folate_ug: 13, b12_ug: 0, calcium_mg: 22, iron_mg: 0.08, magnesium_mg: 9, phosphorus_mg: 18, potassium_mg: 135, sodium_mg: 0, zinc_mg: 0.07, selenium_ug: 0.1 },
  { name: "Apricot (raw)", category: "Vegetables", kcal: 48, protein_g: 1.4, fat_g: 0.39, carb_g: 11.12, fiber_g: 2.0, vitamin_a_ug: 96, vitamin_d_ug: 0, vitamin_e_mg: 0.89, vitamin_k_ug: 3.3, vitamin_c_mg: 10, thiamin_mg: 0.03, riboflavin_mg: 0.04, niacin_mg: 0.6, b6_mg: 0.05, folate_ug: 9, b12_ug: 0, calcium_mg: 13, iron_mg: 0.39, magnesium_mg: 10, phosphorus_mg: 23, potassium_mg: 259, sodium_mg: 1, zinc_mg: 0.2, selenium_ug: 0.1 },
  { name: "Dates, medjool (raw)", category: "Vegetables", kcal: 277, protein_g: 1.81, fat_g: 0.15, carb_g: 74.97, fiber_g: 6.7, vitamin_a_ug: 7, vitamin_d_ug: 0, vitamin_e_mg: 0.05, vitamin_k_ug: 2.7, vitamin_c_mg: 0, thiamin_mg: 0.05, riboflavin_mg: 0.06, niacin_mg: 1.61, b6_mg: 0.25, folate_ug: 15, b12_ug: 0, calcium_mg: 64, iron_mg: 0.9, magnesium_mg: 54, phosphorus_mg: 62, potassium_mg: 696, sodium_mg: 1, zinc_mg: 0.44, selenium_ug: 3.0 },
  { name: "Raisins (seedless)", category: "Vegetables", kcal: 299, protein_g: 3.07, fat_g: 0.46, carb_g: 79.18, fiber_g: 3.7, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.12, vitamin_k_ug: 3.5, vitamin_c_mg: 2.3, thiamin_mg: 0.11, riboflavin_mg: 0.13, niacin_mg: 0.77, b6_mg: 0.17, folate_ug: 5, b12_ug: 0, calcium_mg: 50, iron_mg: 1.88, magnesium_mg: 32, phosphorus_mg: 101, potassium_mg: 749, sodium_mg: 11, zinc_mg: 0.22, selenium_ug: 0.6 },

  // ── More legumes ──────────────────────────────────────────────────────────
  { name: "Kidney beans (cooked)", category: "Vegetables", kcal: 112, protein_g: 7.67, fat_g: 0.5, carb_g: 20.13, fiber_g: 7.4, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.03, vitamin_k_ug: 8.4, vitamin_c_mg: 1.2, thiamin_mg: 0.16, riboflavin_mg: 0.06, niacin_mg: 0.58, b6_mg: 0.12, folate_ug: 130, b12_ug: 0, calcium_mg: 50, iron_mg: 2.94, magnesium_mg: 37, phosphorus_mg: 142, potassium_mg: 403, sodium_mg: 238, zinc_mg: 1.06, selenium_ug: 1.2 },
  { name: "Navy beans (cooked)", category: "Vegetables", kcal: 140, protein_g: 8.23, fat_g: 0.62, carb_g: 26.06, fiber_g: 10.5, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.0, vitamin_k_ug: 2.9, vitamin_c_mg: 1.5, thiamin_mg: 0.24, riboflavin_mg: 0.07, niacin_mg: 0.49, b6_mg: 0.14, folate_ug: 140, b12_ug: 0, calcium_mg: 69, iron_mg: 2.36, magnesium_mg: 53, phosphorus_mg: 144, potassium_mg: 389, sodium_mg: 0, zinc_mg: 1.03, selenium_ug: 2.4 },
  { name: "Pinto beans (cooked)", category: "Vegetables", kcal: 143, protein_g: 9.01, fat_g: 0.65, carb_g: 26.83, fiber_g: 9.0, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.0, vitamin_k_ug: 5.6, vitamin_c_mg: 1.4, thiamin_mg: 0.28, riboflavin_mg: 0.06, niacin_mg: 0.47, b6_mg: 0.27, folate_ug: 172, b12_ug: 0, calcium_mg: 46, iron_mg: 2.99, magnesium_mg: 50, phosphorus_mg: 147, potassium_mg: 436, sodium_mg: 1, zinc_mg: 1.23, selenium_ug: 3.6 },
  { name: "Split peas (cooked)", category: "Vegetables", kcal: 118, protein_g: 8.34, fat_g: 0.39, carb_g: 21.09, fiber_g: 8.3, vitamin_a_ug: 1, vitamin_d_ug: 0, vitamin_e_mg: 0.0, vitamin_k_ug: 0.0, vitamin_c_mg: 0.4, thiamin_mg: 0.19, riboflavin_mg: 0.06, niacin_mg: 0.89, b6_mg: 0.05, folate_ug: 65, b12_ug: 0, calcium_mg: 14, iron_mg: 1.29, magnesium_mg: 36, phosphorus_mg: 99, potassium_mg: 362, sodium_mg: 4, zinc_mg: 1.0, selenium_ug: 1.6 },
  { name: "Soybeans (cooked)", category: "Vegetables", kcal: 173, protein_g: 16.64, fat_g: 8.97, carb_g: 9.93, fiber_g: 6.0, vitamin_a_ug: 1, vitamin_d_ug: 0, vitamin_e_mg: 0.35, vitamin_k_ug: 19.2, vitamin_c_mg: 1.7, thiamin_mg: 0.16, riboflavin_mg: 0.28, niacin_mg: 0.4, b6_mg: 0.23, folate_ug: 54, b12_ug: 0, calcium_mg: 102, iron_mg: 5.14, magnesium_mg: 86, phosphorus_mg: 245, potassium_mg: 515, sodium_mg: 1, zinc_mg: 0.99, selenium_ug: 7.3 },
  { name: "Tempeh", category: "Vegetables", kcal: 193, protein_g: 18.54, fat_g: 10.8, carb_g: 9.39, fiber_g: 0, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.0, vitamin_k_ug: 0.0, vitamin_c_mg: 0, thiamin_mg: 0.08, riboflavin_mg: 0.36, niacin_mg: 2.64, b6_mg: 0.22, folate_ug: 24, b12_ug: 0, calcium_mg: 111, iron_mg: 2.7, magnesium_mg: 81, phosphorus_mg: 266, potassium_mg: 412, sodium_mg: 9, zinc_mg: 1.14, selenium_ug: 0.1 },

  // ── More grains ───────────────────────────────────────────────────────────
  { name: "White rice (cooked)", category: "Vegetables", kcal: 130, protein_g: 2.69, fat_g: 0.28, carb_g: 28.17, fiber_g: 0.4, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.0, vitamin_k_ug: 0.0, vitamin_c_mg: 0, thiamin_mg: 0.02, riboflavin_mg: 0.01, niacin_mg: 0.4, b6_mg: 0.09, folate_ug: 3, b12_ug: 0, calcium_mg: 10, iron_mg: 0.2, magnesium_mg: 12, phosphorus_mg: 43, potassium_mg: 35, sodium_mg: 1, zinc_mg: 0.49, selenium_ug: 7.5 },
  { name: "Pasta (cooked, enriched)", category: "Vegetables", kcal: 158, protein_g: 5.8, fat_g: 0.93, carb_g: 30.86, fiber_g: 1.8, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.06, vitamin_k_ug: 0.1, vitamin_c_mg: 0, thiamin_mg: 0.02, riboflavin_mg: 0.02, niacin_mg: 0.4, b6_mg: 0.05, folate_ug: 7, b12_ug: 0, calcium_mg: 7, iron_mg: 0.5, magnesium_mg: 18, phosphorus_mg: 58, potassium_mg: 44, sodium_mg: 1, zinc_mg: 0.51, selenium_ug: 26.4 },
  { name: "Whole wheat pasta (cooked)", category: "Vegetables", kcal: 149, protein_g: 5.5, fat_g: 0.54, carb_g: 31.98, fiber_g: 4.5, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.0, vitamin_k_ug: 0.0, vitamin_c_mg: 0, thiamin_mg: 0.15, riboflavin_mg: 0.06, niacin_mg: 1.56, b6_mg: 0.1, folate_ug: 7, b12_ug: 0, calcium_mg: 21, iron_mg: 1.06, magnesium_mg: 45, phosphorus_mg: 124, potassium_mg: 89, sodium_mg: 4, zinc_mg: 1.13, selenium_ug: 36.0 },
  { name: "White bread", category: "Vegetables", kcal: 265, protein_g: 9.0, fat_g: 3.2, carb_g: 49.0, fiber_g: 2.7, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.23, vitamin_k_ug: 3.1, vitamin_c_mg: 0, thiamin_mg: 0.49, riboflavin_mg: 0.3, niacin_mg: 4.43, b6_mg: 0.04, folate_ug: 97, b12_ug: 0, calcium_mg: 151, iron_mg: 3.6, magnesium_mg: 21, phosphorus_mg: 97, potassium_mg: 115, sodium_mg: 491, zinc_mg: 0.7, selenium_ug: 21.0 },
  { name: "Rye bread", category: "Vegetables", kcal: 259, protein_g: 8.5, fat_g: 3.3, carb_g: 48.3, fiber_g: 5.8, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.33, vitamin_k_ug: 1.2, vitamin_c_mg: 0.4, thiamin_mg: 0.43, riboflavin_mg: 0.34, niacin_mg: 3.83, b6_mg: 0.08, folate_ug: 78, b12_ug: 0, calcium_mg: 73, iron_mg: 2.83, magnesium_mg: 40, phosphorus_mg: 125, potassium_mg: 166, sodium_mg: 603, zinc_mg: 1.14, selenium_ug: 30.9 },
  { name: "Barley, pearled (cooked)", category: "Vegetables", kcal: 123, protein_g: 2.26, fat_g: 0.44, carb_g: 28.22, fiber_g: 3.8, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.0, vitamin_k_ug: 1.3, vitamin_c_mg: 0, thiamin_mg: 0.08, riboflavin_mg: 0.06, niacin_mg: 2.06, b6_mg: 0.12, folate_ug: 16, b12_ug: 0, calcium_mg: 11, iron_mg: 1.33, magnesium_mg: 22, phosphorus_mg: 54, potassium_mg: 93, sodium_mg: 3, zinc_mg: 0.82, selenium_ug: 13.5 },
  { name: "Buckwheat groats (cooked)", category: "Vegetables", kcal: 92, protein_g: 3.38, fat_g: 0.62, carb_g: 19.94, fiber_g: 2.7, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.0, vitamin_k_ug: 0.0, vitamin_c_mg: 0, thiamin_mg: 0.04, riboflavin_mg: 0.07, niacin_mg: 1.56, b6_mg: 0.07, folate_ug: 14, b12_ug: 0, calcium_mg: 7, iron_mg: 0.8, magnesium_mg: 51, phosphorus_mg: 118, potassium_mg: 88, sodium_mg: 4, zinc_mg: 0.6, selenium_ug: 3.7 },
  { name: "Millet (cooked)", category: "Vegetables", kcal: 119, protein_g: 3.51, fat_g: 1.0, carb_g: 23.67, fiber_g: 1.3, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.0, vitamin_k_ug: 0.3, vitamin_c_mg: 0, thiamin_mg: 0.1, riboflavin_mg: 0.08, niacin_mg: 1.33, b6_mg: 0.11, folate_ug: 19, b12_ug: 0, calcium_mg: 3, iron_mg: 0.63, magnesium_mg: 44, phosphorus_mg: 100, potassium_mg: 62, sodium_mg: 2, zinc_mg: 0.91, selenium_ug: 2.0 },
  { name: "Bulgur wheat (cooked)", category: "Vegetables", kcal: 83, protein_g: 3.08, fat_g: 0.24, carb_g: 18.58, fiber_g: 4.5, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.01, vitamin_k_ug: 1.9, vitamin_c_mg: 0, thiamin_mg: 0.1, riboflavin_mg: 0.03, niacin_mg: 1.3, b6_mg: 0.08, folate_ug: 18, b12_ug: 0, calcium_mg: 10, iron_mg: 0.96, magnesium_mg: 32, phosphorus_mg: 40, potassium_mg: 68, sodium_mg: 5, zinc_mg: 0.57, selenium_ug: 0.6 },
  { name: "Corn tortilla", category: "Vegetables", kcal: 218, protein_g: 5.7, fat_g: 3.0, carb_g: 45.9, fiber_g: 6.3, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.42, vitamin_k_ug: 0.5, vitamin_c_mg: 0, thiamin_mg: 0.1, riboflavin_mg: 0.08, niacin_mg: 1.28, b6_mg: 0.19, folate_ug: 4, b12_ug: 0, calcium_mg: 121, iron_mg: 2.25, magnesium_mg: 55, phosphorus_mg: 149, potassium_mg: 157, sodium_mg: 399, zinc_mg: 0.62, selenium_ug: 10.6 },

  // ── More meats ────────────────────────────────────────────────────────────
  { name: "Chicken thigh (cooked)", category: "Vegetables", kcal: 209, protein_g: 26.0, fat_g: 10.9, carb_g: 0, fiber_g: 0, vitamin_a_ug: 18, vitamin_d_ug: 0.1, vitamin_e_mg: 0.27, vitamin_k_ug: 2.4, vitamin_c_mg: 0, thiamin_mg: 0.07, riboflavin_mg: 0.22, niacin_mg: 6.71, b6_mg: 0.4, folate_ug: 7, b12_ug: 0.33, calcium_mg: 12, iron_mg: 1.34, magnesium_mg: 23, phosphorus_mg: 195, potassium_mg: 238, sodium_mg: 93, zinc_mg: 2.8, selenium_ug: 27.7 },
  { name: "Turkey breast (cooked)", category: "Vegetables", kcal: 189, protein_g: 28.71, fat_g: 7.39, carb_g: 0, fiber_g: 0, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.0, vitamin_k_ug: 0.0, vitamin_c_mg: 0, thiamin_mg: 0.05, riboflavin_mg: 0.14, niacin_mg: 9.93, b6_mg: 0.73, folate_ug: 8, b12_ug: 0.35, calcium_mg: 21, iron_mg: 1.57, magnesium_mg: 28, phosphorus_mg: 218, potassium_mg: 298, sodium_mg: 70, zinc_mg: 2.03, selenium_ug: 32.0 },
  { name: "Beef sirloin (cooked)", category: "Vegetables", kcal: 207, protein_g: 30.0, fat_g: 8.97, carb_g: 0, fiber_g: 0, vitamin_a_ug: 0, vitamin_d_ug: 0.1, vitamin_e_mg: 0.0, vitamin_k_ug: 1.5, vitamin_c_mg: 0, thiamin_mg: 0.1, riboflavin_mg: 0.22, niacin_mg: 7.0, b6_mg: 0.64, folate_ug: 9, b12_ug: 2.5, calcium_mg: 21, iron_mg: 2.72, magnesium_mg: 27, phosphorus_mg: 230, potassium_mg: 370, sodium_mg: 60, zinc_mg: 5.36, selenium_ug: 32.0 },
  { name: "Beef liver (cooked)", category: "Vegetables", kcal: 191, protein_g: 29.1, fat_g: 5.3, carb_g: 5.83, fiber_g: 0, vitamin_a_ug: 6582, vitamin_d_ug: 1.2, vitamin_e_mg: 0.38, vitamin_k_ug: 3.1, vitamin_c_mg: 1.3, thiamin_mg: 0.19, riboflavin_mg: 3.52, niacin_mg: 14.9, b6_mg: 1.08, folate_ug: 290, b12_ug: 70.7, calcium_mg: 7, iron_mg: 6.18, magnesium_mg: 21, phosphorus_mg: 497, potassium_mg: 380, sodium_mg: 106, zinc_mg: 5.16, selenium_ug: 32.8 },
  { name: "Chicken liver (cooked)", category: "Vegetables", kcal: 157, protein_g: 24.45, fat_g: 5.5, carb_g: 0.87, fiber_g: 0, vitamin_a_ug: 3296, vitamin_d_ug: 0, vitamin_e_mg: 0.73, vitamin_k_ug: 0.0, vitamin_c_mg: 27.9, thiamin_mg: 0.18, riboflavin_mg: 1.75, niacin_mg: 9.73, b6_mg: 0.76, folate_ug: 578, b12_ug: 16.58, calcium_mg: 11, iron_mg: 11.59, magnesium_mg: 25, phosphorus_mg: 297, potassium_mg: 220, sodium_mg: 71, zinc_mg: 3.98, selenium_ug: 63.0 },
  { name: "Lamb, ground (cooked)", category: "Vegetables", kcal: 283, protein_g: 24.9, fat_g: 19.6, carb_g: 0, fiber_g: 0, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.0, vitamin_k_ug: 0.0, vitamin_c_mg: 0, thiamin_mg: 0.1, riboflavin_mg: 0.24, niacin_mg: 6.5, b6_mg: 0.15, folate_ug: 18, b12_ug: 2.6, calcium_mg: 17, iron_mg: 2.0, magnesium_mg: 23, phosphorus_mg: 196, potassium_mg: 338, sodium_mg: 92, zinc_mg: 4.8, selenium_ug: 26.0 },
  { name: "Pork chop (cooked)", category: "Vegetables", kcal: 231, protein_g: 25.7, fat_g: 13.92, carb_g: 0, fiber_g: 0, vitamin_a_ug: 0, vitamin_d_ug: 0.7, vitamin_e_mg: 0.0, vitamin_k_ug: 0.0, vitamin_c_mg: 0.6, thiamin_mg: 0.87, riboflavin_mg: 0.27, niacin_mg: 6.35, b6_mg: 0.44, folate_ug: 3, b12_ug: 0.7, calcium_mg: 19, iron_mg: 0.87, magnesium_mg: 24, phosphorus_mg: 228, potassium_mg: 382, sodium_mg: 65, zinc_mg: 2.39, selenium_ug: 38.5 },

  // ── More fish & seafood ───────────────────────────────────────────────────
  { name: "Cod (cooked)", category: "Vegetables", kcal: 105, protein_g: 22.83, fat_g: 0.86, carb_g: 0, fiber_g: 0, vitamin_a_ug: 12, vitamin_d_ug: 0.9, vitamin_e_mg: 0.86, vitamin_k_ug: 0.1, vitamin_c_mg: 1, thiamin_mg: 0.08, riboflavin_mg: 0.08, niacin_mg: 2.51, b6_mg: 0.25, folate_ug: 7, b12_ug: 0.91, calcium_mg: 18, iron_mg: 0.45, magnesium_mg: 42, phosphorus_mg: 220, potassium_mg: 413, sodium_mg: 78, zinc_mg: 0.58, selenium_ug: 36.5 },
  { name: "Tilapia (cooked)", category: "Vegetables", kcal: 128, protein_g: 26.15, fat_g: 2.65, carb_g: 0, fiber_g: 0, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.0, vitamin_k_ug: 0.0, vitamin_c_mg: 0, thiamin_mg: 0.06, riboflavin_mg: 0.06, niacin_mg: 4.74, b6_mg: 0.16, folate_ug: 24, b12_ug: 1.86, calcium_mg: 10, iron_mg: 0.56, magnesium_mg: 34, phosphorus_mg: 204, potassium_mg: 380, sodium_mg: 56, zinc_mg: 0.41, selenium_ug: 54.4 },
  { name: "Shrimp (cooked)", category: "Vegetables", kcal: 99, protein_g: 20.91, fat_g: 1.08, carb_g: 0.91, fiber_g: 0, vitamin_a_ug: 54, vitamin_d_ug: 0, vitamin_e_mg: 1.32, vitamin_k_ug: 0.3, vitamin_c_mg: 1.9, thiamin_mg: 0.03, riboflavin_mg: 0.03, niacin_mg: 2.59, b6_mg: 0.11, folate_ug: 3, b12_ug: 1.11, calcium_mg: 70, iron_mg: 0.52, magnesium_mg: 34, phosphorus_mg: 185, potassium_mg: 185, sodium_mg: 224, zinc_mg: 1.34, selenium_ug: 38.0 },
  { name: "Halibut (cooked)", category: "Vegetables", kcal: 140, protein_g: 26.69, fat_g: 2.94, carb_g: 0, fiber_g: 0, vitamin_a_ug: 47, vitamin_d_ug: 4.9, vitamin_e_mg: 0.0, vitamin_k_ug: 0.1, vitamin_c_mg: 0, thiamin_mg: 0.06, riboflavin_mg: 0.08, niacin_mg: 6.06, b6_mg: 0.34, folate_ug: 12, b12_ug: 1.16, calcium_mg: 60, iron_mg: 0.18, magnesium_mg: 107, phosphorus_mg: 285, potassium_mg: 576, sodium_mg: 69, zinc_mg: 0.53, selenium_ug: 46.8 },
  { name: "Mackerel (cooked)", category: "Vegetables", kcal: 262, protein_g: 23.85, fat_g: 17.81, carb_g: 0, fiber_g: 0, vitamin_a_ug: 50, vitamin_d_ug: 16.1, vitamin_e_mg: 1.5, vitamin_k_ug: 5.0, vitamin_c_mg: 0.4, thiamin_mg: 0.14, riboflavin_mg: 0.37, niacin_mg: 9.08, b6_mg: 0.46, folate_ug: 1, b12_ug: 16.1, calcium_mg: 15, iron_mg: 1.63, magnesium_mg: 76, phosphorus_mg: 314, potassium_mg: 520, sodium_mg: 83, zinc_mg: 0.94, selenium_ug: 51.6 },
  { name: "Oysters (cooked)", category: "Vegetables", kcal: 163, protein_g: 18.9, fat_g: 5.71, carb_g: 9.34, fiber_g: 0, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.85, vitamin_k_ug: 0.0, vitamin_c_mg: 5.1, thiamin_mg: 0.18, riboflavin_mg: 0.23, niacin_mg: 2.01, b6_mg: 0.05, folate_ug: 13, b12_ug: 21.84, calcium_mg: 62, iron_mg: 11.99, magnesium_mg: 22, phosphorus_mg: 208, potassium_mg: 267, sodium_mg: 417, zinc_mg: 91.08, selenium_ug: 77.0 },
  { name: "Clams (cooked)", category: "Vegetables", kcal: 148, protein_g: 25.55, fat_g: 1.95, carb_g: 5.13, fiber_g: 0, vitamin_a_ug: 90, vitamin_d_ug: 0, vitamin_e_mg: 1.11, vitamin_k_ug: 0.0, vitamin_c_mg: 22.1, thiamin_mg: 0.1, riboflavin_mg: 0.36, niacin_mg: 2.85, b6_mg: 0.1, folate_ug: 28, b12_ug: 98.89, calcium_mg: 92, iron_mg: 28.0, magnesium_mg: 18, phosphorus_mg: 354, potassium_mg: 628, sodium_mg: 112, zinc_mg: 2.32, selenium_ug: 64.0 },
  { name: "Mussels (cooked)", category: "Vegetables", kcal: 172, protein_g: 23.8, fat_g: 4.48, carb_g: 7.39, fiber_g: 0, vitamin_a_ug: 48, vitamin_d_ug: 0, vitamin_e_mg: 0.0, vitamin_k_ug: 0.0, vitamin_c_mg: 13.5, thiamin_mg: 0.25, riboflavin_mg: 0.43, niacin_mg: 2.55, b6_mg: 0.1, folate_ug: 76, b12_ug: 24.0, calcium_mg: 33, iron_mg: 6.72, magnesium_mg: 37, phosphorus_mg: 285, potassium_mg: 320, sodium_mg: 369, zinc_mg: 2.67, selenium_ug: 89.6 },
  { name: "Trout, rainbow (cooked)", category: "Vegetables", kcal: 168, protein_g: 25.43, fat_g: 6.61, carb_g: 0, fiber_g: 0, vitamin_a_ug: 21, vitamin_d_ug: 19.0, vitamin_e_mg: 2.78, vitamin_k_ug: 0.0, vitamin_c_mg: 0, thiamin_mg: 0.28, riboflavin_mg: 0.1, niacin_mg: 7.18, b6_mg: 0.38, folate_ug: 15, b12_ug: 4.27, calcium_mg: 73, iron_mg: 0.33, magnesium_mg: 31, phosphorus_mg: 299, potassium_mg: 481, sodium_mg: 52, zinc_mg: 0.65, selenium_ug: 13.5 },
  { name: "Canned salmon (drained)", category: "Vegetables", kcal: 139, protein_g: 19.84, fat_g: 6.06, carb_g: 0, fiber_g: 0, vitamin_a_ug: 15, vitamin_d_ug: 11.0, vitamin_e_mg: 1.07, vitamin_k_ug: 0.1, vitamin_c_mg: 0, thiamin_mg: 0.02, riboflavin_mg: 0.16, niacin_mg: 7.0, b6_mg: 0.3, folate_ug: 4, b12_ug: 3.18, calcium_mg: 212, iron_mg: 0.91, magnesium_mg: 28, phosphorus_mg: 326, potassium_mg: 316, sodium_mg: 357, zinc_mg: 0.86, selenium_ug: 36.5 },

  // ── More dairy ────────────────────────────────────────────────────────────
  { name: "Milk, 2% fat", category: "Vegetables", kcal: 50, protein_g: 3.3, fat_g: 2.0, carb_g: 4.8, fiber_g: 0, vitamin_a_ug: 46, vitamin_d_ug: 1.2, vitamin_e_mg: 0.0, vitamin_k_ug: 0.2, vitamin_c_mg: 0, thiamin_mg: 0.04, riboflavin_mg: 0.18, niacin_mg: 0.09, b6_mg: 0.04, folate_ug: 5, b12_ug: 0.45, calcium_mg: 117, iron_mg: 0.03, magnesium_mg: 11, phosphorus_mg: 94, potassium_mg: 150, sodium_mg: 47, zinc_mg: 0.43, selenium_ug: 3.3 },
  { name: "Cottage cheese (2% fat)", category: "Vegetables", kcal: 90, protein_g: 11.12, fat_g: 2.27, carb_g: 4.3, fiber_g: 0, vitamin_a_ug: 37, vitamin_d_ug: 0, vitamin_e_mg: 0.0, vitamin_k_ug: 0.0, vitamin_c_mg: 0, thiamin_mg: 0.02, riboflavin_mg: 0.16, niacin_mg: 0.1, b6_mg: 0.07, folate_ug: 12, b12_ug: 0.43, calcium_mg: 111, iron_mg: 0.14, magnesium_mg: 8, phosphorus_mg: 150, potassium_mg: 104, sodium_mg: 364, zinc_mg: 0.47, selenium_ug: 9.7 },
  { name: "Mozzarella (part-skim)", category: "Vegetables", kcal: 254, protein_g: 24.26, fat_g: 15.92, carb_g: 2.77, fiber_g: 0, vitamin_a_ug: 166, vitamin_d_ug: 0.4, vitamin_e_mg: 0.19, vitamin_k_ug: 2.3, vitamin_c_mg: 0, thiamin_mg: 0.03, riboflavin_mg: 0.28, niacin_mg: 0.1, b6_mg: 0.07, folate_ug: 7, b12_ug: 0.65, calcium_mg: 731, iron_mg: 0.44, magnesium_mg: 20, phosphorus_mg: 457, potassium_mg: 76, sodium_mg: 486, zinc_mg: 2.92, selenium_ug: 17.0 },
  { name: "Parmesan (grated)", category: "Vegetables", kcal: 431, protein_g: 38.46, fat_g: 28.61, carb_g: 3.22, fiber_g: 0, vitamin_a_ug: 207, vitamin_d_ug: 0.5, vitamin_e_mg: 0.22, vitamin_k_ug: 1.7, vitamin_c_mg: 0, thiamin_mg: 0.04, riboflavin_mg: 0.33, niacin_mg: 0.27, b6_mg: 0.09, folate_ug: 7, b12_ug: 1.2, calcium_mg: 1184, iron_mg: 0.82, magnesium_mg: 44, phosphorus_mg: 694, potassium_mg: 92, sodium_mg: 1529, zinc_mg: 2.75, selenium_ug: 22.5 },
  { name: "Egg white (raw)", category: "Vegetables", kcal: 52, protein_g: 10.9, fat_g: 0.17, carb_g: 0.73, fiber_g: 0, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.0, vitamin_k_ug: 0.0, vitamin_c_mg: 0, thiamin_mg: 0.0, riboflavin_mg: 0.44, niacin_mg: 0.1, b6_mg: 0.0, folate_ug: 4, b12_ug: 0.09, calcium_mg: 7, iron_mg: 0.08, magnesium_mg: 11, phosphorus_mg: 15, potassium_mg: 163, sodium_mg: 166, zinc_mg: 0.03, selenium_ug: 20.0 },

  // ── More nuts & seeds ─────────────────────────────────────────────────────
  { name: "Cashews (raw)", category: "Vegetables", kcal: 553, protein_g: 18.22, fat_g: 43.85, carb_g: 30.19, fiber_g: 3.3, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.9, vitamin_k_ug: 34.1, vitamin_c_mg: 0.5, thiamin_mg: 0.42, riboflavin_mg: 0.06, niacin_mg: 1.06, b6_mg: 0.42, folate_ug: 25, b12_ug: 0, calcium_mg: 37, iron_mg: 6.68, magnesium_mg: 292, phosphorus_mg: 593, potassium_mg: 660, sodium_mg: 12, zinc_mg: 5.78, selenium_ug: 19.9 },
  { name: "Pistachios (raw)", category: "Vegetables", kcal: 560, protein_g: 20.16, fat_g: 45.32, carb_g: 27.17, fiber_g: 10.6, vitamin_a_ug: 26, vitamin_d_ug: 0, vitamin_e_mg: 2.86, vitamin_k_ug: 13.2, vitamin_c_mg: 5.6, thiamin_mg: 0.87, riboflavin_mg: 0.16, niacin_mg: 1.3, b6_mg: 1.7, folate_ug: 51, b12_ug: 0, calcium_mg: 105, iron_mg: 3.92, magnesium_mg: 121, phosphorus_mg: 490, potassium_mg: 1025, sodium_mg: 1, zinc_mg: 2.2, selenium_ug: 7.0 },
  { name: "Brazil nuts (raw)", category: "Vegetables", kcal: 659, protein_g: 14.32, fat_g: 67.1, carb_g: 11.74, fiber_g: 7.5, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 5.65, vitamin_k_ug: 0.0, vitamin_c_mg: 0.7, thiamin_mg: 0.62, riboflavin_mg: 0.04, niacin_mg: 0.3, b6_mg: 0.1, folate_ug: 22, b12_ug: 0, calcium_mg: 160, iron_mg: 2.43, magnesium_mg: 376, phosphorus_mg: 725, potassium_mg: 659, sodium_mg: 3, zinc_mg: 4.06, selenium_ug: 1917.0 },
  { name: "Hazelnuts (raw)", category: "Vegetables", kcal: 628, protein_g: 14.95, fat_g: 60.75, carb_g: 16.7, fiber_g: 9.7, vitamin_a_ug: 1, vitamin_d_ug: 0, vitamin_e_mg: 15.03, vitamin_k_ug: 14.2, vitamin_c_mg: 6.3, thiamin_mg: 0.64, riboflavin_mg: 0.11, niacin_mg: 1.8, b6_mg: 0.56, folate_ug: 113, b12_ug: 0, calcium_mg: 114, iron_mg: 4.7, magnesium_mg: 163, phosphorus_mg: 290, potassium_mg: 680, sodium_mg: 0, zinc_mg: 2.45, selenium_ug: 2.4 },
  { name: "Chia seeds (dried)", category: "Vegetables", kcal: 486, protein_g: 16.54, fat_g: 30.74, carb_g: 42.12, fiber_g: 34.4, vitamin_a_ug: 54, vitamin_d_ug: 0, vitamin_e_mg: 0.5, vitamin_k_ug: 16.0, vitamin_c_mg: 1.6, thiamin_mg: 0.62, riboflavin_mg: 0.17, niacin_mg: 8.83, b6_mg: 0.09, folate_ug: 49, b12_ug: 0, calcium_mg: 631, iron_mg: 7.72, magnesium_mg: 335, phosphorus_mg: 860, potassium_mg: 407, sodium_mg: 16, zinc_mg: 4.58, selenium_ug: 55.2 },
  { name: "Sesame seeds (dried)", category: "Vegetables", kcal: 573, protein_g: 17.73, fat_g: 49.67, carb_g: 23.45, fiber_g: 11.8, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 0.25, vitamin_k_ug: 0.0, vitamin_c_mg: 0, thiamin_mg: 0.79, riboflavin_mg: 0.25, niacin_mg: 4.52, b6_mg: 0.79, folate_ug: 97, b12_ug: 0, calcium_mg: 975, iron_mg: 14.55, magnesium_mg: 351, phosphorus_mg: 629, potassium_mg: 468, sodium_mg: 11, zinc_mg: 7.75, selenium_ug: 34.4 },
  { name: "Peanuts (raw)", category: "Vegetables", kcal: 567, protein_g: 25.8, fat_g: 49.24, carb_g: 16.13, fiber_g: 8.5, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 8.33, vitamin_k_ug: 0.0, vitamin_c_mg: 0, thiamin_mg: 0.64, riboflavin_mg: 0.14, niacin_mg: 12.07, b6_mg: 0.35, folate_ug: 240, b12_ug: 0, calcium_mg: 92, iron_mg: 4.58, magnesium_mg: 168, phosphorus_mg: 376, potassium_mg: 705, sodium_mg: 18, zinc_mg: 3.27, selenium_ug: 7.2 },
  { name: "Peanut butter (smooth)", category: "Vegetables", kcal: 588, protein_g: 25.09, fat_g: 50.39, carb_g: 19.56, fiber_g: 6.0, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 9.1, vitamin_k_ug: 0.3, vitamin_c_mg: 0, thiamin_mg: 0.15, riboflavin_mg: 0.19, niacin_mg: 13.11, b6_mg: 0.44, folate_ug: 87, b12_ug: 0, calcium_mg: 49, iron_mg: 1.74, magnesium_mg: 168, phosphorus_mg: 335, potassium_mg: 558, sodium_mg: 426, zinc_mg: 2.51, selenium_ug: 4.1 },
  { name: "Olive oil", category: "Vegetables", kcal: 884, protein_g: 0, fat_g: 100.0, carb_g: 0, fiber_g: 0, vitamin_a_ug: 0, vitamin_d_ug: 0, vitamin_e_mg: 14.35, vitamin_k_ug: 60.2, vitamin_c_mg: 0, thiamin_mg: 0, riboflavin_mg: 0, niacin_mg: 0, b6_mg: 0, folate_ug: 0, b12_ug: 0, calcium_mg: 1, iron_mg: 0.56, magnesium_mg: 0, phosphorus_mg: 0, potassium_mg: 1, sodium_mg: 2, zinc_mg: 0, selenium_ug: 0 },
];
