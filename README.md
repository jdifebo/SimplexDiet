# Simplex Diet

A browser-based [linear programming](https://en.wikipedia.org/wiki/Linear_programming) demo that finds nutritionally complete diets optimized for a chosen objective — minimize calories, maximize protein, minimize weight, and more.

**Live demo:** *(deploy to GitHub Pages and add URL here)*

---

## What it does

Given a set of foods and nutritional constraints, Simplex Diet solves a linear program to find the combination of food quantities that:

- Satisfies all enabled nutrient requirements (minimum RDV and maximum UL for each nutrient)
- Satisfies any misc constraints you set (total weight bounds, ingredient count limits)
- Optimizes your chosen objective (e.g. fewest calories, most protein)

The result is a mathematically optimal diet — not a practical meal plan, but a rigorous answer to the question *"what is the theoretical minimum-calorie combination of these foods that meets all these nutritional requirements?"*

---

## How it works

### Linear Programming

A linear program has three components:

1. **Decision variables** — here, the grams of each food (`x₁, x₂, ... xₙ`)
2. **Objective function** — a linear combination to minimize or maximize (e.g. `minimize Σ kcalᵢ/100 · xᵢ`)
3. **Constraints** — linear inequalities that must be satisfied (e.g. `Σ protein_gᵢ/100 · xᵢ ≥ 50`)

Each nutrient RDV becomes a lower-bound constraint. Each UL becomes an upper bound. Food-level min/max grams become variable bounds. The solver finds the vertex of the feasible polytope that optimizes the objective.

When ingredient count limits are enabled, binary variables are introduced (`yⱼ ∈ {0,1}`, where `yⱼ = 1` if food `j` is used), turning the problem into a **Mixed Integer Linear Program (MILP)**. This is harder to solve but still tractable for ~200 foods.

### Solver

The LP/MILP is solved by [GLPK.js](https://github.com/jvail/glpk.js) — a WebAssembly port of the [GNU Linear Programming Kit](https://www.gnu.org/software/glpk/). It runs entirely in the browser via a Web Worker, with no server-side computation.

### Data

- **Food nutrients:** [USDA FoodData Central SR Legacy](https://fdc.nal.usda.gov/) — ~130 whole and minimally processed foods, values per 100g
- **RDV minimums:** NIH Dietary Reference Intakes (RDA/AI) for a standard adult male
- **UL maximums:** NIH Tolerable Upper Intake Levels

24 nutrients are tracked: calories, protein, fat, carbs, fiber, vitamins A/D/E/K/C/B1/B2/B3/B6/B9/B12, calcium, iron, magnesium, phosphorus, potassium, sodium, zinc, selenium.

---

## Features

- Minimize or maximize any tracked nutrient or total food weight
- Enable/disable individual nutrients and foods
- Set per-nutrient min/max constraints (RDVs pre-filled, ULs where established)
- Set per-food min/max gram constraints
- Misc constraints: total weight bounds, min/max number of ingredients (MILP)
- Results table: per-food nutrient breakdown with % of RDV
- Summary table: food list with amounts and calories
- Visual indicator (⚠ UL) when a nutrient hits its upper limit
- Objective variable row grayed out in constraint table (with explanation)
- Runs 100% in-browser — no backend, no data sent anywhere

---

## Tech stack

| Layer | Technology |
|---|---|
| Solver | [GLPK.js](https://github.com/jvail/glpk.js) (WASM port of GLPK) |
| Frontend | Vanilla HTML/CSS/JS (ES modules) |
| CLI | TypeScript + [tsx](https://github.com/privatenumber/tsx) |
| Data | USDA SR Legacy (static JSON) |
| Build | None — `index.html` is self-contained |

No frameworks. No bundler. No dependencies beyond GLPK.js. The entire browser app is a single HTML file plus two JSON data files.

---

## Running locally

```bash
# Install dependencies (only needed for the CLI)
npm install

# Run the CLI (minimizes calories by default)
npm run dev

# Minimize a different variable
npm run dev -- "sodium_mg|min"

# Maximize protein
npm run dev -- "protein_g|max"
```

For the browser version, serve the repo root with any static file server:

```bash
# Python
python -m http.server 8080

# Node
npx serve .
```

Then open `http://localhost:8080`.

---

## Interesting findings

- The **minimum-calorie diet** that meets all RDVs is ~1,013 kcal/day from 11 foods (cucumber, bok choy, apple, avocado, butternut squash, trout, jalapeño, collard greens, Swiss chard, oysters, Brazil nuts). Vitamin D forces trout; calcium forces leafy greens; zinc forces oysters.
- **Maximizing protein** hits 6 simultaneous upper-limit constraints (sodium, niacin, vitamin A, folate, phosphorus, selenium) — every high-protein food carries co-nutrients that cap out before protein can go infinite. The maximum is ~427g protein/day.
- **Brazil nuts** appear in tiny quantities (~1.5g) because they contain 1,917µg selenium per 100g — the most selenium-dense food in the dataset by a large margin.
- **Oysters** appear for zinc (91mg/100g), the densest zinc source available.

---

## Disclaimer

This tool is for **educational and entertainment purposes only**. The solutions it produces are mathematically optimal given the input data and constraints, but they are not dietary advice. Real nutrition is far more complex than any LP model can capture — bioavailability, food interactions, individual health conditions, palatability, and many other factors are not modeled here. Do not use this tool to make actual dietary decisions without consulting a qualified healthcare professional or registered dietitian.

---

## How this was built

This project was **vibe coded entirely by [Kiro](https://kiro.dev)**, an AI coding agent. The human owner of this repository directed the project through natural language conversation — describing features, asking questions, and reviewing results — but did not write code, open a code editor, or manually edit files. Every line of TypeScript, HTML, CSS, and data was generated by the AI in response to conversational prompts.

The development session covered: project setup, LP formulation, USDA data curation (~130 foods × 24 nutrients), solver integration, CLI output, browser UI, UX iteration, constraint modeling, MILP for ingredient counts, and this README — all through chat.
