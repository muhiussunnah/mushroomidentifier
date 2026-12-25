/**
 * Mushroom nutrition from USDA FoodData Central, behind the nutrition pages.
 * Every value is per 100 g as USDA publishes it. Built by tools/usda_site_data.py.
 */
import raw from '@/lib/data/mushroom-nutrition.json'

export type Food = {
  fdcId: number
  description: string
  dataType: 'SR Legacy' | 'Foundation'
  published: string
  type: string
  form: string
  uv: boolean
  /** "usda" = the kcal figure USDA lists; "specific"/"general" = USDA's Atwater energy figure for newer lab records. */
  kcalBasis: 'usda' | 'specific' | 'general'
  n: Record<string, number>
  portions: { label: string; g: number }[]
}

export const nutrition = raw as unknown as { checked: string; source: string; foods: Food[] }

export type TypeInfo = { key: string; name: string; plural: string; latin: string; slug?: string; guide?: string; wild?: boolean }

/** Mushroom types with a USDA record. `slug` = our nutrition page for it, `guide` = our identification guide. */
export const TYPES: TypeInfo[] = [
  { key: 'white', name: 'White button', plural: 'white button mushrooms', latin: 'Agaricus bisporus', slug: '/white-mushroom-nutrition-facts' },
  { key: 'cremini', name: 'Cremini (baby bella)', plural: 'cremini mushrooms', latin: 'Agaricus bisporus', slug: '/cremini-mushroom-nutrition-facts' },
  { key: 'portobello', name: 'Portobello', plural: 'portobello mushrooms', latin: 'Agaricus bisporus', slug: '/portobello-mushroom-nutrition-facts' },
  { key: 'shiitake', name: 'Shiitake', plural: 'shiitake mushrooms', latin: 'Lentinula edodes', slug: '/shiitake-mushroom-nutrition-facts' },
  { key: 'oyster', name: 'Oyster', plural: 'oyster mushrooms', latin: 'Pleurotus ostreatus', slug: '/oyster-mushroom-nutrition-facts' },
  { key: 'king-oyster', name: 'King oyster', plural: 'king oyster mushrooms', latin: 'Pleurotus eryngii', slug: '/king-oyster-mushroom-nutrition-facts' },
  { key: 'enoki', name: 'Enoki', plural: 'enoki mushrooms', latin: 'Flammulina filiformis', slug: '/enoki-mushroom-nutrition-facts' },
  { key: 'maitake', name: 'Maitake (hen of the woods)', plural: 'maitake mushrooms', latin: 'Grifola frondosa', slug: '/maitake-mushroom-nutrition-facts', guide: '/hen-of-the-woods-mushroom' },
  { key: 'lions-mane', name: "Lion's mane", plural: "lion's mane mushrooms", latin: 'Hericium erinaceus', slug: '/lions-mane-mushroom-nutrition-facts' },
  { key: 'morel', name: 'Morel', plural: 'morel mushrooms', latin: 'Morchella', slug: '/morel-mushroom-nutrition-facts', guide: '/morchella-esculenta', wild: true },
  { key: 'chanterelle', name: 'Chanterelle', plural: 'chanterelle mushrooms', latin: 'Cantharellus', slug: '/chanterelle-mushroom-nutrition-facts', wild: true },
  { key: 'beech', name: 'Beech (shimeji)', plural: 'beech mushrooms', latin: 'Hypsizygus tessulatus' },
  { key: 'pioppini', name: 'Pioppini', plural: 'pioppini mushrooms', latin: 'Cyclocybe aegerita' },
]

export const typeInfo = (key: string) => TYPES.find((t) => t.key === key) as TypeInfo

/** Label nutrients: key, name, unit, decimals and the FDA Daily Value for adults (21 CFR 101.9), where one exists. */
export const NUTRIENTS: { key: string; label: string; unit: string; digits: number; dv?: number; indent?: boolean }[] = [
  { key: 'fat', label: 'Total fat', unit: 'g', digits: 1, dv: 78 },
  { key: 'sodium', label: 'Sodium', unit: 'mg', digits: 0, dv: 2300 },
  { key: 'carbs', label: 'Total carbohydrate', unit: 'g', digits: 1, dv: 275 },
  { key: 'fiber', label: 'Dietary fiber', unit: 'g', digits: 1, dv: 28, indent: true },
  { key: 'sugars', label: 'Total sugars', unit: 'g', digits: 1, indent: true },
  { key: 'protein', label: 'Protein', unit: 'g', digits: 1, dv: 50 },
  { key: 'vitD', label: 'Vitamin D', unit: 'mcg', digits: 1, dv: 20 },
  { key: 'potassium', label: 'Potassium', unit: 'mg', digits: 0, dv: 4700 },
  { key: 'iron', label: 'Iron', unit: 'mg', digits: 2, dv: 18 },
  { key: 'calcium', label: 'Calcium', unit: 'mg', digits: 0, dv: 1300 },
  { key: 'phosphorus', label: 'Phosphorus', unit: 'mg', digits: 0, dv: 1250 },
  { key: 'magnesium', label: 'Magnesium', unit: 'mg', digits: 0, dv: 420 },
  { key: 'zinc', label: 'Zinc', unit: 'mg', digits: 2, dv: 11 },
  { key: 'copper', label: 'Copper', unit: 'mg', digits: 2, dv: 0.9 },
  { key: 'selenium', label: 'Selenium', unit: 'mcg', digits: 1, dv: 55 },
  { key: 'niacin', label: 'Niacin (B3)', unit: 'mg', digits: 1, dv: 16 },
  { key: 'riboflavin', label: 'Riboflavin (B2)', unit: 'mg', digits: 2, dv: 1.3 },
  { key: 'pantothenic', label: 'Pantothenic acid (B5)', unit: 'mg', digits: 2, dv: 5 },
  { key: 'b6', label: 'Vitamin B6', unit: 'mg', digits: 2, dv: 1.7 },
  { key: 'folate', label: 'Folate', unit: 'mcg', digits: 0, dv: 400 },
  { key: 'vitC', label: 'Vitamin C', unit: 'mg', digits: 1, dv: 90 },
  { key: 'choline', label: 'Choline', unit: 'mg', digits: 1, dv: 550 },
  { key: 'water', label: 'Water', unit: 'g', digits: 1 },
]

export const foodsOf = (type: string) => nutrition.foods.filter((f) => f.type === type)

/** The record a page leads with: the standard raw record, or the newer lab record when that is all USDA has. */
export const primary = (type: string) => {
  const all = foodsOf(type)
  return all.find((f) => f.form === 'raw' && !f.uv && f.dataType === 'SR Legacy') ?? all.find((f) => f.form === 'raw' && !f.uv) ?? all[0]
}

/** The 2021 lab analysis of the same mushroom, when it is a separate record. */
export const labRecord = (type: string) => {
  const lead = primary(type)
  return foodsOf(type).find((f) => f.dataType === 'Foundation' && f.fdcId !== lead?.fdcId)
}

export const formLabel = (f: Food) => `${f.form}${f.uv ? ', UV-exposed' : ''}${f.dataType === 'Foundation' ? ' (2021 lab analysis)' : ''}`
export const fdcUrl = (id: number) => `https://fdc.nal.usda.gov/food-details/${id}/nutrients`

export const fmt = (n: number, digits = 1) => {
  const p = 10 ** digits
  const r = Math.round(n * p) / p
  return r.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: digits })
}

/** A nutrient in a given weight of the food. */
export const inGrams = (f: Food, key: string, grams: number) => ((f.n[key] ?? 0) * grams) / 100
export const netCarbs = (f: Food) => Math.max(0, (f.n.carbs ?? 0) - (f.n.fiber ?? 0))
export const pctDv = (amount: number, dv?: number) => (dv ? Math.round((amount / dv) * 100) : null)

/** One raw, non-UV record per type, for rankings. */
export const rawByType = () => TYPES.map((t) => ({ t, f: primary(t.key) })).filter((x) => x.f && x.f.form === 'raw')

/** Place of a type among all types for one nutrient (1 = highest, or lowest when asc). Equal values share a place. */
export const rankOf = (type: string, key: string, asc = false) => {
  const rows = rawByType().filter((x) => x.f.n[key] != null)
  const mine = (rows.find((x) => x.t.key === type) as { f: Food }).f.n[key]
  const better = rows.filter((x) => (asc ? x.f.n[key] < mine : x.f.n[key] > mine)).length
  const tied = rows.filter((x) => x.f.n[key] === mine).length - 1
  return { place: better + 1, of: rows.length, tied }
}

/** "the lowest (tied with 2 others)", "the 3rd highest". */
export const rankText = (type: string, key: string, asc: boolean) => {
  const r = rankOf(type, key, asc)
  const word = asc ? 'lowest' : 'highest'
  const tie = r.tied ? ` (tied with ${r.tied} other${r.tied > 1 ? 's' : ''})` : ''
  return `${r.place === 1 ? `the ${word}` : `the ${ordinal(r.place)} ${word}`}${tie}`
}

export const ordinal = (n: number) => `${n}${['th', 'st', 'nd', 'rd'][n % 100 > 10 && n % 100 < 14 ? 0 : Math.min(n % 10, 4) % 4]}`
