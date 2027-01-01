/* Shared by /are-mushrooms-vegetables (server page and client compare tool). Plain module. */

export type VegFood = { fdcId: number; name: string; group: string; n: Record<string, number> }
export type VegMush = { k: string; l: string; fdcId: number; n: Record<string, number> }

/* Nutrients both data sets carry (USDA FoodData Central, per 100 g). */
export const VEG_NUTRIENTS: { key: string; label: string; unit: string; digits: number }[] = [
  { key: 'kcal', label: 'Calories', unit: 'kcal', digits: 0 },
  { key: 'protein', label: 'Protein', unit: 'g', digits: 1 },
  { key: 'carbs', label: 'Carbohydrate', unit: 'g', digits: 1 },
  { key: 'fiber', label: 'Fiber', unit: 'g', digits: 1 },
  { key: 'potassium', label: 'Potassium', unit: 'mg', digits: 0 },
  { key: 'niacin', label: 'Niacin (B3)', unit: 'mg', digits: 1 },
  { key: 'riboflavin', label: 'Riboflavin (B2)', unit: 'mg', digits: 2 },
  { key: 'selenium', label: 'Selenium', unit: 'mcg', digits: 1 },
  { key: 'copper', label: 'Copper', unit: 'mg', digits: 2 },
  { key: 'folate', label: 'Folate', unit: 'mcg', digits: 0 },
  { key: 'vitC', label: 'Vitamin C', unit: 'mg', digits: 1 },
  { key: 'vitD', label: 'Vitamin D', unit: 'mcg', digits: 1 },
  { key: 'iron', label: 'Iron', unit: 'mg', digits: 2 },
]

export const SPINACH = 168462 // in the compare list, but not one of the 20 vegetables FDA names in 21 CFR 101.44(b)

/** Place of `value` among the other vegetables' values for one nutrient: 1 = highest. Ties share the better place. */
export const placeAmong = (value: number, others: number[]) => others.filter((v) => v > value).length + 1

export const num = (v: number, d = 1) => (Math.round(v * 10 ** d) / 10 ** d).toLocaleString('en-US', { maximumFractionDigits: d })
